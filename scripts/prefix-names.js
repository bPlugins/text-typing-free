/**
 * bpl-tools names its classes, animations and CSS variables bPl..., bpl... and --bpl-..., and
 * every plugin that uses it brings its own copy of the styles. This plugin's copy gets its own
 * names, in the scripts and the styles alike, so it cannot restyle another plugin's panels.
 */
const NAMES = [
	[/(?<![\w-])bPl(?=[A-Z])/g, "bpttbPl"],
	[/(?<![\w-])bpl(?=[A-Z])/g, "bpttbBpl"],
	[/--bpl-/g, "--bpttb-"],
	[/--accent\b/g, "--bpttb-accent"],
	[/(?<![\w-])activeTab\b/g, "bpttbActiveTab"],
	[/(?<![\w-])addItem\b/g, "bpttbAddItem"],
];

exports.prefixNames = (text) => NAMES.reduce((out, [from, to]) => out.replace(from, to), text);
