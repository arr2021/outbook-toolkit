# @outbook/skill-create-component

Self-installable agent skill that scaffolds a new Outbook web component package under `pkg/web-components/<component-name>`.

## What it does

This skill creates a package skeleton with:

- component logic file
- Storybook stories
- SCSS styles
- localization files
- `package.json`
- `.npmignore`
- `LICENSE`
- generated style scaffold

It is designed for the repo’s standard web-component layout and follows the conventions used across `outbook-toolkit`.

## Install

```bash
npm install --save-dev @outbook/skill-create-component
```

## Usage

After installation, the package exposes the skill installer binary. In a repo with the project structure already in place, run:

```bash
npx @outbook/skill-create-component
```

This installs the skill under `.agents/skills/outbook-create-component` and makes it available to compatible AI agents.

If you want to trigger it manually in a local project:

```bash
node ./node_modules/@outbook/skill-create-component/_bin/install.js
```

## Generated component workflow

The skill expects a kebab-case component name. From the repository root:

```bash
node .agents/skills/outbook-create-component/create-component.js user-avatar
```

It will scaffold the structure below:

```text
pkg/web-components/user-avatar/
  user-avatar.js
  user-avatar.d.ts
  package.json
  LICENSE
  .npmignore
  AGENTS.md
  _i18n/
    en.json
    es.json
    i18n.js
  _stories/
    user-avatar.stories.js
  _style/
    user-avatar.style.scss
```

## License

Apache 2.0
