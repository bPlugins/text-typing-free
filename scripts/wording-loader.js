/**
 * Build-time changes to the JavaScript that goes into the bundles.
 *
 * bpl-tools stays untouched. The few lines of it that do not fit this plugin are replaced
 * here while the bundle is built. A line that is not found is skipped.
 */
const path = require("path");
const { prefixNames } = require("./prefix-names");

// The free plugin must not promise "locked" or "unlocked" features.
const WORDING = {
	"Remove barriers and unlock premium features.": "See what the Pro version adds.",
	" Upgrade or downgrade any time.": "",
	"Yes - you can upgrade any time from your account. We prorate the difference automatically.": "Yes. You can upgrade any time from your account.",
	"You only lose access to premium features, updates and premium support unless you renew.": "Updates and support stop unless you renew.",
	// Deleting the plugin removes its own data only; what other plugins share stays.
	"When enabled, every piece of %s data is wiped from your database the moment the plugin is uninstalled.": "When enabled, your saved typing texts and the settings of %s are deleted from your database when the plugin is uninstalled. They stay while the Pro plugin or another copy is installed.",
	"All plugin data will be permanently removed if the plugin is uninstalled.": "Your saved typing texts and the plugin settings will be permanently removed if the plugin is uninstalled.",
	"all data, configurations, and settings will be permanently removed from your database.": "your saved typing texts and the plugin settings will be permanently removed from your database.",
	"Upgrade to Pro and get every feature, future updates, and priority support": "The Pro plugin adds the blocks marked Pro above and priority support",
};

const CODE = {
	// No crown beside the upgrade link; a crown reads as a locked feature.
	"{crownIcon}": "",
	// The same goes for a padlock beside "Secure checkout".
	"icon: lockIcon": "icon: checkCircleIcon",
	// A bare #pricing does not match a route of the hash router.
	"href='#pricing'": "href='#/pricing'",
};

const DEVICE_TEXT = JSON.stringify(path.resolve(__dirname, "../src/utils/deviceText"));

// Changes to one file only.
const FILES = {
	"Admin/utils/icons.js": (source) => source.replace(/export const (?:lockIcon|keyIcon) = <svg[\s\S]*?<\/svg>;?/g, ""),
	"Components/Device/Device.js": (source) =>
		`import { deviceText } from ${DEVICE_TEXT};\n` + source.replace("aria-label={label}", "aria-label={deviceText(name)}").replace("title={label}", "title={deviceText(name)}"),
	// The weight list read only its own field, so a weight from the block or a theme showed as 100.
	// It shows the weight in use now, and "Default" when none is set.
	"Components/Typography/Typography.js": (source) =>
		source
			.replace("value={getValue('fontVariant') || ''} onChange={val => {", "value={value?.fontVariant || value?.fontWeight || ''} onChange={val => { if (!val) { const { fontVariant, fontWeight, ...rest } = value; return onChange(rest); }")
			.replace("options={fontWeights()}", "options={[{ label: __('Default'), value: '' }, ...fontWeights()]}"),
	// Loads a file by address; nothing calls it.
	"utils/common.js": (source) => source.replace(/\tasync sanitizeFile\(file\) \{[\s\S]*?\n\t\}\n/, ""),
};

const replaceAll = (source, list) => Object.entries(list).reduce((out, [from, to]) => out.split(from).join(to), source);

// Position after the closing bracket of the call whose "(" is at `start`.
const callEnd = (source, start) => {
	let depth = 0;
	let quote = "";
	for (let i = start; i < source.length; i++) {
		const char = source[i];
		if (quote) {
			if ("\\" === char) i++;
			else if (char === quote) quote = "";
		} else if ("'\"`".includes(char)) quote = char;
		else if ("(" === char) depth++;
		else if (")" === char && !--depth) return i;
	}
	return -1;
};

// bpl-tools calls __( 'text' ) without a text domain. Each call gets this plugin's domain as
// its last argument, so the texts are translatable from the plugin's own language files.
const addDomain = (source) => {
	let out = "";
	let last = 0;
	for (const { 0: name, index } of source.matchAll(/(?<![\w.$])(?:__|_x|_n|_nx)\(/g)) {
		if (index < last) continue;
		const end = callEnd(source, index + name.length - 1);
		if (end < 0) continue;
		out += source.slice(last, end).replace(/,\s*$/, "") + ", 'text-typing'";
		last = end;
	}
	return out + source.slice(last);
};

module.exports = function wordingLoader(saved) {
	const source = saved.replace(/\r\n/g, "\n");
	const file = this.resourcePath.split(path.sep).join("/");
	if (!file.includes("/bpl-tools/")) {
		return prefixNames(source);
	}
	const change = Object.entries(FILES).find(([name]) => file.endsWith("/bpl-tools/" + name));
	const changed = change ? change[1](source) : source;
	return prefixNames(addDomain(replaceAll(changed, { ...WORDING, ...CODE })));
};
module.exports.WORDING = WORDING;
