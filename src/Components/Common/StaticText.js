import { prefix, themeClass } from '../../utils/data';
import { sanitizeTypedHtml } from '../../utils/sanitizeTypedHtml';

// Plain text version of the block, shown when the visitor prefers reduced motion.
const StaticText = ({ attributes }) => {
	const { prefixText, typingContents = [], suffixText, themes = {} } = attributes;
	const first = typingContents[0] || {};

	return <div className={`${prefix} ${themeClass(themes.theme)}`}>
		<span className="prefixText" dangerouslySetInnerHTML={{ __html: prefixText ? sanitizeTypedHtml(prefixText) + '&nbsp;' : '' }} />
		<span className="typingContents" style={{ color: first.color || undefined }} dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(first.text) }} />
		<span className="suffixText" dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(suffixText) }} />
	</div>;
};

export default StaticText;
