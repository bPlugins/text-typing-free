import { __, sprintf } from "@wordpress/i18n";

import { themePresets } from "../src/utils/options";
import "./Demos.scss";

const demoSite = "https://bblockswp.com/demo";

const descriptions = {
  default: __("Clean typing animation for headings and paragraphs.", "text-typing"),
  terminal: __("Command line window with a header bar and a block cursor.", "text-typing"),
  starFlower: __("Dark panel with star shapes around the typing text.", "text-typing"),
  neonGrid: __("Glowing text over a dark grid, with an optional icon.", "text-typing"),
  auroraGlow: __("Soft gradient glow behind the text, with an optional icon.", "text-typing"),
  cyberWave: __("Synthwave look with cyber tones, with an optional icon.", "text-typing"),
};

// "neonGrid" lives at /typing-text-neon-grid/ on the demo site.
const demoUrl = (theme) =>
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

// Cards are plain links, so nothing is loaded from the demo site until one is clicked.
const Demos = () => (
  <div className="ttbDemos">
    <header>
      <div>
        <h1>{__("Demos", "text-typing")}</h1>
        <p>{__("Pick a theme to open its live demo in a new tab.", "text-typing")}</p>
      </div>
      <a className="allDemos" href={`${demoSite}/text-typing/`} target="_blank" rel="noopener noreferrer">
        {__("See all demos", "text-typing")}
      </a>
    </header>

    <div className="grid">
      {themePresets.map(({ value, label, preview }) => (
        <a key={value} className="demoCard" href={demoUrl(value)} target="_blank" rel="noopener noreferrer">
          <span className={`preview ${value}`} style={{ background: preview.bg, color: preview.color }} aria-hidden="true">
            {__("Typing text", "text-typing")}
          </span>
          <span className="body">
            <strong>{label}</strong>
            <span>{descriptions[value]}</span>
            <span className="open">
              {__("Open demo", "text-typing")}
              <span className="screen-reader-text">
                {/* translators: %s: Theme name. */}
                {sprintf(__("of the %s theme", "text-typing"), label)}
              </span>
            </span>
          </span>
        </a>
      ))}
    </div>

    <h2>{__("Pro block demos", "text-typing")}</h2>
    <p className="proNote">{__("These blocks come with the separate Text Typing Pro plugin.", "text-typing")}</p>
    <div className="proGrid">
      {proDemos.map(([slug, title]) => (
        <a key={slug} href={`${demoSite}/text-typing-block/?block=${slug}#${slug}`} target="_blank" rel="noopener noreferrer">
          {title}
        </a>
      ))}
    </div>
  </div>
);

export default Demos;
