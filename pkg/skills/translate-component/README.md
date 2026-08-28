# @outbook/skill-translate-component

Self-installable agent skill for translating a web component’s `_i18n` files in the Outbook monorepo structure.

## What it does

This skill collects the strings from an English source file and creates translated locale files for a component package, while keeping the original JSON structure intact.

It works with the repo pattern:

```text
pkg/web-components/<component-name>/_i18n/
  en.json
  es.json
  i18n.js
```

## Install

```bash
npm install --save-dev @outbook/skill-translate-component
```

## Usage

After installation, the skill is available through the agent skill directory:

```bash
npx @outbook/skill-translate-component
```

Manual installation:

```bash
node ./node_modules/@outbook/skill-translate-component/_bin/install.js
```

Then, from the repo root, list available locales:

```bash
node .agents/skills/outbook-translate-component/list-i18n-locales.js
```

The skill will:

1. read the existing English translations
2. detect missing locale files
3. create new locale JSON files
4. update `i18n.js` to register them

## Requirements

- the component must already have a valid `_i18n/en.json` file
- locale files are added without overwriting existing translations
- the output keeps the same keys and object structure as the source file

## License

Apache 2.0

