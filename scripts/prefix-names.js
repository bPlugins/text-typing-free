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

// Class names of the dashboard page without any prefix.
const DASHBOARD = `
	actionButtons activeStatus allChangelogs bannerCaption cardAction cardCat cardIcon cardTitle changelogBadge
	chipDot cleanupDot cleanupLabel cleanupList confirmAction confirmBackdrop confirmBody confirmCallout
	confirmCancel confirmClose confirmContent confirmField confirmIcon contentRow dangerBadge dangerZone
	docsActions docsBtn fcAmt fcCell fcCtaBanner fcCurr fcCyc fcCycleWrap fcEmpty fcEyebrow fcHero fcPlan
	fcPlanCta fcPlanCtaHave fcPlanHead fcPlanPrice fcPlanTag fcPlans fcRowTag fcSearchBox fcTable fcTableHead
	fcTableScroll fcTableWrap fontsCard formatChip ghostBtn heroRow infoCard keywordsLabel linkButton navButtons
	navLink planBadge playBtn pluginInfo pluginVersion pricingAmount pricingBadge pricingCta pricingCurrency
	pricingCycleWrap pricingEmpty pricingEquiv pricingEyebrow pricingFaq pricingFaqA pricingFaqItem
	pricingFaqList pricingFaqQ pricingHero pricingIncluded pricingIncludedCheck pricingIncludedGrid
	pricingIncludedHead pricingIncludedTag pricingPlan pricingPlanHead pricingPlans pricingPrice pricingPriceWrap
	pricingSuffix pricingTrust pricingTrustIcon pricingTrustItem primaryBtn searchClear secondaryBtn settingsCard
	settingsCardBody settingsCardFoot settingsCardHead settingsConfirmModal settingsEyebrow settingsHero
	settingsSaving settingsStatus settingsStatusBody settingsStatusIcon settingsToast settingsToggle settingsVer
	settingsWarn statusDot statusRow stepBody stepLink stepNum tabIcon tabPanel tabsNav tabsTrack tabsViewport
	titleIcon toggleLabel toggleRow toggleSlider versionBadge
`.trim().split(/\s+/);
const DASHBOARD_NAME = new RegExp(`(?<![\\w-])(?:${DASHBOARD.join("|")})(?![\\w-])`, "g");

exports.prefixNames = (text) =>
	NAMES.reduce((out, [from, to]) => out.replace(from, to), text).replace(DASHBOARD_NAME, (name) => `bpttb${name[0].toUpperCase()}${name.slice(1)}`);
