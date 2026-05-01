import fs from 'node:fs/promises';
import path from 'node:path';

export function flags() {
  const inputDir = 'src/flags';
  const outputDir = 'pkg/web-components/clip-flag/_lib';
  const outputFile = 'list-flags.js';

  return {
    name: 'vite-plugin-flag-generator',

    // Run this when the build starts (or dev server starts)
    async buildStart() {
      const srcPath = path.resolve(inputDir);
      const outPath = path.resolve(outputDir, outputFile);

      // 1. Ensure output directory exists
      await fs.mkdir(path.dirname(outPath), { recursive: true });

      // 2. Read all SVG files
      const files = await fs.readdir(srcPath);
      const svgFiles = files.filter(file => file.endsWith('.svg'));

      // 3. Generate the object entries
      const entries = await Promise.all(
        svgFiles.map(async file => {
          const code = path.basename(file, '.svg').toLowerCase();
          const content = await fs.readFile(path.join(srcPath, file), 'utf-8');
          // Trim whitespace to keep file size down
          return `  ${code}: svg\`${content.trim()}\``;
        })
      );

      // 4. Construct the file content
      const fileContent = [
        "import { svg } from 'lit';",
        '',
        'export const flags = {',
        entries.join(',\n'),
        '};\n'
      ].join('\n');

      // 5. Write the file
      await fs.writeFile(outPath, fileContent);
      console.log(
        `[flag-generator] Generated ${outputFile} with ${entries.length} flags.`
      );
    }
  };
}
