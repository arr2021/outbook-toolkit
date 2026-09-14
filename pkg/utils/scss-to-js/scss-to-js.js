import * as sass from 'sass';
import { writeFileSync, unlinkSync } from 'node:fs';
import { glob } from 'glob';
import postcss from 'postcss';
import autoprefixer from 'autoprefixer';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import chokidar from 'chokidar';

const dependencyGraph = new Map();
const parentGraph = new Map();

async function compileScssFile(file) {
  const absoluteFilePath = path.resolve(file);

  try {
    const result = sass.compile(file, {
      loadPaths: ['node_modules'],
      style: 'compressed'
    });

    const processed = await postcss([autoprefixer]).process(result.css, {
      from: undefined
    });

    updateGraph(absoluteFilePath, result.loadedUrls);

    const jsPath = file.replace(/\.scss$/, '.js');
    const jsContent = `/* eslint-disable */
import { css } from 'lit';

export default css\`${processed.css}\`;
`;
    writeFileSync(jsPath, jsContent, 'utf-8');
    console.log(`✓ Generated: ${jsPath}`);
  } catch (error) {
    console.error(`✗ Error compiling ${file}:`, error.message);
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

async function compileAllScss(entryPattern) {
  const files = glob.sync(entryPattern);
  console.log(`Compiling ${files.length} SCSS style files...`);
  await Promise.all(files.map(compileScssFile));
}

async function handleFileChange(file) {
  const absoluteFile = path.resolve(file);

  if (file.endsWith('.style.scss')) {
    await compileScssFile(file);
  }

  if (dependencyGraph.has(absoluteFile)) {
    const dependents = [...dependencyGraph.get(absoluteFile)];
    for (const dependent of dependents) {
      console.log(
        `⟳ Lib changed (${path.basename(file)}). Recompiling: ${path.basename(dependent)}`
      );
      await compileScssFile(dependent);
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
    watchPattern = 'pkg/**/*.scss'
  } = options;

  // Initial compilation
  await compileAllScss(entryPattern);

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
          handleFileChange(file).catch(error => {
            console.error(`✗ Error handling change for ${file}:`, error);
          });
        }
      })
      .on('add', file => {
        if (file.endsWith('.style.scss')) {
          compileScssFile(file).catch(error => {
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
