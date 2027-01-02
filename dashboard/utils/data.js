import { __ } from '@wordpress/i18n';
import { sanitizeTypedHtml } from "../../src/utils/sanitizeTypedHtml";
import { textTypingBanner } from "../assets/banner";

const slug = "text-typing";

// The step texts are printed as HTML, so a translation can bring these tags and nothing else.
const STEP_TAGS = new Set(["STRONG", "CODE", "BR"]);
const stepHtml = (text) => sanitizeTypedHtml(text, STEP_TAGS);

export const dashboardInfo = (info) => {
  const {
    version,
    adminUrl,
    logo = "",
    uninstallNonce,
    deleteDataOnUninstall,
    googleFonts,
    googleFontsNonce,
  } = info;

  return {
    name: "Text Typing",
    displayName:
      "Text Typing - Add Animated Typing Effects to Headings or Text",
    description:
      __("Text Typing is a powerful and easy-to-use WordPress block that lets you create realistic typing text animations without any coding. Perfect for hero sections, banners, headlines, and call-to-action areas, it helps you highlight key messages in an engaging and modern way.", "text-typing"),
    slug,
    version,
    adminUrl,
    uninstallNonce,
    deleteDataOnUninstall,
    googleFonts,
    googleFontsNonce,
    displayOurPlugins: false,
    showUpgrade: true,
    freemius: {
      product_id: 20170,
      plan_id: 33453,
      public_key: "pk_b0a805a4574f7a1db93e8859282de",
    },
    media: {
      logo,
      thumbnail: textTypingBanner,
      // video: 'https://youtu.be/n3B4SpbDS30',
      // isYoutube: true
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      landing: "https://bblockswp.com/demo/text-typing/", // the "View Demos" button
      docs: `https://bplugins.com/docs/typing-text-block/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`,
    },
    startButton: {
      label: __("Start Now", "text-typing"),
      url: `${adminUrl}post-new.php?post_type=text-typing`,
    },
  };
};

export const welcomeInfo = (adminUrl = "") => ({
  // Hero card keyword chips (rendered by the canonical Welcome/Overview).
  keywordsLabel: __("Themes", "text-typing"),
  keywords: [
    __("Default", "text-typing"),
    __("Terminal", "text-typing"),
    __("Star Flower", "text-typing"),
    __("Neon Grid", "text-typing"),
    __("Aurora Glow", "text-typing"),
    __("Cyber Wave", "text-typing"),
  ],

  // Tabbed getting-started guide shown beside the hero card.
  gettingStarted: {
    tabs: [
      {
        key: "block-editor",
        label: __("Block Editor", "text-typing"),
        steps: [
          {
            num: 1,
            title: __("Open the Editor", "text-typing"),
            body: stepHtml(__("Edit any post or page, or create a new one.", "text-typing")),
            link: { url: `${adminUrl}post-new.php`, label: __("New Post", "text-typing") },
          },
          {
            num: 2,
            title: __("Insert the Text Typing Block", "text-typing"),
            body: stepHtml(__("Click the <strong>+</strong> inserter and search <strong>Text Typing</strong>, then drop it into your content.", "text-typing")),
          },
          {
            num: 3,
            title: __("Add Your Phrases", "text-typing"),
            body: stepHtml(__("Type the words or sentences you want animated. Add a <strong>prefix/suffix</strong> or multiple lines to cycle through.", "text-typing")),
          },
          {
            num: 4,
            title: __("Style & Publish", "text-typing"),
            body: stepHtml(__("Pick a theme, tune cursor, speed, colors, and loop in the sidebar, then <strong>Publish</strong>.", "text-typing")),
          },
        ],
      },
      {
        key: "shortcode",
        label: __("Shortcode", "text-typing"),
        steps: [
          {
            num: 1,
            title: __("Create a Typing Text", "text-typing"),
            body: stepHtml(__("Go to <strong>Text Typing, Add New ShortCode</strong> and build your animation.", "text-typing")),
            link: {
              url: `${adminUrl}post-new.php?post_type=text-typing`,
              label: __("Add New", "text-typing"),
            },
          },
          {
            num: 2,
            title: __("Copy the Shortcode", "text-typing"),
            body: stepHtml(__('From the <strong>ShortCode Generator</strong> list, copy the <code>[text-typing id="123"]</code> shortcode.', "text-typing")),
            link: {
              url: `${adminUrl}edit.php?post_type=text-typing`,
              label: __("ShortCode Generator", "text-typing"),
            },
          },
          {
            num: 3,
            title: __("Paste Anywhere", "text-typing"),
            body: stepHtml(__("Drop the shortcode into any post, page, widget, or template that accepts shortcodes.", "text-typing")),
          },
          {
            num: 4,
            title: __("Reuse & Update", "text-typing"),
            body: stepHtml(__("Edit the source once and every place that uses the shortcode updates automatically.", "text-typing")),
          },
        ],
      },
      {
        key: "elementor",
        label: __("Elementor", "text-typing"),
        steps: [
          {
            num: 1,
            title: __("Create a Typing Text", "text-typing"),
            body: stepHtml(__("Go to <strong>Text Typing, Add New ShortCode</strong> to build and save your animation, then copy its shortcode.", "text-typing")),
            link: {
              url: `${adminUrl}post-new.php?post_type=text-typing`,
              label: __("Add New", "text-typing"),
            },
          },
          {
            num: 2,
            title: __("Edit with Elementor", "text-typing"),
            body: stepHtml(__("Open any post or page in the <strong>Elementor</strong> editor.", "text-typing")),
          },
          {
            num: 3,
            title: __("Add Shortcode Widget", "text-typing"),
            body: stepHtml(__("Search for the <strong>Shortcode</strong> widget in the Elementor elements panel and drag it into your layout.", "text-typing")),
          },
          {
            num: 4,
            title: __("Paste Shortcode", "text-typing"),
            body: stepHtml(__('Paste your shortcode (e.g. <code>[text-typing id="123"]</code>) into the widget input field and save your changes.', "text-typing")),
          },
        ],
      },
      {
        key: "php",
        label: __("PHP", "text-typing"),
        steps: [
          {
            num: 1,
            title: __("Get the ID", "text-typing"),
            body: stepHtml(__("Go to <strong>Text Typing, ShortCode Generator</strong> and note the <strong>ID</strong> of the typing text you want to embed.", "text-typing")),
            link: {
              url: `${adminUrl}edit.php?post_type=text-typing`,
              label: __("ShortCode Generator", "text-typing"),
            },
          },
          {
            num: 2,
            title: __("Copy PHP Function", "text-typing"),
            body: stepHtml(__("Use the WordPress <code>do_shortcode</code> function: <br><code>&lt;?php echo do_shortcode('[text-typing id=\"YOUR_ID\"]'); ?&gt;</code>", "text-typing")),
          },
          {
            num: 3,
            title: __("Insert in Template", "text-typing"),
            body: stepHtml(__("Open your theme or template files (e.g. <code>single.php</code>, <code>page.php</code>) in an editor.", "text-typing")),
          },
          {
            num: 4,
            title: __("Replace ID & Save", "text-typing"),
            body: stepHtml(__("Paste the code into your PHP file and replace <code>YOUR_ID</code> with the actual ID of your typing text.", "text-typing")),
          },
        ],
      },
    ],
  },

  // Release notes, Changelog renders a colored badge from `type`.
  changelogs: [
    {
      version: "2.2.8",
      type: "fix",
      list: [
        "<strong>Security:</strong> Typing block markup written by hand can no longer change the style of other typing blocks on the page.",
        "<strong>Fix:</strong> Terminal: the header reaches the edges of the box with padding in px, em, rem or %, also when a padding field is empty. Before, it left a gap or stuck out above the box.",
        "<strong>Fix:</strong> Terminal: the dots keep their distance from the title on right-to-left pages.",
        "<strong>Fix:</strong> Cyber Wave: the Icon Size setting now changes the height of the icon too, not only its width. A square icon no longer has extra space below it.",
        "<strong>Fix:</strong> A click on the theme button that is already active no longer resets your own design.",
        "<strong>Fix:</strong> A typing line that starts with a formatting tag, such as &lt;b&gt;, or with the same words as the line before, gets its own color.",
        "<strong>Fix:</strong> An icon address with &quot;&amp;&quot; in it loads.",
        "<strong>Fix:</strong> The theme buttons in the toolbar keep the keyboard focus after Enter.",
        "<strong>Fix:</strong> With Shuffle and Fade Out both on, each new round keeps the shuffled order and every line shows in its own color. Before, a round always started with the first line, in the color of another line.",
        "<strong>Fix:</strong> Square brackets in your text also show as typed when a theme or page builder runs the shortcodes of a page twice (WordPress 7.1 and newer).",
      ],
    },
    {
      version: "2.2.7",
      type: "update",
      list: [
        "<strong>Security:</strong> Text typed into block markup can no longer add its own CSS to the page.",
        "<strong>Security:</strong> Block style settings are checked before they are written into the page style, so a value that is not a plain color, size or font cannot break out of its rule or remove the rules after it.",
        "<strong>Security:</strong> A typing text item can be read over the REST API only by users who can write posts.",
        "<strong>New:</strong> With reduced motion turned on in the visitor's device, the block shows its first line without the typing animation, in the chosen theme.",
        "<strong>Fix:</strong> The text shows even when JavaScript is off or fails, and one broken block no longer stops the others.",
        "<strong>Fix:</strong> The animation starts when a speed plugin loads the scripts late.",
        "<strong>Fix:</strong> Changing the theme keeps your own prefix text, suffix text, icon, back delay and prefix font weight.",
        "<strong>Fix:</strong> Turning Fade Out off, or changing another typing setting while a line fades out, no longer hides the text or mixes two lines in the editor.",
        "<strong>Fix:</strong> The Weight dropdown shows the weight in use instead of 100, and Default when none is set.",
        "<strong>Fix:</strong> Resetting the prefix or suffix color goes back to the color of the chosen theme.",
        "<strong>Fix:</strong> Star Flower: an empty line no longer stops the animation, every line is typed when Loop is off, and emoji and joined letters stay whole.",
        "<strong>Fix:</strong> The block works in the Widgets editor, and the theme picker sits in a proper toolbar group.",
        "<strong>Fix:</strong> A block without a known theme shows the Default theme instead of nothing.",
        "<strong>Fix:</strong> An emptied number field goes back to its default value.",
        "<strong>Fix:</strong> A block saved with a wrong value type no longer stops the block from loading.",
        "<strong>Fix:</strong> A background image address with &quot;&amp;&quot; in it loads.",
        "<strong>Fix:</strong> Choosing a theme writes font sizes with their unit, so the new sizes take effect. Blocks you already saved keep their look.",
        "<strong>Fix:</strong> Square brackets in your text show as typed instead of running as a shortcode.",
        "<strong>Fix:</strong> The shortcode prints the typing blocks of its item only.",
        "<strong>Fix:</strong> Two blocks with the same id are styled and animated separately.",
        "<strong>Fix:</strong> The theme cards in the toolbar can be used with the keyboard.",
        "<strong>Fix:</strong> The plugin works again after the Pro plugin folder is deleted by hand.",
        "<strong>Fix:</strong> A second copy of the plugin in another folder no longer stops the site.",
        "<strong>Fix:</strong> Star Flower: a long line wraps on small screens instead of running out of the block.",
        "<strong>Fix:</strong> The Google font chosen for the Terminal heading loads when Google Fonts are on.",
        "<strong>Fix:</strong> The account details saved by the small opt-in of 2.2.5, 2.2.6 and the versions up to 2.1.0 are removed when no other plugin uses them.",
        "<strong>Fix:</strong> A formatting tag left open in a typing text, such as &lt;b&gt;, no longer changes the text after the block.",
        "<strong>Fix:</strong> Deleting several plugins at once, or two copies of this plugin, no longer ends in an error or leaves data behind that you chose to delete.",
        "<strong>Fix:</strong> The width set for tablet and mobile works in the Default and Neon Grid themes.",
        "<strong>Fix:</strong> Theme styles apply only inside the typing block, so they cannot change other parts of the page.",
        "<strong>Fix:</strong> Typing Text Color shows only in Star Flower, the one theme it applies to.",
        "<strong>Fix:</strong> A theme preset no longer writes &quot;four your business&quot; into the suffix text.",
        "<strong>Fix:</strong> The icon address accepts only web addresses, relative paths and image data. The theme icons ship with the plugin.",
        "<strong>Fix:</strong> The shortcode generator no longer adds public page addresses for its posts.",
        "<strong>Fix:</strong> The shortcode in the list can be copied with the keyboard.",
        "<strong>Fix:</strong> On a multisite network, the Pro plugin on one site no longer turns this plugin off on the other sites.",
        "<strong>Fix:</strong> Deleting the plugin with data removal on also removes trashed posts, and on a multisite network it cleans every site that has the setting on.",
        "<strong>Fix:</strong> The Delete data on uninstall switch returns a proper error when the security check fails.",
        "<strong>Fix:</strong> The Help link in the editor opens the documentation for this block.",
        "<strong>Tweak:</strong> Google Fonts are off until you turn them on in the dashboard Settings page.",
        "<strong>Tweak:</strong> Shuffle, Fade Out and Cursor controls show in every theme that uses them.",
        "<strong>Tweak:</strong> Removed the bundled Freemius SDK and its opt-in screen, the offers page and the sale notice.",
        "<strong>Tweak:</strong> Removed the Blocks dashboard page, which had nothing to switch off.",
        "<strong>Tweak:</strong> Settings, scripts, styles and class names use the plugin's own prefix. Old settings are copied once, and custom CSS for the older class names works as before. New sites get only the prefixed class names.",
        "<strong>Tweak:</strong> The Demos page has a card for every theme and Pro block demo, plus search and filter.",
        "<strong>Tweak:</strong> The Feature Comparison lists colors, gradients and background image as free, and names only the features Pro adds.",
        "<strong>Tweak:</strong> The block category is added at the end of the inserter list instead of the top.",
        "<strong>Tweak:</strong> More editor, menu and dashboard texts can be translated.",
        "<strong>Tweak:</strong> The dashboard menu stays in one row on laptop screens.",
        "<strong>Tweak:</strong> Updated typed.js to 3.0.0, React Router to 7.18.8 and Immer to 11.2.26. Removed unused styles and code.",
      ],
    },
    {
      version: "2.2.6",
      type: "update",
      list: [
        "<strong>Tweak:</strong> Added an offers page to the plugin menu.",
      ],
    },
    {
      version: "2.2.5",
      type: "fix",
      list: [
        "<strong>Fix:</strong> Plugins screen: the free plugin's action links no longer appear on the Pro plugin's row.",
      ],
    },
    {
      version: "2.2.3",
      type: "fix",
      list: [
        "<strong>Fix:</strong> HTML such as line breaks and bold in the prefix and suffix text works again, and no extra space is added in front of the typing text when the prefix is empty.",
        "<strong>New:</strong> A small, dismissible &quot;Enjoying Text Typing?&quot; review request for admins after a week of use, with Leave a review, Maybe later and Don't show again buttons.",
        "<strong>Fix:</strong> Star Flower theme: line breaks and simple formatting (such as &lt;br&gt; and &lt;b&gt;) in the typing text now work, like in the other themes."
      ],
    },
    {
      version: "2.2.2",
      type: "fix",
      list: [
        "<strong>Security:</strong> Fixed stored XSS through block settings (prefix and suffix text, terminal header text, cursor character and typing contents) and hardened how block settings are passed to the page."
      ],
    },
    {
      version: "2.2.1",
      type: "fix",
      list: [
        "<strong>Fix:</strong> Fixed the typing contents sanitization issue."
      ],
    },
    {
      version: "2.2.0",
      type: "new",
      list: [
        "<strong>New:</strong> Six ready-made sections under Typing Text and Headlines in the inserter. Each one comes finished with heading, typing line, copy and buttons.",
        "<strong>Update:</strong> The ready-made sections switch the decorative icon off, so they add no outbound request to the page.",
      ],
    },
    {
      version: "2.1.0",
      type: "update",
      list: [
        "<strong>Update:</strong> The Terminal, Star Flower, Neon Grid, Aurora Glow, and Cyber Wave themes are now free for everyone. Together with Default, the free edition now includes six built-in themes.",
      ],
    },
    {
      version: "2.0.6",
      type: "update",
      list: [
        "<strong>Update:</strong> Redesigned dashboard and renamed the admin menu item.",
        "<strong>Update:</strong> The free plugin works fully on its own, following WordPress.org directory guidelines.",
        "<strong>New:</strong> Added a built-in theme switcher with 6 ready-made themes, Default, Terminal, Star Flower, Neon Grid, Aurora Glow, and Cyber Wave, each with its own controls.",
        "<strong>Security:</strong> Hardened shortcode output escaping and input sanitization.",
        "<strong>Update:</strong> Documented the build process and bundled third-party libraries in the readme, and removed an unused third-party script.",
      ],
    },
    {
      version: "2.0.5",
      type: "update",
      list: [
        "<strong>Add:</strong> Instantly switch between predefined themes to change the typing text appearance.",
        "<strong>Improve:</strong> Refined frontend preview rendering.",
      ],
    },
    {
      version: "2.0.4",
      type: "update",
      list: ["<strong>Update:</strong> Dashboard info updated."],
    },
    {
      version: "2.0.3",
      type: "update",
      list: [
        "<strong>Add:</strong> Demo page created for this plugin.",
      ],
    },
  ],
  changelogsLimit: 5,
  changelogsReadMoreLabel: __("View Full Changelog", "text-typing"),

});

export const pricingInfo = {
  pluginId: 20170,
  planId: 33453,
  licenses: [1, 3, null],
  button: {
    label: __("Buy Now", "text-typing"),
  },
  featured: {
    selected: 3, // choose from licenses item
  },
};
