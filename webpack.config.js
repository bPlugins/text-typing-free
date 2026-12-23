const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const path = require('path');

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

// bpl-tools' editor stylesheet has generic rules that would restyle other plugins and the
// core editor: the .mt10 / .gap0 style spacing classes, a full-width block rule, a dashicon
// rule and a rule on the core editor canvas. Here they are limited to this plugin's own panels
// and blocks, and the canvas rule is dropped (bpl-tools is untouched).
// Spacing helpers that no bpl-tools component or plugin file uses.
const UNUSED_UTILS = /^\.(?:gap(?:0|3|5|10|15|20|35)|mt(?:3|30|35)|mb(?:3|20|30|35)|ml(?:0|3|10|15|20|30|35)|mr(?:0|3|5|10|15|20|30|35))$/;
const OWN_PANELS = ":is(.block-editor-block-inspector, .components-popover, .components-modal__frame)";
const scopeBplToolsStyles = {
  postcssPlugin: "scope-bpl-tools-styles",
  Once(root, { result }) {
    const file = String(root.source?.input?.file || result.opts?.from || "");
    if (!/bpl-tools[\\/]Components[\\/]style\.scss/.test(file)) {
      return;
    }
    root.each((node) => {
      if (node.type !== "rule") {
        return;
      }
      const selectors = node.selectors.map((selector) => {
        if (selector === ".edit-post-visual-editor .editor-styles-wrapper") {
          return null;
        }
        if (UNUSED_UTILS.test(selector)) {
          return null;
        }
        if (/^\.(gap|mt|mb|ml|mr)\d+$/.test(selector)) {
          return OWN_PANELS + " " + selector;
        }
        if (/^(\.block-editor-block-list__block|\.wp-block)\[data-align=.?full.?\]$/.test(selector)) {
          return '.wp-block[data-type^="ttb/"][data-align=full]';
        }
        if (selector === ".components-button.has-icon .dashicon") {
          return OWN_PANELS + " " + selector;
        }
        return selector;
      }).filter(Boolean);
      if (!selectors.length) {
        node.remove();
        return;
      }
      node.selectors = Array.from(new Set(selectors));
    });
  },
};

// Pro badge, upgrade button and sale styles from bpl-tools have no markup in
// the free plugin, so they are left out of the CSS.
const PRO_ONLY = /\.planBadge\.isPro|\.bPlButton\.upgrade|\.onSale|\.(pricingSave|pricingCycle|fcSave|fcCycle)(?![\w-])/;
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
// popover, items panel, help tooltip, date picker, video modal, extra pricing and dashboard
// parts). None of these class names appear in the built scripts or in the PHP files.
const UNUSED_BPL =
  /\.(bPlAutoTab|bPlColorPopover|bPlCustomPopover\w*|bPlDashboardButtons|bPlDashboardContainer|bPlDashboardDemosGallery|bPlInspectorInfo|bPlMediaArea|bPlMediaPlaceholder|bPlNowEditing|bPlToolbar|bPlUrlInput|bPlVideoModal\w*|bplItemTitle|bplMediaAreaErrorMessage|closeModal|duplicateItem|fcPlanPro|flex[1-6]|helpTooltip|itemAction|mediaAreaContainer|mediaButton|mediaDelete|mediaImage|mediaPlusBtn\w+|pricingFeatureCheck|pricingLicenseBtn|pricingLicenseSwitcher|pricingMultiPlanFeatures|rateUs|removeItem|helpItem|planBadge\.isPro|css-[a-z0-9]+-\w+|bPlButton[^\s,]*\.(?:variant-(?:secondary|danger)|outline|white|size-(?:small|medium))|CalendarDay\w*|DayPickerNavigation\w*)(?![\w-])/;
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
    // The video modal animations have no markup in this plugin.
    keyframes: (atRule) => {
      if (/^bPlVideo(FadeIn|Pop)$/.test(atRule.params)) {
        atRule.remove();
      }
    },
    container: (atRule) => {
      if (atRule.params === "(max-width: 1350px)") {
        atRule.params = "(max-width: 920px)";
      }
    },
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
        plugins: [...(postcssOptions.plugins || []), dropGoogleFontImports, scopeBplToolsStyles, dropProOnlyStyles, dropUnusedBplStyles],
      },
    },
  };
};

const rules = [
  ...defaultConfig.module.rules.map((rule) =>
    Array.isArray(rule.use) ? { ...rule, use: rule.use.map(withFontImportsDropped) } : rule,
  ),
  {
    test: /bpl-tools[\\/]Admin[\\/](Pricing|FeatureCompare|DealPage)[\\/]index\.js$/,
    enforce: "pre",
    use: path.resolve(__dirname, "scripts/local-product-loader.js"),
  },
  {
    test: /bpl-tools[\\/].*\.jsx?$/,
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
	optimization: {}
};