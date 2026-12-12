---
name: outbook-create-component
description: Creates a web component directory structure under pkg/web-components/<component-name> populated with JavaScript, Storybook stories, SCSS styles, package.json, .npmignore, and Apache 2.0 license using an automated generator script.
---

# Web Component Generator Skill

This skill scaffolds a web component by running the automated generator script.

## Input Parameters

- `component-name`: Optional kebab-case name of the component (e.g., `user-avatar`, `custom-button`).

## Execution Steps

1. If the user provided a `<component-name>`, execute the Node.js script passing the name as an argument:
   ```bash
   node create-component.js <component-name>
   ```
2. If NO component name was provided, run the script interactively or ask the user for the component name first, then pass it to the script.
3. Verify that the files were generated under `pkg/web-components/<component-name>/`:
   - `<component-name>.js`
   - `<component-name>.d.ts`
   - `_i18n/i18n.js`
   - `_i18n/es.json`
   - `_i18n/en.json`
   - `_stories/<component-name>.stories.js`
   - `_style/<component-name>.style.scss`
   - `package.json`
   - `.npmignore`
   - `LICENSE`
4. Report the resulting file tree back to the user upon completion.
5. Add to workspaces in main `package.json`
