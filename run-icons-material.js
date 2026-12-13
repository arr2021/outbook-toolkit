import fs from 'node:fs';
import path from 'node:path';
// 1. Your list of icon names
import ICON_LIST from './config/icons-material.js';

// 2. Configuration
const OUTPUT_DIR = './pkg/design/icons/material';
const BASE_URL = (name, style = 'outlined', filled = false) => {
  const styleMap = {
    outlined: 'materialsymbolsoutlined',
    rounded: 'materialsymbolsrounded',
    sharp: 'materialsymbolssharp',
    filled: 'materialsymbolsfilled'
  };
  const stylePath = styleMap[style] || styleMap.outlined;
  return `https://fonts.gstatic.com/s/i/short-term/release/${stylePath}/${name}/${filled ? 'fill1' : 'default'}/24px.svg`;
};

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
  const indexDeclarations = [];

  for (const icon of ICON_LIST) {
    const { name, style, export: exportProp, aliases, filled } = icon;
    const iconNameForFile = exportProp || name;
    const iconNameForExport = exportProp || name;

    try {
      const response = await fetch(BASE_URL(name, style, filled));

      if (!response.ok) {
        console.error(
          `❌ Failed to fetch: ${name} (style: ${style || 'outlined'})`
        );
        continue;
      }

      const svgText = await response.text();

      // Remove outer <svg> tags
      const innerContent = svgText
        .replace(/<svg[^>]*>/, '')
        .replace('</svg>', '')
        .trim();
      const defaultNameForExport = RESERVED_WORDS.includes(iconNameForExport)
        ? `${iconNameForExport}_`
        : iconNameForExport;

      // 3. Construct the specific file content requested
      let fileContent = `import { svg } from 'lit';

export const ${defaultNameForExport} = svg\`${innerContent}\`;
`;

      // Add aliases directly to the file content
      if (aliases && aliases.length > 0) {
        aliases.forEach(alias => {
          const aliasExportName = RESERVED_WORDS.includes(alias)
            ? `${alias}_`
            : alias;
          fileContent += `export const ${aliasExportName} = ${defaultNameForExport};\n`;
        });
      }

      // 4. Write individual file (e.g. icons/check.js)
      const filePath = path.join(OUTPUT_DIR, `${iconNameForFile}.js`);
      fs.writeFileSync(filePath, fileContent);

      const declarations = [
        `export const ${defaultNameForExport}: SVGTemplateResult;`
      ];
      if (aliases && aliases.length > 0) {
        aliases.forEach(alias => {
          const aliasExportName = RESERVED_WORDS.includes(alias)
            ? `${alias}_`
            : alias;
          declarations.push(
            `export const ${aliasExportName}: SVGTemplateResult;`
          );
        });
      }
      const declarationContent = `import type { SVGTemplateResult } from 'lit';

${declarations.join('\n')}
`;
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `${iconNameForFile}.d.ts`),
        declarationContent
      );

      // 5. Prepare export statement for index.js - now uses export *
      indexExports.push(`export * from './${iconNameForFile}.js';`);
      indexDeclarations.push(`export * from './${iconNameForFile}.d.ts';`);

      console.log(
        `✅ Created: ${iconNameForFile}.js (style: ${style || 'outlined'}, exports: ${iconNameForExport}${aliases && aliases.length > 0 ? ', ' + aliases.join(', ') : ''})`
      );
    } catch (error) {
      console.error(
        `Error processing ${name} (style: ${style || 'outlined'}):`,
        error
      );
    }
  }

  // 6. Generate the index.js file
  if (indexExports.length > 0) {
    const indexContent = indexExports.join('\n') + '\n';
    fs.writeFileSync(path.join(OUTPUT_DIR, 'index.js'), indexContent);
    console.log(`\n📚 Generated index.js with ${indexExports.length} exports.`);

    const indexDeclarationContent = indexDeclarations.join('\n') + '\n';
    fs.writeFileSync(
      path.join(OUTPUT_DIR, 'index.d.ts'),
      indexDeclarationContent
    );
    console.log(
      `📘 Generated index.d.ts with ${indexDeclarations.length} exports.`
    );
  }

  console.log('\n🎉 All files generated!');
}

generate();
