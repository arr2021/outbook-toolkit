import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

// Recreate __dirname for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Get workspaces from root package.json
const rootPackagePath = path.resolve(__dirname, 'package.json');

if (!fs.existsSync(rootPackagePath)) {
  console.error('❌ Root package.json not found.');
  process.exit(1);
}

// In ESM, we use fs to read JSON to avoid experimental import warnings
const rootPkg = JSON.parse(fs.readFileSync(rootPackagePath, 'utf8'));
const workspaces = rootPkg.workspaces;

if (!workspaces || !Array.isArray(workspaces)) {
  console.error('❌ No "workspaces" array found in root package.json.');
  process.exit(1);
}

// Helper to expand glob patterns
const getWorkspacePaths = patterns => {
  const paths = [];
  patterns.forEach(pattern => {
    const cleanPattern = pattern.replace(/\/$/, '');

    // Check for "packages/*" wildcard pattern
    if (cleanPattern.endsWith('/*')) {
      const parentDir = path.resolve(__dirname, cleanPattern.slice(0, -2));
      if (fs.existsSync(parentDir)) {
        const subdirs = fs.readdirSync(parentDir, { withFileTypes: true });
        subdirs.forEach(dirent => {
          if (dirent.isDirectory()) {
            paths.push(path.join(parentDir, dirent.name));
          }
        });
      }
    } else {
      // Direct path
      const directPath = path.resolve(__dirname, cleanPattern);
      if (fs.existsSync(directPath)) {
        paths.push(directPath);
      }
    }
  });
  return paths;
};

const workspacePaths = getWorkspacePaths(workspaces);
console.log(`🔍 Checking ${workspacePaths.length} workspaces...\n`);

let hasMismatch = false;

workspacePaths.forEach(wsPath => {
  const pkgPath = path.join(wsPath, 'package.json');

  if (!fs.existsSync(pkgPath)) {
    return;
  }

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

  if (pkg.private) {
    console.log(`⚪ ${pkg.name}: Private (Skipped)`);
    return;
  }

  const localVersion = pkg.version;

  try {
    const remoteVersion = execSync(`npm view ${pkg.name} version --json`, {
      stdio: ['pipe', 'pipe', 'ignore']
    })
      .toString()
      .trim()
      .replace(/"/g, '');

    if (remoteVersion === localVersion) {
      console.log(`✅ ${pkg.name}: ${localVersion} (Aligned)`);
    } else {
      console.log(
        `⚠️  ${pkg.name}: Local (${localVersion}) !== Remote (${remoteVersion})`
      );
      hasMismatch = true;
    }
    // eslint-disable-next-line no-unused-vars
  } catch (error) {
    console.log(`🆕 ${pkg.name}: ${localVersion} (Not found in registry)`);
    hasMismatch = true;
  }
});

console.log('\n--- Summary ---');
if (hasMismatch) {
  console.log('❌ Some versions are not aligned or not published.');
  process.exit(1);
} else {
  console.log('✨ All public packages are aligned with the registry.');
  process.exit(0);
}
