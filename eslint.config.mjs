// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from 'eslint-plugin-storybook';

import globals from 'globals';
import pluginJs from '@eslint/js';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default [
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  pluginJs.configs.recommended,
  prettierRecommended,
  storybook,
  {
    rules: {
      'prettier/prettier': [
        'error',
        {
          trailingComma: 'none',
          arrowParens: 'avoid',
          tabWidth: 2,
          printWidth: 80,
          useTabs: false,
          semi: true,
          singleQuote: true
        }
      ]
    }
  },
  ...storybook.configs["flat/recommended"]
];
