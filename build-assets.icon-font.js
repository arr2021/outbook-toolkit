import { svgFontConjurer } from 'svg-font-conjurer';
import { readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

function makePathSync(dir) {
  mkdirSync(dir, { recursive: true });
}

// Example
makePathSync(join('src', 'scss', 'icons'));


svgFontConjurer({
  createExample: false,
  createFormatSvg: false,
  createFormatTtf: false,
  createFormatWoff: false,
  createFormatWoff2: true,
  fontName: 'webicon',
  icons: JSON.parse(
    readFileSync(
      './src/icons/icon-list.json',
      {
        encoding: 'utf-8'
      }
    )
  ),
  cb: () => console.log('Created icon font'),
  routes: {
    icons: './src/icons/svg',
    fonts: './src',
    scss: {
      path: './src/scss/icons',
      name: {
        variables: 'variables-webicon',
        mixinItem: 'icon-item',
        mixinUnicode: 'unicode',
        list: 'list-webicon'
      }
    }
  }
});
