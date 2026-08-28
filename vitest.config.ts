import { defineConfig } from 'vitest/config';

export default defineConfig({
  ssr: {
    noExternal: ['haunted']
  },
  test: {
    include: ['pkg/**/*.test.{js,ts}', 'test/**/*.test.{js,ts}'],
    exclude: ['pkg/**/node_modules/*'],
    environment: 'jsdom'
  }
});
