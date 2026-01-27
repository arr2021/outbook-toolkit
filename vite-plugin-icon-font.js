import { svgFontConjurer } from 'svg-font-conjurer';
import { readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

function makePathSync(dir) {
  mkdirSync(dir, { recursive: true });
}

export function iconFont() {
  function generateIconFont() {
    makePathSync(join('src', 'scss', 'icons'));

    svgFontConjurer({
      createExample: false,
      createFormatSvg: false,
      createFormatTtf: false,
      createFormatWoff: false,
      createFormatWoff2: true,
      fontName: 'webicon',
      icons: JSON.parse(
        readFileSync('./src/icons/icon-list.json', {
          encoding: 'utf-8'
        })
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
  }
  return {
    name: 'vite-plugin-icon-font',

    buildStart() {
      // Generate all files on start
      generateIconFont();
    },

    configureServer(server) {
      // Watch files manually
      server.watcher.add('src/icons/svg/*.svg');
      server.watcher.add('src/icons/icon-list.svg');

      // Listen for changes
      server.watcher.on('change', file => {
        if (file.endsWith('.svg') || file.endsWith('.json')) {
          generateIconFont();
        }
      });

      server.watcher.on('add', file => {
        if (file.endsWith('.svg') || file.endsWith('.json')) {
          generateIconFont();
        }
      });
    }
  };
}
