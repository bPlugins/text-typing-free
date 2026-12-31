import { produce } from "immer";
import { treeIcon, rocketIcon, chartIcon, iconSrc } from "./defaultIcons";
import { knownTheme } from "./data";

// Texts and icons that come from the block or a preset. Anything else was written or
// picked by the user and stays when the theme changes.
const PRESET_PREFIXES = ["We create", "We create super"];
const PRESET_SUFFIXES = ["", "for your business", "for your business.", "four your business", "four your business."];
const PRESET_ICONS = [treeIcon, rocketIcon, chartIcon];
const isPreset = (list, text = "") => list.includes(String(text ?? "").trim());

// What each theme starts with. The color resets in the sidebar go back to these too.
export const THEME_DEFAULTS = {
  default: { prefixColor: "#333", suffixColor: "#333", backDelay: 500 },
  terminal: { prefixColor: "#F75270", suffixColor: "#0BA6DF", backDelay: 500 },
  starFlower: { prefixColor: "#fff", suffixColor: "#fff", backDelay: 1500 },
  neonGrid: { prefixColor: "#D93DC7", suffixColor: "#fff", backDelay: 1000 },
  auroraGlow: { prefixColor: "#2BC69C", suffixColor: "#fff", backDelay: 1000 },
  cyberWave: { prefixColor: "#1DCCA8", suffixColor: "#1DCCA8", backDelay: 1000 },
};

export const themeSwitch = (theme = "default", attributes) =>
  produce(attributes, (draft) => {
    const { prefixText, suffixText, iconList, prefixTypo } = attributes;
    draft["themes"] = { ...attributes.themes, theme };
    const { backDelay, ...colors } = THEME_DEFAULTS[theme];
    Object.assign(draft, colors);
    // A delay the user picked stays.
    if (attributes.backDelay === THEME_DEFAULTS[knownTheme(attributes.themes?.theme)].backDelay) draft["backDelay"] = backDelay;
    // Set by some presets only, so they must not carry over to the next theme.
    delete draft["prefixTypo"]["fontWeight"];
    delete draft["suffixTypo"]["textTransform"];

    switch (theme) {
      case "default":
        draft["prefixText"] = "We create";
        draft["suffixText"] = " ";
        draft["background"]["color"] = "transparent";
        draft["typingContentsTypo"]["fontSize"] = {
          desktop: "22px",
          tablet: "20px",
          mobile: "18px",
        };
        draft["padding"] = { vertical: "10px", horizontal: "15px" };
        draft["animatedSize"]["width"] = {
          desktop: "100%",
          tablet: "",
          mobile: "",
        };
        draft["animatedSize"]["height"] = {
          desktop: "200px",
          tablet: "",
          mobile: "",
        };
        draft["prefixTypo"]["fontSize"] = {
          desktop: "22px",
          tablet: "20px",
          mobile: "18px",
        };
        draft["border"] = {
          radius: "0px",
          width: "0px",
          style: "solid",
          color: "#000000",
        };
        draft["textAlign"] = "center";
        break;
      case "terminal":
        draft["prefixText"] = "We create super ";
        draft["suffixText"] = " for your business.";
        draft["background"]["color"] = "#fff";
        draft["typingContentsTypo"]["fontSize"] = {
          desktop: "20px",
          tablet: "18px",
          mobile: "16px",
        };
        draft["padding"] = { vertical: "10px", horizontal: "15px" };
        draft["animatedSize"]["width"] = {
          desktop: "100%",
          tablet: "",
          mobile: "",
        };
        draft["animatedSize"]["height"] = {
          desktop: "200px",
          tablet: "",
          mobile: "",
        };
        draft["prefixTypo"]["fontSize"] = {
          desktop: "22px",
          tablet: "20px",
          mobile: "18px",
        };
        draft["prefixTypo"]["fontWeight"] = 400;
        draft["border"] = {
          radius: "10px",
          width: "0px",
          style: "solid",
          color: "#000000",
        };
        draft["textAlign"] = "left";
        break;
      case "starFlower":
        draft["prefixText"] = "We create ";
        draft["suffixText"] = " ";
        draft["background"]["color"] = "#22292C";
        draft["typingContentsTypo"]["fontSize"] = {
          desktop: "30px",
          tablet: "25px",
          mobile: "20px",
        };
        draft["padding"] = { vertical: "10px", horizontal: "15px" };
        draft["animatedSize"]["width"] = {
          desktop: "100%",
          tablet: "",
          mobile: "",
        };
        draft["animatedSize"]["height"] = {
          desktop: "200px",
          tablet: "",
          mobile: "",
        };
        draft["prefixTypo"]["fontSize"] = {
          desktop: "22px",
          tablet: "20px",
          mobile: "18px",
        };
        draft["prefixTypo"]["fontWeight"] = 400;
        draft["border"] = {
          radius: "10px",
          width: "0px",
          style: "solid",
          color: "#000000",
        };
        draft["textAlign"] = "center";
        break;
      case "neonGrid":
        draft["prefixText"] = "We create super ";
        draft["suffixText"] = " ";
        draft["background"]["color"] = "transparent";
        draft["typingContentsTypo"]["fontSize"] = {
          desktop: "30px",
          tablet: "25px",
          mobile: "20px",
        };
        draft["padding"] = { vertical: "30px", horizontal: "15px" };
        draft["animatedSize"]["width"] = {
          desktop: "100%",
          tablet: "",
          mobile: "",
        };
        draft["animatedSize"]["height"] = {
          desktop: "160px",
          tablet: "",
          mobile: "",
        };
        draft["prefixTypo"]["fontSize"] = {
          desktop: "24px",
          tablet: "20px",
          mobile: "18px",
        };
        draft["prefixTypo"]["fontWeight"] = 600;
        draft["iconList"]["uploadIconUrl"] = treeIcon;
        draft["border"] = {
          radius: "10px",
          width: "0px",
          style: "solid",
          color: "#000000",
        };
        draft["textAlign"] = "center";
        break;
      case "auroraGlow":
        draft["prefixText"] = "We create super ";
        draft["suffixText"] = " for your business";
        draft["background"]["color"] =
          "linear-gradient(135deg, #0a0a0f 0%, #141427 100%)";
        draft["typingContentsTypo"]["fontSize"] = {
          desktop: "30px",
          tablet: "25px",
          mobile: "20px",
        };
        draft["padding"] = { vertical: "30px", horizontal: "15px" };
        draft["animatedSize"]["width"] = {
          desktop: "100%",
          tablet: "",
          mobile: "",
        };
        draft["animatedSize"]["height"] = {
          desktop: "auto",
          tablet: "",
          mobile: "",
        };
        draft["prefixTypo"]["fontSize"] = {
          desktop: "24px",
          tablet: "20px",
          mobile: "18px",
        };
        draft["prefixTypo"]["fontWeight"] = 600;
        draft["iconList"]["uploadIconUrl"] = rocketIcon;
        draft["border"] = {
          radius: "20px",
          width: "0px",
          style: "solid",
          color: "#000000",
        };
        draft["suffixTypo"]["textTransform"] = "capitalize";
        draft["textAlign"] = "left";
        break;
      case "cyberWave":
        draft["prefixText"] = "We create super ";
        draft["suffixText"] = " ";
        draft["background"]["color"] = "#0000";
        draft["typingContentsTypo"]["fontSize"] = {
          desktop: "30px",
          tablet: "25px",
          mobile: "20px",
        };
        draft["padding"] = { vertical: "30px", horizontal: "15px" };
        draft["animatedSize"]["width"] = {
          desktop: "100%",
          tablet: "",
          mobile: "",
        };
        draft["animatedSize"]["height"] = {
          desktop: "auto",
          tablet: "",
          mobile: "",
        };
        draft["prefixTypo"]["fontSize"] = {
          desktop: "24px",
          tablet: "20px",
          mobile: "18px",
        };
        draft["prefixTypo"]["fontWeight"] = 600;
        draft["iconList"]["uploadIconUrl"] = chartIcon;
        draft["border"] = {
          radius: "20px",
          width: "0px",
          style: "solid",
          color: "#000000",
        };
        draft["suffixTypo"]["textTransform"] = "capitalize";
        draft["textAlign"] = "center";
        break;
    }

    // No preset sets the suffix size, and the block default has no unit.
    if (Object.values(attributes.suffixTypo?.fontSize || {}).every((size) => typeof size === "number")) {
      draft["suffixTypo"]["fontSize"] = { ...draft["prefixTypo"]["fontSize"] };
    }

    // With an own prefix, an empty suffix is a choice too.
    const ownPrefix = !isPreset(PRESET_PREFIXES, prefixText);
    if (ownPrefix) draft["prefixText"] = prefixText;
    // fontVariant is saved only when the user picks a font or weight.
    if (prefixTypo?.fontVariant) draft["prefixTypo"]["fontWeight"] = prefixTypo.fontWeight;
    if (ownPrefix || !isPreset(PRESET_SUFFIXES, suffixText)) draft["suffixText"] = suffixText;
    if (iconList?.uploadIconUrl && !PRESET_ICONS.includes(iconSrc(iconList.uploadIconUrl))) {
      draft["iconList"]["uploadIconUrl"] = iconList.uploadIconUrl;
    }
  });
