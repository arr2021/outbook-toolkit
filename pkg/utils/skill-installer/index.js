import fs from 'node:fs';
import path from 'node:path';

const defaultIgnoredNames = new Set([
  'README.md',
  'readme.md',
  'package.json',
  'package-lock.json',
  'npm-shrinkwrap.json',
  'bin',
  '_bin',
  '_skill'
]);

function _installSkill({
  sourceRoot,
  targetRoot,
  packageName,
  skillName,
  force = false,
  ignoredNames = []
} = {}) {
  if (!sourceRoot || !targetRoot || !packageName || !skillName) {
    throw new Error(
      'installSkill requires sourceRoot, targetRoot, packageName, and skillName.'
    );
  }

  const skillSourceRoot = fs.existsSync(path.join(sourceRoot, '_skill'))
    ? path.join(sourceRoot, '_skill')
    : sourceRoot;

  const ignoreSet = new Set([...defaultIgnoredNames, ...ignoredNames]);

  if (fs.existsSync(targetRoot) && !force) {
    throw new Error(
      `Target already exists: ${targetRoot}. Re-run with --force to overwrite.`
    );
  }

  if (force && fs.existsSync(targetRoot)) {
    fs.rmSync(targetRoot, { recursive: true, force: true });
  }

  fs.mkdirSync(targetRoot, { recursive: true });

  for (const entry of fs.readdirSync(skillSourceRoot, {
    withFileTypes: true
  })) {
    if (ignoreSet.has(entry.name)) {
      continue;
    }

    const sourcePath = path.join(skillSourceRoot, entry.name);
    const destPath = path.join(targetRoot, entry.name);

    if (entry.isDirectory()) {
      fs.cpSync(sourcePath, destPath, { recursive: true, force: true });
      continue;
    }

    fs.copyFileSync(sourcePath, destPath);
  }

  console.log(`Installed ${packageName} into ${targetRoot}`);
}

export function installSkill({
  packageName,
  skillName,
  sourceRoot,
  targetRoot
}) {
  const printUsage = () => {
    console.log(`Usage: npx ${packageName} [--force]`);
    console.log('');
    console.log(
      `Installs this skill into .agents/skills/${skillName} in the current project.`
    );
  };

  try {
    const args = process.argv.slice(2);
    const force = args.includes('--force') || args.includes('-f');

    if (
      args.includes('help') ||
      args.includes('--help') ||
      args.includes('-h')
    ) {
      printUsage();
      process.exit(0);
    }

    _installSkill({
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
}
