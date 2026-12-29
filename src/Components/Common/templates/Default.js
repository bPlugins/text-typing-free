import { names, prefix, themeClass } from '../../../utils/data';
import { sanitizeTypedHtml } from '../../../utils/sanitizeTypedHtml';
import TypedLine from '../TypedLine';

const OPTIONS = { smartBackspace: false };

const Default = ({ attributes, still }) => {
  const { prefixText, suffixText, themes = {} } = attributes;
  // The cursor stands between the typing line and the suffix; without it they would touch.
  const gap = still && suffixText?.trim() ? '&nbsp;' : '';

  return <div className={`${prefix} ${themeClass(themes.theme)}`}>
    <span className={names('prefixText')} dangerouslySetInnerHTML={{ __html: prefixText ? sanitizeTypedHtml(prefixText) + '&nbsp;' : '' }} />
    <TypedLine className={names('typingContents')} attributes={attributes} color="#333" options={OPTIONS} still={still} />
    <span className={names('suffixText')} dangerouslySetInnerHTML={{ __html: gap + sanitizeTypedHtml(suffixText) }} />
  </div>;
};

export default Default;
