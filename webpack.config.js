const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');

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
        plugins: [...(postcssOptions.plugins || []), dropGoogleFontImports],
      },
    },
  };
};

const rules = defaultConfig.module.rules.map((rule) =>
  Array.isArray(rule.use) ? { ...rule, use: rule.use.map(withFontImportsDropped) } : rule,
);
module.exports = {
	...defaultConfig,
	module: { ...defaultConfig.module, rules },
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
		new ESLintPlugin()
	],
	optimization: {}
};