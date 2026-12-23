import { __ } from '@wordpress/i18n';
import { textTypingBanner } from "../assets/banner";

const slug = "text-typing";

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
    name: "Typing Text",
    displayName:
      "Typing Text - Add Animated Typing Effects to Headings or Text",
    description:
      __("Typing Text Block is a powerful and easy-to-use WordPress block that lets you create realistic typing text animations without any coding. Perfect for hero sections, banners, headlines, and call-to-action areas, it helps you highlight key messages in an engaging and modern way.", "text-typing"),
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
            body: __("Edit any post or page, or create a new one.", "text-typing"),
            link: { url: `${adminUrl}post-new.php`, label: __("New Post", "text-typing") },
          },
          {
            num: 2,
            title: __("Insert the Typing Text Block", "text-typing"),
            body: __("Click the <strong>+</strong> inserter and search <strong>Typing Text</strong>, then drop it into your content.", "text-typing"),
          },
          {
            num: 3,
            title: __("Add Your Phrases", "text-typing"),
            body: __("Type the words or sentences you want animated. Add a <strong>prefix/suffix</strong> or multiple lines to cycle through.", "text-typing"),
          },
          {
            num: 4,
            title: __("Style & Publish", "text-typing"),
            body: __("Pick a theme, tune cursor, speed, colors, and loop in the sidebar, then <strong>Publish</strong>.", "text-typing"),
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
            body: __("Go to <strong>Text Typing, Add New ShortCode</strong> and build your animation.", "text-typing"),
            link: {
              url: `${adminUrl}post-new.php?post_type=text-typing`,
              label: __("Add New", "text-typing"),
            },
          },
          {
            num: 2,
            title: __("Copy the Shortcode", "text-typing"),
            body: __('From the <strong>ShortCode Generator</strong> list, copy the <code>[bpttb_text_typing id="123"]</code> shortcode.', "text-typing"),
            link: {
              url: `${adminUrl}edit.php?post_type=text-typing`,
              label: __("ShortCode Generator", "text-typing"),
            },
          },
          {
            num: 3,
            title: __("Paste Anywhere", "text-typing"),
            body: __("Drop the shortcode into any post, page, widget, or template that accepts shortcodes.", "text-typing"),
          },
          {
            num: 4,
            title: __("Reuse & Update", "text-typing"),
            body: __("Edit the source once and every place that uses the shortcode updates automatically.", "text-typing"),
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
            body: __("Go to <strong>Text Typing, Add New ShortCode</strong> to build and save your animation, then copy its shortcode.", "text-typing"),
            link: {
              url: `${adminUrl}post-new.php?post_type=text-typing`,
              label: __("Add New", "text-typing"),
            },
          },
          {
            num: 2,
            title: __("Edit with Elementor", "text-typing"),
            body: __("Open any post or page in the <strong>Elementor</strong> editor.", "text-typing"),
          },
          {
            num: 3,
            title: __("Add Shortcode Widget", "text-typing"),
            body: __("Search for the <strong>Shortcode</strong> widget in the Elementor elements panel and drag it into your layout.", "text-typing"),
          },
          {
            num: 4,
            title: __("Paste Shortcode", "text-typing"),
            body: __('Paste your shortcode (e.g. <code>[bpttb_text_typing id="123"]</code>) into the widget input field and save your changes.', "text-typing"),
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
            body: __("Go to <strong>Text Typing, ShortCode Generator</strong> and note the <strong>ID</strong> of the typing text you want to embed.", "text-typing"),
            link: {
              url: `${adminUrl}edit.php?post_type=text-typing`,
              label: __("ShortCode Generator", "text-typing"),
            },
          },
          {
            num: 2,
            title: __("Copy PHP Function", "text-typing"),
            body: __("Use the WordPress <code>do_shortcode</code> function: <pre><code>&lt;?php echo do_shortcode('[bpttb_text_typing id=\"YOUR_ID\"]'); ?&gt;</code></pre>", "text-typing"),
          },
          {
            num: 3,
            title: __("Insert in Template", "text-typing"),
            body: __("Open your theme or template files (e.g. <code>single.php</code>, <code>page.php</code>) in an editor.", "text-typing"),
          },
          {
            num: 4,
            title: __("Replace ID & Save", "text-typing"),
            body: __("Paste the code into your PHP file and replace <code>YOUR_ID</code> with the actual ID of your typing text.", "text-typing"),
          },
        ],
      },
    ],
  },

  // Release notes, Changelog renders a colored badge from `type`.
  changelogs: [
    {
      version: "2.2.7",
      type: "update",
      list: [
        "<strong>Tweak:</strong> Removed unused Pro code from the dashboard and the editor panel. The Feature Comparison now lists colors, gradients and background image as free.",
        "<strong>Tweak:</strong> The block category is added at the end of the inserter list instead of the top.",
        "<strong>Tweak:</strong> Menu and dashboard styles load with the normal admin styles, and the plugin's script and style names now carry its own prefix.",
        "<strong>Fix:</strong> The Delete data on uninstall switch returns a proper error when the security check fails.",
        "<strong>Fix:</strong> The shortcode generator no longer adds public page addresses for its posts.",
        "<strong>Tweak:</strong> More dashboard and editor texts use the plugin's own translation files, and the language template is up to date.",
        "<strong>Fix:</strong> Theme styles now apply only inside the typing block, so they cannot change other parts of the page.",
        "<strong>Fix:</strong> A block saved with a wrong value type no longer stops the block from loading.",
        "<strong>Fix:</strong> The icon address accepts only web addresses, relative paths and image data.",
        "<strong>Fix:</strong> The width set for tablet and mobile now works in the Default and Neon Grid themes.",
        "<strong>Fix:</strong> Typing Text Color shows only in Star Flower, the one theme it applies to.",
        "<strong>Fix:</strong> The block no longer fails in the Widgets editor, and the theme picker sits in a proper toolbar group.",
        "<strong>Tweak:</strong> Updated the typed.js typing library to 3.0.0 and React Router to 7.18.8.",
      ],
    },
    {
      version: "2.2.6",
      type: "update",
      list: [
        "<strong>Tweak:</strong> Removed the bundled Freemius SDK, so there is no opt-in screen.",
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
        "<strong>Update:</strong> Rebuilt as a fully free edition, every feature is included, following WordPress.org directory guidelines.",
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
  changelogsReadMoreLabel: "View Full Changelog",

  // Bullets shown in the "Go Typing Text Pro & Unlock More!" upgrade card (free users only).
  proFeatures: [
    __("24 premium blocks including Animated Headline, Rotating Words, Number Counter, and Text Marquee.", "text-typing"),
    __("Eye-catching text styles: Gradient, Neon, Glitch, Rainbow, and Shine.", "text-typing"),
    __("Advanced layouts: Circular, Curved, Vertical, Outline, and Text Mask.", "text-typing"),
    __("Entrance animations: Split-Flap, Scramble, Tracking-In, and Wavy.", "text-typing"),
    __("3D Tilt, Reflection, and Long Shadow effects.", "text-typing"),
    __("Sticker, Animated Highlight, and Split text blocks.", "text-typing"),
    __("Priority support.", "text-typing"),
  ],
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
