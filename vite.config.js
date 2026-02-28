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
      external: id => {
        if (id === 'lit' || id.startsWith('lit/')) return true;
        if (id === 'haunted' || id === 'uuid') return true;
        if (
          id === 'a11y-key-conjurer' ||
          id === 'color.js' ||
          id === 'custom-event-conjurer' ||
          id === 'mystic-format-time'
        ) {
          return true;
        }
        if (id.startsWith('@outbook/')) return true;
        return false;
      }
    }
  },
  plugins: [tailwindcss(), iconFont(), scssToJs(), flags()]
});
