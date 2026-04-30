/**
 * Validates hexadecimal value.
 *
 * @param {string} value - hexadecimal value.
 * @returns {boolean} true or false.
 */
export function validationHexadecimal(value) {
  // Guard against non‑string input and strip surrounding whitespace
  if (typeof value !== 'string') return false;

  // Optional leading '#', then 3, 6, or 8 hex digits (non‑capturing group)
  const hexRegex = /^#?(?:[a-fA-F0-9]{8}|[a-fA-F0-9]{6}|[a-fA-F0-9]{3})$/;

  return hexRegex.test(value.trim());
}
