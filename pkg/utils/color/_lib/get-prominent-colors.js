// get-prominent-colors.js

import { prominent } from 'color.js';
import { rgbToHex, orderByLuminance } from '@outbook/utils-color';

export const emptyBackground = '';

const DEFAULT_OPTIONS = {
  prefix: '--prominent-color',
  amount: 5,
  group: 40,
  sample: 10
};

/**
 * Extracts prominent colors from an image and returns a CSS block
 * of custom properties ordered by luminance.
 *
 * @param {string} src - Image URL, path or data URI.
 * @param {object} [options]
 * @param {string} [options.prefix='--prominent-color'] - Custom property base; index appended as `${prefix}-${index}`.
 * @param {number} [options.amount=5] - Max number of colors to extract.
 * @param {number} [options.group=40] - color.js grouping tolerance.
 * @param {number} [options.sample=10] - color.js sampling quality.
 * @returns {Promise<string>} CSS string like `--prominent-color-0: #aabbcc;...`
 */
export async function getProminentColors(src, options = {}) {
  if (!src) return emptyBackground;

  const { prefix, amount, group, sample } = { ...DEFAULT_OPTIONS, ...options };

  try {
    const colors = await prominent(src, {
      amount,
      format: 'rgb',
      group,
      sample
    });

    const colorPropsRgb = colors.map(([r, g, b]) => ({ r, g, b }));
    const orderedColorsRgb = orderByLuminance(colorPropsRgb);

    return orderedColorsRgb
      .map((item, index) => `${prefix}-${index}: ${rgbToHex(item)};`)
      .join('\n');
  } catch (err) {
    // color.js throws on unreadable images / CORS / network failures
    console.warn('getProminentColors failed:', err);
    return emptyBackground;
  }
}
