import { names, prefix, themeClass } from "../../../utils/data";
import { sanitizeTypedHtml } from "../../../utils/sanitizeTypedHtml";
import { iconSrc } from "../../../utils/defaultIcons";
import TypedLine from "../TypedLine";
import "./themeStyles/themeThree.css";

const ThemeThree = ({ attributes, still }) => {
  const { prefixText, suffixText, themes = {}, iconList = {}, isIcon = true } = attributes;
  const { uploadIconUrl } = iconList;

  return (
    <div className={`${prefix} ${themeClass(themes.theme)}`}>
      {isIcon && (
        <div className={names("neonGrid-icon")}>
          {uploadIconUrl && <img src={iconSrc(uploadIconUrl)} alt="" />}
        </div>
      )}
      {prefixText && (
        <div className={names("neonGrid-prefix")} dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(prefixText) }} />
      )}
      <div className={names("neonGrid-typing")}>
        <TypedLine attributes={attributes} color="#00ff9c" still={still} />
      </div>
      {suffixText && (
        <div className={names("neonGrid-suffix")} dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(suffixText) }} />
      )}
    </div>
  );
};

export default ThemeThree;
