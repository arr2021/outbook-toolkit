import * as sass from 'sass';
import { writeFileSync, unlinkSync } from 'node:fs';
import { glob } from 'glob';
import postcss from 'postcss';
import autoprefixer from 'autoprefixer';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import chokidar from 'chokidar';
import { getDisableComment } from './_lib/get-disable-comment.js';
import { OUTPUT_STYLES, OUTPUT_STYLE_DEFAULT } from './_lib/constants.js';

const dependencyGraph = new Map();
const parentGraph = new Map();

async function compileScssFile(file, style = 'expanded', linter = 'oxlint') {
  const absoluteFilePath = path.resolve(file);

  try {
    const outputStyle = OUTPUT_STYLES.includes(style)
      ? style
      : OUTPUT_STYLE_DEFAULT;

    const result = sass.compile(file, {
      loadPaths: ['node_modules'],
      style: outputStyle
    });

    const processed = await postcss([autoprefixer]).process(result.css, {
      from: undefined
    });

    updateGraph(absoluteFilePath, result.loadedUrls);

    const jsPath = file.replace(/\.scss$/, '.js');
    // Lit reads the cooked template string, so CSS escapes must survive it
    const escapedCss = processed.css.replace(/\\|`|\$\{/g, '\\$&');
    const jsContent = `${getDisableComment(linter)}
import { css } from 'lit';

export default css\`${escapedCss}\`;
`;
    writeFileSync(jsPath, jsContent, 'utf-8');
    console.log(`✓ Generated: ${jsPath}`);
    return true;
  } catch (error) {
    console.error(`✗ Error compiling ${file}:`, error.message);
    return false;
  }
}

function updateGraph(parentFile, loadedUrls) {
  if (parentGraph.has(parentFile)) {
    const oldDeps = parentGraph.get(parentFile);
    oldDeps.forEach(depPath => {
      const parents = dependencyGraph.get(depPath);
      if (parents) {
        parents.delete(parentFile);
        if (parents.size === 0) dependencyGraph.delete(depPath);
      }
    });
  }

  const newDeps = new Set();

  loadedUrls.forEach(url => {
    const depPath = fileURLToPath(url);
    if (depPath === parentFile) return;

    newDeps.add(depPath);

    if (!dependencyGraph.has(depPath)) {
      dependencyGraph.set(depPath, new Set());
    }
    dependencyGraph.get(depPath).add(parentFile);
  });

  parentGraph.set(parentFile, newDeps);
}

function removeFromGraph(file) {
  const absoluteFile = path.resolve(file);

  if (parentGraph.has(absoluteFile)) {
    const oldDeps = parentGraph.get(absoluteFile);
    oldDeps.forEach(depPath => {
      const parents = dependencyGraph.get(depPath);
      if (parents) {
        parents.delete(absoluteFile);
        if (parents.size === 0) dependencyGraph.delete(depPath);
      }
    });
    parentGraph.delete(absoluteFile);
  }

  dependencyGraph.delete(absoluteFile);
}

async function compileAllScss(
  entryPattern,
  style = 'expanded',
  linter = 'oxlint'
) {
  const files = glob.sync(entryPattern);
  console.log(`Compiling ${files.length} SCSS style files...`);
  const results = await Promise.all(
    files.map(file => compileScssFile(file, style, linter))
  );
  return files.filter((_, index) => !results[index]);
}

async function handleFileChange(file, style = 'expanded', linter = 'oxlint') {
  const absoluteFile = path.resolve(file);

  if (file.endsWith('.style.scss')) {
    await compileScssFile(file, style, linter);
  }

  if (dependencyGraph.has(absoluteFile)) {
    const dependents = [...dependencyGraph.get(absoluteFile)];
    for (const dependent of dependents) {
      console.log(
        `⟳ Lib changed (${path.basename(file)}). Recompiling: ${path.basename(dependent)}`
      );
      await compileScssFile(dependent, style, linter);
    }
  }
}

async function handleFileUnlink(file) {
  console.log(`🗑 File deleted: ${file}`);

  if (file.endsWith('.style.scss')) {
    const jsPath = file.replace(/\.scss$/, '.js');
    try {
      unlinkSync(jsPath);
      console.log(`🗑 Removed output: ${jsPath}`);
    } catch {
      // File already removed or non-existent
    }
  }

  removeFromGraph(file);
}

export async function scssToJs(options = {}) {
  const {
    watch = false,
    entryPattern = 'pkg/**/*.style.scss',
    watchPattern = 'pkg/**/*.scss',
    style = 'expanded',
    linter = 'oxlint'
  } = options;

  // Initial compilation
  const failed = await compileAllScss(entryPattern, style, linter);

  // Watch mode keeps running so the files can be fixed
  if (!watch && failed.length > 0) {
    throw new Error(`SCSS compilation failed: ${failed.join(', ')}`);
  }

  if (watch) {
    console.log(`\n👀 Watching ${watchPattern} for changes...\n`);

    // Chokidar v5 no longer accepts glob patterns, so watch their static parent.
    const watchRoot =
      watchPattern.split(/[*!?[\]{}]/, 1)[0].replace(/[\\/]+$/, '') || '.';
    const watcher = chokidar.watch(watchRoot, {
      ignoreInitial: true,
      persistent: true
    });

    watcher
      .on('change', file => {
        if (file.endsWith('.scss')) {
          handleFileChange(file, style, linter).catch(error => {
            console.error(`✗ Error handling change for ${file}:`, error);
          });
        }
      })
      .on('add', file => {
        if (file.endsWith('.style.scss')) {
          compileScssFile(file, style, linter).catch(error => {
            console.error(`✗ Error compiling added file ${file}:`, error);
          });
        }
      })
      .on('unlink', file => {
        if (file.endsWith('.scss')) {
          handleFileUnlink(file).catch(error => {
            console.error(`✗ Error handling deletion for ${file}:`, error);
          });
        }
      });

    return watcher;
  }
}
