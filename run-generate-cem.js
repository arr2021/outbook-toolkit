import { writeFileSync } from 'fs';
import { generateCem } from '@wc-toolkit/cem-generator';
import { litPlugin } from '@wc-toolkit/cem-generator-lit';
import { hauntedPlugin } from './cem-haunted-plugin.js';

const manifest = await generateCem({
  include: ['pkg/web-components/*/*.js'],
  exclude: [
    '**/*.d.ts',
    '**/_stories/**',
    '**/_lib/**',
    '**/_style/**',
    '**/_i18n/**'
  ],
  plugins: [litPlugin(), hauntedPlugin()]
});

writeFileSync('custom-elements.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(`custom-elements.json: ${manifest.modules.length} modules`);
