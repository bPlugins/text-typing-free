// Block catalogue rendered by the Blocks page (#/blocks) and the Welcome-page
// Blocks card. Shape matches bpl-tools/Admin/Blocks:
//   { name, title, icon, demo, docs, status, required? }
// `name` MUST match the registered block name so the disable toggle maps to the
// bpttb_disabled_blocks option honoured in index.php at registration time.

const demoBase = "https://bblockswp.com/demo";
const docsBase = "https://bplugins.com/docs";

const typingIcon = (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg">
    <path d="M2.5 4v3h5v12h3V7h5V4h-13zm19 5h-9v3h3v7h3v-7h3V9z" />
  </svg>
);

export const allBlocks = [
  {
    name: "ttb/text-typing",
    title: "Text Typing",
    icon: typingIcon,
    demo: `${demoBase}/text-typing/`,
    docs: `${docsBase}/typing-text-block/`,
    status: "published",
    required: true,
  },
];
