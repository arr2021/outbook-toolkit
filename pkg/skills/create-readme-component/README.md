# @outbook/skill-create-readme-component

Self-installable agent skill that generates a package README for an Outbook web component using the repo’s standard documentation structure.

## What it does

This skill creates a `README.md` for a component package using the same structure and conventions used by the family of `@outbook/webcomponents-*` packages.

It focuses on:

- installation steps
- Lit Element usage examples
- direct HTML usage examples
- properties table
- events section
- styling notes
- custom properties table
- package metadata and license

## Install

```bash
npm install --save-dev @outbook/skill-create-readme-component
```

## Usage

```bash
npx @outbook/skill-create-readme-component
```

This installs the skill into `.agents/skills/outbook-create-readme-component` and makes it available to the coding agent or editor integration.

Manual install in a repo:

```bash
node ./node_modules/@outbook/skill-create-readme-component/_bin/install.js
```

## Typical output

The skill reads the source component and writes a README in the component package directory, usually:

```text
pkg/web-components/<component-name>/README.md
```

It follows the repo’s house style and aims for the same ordering and section layout across all component packages.

## Notes

The skill expects a real component implementation in context and derives the docs from actual API surface details such as:

- custom element tag name
- reactive properties
- event dispatches
- CSS custom properties
- shadow DOM or light DOM behavior

## License

Apache 2.0

