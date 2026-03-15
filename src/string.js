/**
 * String utility functions.
 */

function capitalize(str) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }
  if (str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function camelCase(str) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }
  return str
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
    .replace(/^[A-Z]/, (chr) => chr.toLowerCase());
}

function snakeCase(str) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }
  return str
    .replace(/([A-Z])/g, "_$1")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toLowerCase();
}

function truncate(str, maxLength, suffix = "...") {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - suffix.length) + suffix;
}

function isPalindrome(str) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}

function countWords(str) {
  if (typeof str !== "string") {
    throw new TypeError("Input must be a string");
  }
  const trimmed = str.trim();
  if (trimmed.length === 0) return 0;
  return trimmed.split(/\s+/).length;
}

module.exports = {
  capitalize,
  camelCase,
  snakeCase,
  truncate,
  isPalindrome,
  countWords,
};
