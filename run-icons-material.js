import fs from 'node:fs';
import path from 'node:path';
// 1. Your list of icon names
import ICON_LIST from './config/icons-material.js';

// 2. Configuration
const OUTPUT_DIR = './pkg/icons/material';
const BASE_URL = name =>
  `https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/${name}/default/24px.svg`;

// List of JS reserved words that cannot be used as variable names
const RESERVED_WORDS = [
  'delete',
  'class',
  'implements',
  'interface',
  'package',
  'private',
  'protected',
  'public',
  'static',
  'yield',
  'let',
  'var',
  'const',
  'import',
  'export',
  'default',
  'function',
  'return',
  'try',
  'catch',
  'finally',
  'throw',
  'if',
  'else',
  'switch',
  'case',
  'break',
  'continue',
  'while',
  'do',
  'for',
  'in',
  'of',
  'this',
  'super',
  'new',
  'typeof',
  'void',
  'instanceof',
  'true',
  'false',
  'null',
  'undefined',
  'NaN',
  'Infinity',
  'index'
];

async function generate() {
  // Create the output directory if it doesn't exist (recursive ensures parent folders are made too)
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  console.log(`Processing ${ICON_LIST.length} icons into "${OUTPUT_DIR}"...`);

  // Array to hold the lines for index.js
  const indexExports = [];

  for (const name of ICON_LIST) {
    try {
      const response = await fetch(BASE_URL(name));

      if (!response.ok) {
        console.error(`❌ Failed to fetch: ${name}`);
        continue;
      }

      const svgText = await response.text();

      // Remove outer <svg> tags
      const innerContent = svgText
        .replace(/<svg[^>]*>/, '')
        .replace('</svg>', '')
        .trim();

      // 3. Construct the specific file content requested
      const fileContent = `import { svg } from 'lit';

export default svg\`${innerContent}\`;
`;

      // 4. Write individual file (e.g. icons/check.js)
      const filePath = path.join(OUTPUT_DIR, `${name}.js`);
      fs.writeFileSync(filePath, fileContent);

      // 5. Prepare export statement for index.js
      // Handle reserved words (e.g. 'delete' -> 'delete_')
      const exportName = RESERVED_WORDS.includes(name) ? `${name}_` : name;
      indexExports.push(
        `export { default as ${exportName} } from './${name}.js';`
      );

      console.log(`✅ Created: ${name}.js`);
    } catch (error) {
      console.error(`Error processing ${name}:`, error);
    }
  }

  // 6. Generate the index.js file
  if (indexExports.length > 0) {
    const indexContent = indexExports.join('\n') + '\n';
    fs.writeFileSync(path.join(OUTPUT_DIR, 'index.js'), indexContent);
    console.log(`\n📚 Generated index.js with ${indexExports.length} exports.`);
  }

  console.log('\n🎉 All files generated!');
}

generate();
