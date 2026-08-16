import fs from 'node:fs';
import path from 'node:path';

const defaultIgnoredNames = new Set([
  'README.md',
  'readme.md',
  'package.json',
  'package-lock.json',
  'npm-shrinkwrap.json',
  'bin'
]);

export function installSkill({
  sourceRoot,
  targetRoot,
  packageName,
  skillName,
  force = false,
  ignoredNames = []
} = {}) {
  if (!sourceRoot || !targetRoot || !packageName || !skillName) {
    throw new Error('installSkill requires sourceRoot, targetRoot, packageName, and skillName.');
  }

  const ignoreSet = new Set([...defaultIgnoredNames, ...ignoredNames]);

  if (fs.existsSync(targetRoot) && !force) {
    throw new Error(`Target already exists: ${targetRoot}. Re-run with --force to overwrite.`);
  }

  fs.mkdirSync(targetRoot, { recursive: true });

  for (const entry of fs.readdirSync(sourceRoot, { withFileTypes: true })) {
    if (ignoreSet.has(entry.name)) {
      continue;
    }

    const sourcePath = path.join(sourceRoot, entry.name);
    const destPath = path.join(targetRoot, entry.name);

    if (entry.isDirectory()) {
      fs.cpSync(sourcePath, destPath, { recursive: true, force: true });
      continue;
    }

    fs.copyFileSync(sourcePath, destPath);
  }

  console.log(`Installed ${packageName} into ${targetRoot}`);
}
