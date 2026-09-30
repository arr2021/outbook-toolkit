// get-background-color.js

import { getProminentColors } from '@outbook/utils-color';

export { emptyBackground } from '@outbook/utils-color';

/**
 * Extracts prominent colors from a track artwork and returns a CSS block
 * of custom properties ordered by luminance.
 *
 * @param {string} [coverUrl]
 * @returns {Promise<string>} CSS string like `--player--main-color-0: #aabbcc;...`
 */
export function getBackgroundColor(coverUrl) {
  return getProminentColors(coverUrl, { prefix: '--player--main-color' });
}
