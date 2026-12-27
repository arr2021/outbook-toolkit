import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fileURLToPath } from 'node:url';

// Helper for ES Modules path resolution
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to prompt user if argument is missing
async function getComponentName() {
  let rawInput = process.argv[2];

  if (!rawInput) {
    const rl = readline.createInterface({ input, output });
    try {
      rawInput = await rl.question('Enter component name: ');
    } finally {
      rl.close();
    }
  }

  // Trim and validate input
  rawInput = rawInput.trim();
  if (!rawInput) {
    console.error('❌ Error: Component name cannot be empty.');
    process.exit(1);
  }

  return rawInput;
}

async function run() {
  const rawInput = await getComponentName();

  // Convert input to kebab-case (e.g., "user-profile" or "UserProfile" -> "user-profile")
  const componentName = rawInput
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();

  // Convert kebab-case to PascalCase for JS Class names (e.g., "user-profile" -> "UserProfile")
  const componentPascal = componentName
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

  const rootDir = path.join(__dirname, '../../..');

  // Define target directory paths
  const targetDir = path.join(rootDir, 'pkg', 'web-components', componentName);
  const i18nDir = path.join(targetDir, '_i18n');
  const storiesDir = path.join(targetDir, '_stories');
  const styleDir = path.join(targetDir, '_style');
  const templatesDir = path.join(__dirname, 'templates');

  // Mapping of template sources to target destinations
  const fileMap = [
    {
      template: 'component.js.template',
      dest: path.join(targetDir, `${componentName}.js`)
    },
    {
      template: 'component.stories.js.template',
      dest: path.join(storiesDir, `${componentName}.stories.js`)
    },
    {
      template: 'component.style.scss.template',
      dest: path.join(styleDir, `${componentName}.style.scss`)
    },
    {
      template: 'package.json.template',
      dest: path.join(targetDir, 'package.json')
    },
    {
      template: 'component.d.ts.template',
      dest: path.join(targetDir, `${componentName}.d.ts`)
    },
    {
      template: 'npmignore.template',
      dest: path.join(targetDir, '.npmignore')
    },
    {
      template: 'AGENTS.md.template',
      dest: path.join(targetDir, 'AGENTS.md')
    },
    {
      template: 'LICENSE',
      dest: path.join(targetDir, 'LICENSE')
    },
    {
      template: 'i18n.js.template',
      dest: path.join(i18nDir, `i18n.js`)
    },
    {
      template: 'i18n-en.json.template',
      dest: path.join(i18nDir, `en.json`)
    },
    {
      template: 'i18n-es.json.template',
      dest: path.join(i18nDir, `es.json`)
    }
  ];

  // Helper to replace template tags
  function processTemplate(content) {
    return content
      .replaceAll('{{COMPONENT_NAME}}', componentName)
      .replaceAll('{{COMPONENT_NAME_PASCAL}}', componentPascal)
      .replaceAll('{{COMPONENT_CLASS}}', componentPascal);
  }

  try {
    // Ensure target directories exist
    fs.mkdirSync(i18nDir, { recursive: true });
    fs.mkdirSync(storiesDir, { recursive: true });
    fs.mkdirSync(styleDir, { recursive: true });

    console.log(
      `\n📁 Created folder structure at: pkg/web-components/${componentName}/`
    );

    // Process and write each file
    for (const { template, dest } of fileMap) {
      const templatePath = path.join(templatesDir, template);

      if (!fs.existsSync(templatePath)) {
        console.warn(
          `⚠️ Warning: Template "${template}" missing in templates/. Skipping...`
        );
        continue;
      }

      const rawContent = fs.readFileSync(templatePath, 'utf-8');
      const processedContent = processTemplate(rawContent);

      fs.writeFileSync(dest, processedContent, 'utf-8');
      console.log(`  └─ Created: ${path.relative(__dirname, dest)}`);
    }

    // Line wrapping depends on the name length, so templates alone can't be formatted
    try {
      execFileSync('npx', ['--no-install', 'oxfmt', targetDir], {
        cwd: rootDir,
        stdio: 'ignore'
      });
    } catch {
      console.warn('⚠️ Warning: oxfmt failed; run `npm run format`.');
    }

    console.log(`\n✅ Component "${componentName}" generated successfully!`);
  } catch (error) {
    console.error('❌ Failed to create component:', error.message);
    process.exit(1);
  }
}

run();
