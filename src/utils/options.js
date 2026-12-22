import { __ } from '@wordpress/i18n';

export const generalStyleTabs = [
	{ name: 'general', title: __('General', 'text-typing') },
	{ name: 'style', title: __('Style', 'text-typing') }
];


// `preview` mirrors each theme's real background + typing color so the picker
// shows a representative swatch instead of a generic placeholder.
export const themePresets = [
	{
		label: __("Default", "text-typing"),
		value: "default",
		preview: { bg: '#f4f6fb', color: '#146ef5' },
	},
	{
		label: __("Terminal", "text-typing"),
		value: "terminal",
		preview: { bg: '#2B2B3C', color: '#0BA6DF' },
	},
	{
		label: __("Star Flower", "text-typing"),
		value: "starFlower",
		preview: { bg: '#22292C', color: '#ffffff' },
	},
	{
		label: __("Neon Grid", "text-typing"),
		value: "neonGrid",
		preview: { bg: '#0a0a0f', color: '#D93DC7' },
	},
	{
		label: __("Aurora Glow", "text-typing"),
		value: "auroraGlow",
		preview: { bg: 'linear-gradient(135deg, #0a0a0f 0%, #141427 100%)', color: '#2BC69C' },
	},
	{
		label: __("Cyber Wave", "text-typing"),
		value: "cyberWave",
		preview: { bg: '#0b0f17', color: '#1DCCA8' },
	}
];
