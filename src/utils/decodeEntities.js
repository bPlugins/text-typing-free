const CHARS = { amp: '&', lt: '<', gt: '>', quot: '"', '#039': "'" };

// WordPress stores "R&D" as "R&amp;D" for users without unfiltered_html. Values that are
// printed as plain text or as an address get the typed characters back here.
export const decodeEntities = (text) =>
	'string' === typeof text ? text.replace(/&(amp|lt|gt|quot|#039);/g, (all, name) => CHARS[name]) : '';

export default decodeEntities;
