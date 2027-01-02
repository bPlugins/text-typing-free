import { useEffect, useRef } from 'react';
import { names, prefix, themeClass } from '../../../utils/data';
import { decodeEntities } from '../../../utils/decodeEntities';
import { sanitizeTypedHtml } from '../../../utils/sanitizeTypedHtml';
import TypedLine from '../TypedLine';
import './themeStyles/terminal.css';

const CURSOR = { marginTop: '-2px', paddingLeft: '4px' };

// Padding in % comes from the width around the box, the header margin from the width inside it.
// So with % the header takes the padding the browser worked out. Other units are set in Style.js.
const useHeaderBleed = (padding) => {
  const ref = useRef(null);
  const pad = JSON.stringify(padding || {});

  useEffect(() => {
    const header = ref.current;
    const box = header?.parentElement;
    const view = box?.ownerDocument.defaultView;
    // Without ResizeObserver the CSS margin of Style.js stays.
    if (!pad.includes('%') || !view?.ResizeObserver) return undefined;

    // The new margin changes the box height, so it is set in the next frame, not while the observer reports.
    let frame = 0;
    const observer = new view.ResizeObserver(() => {
      view.cancelAnimationFrame(frame);
      frame = view.requestAnimationFrame(() => {
        const { paddingTop: t, paddingRight: r, paddingLeft: l } = view.getComputedStyle(box);
        header.style.margin = `-${t} -${r} 16px -${l}`;
      });
    });
    observer.observe(box);

    return () => {
      view.cancelAnimationFrame(frame);
      observer.disconnect();
      header.style.margin = '';
    };
  }, [pad]);

  return ref;
};

const Terminal = ({ attributes, still }) => {
  const { prefixText, suffixText, terminal = {}, themes = {}, padding } = attributes;
  const headerRef = useHeaderBleed(padding);

  return (
    <div className={`${prefix} ${themeClass(themes.theme)}`}>
      <div className={names('terminal-header')} ref={headerRef}>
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
