/**
 * Returns a random integer between `min` (inclusive) and `max`.
 *
 * @param {Object} options
 * @param {number} options.min   Lower bound (inclusive).
 * @param {number} options.max   Upper bound.
 * @param {boolean} [options.inclusive=false] If true, `max` is also inclusive.
 * @returns {number} Random integer.
 * @throws {TypeError|RangeError} On invalid arguments.
 */
export function randomInteger({ min = 0, max = 10, inclusive = false } = {}) {
  // ----- sanity checks -------------------------------------------------
  if (typeof min !== 'number' || typeof max !== 'number')
    throw new TypeError('Both min and max must be numbers');
  if (!Number.isFinite(min) || !Number.isFinite(max))
    throw new TypeError('min and max must be finite numbers');
  if (min > max) {
    throw new RangeError('min must be less than or equal to max');
  }

  // ----- core logic ----------------------------------------------------
  const range = max - min + (inclusive ? 1 : 0); // adjust for inclusive upper bound
  const randomFloat = Math.random() * range; // [0, range)
  return Math.floor(randomFloat) + min; // shift back to [min, max] (or max‑1)
}
