const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const TerserPlugin = require("terser-webpack-plugin");
const path = require('path');
const { prefixNames } = require('./scripts/prefix-names');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

// bpl-tools' admin stylesheet @imports Roboto and Lato from Google Fonts. The
// plugin ships both fonts (public/admin-fonts.css), so the import is dropped.
const dropGoogleFontImports = {
  postcssPlugin: "drop-google-font-imports",
  AtRule: {
    import: (atRule) => {
      if (atRule.params.includes("fonts.googleapis.com")) {
        atRule.remove();
      }
    },
  },
};

// Pro badge and upgrade button styles from bpl-tools have no markup in
// the free plugin, so they are left out of the CSS.
// The same goes for the buttons beside the demo search.
const PRO_ONLY = /\.toolbar \.actions(?![\w-])|\.planBadge\.isPro|\.bPlButton\.upgrade|\.(pricingSave|pricingCycle|fcSave|fcCycle)(?![\w-])/;
const dropProOnlyStyles = {
  postcssPlugin: "drop-pro-only-styles",
  Rule(rule) {
    const kept = rule.selectors.filter((selector) => !PRO_ONLY.test(selector));
    if (!kept.length) {
      rule.remove();
    } else if (kept.length !== rule.selectors.length) {
      rule.selectors = kept;
    }
  },
};

// bpl-tools styles for components this plugin does not use (media picker, url input, custom
// popover, items panel, help tooltip, date picker, unused spacing, extra pricing and dashboard
// parts). None of these class names appear in the built scripts or in the PHP files.
const UNUSED_BPL =
  /\.(bPlAutoTab|bPlColorPopover|bPlCustomPopover\w*|bPlDashboardButtons|bPlDashboardContainer|bPlDashboardDemosGallery|bPlInspectorInfo|bPlMediaArea|bPlMediaPlaceholder|bPlNowEditing|bPlToolbar|bPlUrlInput|bPlTabPanel\.mini|bplItemTitle|bplMediaAreaErrorMessage|duplicateItem|fcPlanPro|flex[1-6]|helpTooltip|itemAction|mediaAreaContainer|mediaButton|mediaDelete|mediaImage|mediaPlusBtn\w+|pricingFeatureCheck|pricingLicenseBtn|pricingLicenseSwitcher|pricingMultiPlanFeatures|bPlDashboardPricingLoading|bPlDashboardFeatureCompareLoading|pricingLoadingSpinner|fcSpinner|videoBtn|components-(?:datetime|checkbox-control|radio-control|form-token-field|notice)\w*|bPlGap(?:0|3|5|10|15|20|35)|bPlMT(?:3|15|30|35)|bPlMB(?:0|3|15|20|30|35)|bPlML(?:0|3|5|10|15|20|30|35)|bPlMR(?:0|3|5|10|15|20|30|35)|rateUs|removeItem|helpItem|planBadge\.isPro|css-[a-z0-9]+-[\w-]+|bPlButton[^\s,]*\.(?:variant-(?:secondary|danger)|outline|white|size-(?:small|medium))|CalendarDay\w*|DayPickerNavigation\w*)(?![\w-])/;
const dropUnusedBplStyles = {
  postcssPlugin: "drop-unused-bpl-styles",
  Rule(rule) {
    const kept = rule.selectors.filter((selector) => !UNUSED_BPL.test(selector));
    if (!kept.length) {
      rule.remove();
    } else if (kept.length !== rule.selectors.length) {
      rule.selectors = kept;
    }
  },
  // bpl-tools folds the dashboard menu into a hamburger below a 1350px header, even on a
  // 1440px screen. This header has no upgrade button, so the menu fits down to 920px.
  AtRule: {
    container: (atRule) => {
      if (atRule.params === "(max-width: 1350px)") {
        atRule.params = "(max-width: 920px)";
      }
    },
  },
};

// The build leaves out the first icon of the upgrade link (scripts/wording-loader.js), so
// the outlined arrow comes first and must not get that icon's filled look.
const keepUpgradeArrowOutlined = {
  postcssPlugin: "keep-upgrade-arrow-outlined",
  Rule(rule) {
    if (rule.selector.endsWith(".ghostBtn svg:first-child")) {
      rule.walkDecls(/^(fill|stroke)$/, (decl) => decl.remove());
    }
  },
};

// The shared styles carry this plugin's names, see scripts/prefix-names.js.
const prefixStyles = {
  postcssPlugin: "prefix-styles",
  OnceExit(root) {
    root.walkRules((rule) => {
      rule.selector = prefixNames(rule.selector).replace(/(AdvertiseCard .*)\.badge\b/g, "$1.bpttb-badge");
    });
    root.walkDecls((decl) => {
      decl.prop = prefixNames(decl.prop);
      decl.value = prefixNames(decl.value);
    });
    root.walkAtRules("keyframes", (atRule) => {
      atRule.params = prefixNames(atRule.params);
    });
    // Animations of the parts that were left out above.
    const used = [];
    root.walkDecls(/^animation/, (decl) => used.push(decl.value));
    root.walkAtRules("keyframes", (atRule) => {
      if (atRule.params.startsWith("bpttbPl") || atRule.params.startsWith("bpttbBpl")) {
        if (!used.some((value) => value.includes(atRule.params))) atRule.remove();
      }
    });
  },
};

const withFontImportsDropped = (loader) => {
  if (typeof loader !== "object" || !loader.loader?.includes("postcss-loader")) {
    return loader;
  }
  const postcssOptions = loader.options?.postcssOptions || {};
  return {
    ...loader,
    options: {
      ...loader.options,
      postcssOptions: {
        ...postcssOptions,
        plugins: [...(postcssOptions.plugins || []), dropGoogleFontImports, dropProOnlyStyles, dropUnusedBplStyles, keepUpgradeArrowOutlined, prefixStyles],
      },
    },
  };
};

const rules = [
  ...defaultConfig.module.rules.map((rule) =>
    Array.isArray(rule.use) ? { ...rule, use: rule.use.map(withFontImportsDropped) } : rule,
  ),
  {
    test: /\.jsx?$/,
    exclude: /node_modules/,
    enforce: "pre",
    use: path.resolve(__dirname, "scripts/wording-loader.js"),
  },
];
// A style-only entry has no script, so its empty js file and asset file are left out.
const UNREAD_ASSETS = ["dashboard-post-css.js", "dashboard-post-css.asset.php"];

// wp.org wants every PHP file to stop direct access, the generated *.asset.php
// files too, so each one gets the ABSPATH check in front of its return.
class AssetPhpGuard {
  apply(compiler) {
    const { Compilation, sources } = compiler.webpack;
    compiler.hooks.thisCompilation.tap("AssetPhpGuard", (compilation) => {
      compilation.hooks.processAssets.tap(
        { name: "AssetPhpGuard", stage: Compilation.PROCESS_ASSETS_STAGE_REPORT },
        (assets) => {
          UNREAD_ASSETS.forEach((name) => assets[name] && compilation.deleteAsset(name));
          Object.keys(assets)
            .filter((name) => name.endsWith(".asset.php") && !UNREAD_ASSETS.includes(name))
            .forEach((name) => {
              const source = assets[name].source().toString();
              if (source.startsWith("<?php return")) {
                compilation.updateAsset(
                  name,
                  new sources.RawSource(source.replace("<?php ", "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ")),
                );
              }
            });
        },
      );
    });
  }
}

module.exports = {
	...defaultConfig,
	module: { ...defaultConfig.module, rules },
	// bpl-tools has its own immer copy; one copy is bundled, the plugin's.
	resolve: {
		...defaultConfig.resolve,
		alias: { ...defaultConfig.resolve?.alias, immer: path.resolve(__dirname, "node_modules/immer") },
	},
	externals: {
		react: 'React',
		'react-dom': 'ReactDOM',
	},
	entry: {
		...defaultConfig.entry(),
		'dashboard': './dashboard/admin.js',
		'dashboard-post-js': './dashboard/post.js',
		'dashboard-post-css': './dashboard/post.scss',
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		new AssetPhpGuard()
	],
	optimization: {
		// License comments stay in the scripts, so the build makes no *.LICENSE.txt files.
		minimizer: [
			new TerserPlugin({
				extractComments: false,
				terserOptions: { compress: { passes: 2 } },
			}),
		],
	},
};