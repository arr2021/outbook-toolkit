#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { builtinModules } from 'node:module';

const root = path.resolve(import.meta.dirname, '../../..');
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const read = file => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '');

const rootPackage = readJson(path.join(root, 'package.json'));
const rootIndex = read(path.join(root, 'index.js'));
const rootReadme = read(path.join(root, 'README.md'));

// Known exceptions, documented in the root AGENTS.md
const notWorkspaces = new Set(['pkg/utils/custom-event']);

const walk = (dir, visit) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules') {
      continue;
    }

    const file = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      walk(file, visit);
    } else {
      visit(file);
    }
  }
};

const packageDirs = [];
walk(path.join(root, 'pkg'), file => {
  if (path.basename(file) === 'package.json') {
    packageDirs.push(path.dirname(file));
  }
});

const isRuntimeSource = file =>
  file.endsWith('.js') &&
  !/(\.test|\.stories)\.js$/.test(file) &&
  !/[\\/](_stories|test|templates)[\\/]/.test(file);

const exportTargets = value => {
  if (typeof value === 'string') {
    return [value];
  }

  return value ? Object.values(value).flatMap(exportTargets) : [];
};

const importPattern =
  /^\s*(?:(?:import|export)\s+(?:[\w*{}\s,]+\s+from\s+)?|.*\bimport\()['"]([^'"]+)['"]/gm;

const problems = [];

for (const dir of packageDirs.sort()) {
  const relative = path.relative(root, dir).split(path.sep).join('/');
  const manifest = readJson(path.join(dir, 'package.json'));
  const report = message => problems.push(`${relative}: ${message}`);

  if (!fs.existsSync(path.join(dir, 'AGENTS.md'))) {
    report('missing AGENTS.md');
  }

  if (!read(path.join(dir, '.npmignore')).split('\n').includes('AGENTS.md')) {
    report('.npmignore does not list AGENTS.md');
  }

  if (!notWorkspaces.has(relative)) {
    if (!rootPackage.workspaces.includes(relative)) {
      report('not in root workspaces');
    }

    if (!rootReadme.includes(`${relative}/`)) {
      report('not listed in root README.md');
    }
  }

  if (
    relative.startsWith('pkg/web-components/') &&
    !rootIndex.includes(`./${relative}/`)
  ) {
    report('not exported from root index.js');
  }

  const declared = new Set([
    manifest.name,
    ...Object.keys(manifest.dependencies ?? {}),
    ...Object.keys(manifest.peerDependencies ?? {})
  ]);

  walk(dir, file => {
    if (!isRuntimeSource(file)) {
      return;
    }

    for (const [, specifier] of read(file).matchAll(importPattern)) {
      if (/^(\.|\/|node:)/.test(specifier)) {
        continue;
      }

      const name = specifier
        .split('/')
        .slice(0, specifier.startsWith('@') ? 2 : 1)
        .join('/');

      // scss-to-js writes a `lit` import into the files it generates
      if (relative === 'pkg/utils/scss-to-js' && name === 'lit') {
        continue;
      }

      if (!declared.has(name) && !builtinModules.includes(name)) {
        report(`${path.relative(dir, file)} imports undeclared "${name}"`);
      }
    }
  });

  const targets = [
    manifest.main,
    manifest.types,
    ...exportTargets(manifest.exports)
  ].filter(target => target && !target.includes('*'));

  for (const target of new Set(targets)) {
    if (!fs.existsSync(path.join(dir, target))) {
      report(`package.json points to missing file ${target}`);
    }
  }
}

console.log(
  problems.length
    ? [...new Set(problems)].join('\n')
    : `${packageDirs.length} packages OK`
);
process.exitCode = problems.length ? 1 : 0;
