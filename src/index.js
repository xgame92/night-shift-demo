/**
 * slugkit: turn any text into a clean, URL-safe slug.
 */

const DEFAULT_SEPARATOR = "-";

// Combining marks (accents, diacritics) left behind by NFKD normalization.
const COMBINING_MARKS = /\p{M}+/gu;

// Anything that should not appear inside a word of the slug.
const NON_WORD = /[^a-z0-9]+/g;

/**
 * Lowercase the text, split accented characters into base letter plus mark,
 * and drop the marks. "Café" becomes "cafe".
 *
 * @param {string} text
 * @returns {string}
 */
const SPELLED = { ß: "ss", æ: "ae", ø: "o", œ: "oe", ł: "l", đ: "d" };

function normalize(text) {
  return text
    .normalize("NFKD")
    .replace(COMBINING_MARKS, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[ßæøœłđ]/g, (c) => SPELLED[c]);
}

/**
 * Split text into the words that make up a slug.
 *
 * @param {string} text
 * @returns {string[]}
 */
function toWords(text) {
  return normalize(text).split(NON_WORD).filter(Boolean);
}

/**
 * Cut a slug so it is at most `maxLength` characters long, ending at the last
 * separator that fits so a word is never split in the middle.
 *
 * @param {string} slug
 * @param {number} maxLength
 * @param {string} separator
 * @returns {string}
 */
function truncate(slug, maxLength, separator) {
  if (slug.length <= maxLength) {
    return slug;
  }
  const cut = slug.lastIndexOf(separator, maxLength);
  return slug.slice(0, Math.max(cut, 0));
}

/**
 * Convert text to a slug.
 *
 * @param {string} text - The text to convert.
 * @param {object} [options]
 * @param {string} [options.separator="-"] - Placed between words.
 * @param {number} [options.maxLength] - Longest slug to return.
 * @returns {string}
 */
export function slugify(text, { separator = DEFAULT_SEPARATOR, maxLength } = {}) {
  if (typeof text !== "string") {
    const got = text === null ? "null" : Array.isArray(text) ? "array" : typeof text;
    throw new TypeError(`slugify expects a string, got ${got}`);
  }

  if (typeof separator !== "string") {
    const got = separator === null ? "null" : Array.isArray(separator) ? "array" : typeof separator;
    throw new TypeError(`slugify expects separator to be a string, got ${got}`);
  }

  if (maxLength !== undefined && !(Number.isInteger(maxLength) && maxLength >= 0)) {
    throw new RangeError(
      `slugify expects maxLength to be a whole number of 0 or more, got ${maxLength}`,
    );
  }

  const slug = toWords(text).join(separator);

  if (maxLength === undefined) {
    return slug;
  }
  return truncate(slug, maxLength, separator);
}
