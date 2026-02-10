import { defineConfig } from 'vite';
import { resolve } from 'path';
import { scssToJs } from './vite-plugin-scss-to-lit.js';
import { iconFont } from './vite-plugin-icon-font.js';
import { flags } from './vite-plugin-flags.js';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'index.js'),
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
        '@outbook/design-decisions',
        '@outbook/webcomponents-button-default',
        'a11y-key-conjurer'
      ]
    }
  },
  plugins: [tailwindcss(), iconFont(), scssToJs(), flags()]
});
