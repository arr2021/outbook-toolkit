---
name: generate-web-component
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
   - `_stories/<component-name>.stories.js`
   - `_style/<component-name>.style.scss`
   - `package.json`
   - `.npmignore`
   - `LICENSE`
4. Report the resulting file tree back to the user upon completion.

---

### Recommended Skill Folder Layout

Keep the script, skill metadata, and templates together so the agent can execute the tool directly from the skill folder:

```text
.agent/skills/generate-web-component/
├── SKILL.md
├── create-component.js
└── templates/
    ├── component.js.template
    ├── component.stories.js.template
    ├── component.style.scss.template
    ├── package.json.template
    ├── npmignore.template
    └── LICENSE
```
