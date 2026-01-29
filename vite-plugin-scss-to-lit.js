import * as sass from 'sass';
import { writeFileSync } from 'node:fs';
import { glob } from 'glob';

export function scssToJs() {
  function compileScssFile(file) {
    try {
      const result = sass.compile(file, {
        loadPaths: ['node_modules'],
        style: 'compressed' // This minifies the CSS
      });
      const jsPath = file.replace(/\.scss$/, '.js');
      const jsContent = `/* eslint-disable */
import { css } from 'lit';

export default css\`${result.css}\`;
`;
      writeFileSync(jsPath, jsContent, 'utf-8');
      console.log(`✓ Generated: ${jsPath}`);
    } catch (error) {
      console.error(`✗ Error compiling ${file}:`, error.message);
    }
  }

  function compileAllScss() {
    const files = glob.sync('pkg/**/*.style.scss');
    files.forEach(compileScssFile);
  }

  return {
    name: 'vite-plugin-scss-to-lit',

    buildStart() {
      // Generate all files on start
      compileAllScss();
    },

    configureServer(server) {
      // Watch SCSS files manually
      server.watcher.add(['pkg/**/*.style.scss', 'pkg/**/*.lib.scss']);

      // Listen for changes
      server.watcher.on('change', file => {
        if (file.endsWith('.style.scss')) {
          compileScssFile(file);
        }
      });

      server.watcher.on('add', file => {
        if (file.endsWith('.style.scss')) {
          compileScssFile(file);
        }
      });
    }
  };
}
