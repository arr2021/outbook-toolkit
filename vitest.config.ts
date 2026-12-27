import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

export default defineConfig({
  ssr: {
    noExternal: ['haunted']
  },
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['pkg/**/*.test.{js,ts}', 'test/**/*.test.{js,ts}'],
          exclude: ['pkg/**/node_modules/*'],
          environment: 'jsdom'
        }
      },
      {
        plugins: [storybookTest({ configDir: '.storybook' })],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: 'chromium' }]
          },
          setupFiles: ['.storybook/vitest.setup.js']
        }
      }
    ]
  }
});
