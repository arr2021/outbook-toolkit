// get-background-color.js

import { prominent } from 'color.js';
import { rgbToHex } from './rgb-to-hex.js';
import { orderByLuminance } from './order-by-luminance.js';

export const emptyBackground = '';

const PROMINENT_OPTIONS = {
  amount: 5,
  format: 'rgb',
  group: 40,
  sample: 10
};

/**
 * Extracts prominent colors from a cover image and returns a CSS block
 * of custom properties ordered by luminance.
 *
 * @param {string} [coverUrl]
 * @returns {Promise<string>} CSS string like `--akorde--main-color-0: #aabbcc;...`
 */
export async function getBackgroundColor(coverUrl) {
  if (!coverUrl) return emptyBackground;

  try {
    const colors = await prominent(coverUrl, PROMINENT_OPTIONS);

    const colorPropsRgb = colors.map(([r, g, b]) => ({ r, g, b }));
    const orderedColorsRgb = orderByLuminance(colorPropsRgb);

    return orderedColorsRgb
      .map((item, index) => `--akorde--main-color-${index}: ${rgbToHex(item)};`)
      .join('\n');
  } catch (err) {
    // color.js throws on unreadable images / CORS / network failures
    console.warn('getBackgroundColor failed:', err);
    return emptyBackground;
  }
}
