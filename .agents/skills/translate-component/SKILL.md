---
name: translate-component
description: Translates a web component _i18n directory structure under pkg/web-components/<component-name>
---

# Web Component Generator Skill

This skill generates translations of a web component `_i18n` folder: `pkg/web-components/<component-name>/_i18n`.

## Input Parameters

- `component-name`: Optional kebab-case name of the component (e.g., `user-avatar`, `custom-button`).

## Execution Steps

1. If the user provided a `<component-name>`, proceed to 3. list languages
2. If NO component name was provided, run the script interactively or ask the user for the component name first, then proceed to 3. list languages.
3. List languages:
   ```bash
    node list-i18n-locales.js
   ```
4. Once read the list, proceed to generate translation files, and modify `i18n.js` accordingly.
