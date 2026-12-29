import { knownTheme } from './data';

// Saved block data can hold a value of the wrong type (an old import, a hand edit).
// It is repaired here, so one bad value cannot stop the whole block. A value that is
// fine keeps its reference: a new one would restart the animation in the editor.
const TYPO_KEYS = ['prefixTypo', 'typingContentsTypo', 'suffixTypo', 'terminalHeadTypo'];
const OBJECT_KEYS = ['terminal', 'background', 'terminalHeadingBg', 'iconList', 'animatedSize', 'iconSize', 'border'];
const TEXT_KEYS = ['prefixText', 'suffixText', 'cursorChar'];
// Same defaults as block.json, for a number field that was emptied.
const NUMBERS = { typeSpeed: 100, startDelay: 500, backSpeed: 75, backDelay: 500, fadeOutDelay: 500, loopCount: 0 };

const isObject = (value) => !!value && 'object' === typeof value && !Array.isArray(value);
const isText = (value) => 'string' === typeof value;
// Settings inside an object are texts, numbers, switches or an object per device or side.
const isSetting = (value) => null === value || 'object' !== typeof value || isObject(value);

const without = (object, isBad) => {
	const kept = Object.entries(object).filter(([key, value]) => !isBad(key, value));
	return kept.length === Object.keys(object).length ? object : Object.fromEntries(kept);
};

const isBadTypo = (key, value) =>
	('fontFamily' === key && !isText(value)) ||
	// 400 is the library's own default for this one.
	('fontVariant' === key && !isText(value) && 400 !== value) ||
	!isSetting(value);

const isBadSetting = (key, value) =>
	!isSetting(value) || (['side', 'uploadIconUrl', 'headerText'].includes(key) && !isText(value));

const safeLine = (line) => {
	if (!isObject(line)) return null;
	return isText(line.text) ? line : { ...line, text: '' };
};

const safeLines = (saved) => {
	const lines = (Array.isArray(saved) ? saved : []).map(safeLine).filter(Boolean);
	if (!lines.length) return [{ text: '', color: '' }];
	return lines.length === saved.length && lines.every((line, index) => line === saved[index]) ? saved : lines;
};

export const safeAttributes = (saved) => {
	const attributes = isObject(saved) ? saved : {};
	const safe = { ...attributes, typingContents: safeLines(attributes.typingContents) };

	const themes = isObject(attributes.themes) ? attributes.themes : {};
	const theme = knownTheme(themes.theme);
	safe.themes = theme === themes.theme ? themes : { ...themes, theme };

	Object.entries(NUMBERS).forEach(([key, fallback]) => {
		const number = parseFloat(attributes[key]);
		safe[key] = number >= 0 ? number : fallback;
	});

	TEXT_KEYS.forEach((key) => {
		if (key in attributes && !isText(attributes[key])) safe[key] = '';
	});

	TYPO_KEYS.forEach((key) => {
		safe[key] = isObject(attributes[key]) ? without(attributes[key], isBadTypo) : {};
	});

	OBJECT_KEYS.forEach((key) => {
		if (key in attributes) {
			safe[key] = isObject(attributes[key]) ? without(attributes[key], isBadSetting) : {};
		}
	});

	return safe;
};

export default safeAttributes;
