import { names, prefix, themeClass } from '../../../utils/data';
import { decodeEntities } from '../../../utils/decodeEntities';
import { sanitizeTypedHtml } from '../../../utils/sanitizeTypedHtml';
import TypedLine from '../TypedLine';
import './themeStyles/terminal.css';

const CURSOR = { marginTop: '-2px', paddingLeft: '4px' };

const Terminal = ({ attributes, still }) => {
  const { prefixText, suffixText, terminal = {}, themes = {} } = attributes;

  return (
    <div className={`${prefix} ${themeClass(themes.theme)}`}>
      <div className={names('terminal-header')}>
        <span className={names('dot', 'red')}></span>
        <span className={names('dot', 'yellow')}></span>
        <span className={names('dot', 'green')}></span>
        <span className={names('title')}>{decodeEntities(terminal.headerText)}</span>
      </div>
      <div className={names('terminal-body')}>
        <span className={names('prefixText')} dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(prefixText) }} />
        <div className={names('typingContents')}>
          <TypedLine attributes={attributes} color="#00ff9c" cursorStyle={CURSOR} still={still} />
        </div>
        <span className={names('suffixText')} dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(suffixText) }} />
      </div>
    </div>
  );
};

export default Terminal;
