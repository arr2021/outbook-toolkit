import { generateImages } from './run-images.js';

export function images() {
  return {
    name: 'vite-plugin-image-thumbnails',

    async buildStart() {
      const { generated, skipped } = await generateImages();
      console.log(
        `[image-thumbnails] ${generated} generated, ${skipped} up to date`
      );
    }
  };
}
