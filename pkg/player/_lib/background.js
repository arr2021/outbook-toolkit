import { prominent } from 'color.js';
import { rgbToHex } from './rgb-to-hex.js';
import { orderByLuminance } from './order-by-luminance.js';

export const emptyBackground = '';

export function getBackgroundColor(coverUrl) {
  return prominent(coverUrl, {
    amount: 5,
    format: 'rgb',
    group: 40,
    sample: 10
  }).then(colors => {
    const colorPropsRgb = colors.map(item => ({
      r: item[0],
      g: item[1],
      b: item[2]
    }));

    const orderedColorsRgb = orderByLuminance(colorPropsRgb);

    return orderedColorsRgb
      .map((item, index) => {
        return `--player--main-color-${index}: ${rgbToHex(item)};`;
      })
      .join(''); // Return the string!
  });
}
