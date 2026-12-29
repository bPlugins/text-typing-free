import { names, prefix, themeClass } from "../../../utils/data";
import { sanitizeTypedHtml } from "../../../utils/sanitizeTypedHtml";
import { iconSrc } from "../../../utils/defaultIcons";
import TypedLine from "../TypedLine";
import "./themeStyles/themeFour.css";

const RAINBOW = {
  background: "linear-gradient(90deg, #ff00ff, #00ffff, #00ff6a, #ffae00)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  animation: "bpttbGradientMove 3s linear infinite",
};

const ThemeFour = ({ attributes, still }) => {
  const { prefixText, suffixText, themes = {}, iconList = {}, isIcon = true, isRandomColor = true } = attributes;
  const { uploadIconUrl } = iconList;

  return (
    <div className={`${prefix} ${themeClass(themes.theme)}`}>
      <div className={names("auroraGlow-frame")}>
        {isIcon && (
          <div className={names("auroraGlow-icon")}>
            {uploadIconUrl && <img src={iconSrc(uploadIconUrl)} alt="" />}
          </div>
        )}
        {prefixText && (
          <div className={names("auroraGlow-prefix")} dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(prefixText) }} />
        )}
        <div className={names("auroraGlow-typing")} style={isRandomColor ? RAINBOW : {}}>
          <TypedLine attributes={attributes} color={isRandomColor ? undefined : "#00ff9c"} still={still} />
        </div>
        {suffixText && (
          <div className={names("auroraGlow-suffix")} dangerouslySetInnerHTML={{ __html: sanitizeTypedHtml(suffixText) }} />
        )}
      </div>
    </div>
  );
};

export default ThemeFour;
