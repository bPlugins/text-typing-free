import { knownTheme } from './data';

// Saved block data can hold a value of the wrong type (an old import, a hand edit).
// The typing lines and the font settings are fixed here, so one bad value
// shows an empty line instead of stopping the whole block.
const TYPO_KEYS = ['prefixTypo', 'typingContentsTypo', 'suffixTypo', 'terminalHeadTypo'];
const STRING_TYPO_FIELDS = ['fontFamily', 'fontVariant'];
// Same defaults as block.json, for a number field that was emptied.
const NUMBERS = { typeSpeed: 100, startDelay: 500, backSpeed: 75, backDelay: 500, fadeOutDelay: 500, loopCount: 0 };

export const safeAttributes = (attributes = {}) => {
	const lines = Array.isArray(attributes.typingContents) ? attributes.typingContents : [];
	const safe = {
		...attributes,
		themes: { ...attributes.themes, theme: knownTheme(attributes.themes?.theme) },
		typingContents: lines
			.filter((line) => line && 'object' === typeof line)
			.map((line) => ({ ...line, text: 'string' === typeof line.text ? line.text : '' })),
	};

	if (!safe.typingContents.length) {
		safe.typingContents = [{ text: '', color: '' }];
	}

	Object.entries(NUMBERS).forEach(([key, fallback]) => {
		const number = parseFloat(attributes[key]);
		safe[key] = number >= 0 ? number : fallback;
	});

	TYPO_KEYS.forEach((key) => {
		const typo = attributes[key];
		if (!typo || 'object' !== typeof typo || Array.isArray(typo)) {
			safe[key] = {};
			return;
		}
		safe[key] = { ...typo };
		STRING_TYPO_FIELDS.forEach((field) => {
			if (field in safe[key] && 'string' !== typeof safe[key][field]) {
				delete safe[key][field];
			}
		});
	});

	return safe;
};

export default safeAttributes;
