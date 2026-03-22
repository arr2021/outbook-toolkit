import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      'pkg/*',
      '!pkg/**/node_modules/*'
    ]
  }
});

