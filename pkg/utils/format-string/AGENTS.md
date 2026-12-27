# @outbook/format-string

Placeholder interpolation. Entry: `format-string.js`; types: `format-string.d.ts`.

## Exports

- `formatString(template, values = [], named = {})`: replaces `[0]` from `values` and `{key}` from `named`.

## Repository consumers

`pkg/web-components/player-playlist-item`.

## Gotchas

- Missing or nullish values become an empty string.
- Inserted values are not interpolated again.
- Output is not HTML-escaped.
- Keep the `.d.ts` signature in sync.

## Test

`npx vitest run pkg/utils/format-string`
