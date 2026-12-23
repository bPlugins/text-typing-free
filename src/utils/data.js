export const prefix = 'ttbTextTyping';

// Administrators get the Pricing tab of the plugin dashboard (set in index.php).
export const pricingUrl = window.bpttbPricingUrl || 'https://bplugins.com/products/text-typing/pricing/';

// The plugin styles these two by the prefixed name. The old name stays for users' own CSS.
const PREFIXED_THEMES = { default: 'bpttb-default default', terminal: 'bpttb-terminal terminal' };
export const themeClass = (theme) => PREFIXED_THEMES[theme] || theme || '';
