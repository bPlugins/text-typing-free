export const prefix = 'ttbTextTyping';

export const pricingUrl =
  typeof ttbPricingUrl !== 'undefined'
    ? ttbPricingUrl
    : 'https://bplugins.com/products/text-typing/pricing/';

// Two theme names are common words that other styles may use, so their class gets the plugin prefix.
const PREFIXED_THEMES = { default: 'bpttb-default', terminal: 'bpttb-terminal' };
export const themeClass = (theme) => PREFIXED_THEMES[theme] || theme || '';
