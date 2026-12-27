# @outbook/i18n

Locale registry (not a translation runtime). Entry: `index.js`; data: `_lib/locales.js`.

## Exports

- `LOCALES`: `{ code: native language name }`.
- `LIST_LOCALES`: `Object.keys(LOCALES)`.

## Repository consumers

Web component stories, the create-component story template, `.agents/skills/local-translate-component/list-i18n-locales.js`.

## Invariants

- Keys are two-letter language codes, kept alphabetical.
- Adding a locale here widens story selectors and the translation target list; it does not add translations.
