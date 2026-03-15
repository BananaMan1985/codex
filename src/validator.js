/**
 * Validation utility functions.
 */

function isEmail(str) {
  if (typeof str !== "string") return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(str);
}

function isURL(str) {
  if (typeof str !== "string") return false;
  try {
    const url = new URL(str);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isStrongPassword(str) {
  if (typeof str !== "string") return false;
  if (str.length < 8) return false;
  const hasUpper = /[A-Z]/.test(str);
  const hasLower = /[a-z]/.test(str);
  const hasDigit = /[0-9]/.test(str);
  const hasSpecial = /[^A-Za-z0-9]/.test(str);
  return hasUpper && hasLower && hasDigit && hasSpecial;
}

function isInRange(value, min, max) {
  if (typeof value !== "number" || isNaN(value)) return false;
  return value >= min && value <= max;
}

function isEmpty(value) {
  if (value == null) return true;
  if (typeof value === "string" || Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;
  return false;
}

module.exports = { isEmail, isURL, isStrongPassword, isInRange, isEmpty };
