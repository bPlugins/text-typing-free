import { produce } from "immer";
import { treeIcon, rocketIcon, chartIcon, iconSrc } from "./defaultIcons";

// Texts and icons that come from the block or a preset. Anything else was written or
// picked by the user and stays when the theme changes.
const PRESET_PREFIXES = ["We create", "We create super"];
const PRESET_SUFFIXES = ["", "for your business", "for your business.", "four your business", "four your business."];
const PRESET_ICONS = [treeIcon, rocketIcon, chartIcon];
const isPreset = (list, text = "") => list.includes(String(text ?? "").trim());

export const themeSwitch = (theme = "default", attributes) =>
  produce(attributes, (draft) => {
    const { prefixText, suffixText, iconList } = attributes;
    draft["themes"] = { ...attributes.themes, theme };
    // Set by some presets only, so they must not carry over to the next theme.
    delete draft["prefixTypo"]["fontWeight"];
    delete draft["suffixTypo"]["textTransform"];

    switch (theme) {
      case "default":
        draft["prefixColor"] = "#333";
        draft["suffixColor"] = "#333";
        draft["prefixText"] = "We create";
        draft["suffixText"] = " ";
        draft["backDelay"] = 500;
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
        draft["prefixColor"] = "#F75270";
        draft["suffixColor"] = "#0BA6DF";
        draft["prefixText"] = "We create super ";
        draft["suffixText"] = " for your business.";
        draft["backDelay"] = 500;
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
        draft["prefixColor"] = "#fff";
        draft["suffixColor"] = "#fff";
        draft["prefixText"] = "We create ";
        draft["suffixText"] = " ";
        draft["backDelay"] = 1500;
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
        draft["prefixColor"] = "#D93DC7";
        draft["suffixColor"] = "#fff";
        draft["prefixText"] = "We create super ";
        draft["suffixText"] = " ";
        draft["backDelay"] = 1000;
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
        draft["prefixColor"] = "#2BC69C";
        draft["suffixColor"] = "#fff";
        draft["prefixText"] = "We create super ";
        draft["suffixText"] = " for your business";
        draft["backDelay"] = 1000;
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
        draft["prefixColor"] = "#1DCCA8";
        draft["suffixColor"] = "#1DCCA8";
        draft["prefixText"] = "We create super ";
        draft["suffixText"] = " ";
        draft["backDelay"] = 1000;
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
    if (ownPrefix || !isPreset(PRESET_SUFFIXES, suffixText)) draft["suffixText"] = suffixText;
    if (iconList?.uploadIconUrl && !PRESET_ICONS.includes(iconSrc(iconList.uploadIconUrl))) {
      draft["iconList"]["uploadIconUrl"] = iconList.uploadIconUrl;
    }
  });
