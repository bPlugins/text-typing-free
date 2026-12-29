import { decodeEntities } from './decodeEntities';

// Block settings are written into a <style> tag. A text value that could end its
// declaration, open or close a rule, start a comment or load another file
// (for example `10px;}body{display:none` or `url(https://example.com/x.png)`) is
// emptied, so the browser skips that declaration and the default shows.
// Colors, gradients and units never contain these characters.
const UNSAFE = /[{};<>\\]|\/\*|\*\/|@import|expression\s*\(|javascript:|url\s*\(/i;

const CLOSES = { ')': '(', ']': '[' };

// A bracket or quote left open would swallow the rules after it.
const isBalanced = (text) => {
  const open = [];
  let quote = '';
  for (const char of text) {
    if (quote) {
      if (char === quote) quote = '';
    } else if ('"' === char || "'" === char) {
      quote = char;
    } else if ('(' === char || '[' === char) {
      open.push(char);
    } else if (CLOSES[char] && open.pop() !== CLOSES[char]) {
      return false;
    }
  }
  return !quote && !open.length;
};

const cleanText = (text, key) => {
  // Image addresses may hold any of these characters. bpl-tools checks and encodes them.
  if ('url' === key) return decodeEntities(text);
  if (UNSAFE.test(text)) return '';
  // Font names are printed inside quotes, with their own quotes removed.
  return 'fontFamily' === key || isBalanced(text) ? text : '';
};

export const cssSafeAttributes = (value, key = '') => {
  if ('string' === typeof value) return cleanText(value, key);
  if (Array.isArray(value)) return value.map((item) => cssSafeAttributes(item));
  if (value && 'object' === typeof value) {
    return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, cssSafeAttributes(item, name)]));
  }
  return value;
};

export default cssSafeAttributes;
