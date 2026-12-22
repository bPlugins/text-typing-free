export const prefix = 'ttbTextTyping';

export const pricingUrl =
  typeof ttbPricingUrl !== 'undefined'
    ? ttbPricingUrl
    : 'https://bplugins.com/products/text-typing/pricing/';

// The plugin styles these two by the prefixed name. The old name stays for users' own CSS.
const PREFIXED_THEMES = { default: 'bpttb-default default', terminal: 'bpttb-terminal terminal' };
export const themeClass = (theme) => PREFIXED_THEMES[theme] || theme || '';
