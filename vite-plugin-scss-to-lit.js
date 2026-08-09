import * as sass from 'sass';
import { readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { glob } from 'glob';
import postcss from 'postcss';
import autoprefixer from 'autoprefixer';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export function scssToJs() {
  // Map<LibPath, Set<ParentPath>> - Used to know WHAT to recompile
  const dependencyGraph = new Map();

  // Map<ParentPath, Set<LibPath>> - Used to clean up old connections
  const parentGraph = new Map();

  function lintFixJsContent(jsPath, jsContent) {
    const tmpPath = `${jsPath}.oxlint-fix-tmp`;
    try {
      writeFileSync(tmpPath, jsContent, 'utf-8');
      execSync(`npx oxlint --fix ${tmpPath}`, { stdio: 'ignore' });
      const fixedContent = readFileSync(tmpPath, 'utf-8');
      unlinkSync(tmpPath);
      return fixedContent;
    } catch {
      try {
        unlinkSync(tmpPath);
      } catch {
        // ignore cleanup errors
      }
      return jsContent;
    }
  }

  async function compileScssFile(file) {
    const absoluteFilePath = path.resolve(file);

    try {
      const result = sass.compile(file, {
        loadPaths: ['node_modules'],
        style: 'expanded'
      });
      const processed = await postcss([autoprefixer]).process(result.css, {
        from: undefined
      });

      updateGraph(absoluteFilePath, result.loadedUrls);

      const jsPath = file.replace(/\.scss$/, '.js');
      let jsContent = `import { css } from 'lit';

export default css\`${processed.css}\`;
`;
      jsContent = lintFixJsContent(jsPath, jsContent);
      writeFileSync(jsPath, jsContent, 'utf-8');
      console.log(`✓ Generated: ${jsPath}`);
    } catch (error) {
      console.error(`✗ Error compiling ${file}:`, error.message);
    }
  }

  function updateGraph(parentFile, loadedUrls) {
    // 1. CLEANUP: Remove this parent from its *previous* dependencies
    if (parentGraph.has(parentFile)) {
      const oldDeps = parentGraph.get(parentFile);
      oldDeps.forEach(depPath => {
        const parents = dependencyGraph.get(depPath);
        if (parents) {
          parents.delete(parentFile);
          // Optional: If no one uses this lib anymore, delete the set to save memory
          if (parents.size === 0) dependencyGraph.delete(depPath);
        }
      });
    }

    // 2. SETUP: Identify new dependencies
    const newDeps = new Set();

    loadedUrls.forEach(url => {
      const depPath = fileURLToPath(url);
      if (depPath === parentFile) return; // Ignore self-reference

      newDeps.add(depPath);

      // Add 'parentFile' to the dependency's list of subscribers
      if (!dependencyGraph.has(depPath)) {
        dependencyGraph.set(depPath, new Set());
      }
      dependencyGraph.get(depPath).add(parentFile);
    });

    // 3. STORE: Save the new list so we can clean it up next time
    parentGraph.set(parentFile, newDeps);
  }

  async function compileAllScss() {
    const files = glob.sync('pkg/**/*.style.scss');
    await Promise.all(files.map(compileScssFile));
  }

  return {
    name: 'vite-plugin-scss-to-lit',

    async buildStart() {
      await compileAllScss();
    },

    configureServer(server) {
      server.watcher.add(['pkg/**/*.scss']);

      server.watcher.on('change', file => {
        const absoluteFile = path.resolve(file);

        // 1. If main style file changes, compile it
        if (file.endsWith('.style.scss')) {
          compileScssFile(file).catch(() => {});
        }

        // 2. If a dependency changes, find who uses it
        if (dependencyGraph.has(absoluteFile)) {
          const dependents = dependencyGraph.get(absoluteFile);

          // Convert Set to Array to avoid iteration issues if the Set changes during compile
          [...dependents].forEach(dependent => {
            console.log(
              `⟳ Lib changed (${path.basename(file)}). Recompiling: ${path.basename(dependent)}`
            );
            compileScssFile(dependent).catch(() => {});
          });
        }
      });

      server.watcher.on('add', file => {
        if (file.endsWith('.style.scss')) {
          compileScssFile(file).catch(() => {});
        }
      });
    }
  };
}
