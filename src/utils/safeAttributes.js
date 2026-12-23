// Saved block data can hold a value of the wrong type (an old import, a hand edit).
// The typing lines and the font settings are fixed here, so one bad value
// shows an empty line instead of stopping the whole block.
const TYPO_KEYS = ['prefixTypo', 'typingContentsTypo', 'suffixTypo', 'terminalHeadTypo'];
const STRING_TYPO_FIELDS = ['fontFamily', 'fontVariant'];

export const safeAttributes = (attributes = {}) => {
	const lines = Array.isArray(attributes.typingContents) ? attributes.typingContents : [];
	const safe = {
		...attributes,
		typingContents: lines
			.filter((line) => line && 'object' === typeof line)
			.map((line) => ({ ...line, text: 'string' === typeof line.text ? line.text : '' })),
	};

	if (!safe.typingContents.length) {
		safe.typingContents = [{ text: '', color: '' }];
	}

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
