import {
  mobileBreakpoint,
  tabBreakpoint,
} from "../../../../bpl-tools/utils/data";
import {
  getBackgroundCSS,
  getBorderCSS,
  getSpaceCSS,
  getTypoCSS,
  isValidCSS,
} from "../../../../bpl-tools/utils/getCSS";

import { prefix } from "../../utils/data";
import { sanitizeStyleTag } from '../../utils/sanitizeStyleTag';
import { cssSafeAttributes } from '../../utils/cssSafeAttributes';
import { cssSafeId } from '../../utils/cssSafeId';
import { isGoogleFontsOn } from '../../utils/googleFonts';

// Google Fonts load only after the site owner turns them on in the dashboard.
const googleFontLink = (typo) =>
  isGoogleFontsOn() ? getTypoCSS("", typo)?.googleFontLink || "" : "";

// The Terminal header reaches the edges of the box. It reads the printed padding,
// because CSS fills an empty side from the others. calc() needs a unit, also for 0.
const headerBleed = (padding) => {
  const sides = getSpaceCSS(padding).split(/\s+(?![^(]*\))/).filter(Boolean);
  const [t = "0", r = t, , l = r] = sides.map((value) => ("0" === value ? "0" : `calc(-1 * ${value})`));
  return `${t} ${r} 16px ${l}`;
};

const Style = ({ attributes: savedAttributes, id }) => {
  const {
    textAlign,
    background = {},
    padding,
    prefixTypo,
    prefixColor,
    typingContentsTypo,
    suffixTypo,
    suffixColor,
    animatedSize = {},
    color,
    terminalHeadingBg = {},
    terminalHeadingTextColor = "#ccc",
    terminalHeadTypo = {},
    isCustomBG = false,
    iconSize = {},
    border = {},
  } = cssSafeAttributes(savedAttributes);

  const textTypingSl = `#${cssSafeId(id)} .${prefix}`;

  const defaultThemeSl = `${textTypingSl}.bpttb-default`;
  const terminalThemeSl = `${textTypingSl}.bpttb-terminal`;
  const terminalHeaderSl = `${terminalThemeSl} .bpttb-terminal-header`;
  const terminalHeadTextSl = `${terminalHeaderSl} .bpttb-title`;
  const starFlowerThemeSl = `${textTypingSl}.bpttb-starFlower`;
  const starFlowInlineSl = `${starFlowerThemeSl} .bpttb-starFlower-inline`;

  const themeThreeSl = `${textTypingSl}.bpttb-neonGrid`;
  const themeThreeIconSl = `${themeThreeSl} .bpttb-neonGrid-icon`;

  const themeThreePrefixSl = `${themeThreeSl} .bpttb-neonGrid-prefix`;
  const themeThreeTypingSl = `${themeThreeSl} .bpttb-neonGrid-typing`;
  const themeThreeSuffixSl = `${themeThreeSl} .bpttb-neonGrid-suffix`;

  const themeFourSl = `${textTypingSl}.bpttb-auroraGlow`;
  const themeFourIconSl = `${themeFourSl} .bpttb-auroraGlow-icon`;
  const themeFourPrefixSl = `${themeFourSl} .bpttb-auroraGlow-prefix`;
  const themeFourTypingSl = `${themeFourSl} .bpttb-auroraGlow-typing`;
  const themeFourSuffixSl = `${themeFourSl} .bpttb-auroraGlow-suffix`;

  const themeFiveSl = `${textTypingSl}.bpttb-cyberWave`;
  const themeFiveFrameSl = `${themeFiveSl} .bpttb-cyberWave`;
  const themeFiveIconSl = `${themeFiveFrameSl} .bpttb-cyberWave-icon`;
  const themeFivePrefixSl = `${themeFiveFrameSl} .bpttb-cyberWave-prefix`;
  const themeFiveTypingSl = `${themeFiveFrameSl} .bpttb-cyberWave-typing`;
  const themeFiveSuffixSl = `${themeFiveFrameSl} .bpttb-cyberWave-suffix`;

  const bgStyle = isCustomBG
    ? getBackgroundCSS(background) // eta asbe "background: rgba(...)"
    : `background: repeating-linear-gradient(
      -45deg,
      #0a0a0f,
      #0a0a0f 20px,
      #141427 20px,
      #141427 40px
    )`;

  const bgStyle2 = isCustomBG
    ? getBackgroundCSS(background) // already "background: rgba(...)"
    : `background: radial-gradient(circle at 20% 30%, rgba(0, 255, 200, 0.15), transparent 70%),
										radial-gradient(circle at 80% 70%, rgba(200, 0, 255, 0.15), transparent 70%),
										#0a0a0f !important`;

  const checkBg = `background: repeating-linear-gradient(
												60deg,
												rgba(0, 255, 200, 0.08) 0,
												rgba(0, 255, 200, 0.08) 2px,
												transparent 2px,
												transparent 6px
											)`;

  const checkList = (background) => {
    // A transparent background shows no stripes.
    return background?.color == "#0000" ? "" : checkBg;
  };

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: sanitizeStyleTag(`
		${googleFontLink(prefixTypo)}
		${googleFontLink(typingContentsTypo)}
		${googleFontLink(suffixTypo)}
		${'terminal' === savedAttributes.themes?.theme ? googleFontLink(terminalHeadTypo) : ''}
		@keyframes bpttbCursorBlink { 0% { opacity: 1; } 50% { opacity: 0; } 100% { opacity: 1; } }

		${getTypoCSS(`${textTypingSl} .bpttb-prefixText`, prefixTypo)?.styles}
		${
      getTypoCSS(
        `${textTypingSl} .bpttb-typingContents, ${textTypingSl} .typed-cursor`,
        typingContentsTypo,
      )?.styles
    }
		${getTypoCSS(`${textTypingSl} .bpttb-suffixText`, suffixTypo)?.styles}
		${getTypoCSS(`${terminalHeadTextSl}`, terminalHeadTypo)?.styles}
		${getTypoCSS(`${starFlowInlineSl} .bpttb-textAnimate`, typingContentsTypo)?.styles}
		${getTypoCSS(`${themeThreePrefixSl}`, prefixTypo)?.styles}
		${getTypoCSS(`${themeThreeTypingSl}`, typingContentsTypo)?.styles}
		${getTypoCSS(`${themeThreeSuffixSl}`, suffixTypo)?.styles}
		${getTypoCSS(`${themeFourPrefixSl}`, prefixTypo)?.styles}
		${getTypoCSS(`${themeFourTypingSl}`, typingContentsTypo)?.styles}
		${getTypoCSS(`${themeFourSuffixSl}`, suffixTypo)?.styles}
		${getTypoCSS(`${themeFivePrefixSl}`, prefixTypo)?.styles}
		${getTypoCSS(`${themeFiveTypingSl}`, typingContentsTypo)?.styles}
		${getTypoCSS(`${themeFiveSuffixSl}`, suffixTypo)?.styles}


		${themeFiveSl} {
    		${bgStyle};
				text-align: ${textAlign};
  		}
		${themeFiveFrameSl}{
			${bgStyle};
			}
		${defaultThemeSl}{
			${getBackgroundCSS(background)};
			${isValidCSS("width", animatedSize?.width?.["desktop"])};
			text-align: ${textAlign};
			box-sizing: border-box;
			display: block;
			}
		${themeThreeSl}{
			${bgStyle2};
			${isValidCSS("width", animatedSize?.width?.["desktop"])}
			${getBorderCSS(border)};
			text-align: ${textAlign};
	}
			
	${themeThreeIconSl} img {
		${isValidCSS("width", iconSize?.width?.["desktop"])}
		}

		${textTypingSl}{
			${isValidCSS("padding", getSpaceCSS(padding))}
			${getBorderCSS(border)}
		}
		${textTypingSl} .bpttb-prefixText{
			${isValidCSS("color", prefixColor)}
			margin: 0;
		}
		${textTypingSl} .bpttb-suffixText{
			${isValidCSS("color", suffixColor)}
			margin: 0;
		}
		${terminalThemeSl}{
			${getBackgroundCSS(background)}
			${isValidCSS("padding", getSpaceCSS(padding))}
			${isValidCSS("width", animatedSize?.width?.["desktop"])}
			${getBorderCSS(border)}
			text-align: ${textAlign}
		}
		${terminalHeaderSl}{
			${getBackgroundCSS(terminalHeadingBg)}
			${isValidCSS("margin", headerBleed(padding))}
		}
		${terminalHeadTextSl}{
			${isValidCSS("color", terminalHeadingTextColor)}

		}
		${starFlowerThemeSl}{
			${isValidCSS("color", color)};
			${getBackgroundCSS(background)};
			${isValidCSS("padding", getSpaceCSS(padding))};
			${isValidCSS("width", animatedSize?.width?.["desktop"])};
			${isValidCSS("height", animatedSize?.height?.["desktop"])};
			${getBorderCSS(border)};
			justify-content: ${textAlign};
		}
		
		${themeThreePrefixSl}{
			${isValidCSS("color", prefixColor)}
		}
		${themeThreeSuffixSl}{
			${isValidCSS("color", suffixColor)}
		}
		
		${themeFourSl}{
			${getBackgroundCSS(background)}
			${isValidCSS("width", animatedSize?.width?.["desktop"])}
			${getBorderCSS(border)};
			text-align: ${textAlign};
		}

		${themeFourSl}::before{
			${checkList(background)}
		}

		${themeFourIconSl} img{
			${isValidCSS("width", iconSize?.width?.["desktop"])}
		}
		${themeFourPrefixSl}{
			${isValidCSS("color", prefixColor)}
		}
		${themeFourSuffixSl}{
			${isValidCSS("color", suffixColor)}
		}
		${themeFiveSl}{
			${isValidCSS("width", animatedSize?.width?.["desktop"])}
		}
		${themeFiveIconSl} img{
			${isValidCSS("width", iconSize?.width?.["desktop"])}
		}
		${themeFivePrefixSl}{
			${isValidCSS("color", prefixColor)}
		}
		${themeFiveSuffixSl}{
			${isValidCSS("color", suffixColor)}
		}

		${tabBreakpoint}{
			${defaultThemeSl}, ${themeThreeSl}{
				${isValidCSS("width", animatedSize?.width?.["tablet"])}
			}
			${terminalThemeSl}{
				${isValidCSS("width", animatedSize?.width?.["tablet"])}
			}
			${starFlowerThemeSl}{
				${isValidCSS("width", animatedSize?.width?.["tablet"])}
				${isValidCSS("height", animatedSize?.height?.["tablet"])}
      }
			${themeThreeIconSl} img{
				${isValidCSS("width", iconSize?.width?.["tablet"])}
			}
			${themeFourSl}{
				${isValidCSS("width", animatedSize?.width?.["tablet"])}
			}
			${themeFourIconSl} img{
				${isValidCSS("width", iconSize?.width?.["tablet"])}
			}
			${themeFiveSl}{
				${isValidCSS("width", animatedSize?.width?.["tablet"])}
			}
			${themeFiveIconSl} img{
				${isValidCSS("width", iconSize?.width?.["tablet"])}
			}
		}

		${mobileBreakpoint}{
			${defaultThemeSl}, ${themeThreeSl}{
				${isValidCSS("width", animatedSize?.width?.["mobile"])}
			}
			${terminalThemeSl}{
				${isValidCSS("width", animatedSize?.width?.["mobile"])}
			}
			${starFlowerThemeSl}{
				${isValidCSS("width", animatedSize?.width?.["mobile"])}
				${isValidCSS("height", animatedSize?.height?.["mobile"])}
				}
			${themeThreeIconSl} img{
				${isValidCSS("width", iconSize?.width?.["mobile"])}
			}
			${themeFourSl}{
				${isValidCSS("width", animatedSize?.width?.["mobile"])}
			}
			${themeFourIconSl} img{
				${isValidCSS("width", iconSize?.width?.["mobile"])}
			}
			${themeFiveSl}{
				${isValidCSS("width", animatedSize?.width?.["mobile"])}
			}
			${themeFiveIconSl} img{
				${isValidCSS("width", iconSize?.width?.["mobile"])}
			}
		}
		`).replace(/\s+/g, " "),
      }}
    />
  );
};
export default Style;
