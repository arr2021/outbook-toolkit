# @outbook/resolve-locale

Component locale resolution. Entry: `resolve-locale.js`.

## Exports

- `resolveLocale(element, fallback = 'en')`.

## Repository consumers

`pkg/web-components/color-switch`, `pkg/web-components/type-link`, create-component template.

## Invariants

- Order: `element.lang`, `element.locale`, closest `[lang]`, `<html lang>`, `fallback`.
- `closest()` does not cross shadow roots.
- Returns the value unnormalized (`es-ES` stays `es-ES`).

## Test

`npx vitest run pkg/utils/resolve-locale`
