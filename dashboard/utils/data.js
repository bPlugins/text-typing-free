import { __ } from '@wordpress/i18n';
import { allBlocks } from "./blocks";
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
    disabledBlocks = [],
    disabledBlocksNonce,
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
    disabledBlocks,
    disabledBlocksNonce,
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
      version: "2.2.6",
      type: "update",
      list: [
        "<strong>Tweak:</strong> Added an offers page to the plugin menu.",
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

export const demoInfo = {
  allInOneLabel: __("See All Demos", "text-typing"),
  allInOneLink: "https://bblockswp.com/demo/text-typing/",
  demos: [
    {
      title: __("Default Style", "text-typing"),
      description: __("Clean typing animation with the default look.", "text-typing"),
      url: "https://bblockswp.com/demo/typing-text-default/",
      icon: (
        <svg
          stroke="#000"
          fill="#000"
          strokeWidth="0"
          viewBox="0 0 24 24"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg">
          <path d="M5 9V7H7V9H5Z" fill="currentColor"></path>
          <path d="M9 9H19V7H9V9Z" fill="currentColor"></path>
          <path d="M5 15V17H7V15H5Z" fill="currentColor"></path>
          <path d="M19 17H9V15H19V17Z" fill="currentColor"></path>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z"
            fill="currentColor"></path>
        </svg>
      ),
      type: "iframe",
    },
    {
      title: __("Terminal", "text-typing"),
      description: __("Command-line terminal look with a blinking block cursor.", "text-typing"),
      url: "https://bblockswp.com/demo/typing-text-terminal/",
      icon: (
        <svg
          stroke="#000"
          fill="#000"
          strokeWidth="0"
          viewBox="0 0 24 24"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg">
          <path d="M5 9V7H7V9H5Z" fill="currentColor"></path>
          <path d="M9 9H19V7H9V9Z" fill="currentColor"></path>
          <path d="M5 15V17H7V15H5Z" fill="currentColor"></path>
          <path d="M19 17H9V15H19V17Z" fill="currentColor"></path>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z"
            fill="currentColor"></path>
        </svg>
      ),
      type: "iframe",
    },
    {
      title: __("Star Flower", "text-typing"),
      description: __("Decorative star-flower accents around the typing text.", "text-typing"),
      url: "https://bblockswp.com/demo/typing-text-star-flower/",
      icon: (
        <svg
          stroke="#000"
          fill="#000"
          strokeWidth="0"
          viewBox="0 0 24 24"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg">
          <path d="M5 9V7H7V9H5Z" fill="currentColor"></path>
          <path d="M9 9H19V7H9V9Z" fill="currentColor"></path>
          <path d="M5 15V17H7V15H5Z" fill="currentColor"></path>
          <path d="M19 17H9V15H19V17Z" fill="currentColor"></path>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z"
            fill="currentColor"></path>
        </svg>
      ),
      type: "iframe",
    },
    {
      title: __("Neon Grid", "text-typing"),
      description: __("Glowing neon text over a retro grid backdrop.", "text-typing"),
      url: "https://bblockswp.com/demo/typing-text-neon-grid/",
      icon: (
        <svg
          stroke="#000"
          fill="#000"
          strokeWidth="0"
          viewBox="0 0 24 24"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg">
          <path d="M5 9V7H7V9H5Z" fill="currentColor"></path>
          <path d="M9 9H19V7H9V9Z" fill="currentColor"></path>
          <path d="M5 15V17H7V15H5Z" fill="currentColor"></path>
          <path d="M19 17H9V15H19V17Z" fill="currentColor"></path>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z"
            fill="currentColor"></path>
        </svg>
      ),
      type: "iframe",
    },
    {
      title: __("Aurora Glow", "text-typing"),
      description: __("Soft aurora gradient glow shifting behind the typing text.", "text-typing"),
      url: "https://bblockswp.com/demo/typing-text-aurora-glow/",
      icon: (
        <svg
          stroke="#000"
          fill="#000"
          strokeWidth="0"
          viewBox="0 0 24 24"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg">
          <path d="M5 9V7H7V9H5Z" fill="currentColor"></path>
          <path d="M9 9H19V7H9V9Z" fill="currentColor"></path>
          <path d="M5 15V17H7V15H5Z" fill="currentColor"></path>
          <path d="M19 17H9V15H19V17Z" fill="currentColor"></path>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z"
            fill="currentColor"></path>
        </svg>
      ),
      type: "iframe",
    },
    {
      title: __("Cyber Wave", "text-typing"),
      description: __("Retro synthwave look with neon cyber tones.", "text-typing"),
      url: "https://bblockswp.com/demo/typing-text-cyber-wave/",
      icon: (
        <svg
          stroke="#000"
          fill="#000"
          strokeWidth="0"
          viewBox="0 0 24 24"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg">
          <path d="M5 9V7H7V9H5Z" fill="currentColor"></path>
          <path d="M9 9H19V7H9V9Z" fill="currentColor"></path>
          <path d="M5 15V17H7V15H5Z" fill="currentColor"></path>
          <path d="M19 17H9V15H19V17Z" fill="currentColor"></path>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1 6C1 4.34315 2.34315 3 4 3H20C21.6569 3 23 4.34315 23 6V18C23 19.6569 21.6569 21 20 21H4C2.34315 21 1 19.6569 1 18V6ZM4 5H20C20.5523 5 21 5.44772 21 6V11H3V6C3 5.44772 3.44772 5 4 5ZM3 13V18C3 18.5523 3.44772 19 4 19H20C20.5523 19 21 18.5523 21 18V13H3Z"
            fill="currentColor"></path>
        </svg>
      ),
      type: "iframe",
    },
    ...allBlocks.map((block) => ({
      icon: block.icon,
      title: block.title,
      url: block.demo,
      type: "iframe",
    })),
  ],
};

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
