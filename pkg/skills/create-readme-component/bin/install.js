#!/usr/bin/env node

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { installSkill } from '@outbook/skill-installer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const sourceRoot = path.resolve(__dirname, '../_skill');
const skillName = 'create-readme-component';
const targetRoot = path.join(process.cwd(), '.agents', 'skills', skillName);
const packageName = '@outbook/skill-create-readme-component';

const printUsage = () => {
  console.log('Usage: npx @outbook/skill-create-readme-component [--force]');
  console.log('');
  console.log('Installs this skill into .agents/skills/create-readme-component in the current project.');
};

try {
  const args = process.argv.slice(2);
  const force = args.includes('--force') || args.includes('-f');

  if (args.includes('help') || args.includes('--help') || args.includes('-h')) {
    printUsage();
    process.exit(0);
  }

  installSkill({
    sourceRoot,
    targetRoot,
    packageName,
    skillName,
    force
  });
} catch (error) {
  console.error(error.message);
  printUsage();
  process.exit(1);
}
