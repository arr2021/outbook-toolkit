import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { mergeConfig } from 'vite';

/** @type { import('@storybook/web-components-vite').StorybookConfig } */
const config = {
  stories: ['../src/**/*.mdx', '../pkg/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  core: {
    disableTelemetry: true
  },
  addons: [
    getAbsolutePath('@chromatic-com/storybook'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('@storybook/addon-vitest')
  ],
  framework: {
    name: getAbsolutePath('@storybook/web-components-vite'),
    options: {
      customElementsManifest: '../custom-elements.json'
    }
  },
  staticDirs: [{ from: '../public/images', to: '/assets/images' }],
  async viteFinal(config) {
    return mergeConfig(config, {});
  }
};
export default config;

function getAbsolutePath(value) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
