import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const CONFIG_PATH = path.join(ROOT, 'config', 'images.json');
const IMAGE_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.gif',
  '.tiff'
]);

async function targetExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

function optimize(image, ext) {
  switch (ext) {
    case '.jpg':
    case '.jpeg':
      return image.jpeg({ quality: 80, progressive: true, mozjpeg: true });
    case '.png':
      return image.png({ compressionLevel: 9 });
    case '.webp':
      return image.webp({ quality: 80 });
    case '.avif':
      return image.avif({ quality: 60 });
    default:
      return image;
  }
}

async function processType({
  name,
  source,
  target,
  sizes,
  densities = ['1x']
}) {
  const sourceDir = path.resolve(ROOT, source);
  const targetDir = path.resolve(ROOT, target);

  let entries;
  try {
    entries = await fs.readdir(sourceDir, { withFileTypes: true });
  } catch {
    console.warn(`[images] "${name}": source not found, skipping (${source})`);
    return { generated: 0, skipped: 0 };
  }

  const files = entries.filter(
    entry =>
      entry.isFile() &&
      IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
  );

  let generated = 0;
  let skipped = 0;

  for (const file of files) {
    const sourcePath = path.join(sourceDir, file.name);

    for (const size of sizes) {
      for (const density of densities) {
        const densityMultiplier = parseInt(density) || 1;
        const resizeSize = size * densityMultiplier;
        const outDir = path.join(targetDir, String(size), density);
        const targetPath = path.join(outDir, file.name);

        if (await targetExists(targetPath)) {
          skipped += 1;
          continue;
        }

        await fs.mkdir(outDir, { recursive: true });
        const ext = path.extname(file.name).toLowerCase();
        const image = sharp(sourcePath).resize({
          width: resizeSize,
          height: resizeSize,
          fit: 'inside',
          withoutEnlargement: true
        });
        await optimize(image, ext).toFile(targetPath);
        generated += 1;
      }
    }
  }

  console.log(
    `[images] "${name}": ${generated} generated, ${skipped} already exists`
  );
  return { generated, skipped };
}

export async function generateImages() {
  const raw = await fs.readFile(CONFIG_PATH, 'utf-8');
  const types = JSON.parse(raw);

  let total = { generated: 0, skipped: 0 };
  for (const type of types) {
    const result = await processType(type);
    total.generated += result.generated;
    total.skipped += result.skipped;
  }
  return total;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  generateImages()
    .then(({ generated, skipped }) => {
      console.log(
        `[images] done: ${generated} generated, ${skipped} already exists`
      );
    })
    .catch(error => {
      console.error('[images] failed:', error);
      process.exitCode = 1;
    });
}
