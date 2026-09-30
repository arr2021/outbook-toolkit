// order-by-luminance.js
// https://en.wikipedia.org/wiki/Luma_(video)

/**
 * Calculate relative luminance for an RGB object using Rec. 709 coefficients.
 * @param {{r: number, g: number, b: number}} p
 * @returns {number}
 */
export const calculateLuminance = ({ r, g, b }) =>
  0.2126 * r + 0.7152 * g + 0.0722 * b;

/**
 * Sort an array of RGB objects by luminance, brightest first.
 * Does not mutate the input array.
 *
 * @param {Array<{r: number, g: number, b: number}>} rgbValues
 * @returns {Array<{r: number, g: number, b: number}>} new sorted array
 */
export const orderByLuminance = rgbValues => {
  if (!Array.isArray(rgbValues)) {
    throw new TypeError('orderByLuminance expects an array');
  }

  return rgbValues
    .map((rgb, index) => ({ rgb, index, luminance: calculateLuminance(rgb) }))
    .sort((a, b) => {
      // Descending luminance
      if (b.luminance !== a.luminance) return b.luminance - a.luminance;
      // Stable tie-break on original position
      return a.index - b.index;
    })
    .map(({ rgb }) => rgb);
};
