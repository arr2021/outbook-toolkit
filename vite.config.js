import { defineConfig } from 'vite';
import { resolve } from 'path';
import { scssToJs } from './vite-plugin-scss-to-lit.js';
import { iconFont } from './vite-plugin-icon-font.js';
import { flags } from './vite-plugin-flags.js';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      formats: ['es'],
      fileName: 'index'
    },
    rollupOptions: {
      external: [
        'lit',
        /^lit\//,
        'haunted',
        'uuid',
        '@outbook/colorful',
        'a11y-key-conjurer'
      ]
    }
  },
  plugins: [iconFont(), scssToJs(), flags()]
});
