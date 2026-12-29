export const prefix = 'ttbTextTyping';

// Administrators get the Pricing tab of the plugin dashboard (set in index.php).
export const pricingUrl = window.bpttbPricingUrl || 'https://bplugins.com/products/text-typing/pricing/';

// A block saved without a known theme shows the Default theme.
const THEMES = ['default', 'terminal', 'starFlower', 'neonGrid', 'auroraGlow', 'cyberWave'];
export const knownTheme = (theme) => (THEMES.includes(theme) ? theme : 'default');

// Every class name gets the plugin's prefix. The old name stays beside it for users' own CSS.
export const names = (...list) => list.map((name) => `bpttb-${name} ${name}`).join(' ');
export const themeClass = (theme) => names(knownTheme(theme));
