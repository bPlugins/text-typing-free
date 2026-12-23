import { __ } from "@wordpress/i18n";

import SharedDemos from "../../bpl-tools/Admin/Demos";
import { themePresets } from "../src/utils/options";
import "./Demos.scss";

const demoSite = "https://bblockswp.com/demo";

// "neonGrid" lives at /typing-text-neon-grid/ on the demo site.
const themeUrl = (theme) =>
  `${demoSite}/typing-text-${theme.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}/`;

// Blocks of the Pro plugin, each shown alone on the shared demo page.
const proDemos = [
  ["animated-headline", __("Animated Headline", "text-typing")],
  ["rotating-words", __("Rotating Words", "text-typing")],
  ["number-counter", __("Number Counter", "text-typing")],
  ["text-marquee", __("Text Marquee", "text-typing")],
  ["circular-text", __("Circular Text", "text-typing")],
  ["outline-text", __("Outline Text", "text-typing")],
  ["text-mask", __("Text Mask", "text-typing")],
  ["tilt-text", __("3D Tilt Text", "text-typing")],
  ["wavy-text", __("Wavy Text", "text-typing")],
  ["gradient-text", __("Gradient Text", "text-typing")],
  ["neon-text", __("Neon Text", "text-typing")],
  ["glitch-text", __("Glitch Text", "text-typing")],
  ["sticker-text", __("Sticker Text", "text-typing")],
  ["flip-text", __("Split-Flap Text", "text-typing")],
  ["scramble-text", __("Scramble Text", "text-typing")],
  ["reflection-text", __("Reflection Text", "text-typing")],
  ["long-shadow-text", __("Long Shadow Text", "text-typing")],
  ["tracking-text", __("Tracking-In Text", "text-typing")],
  ["shine-text", __("Shine Text", "text-typing")],
  ["arc-text", __("Curved Text", "text-typing")],
  ["vertical-text", __("Vertical Text", "text-typing")],
  ["rainbow-text", __("Rainbow Text", "text-typing")],
  ["split-text", __("Split Text", "text-typing")],
];

const icon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3 5h12v3h-4.5v11h-3V8H3zm11 6h7v2.5h-2.2V19h-2.6v-5.5H14z" />
  </svg>
);

// Each theme card icon takes the colors of its theme.
const themeColors = themePresets
  .map(({ value, preview }) => `.bpttbDemos .card[href="${themeUrl(value)}"] .cardIcon{background:${preview.bg};color:${preview.color}}`)
  .join("");

const demoInfo = {
  demos: [
    {
      icon,
      title: __("Themes", "text-typing"),
      children: themePresets.map(({ value, label }) => ({ title: label, url: themeUrl(value) })),
    },
    {
      icon,
      title: __("Pro Blocks", "text-typing"),
      children: proDemos.map(([slug, title]) => ({
        title,
        url: `${demoSite}/text-typing-block/?block=${slug}#${slug}`,
      })),
    },
  ],
};

const Demos = (props) => (
  <div className="bpttbDemos">
    <style>{themeColors}</style>
    <SharedDemos {...props} demoInfo={demoInfo} />
  </div>
);

export default Demos;
