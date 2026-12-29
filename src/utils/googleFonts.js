import { setGoogleFonts } from "../../../bpl-tools/utils/googleFonts";

// Compared with true: an element with this id on the page would also be found on window.
export const isGoogleFontsOn = () => true === window.bpttbGoogleFonts;

// Google Fonts load only after an administrator turns them on in the dashboard
// Settings. bpl-tools keeps them off until told, so this runs before any
// typography CSS or Typography control renders.
export const syncGoogleFonts = () => {
  setGoogleFonts({ enabled: isGoogleFontsOn(), settingsUrl: window.bpttbGoogleFontsUrl || "" });
};
