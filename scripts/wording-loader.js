/**
 * Build-time wording for the shared bpl-tools sources.
 *
 * bpl-tools stays untouched. The free plugin must not promise "locked" or
 * "unlocked" features, so the few lines that say so are replaced here while the
 * bundle is built. A line that is not found is skipped.
 */
const REPLACEMENTS = {
	"Remove barriers and unlock premium features.": "See what the Pro version adds.",
	" Upgrade or downgrade any time.": "",
	"Yes - you can upgrade any time from your account. We prorate the difference automatically.": "Yes. You can upgrade any time from your account.",
	// No crown beside the upgrade link; a crown reads as a locked feature.
	"{crownIcon}": "",
	// A bare #pricing does not match a route of the hash router.
	"href='#pricing'": "href='#/pricing'",
};

// bpl-tools calls __( 'text' ) without a text domain. Give each one this plugin's domain so the
// strings are translatable from the plugin's own language files.
const DOMAIN = /\b(__|_x|_n)\(\s*((['"])(?:\\.|(?!\3)[^\\])*\3)\s*\)/g;

module.exports = function wordingLoader(source) {
	let out = source;
	for (const [from, to] of Object.entries(REPLACEMENTS)) {
		out = out.split(from).join(to);
	}
	return out.replace(DOMAIN, (all, fn, text) => (fn === '__' ? `__(${text}, 'text-typing')` : all));
};
