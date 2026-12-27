---
name: local-translate-component
description: Translates a web component _i18n directory structure under pkg/web-components/<component-name>
---

# Web Component Translator Skill

This skill generates translation files for a web component's `_i18n` folder: `pkg/web-components/<component-name>/_i18n`.

## Input Parameters

- `component-name`: Optional kebab-case name of the component (e.g., `user-avatar`, `custom-button`).

## Execution Steps

1. If NO `<component-name>` was provided, ask the user for it before proceeding.
2. Verify `pkg/web-components/<component-name>/_i18n/en.json` exists. If not, stop and inform the user — `en.json` is required as the translation source.
3. Read `en.json` to understand the string keys and source values that need translating.
4. Check which locale `.json` files already exist in the `_i18n` folder — **do not overwrite existing locale files**.
5. List all available locales (run from the repo root):
   ```bash
   node .agents/skills/local-translate-component/list-i18n-locales.js
   ```
6. For each locale **not already present**, create `<locale>.json` in the `_i18n` folder with all keys from `en.json` translated to that language. Keep the same JSON structure and key names as `en.json`.
7. Update `_i18n/i18n.js` to import and register all locales (including newly added ones). Keep the file's existing exported function and behavior (`loadLiterals`, `getI18n` or `getStrings`). Only if `i18n.js` does not exist, use this pattern:

   ```js
   import defaultLiterals from './en.json';
   import es from './es.json';
   // ... one import per locale

   const literals = {
     en: defaultLiterals,
     es
     // ... one entry per locale
   };

   /**
    * @param {string} lang - ISO language code.
    * @returns {Promise<Object>} Resolved with the language object.
    */
   export async function loadLiterals(lang) {
     const key = String(lang).trim().toLowerCase();
     return Promise.resolve(literals[key] || defaultLiterals);
   }
   ```
