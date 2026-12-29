import { names, prefix, themeClass } from "../../../utils/data";
import { sanitizeTypedHtml } from "../../../utils/sanitizeTypedHtml";
import { iconSrc } from "../../../utils/defaultIcons";
import TypedLine from "../TypedLine";
import "./themeStyles/themeFive.css";

const ThemeFive = ({ attributes, still }) => {
  const { prefixText, suffixText, themes = {}, iconList = {}, isIcon = true } = attributes;
  const { uploadIconUrl } = iconList;

  return (
    <div className={`${prefix} ${themeClass(themes.theme)}`}>
      <div className={names("cyberWave")}>
        {isIcon && uploadIconUrl && (
          <div className={names("cyberWave-icon")}>
            <img src={iconSrc(uploadIconUrl)} alt="" />
          </div>
        )}
        {prefixText && (
          <div className={names("cyberWave-prefix")} dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(prefixText) }} />
        )}
        <div className={names("cyberWave-typing")}>
          <TypedLine attributes={attributes} color="#00ff9c" still={still} />
        </div>
        {suffixText && (
          <div className={names("cyberWave-suffix")} dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(suffixText) }} />
        )}
      </div>
    </div>
  );
};

export default ThemeFive;
