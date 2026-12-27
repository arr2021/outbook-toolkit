# @outbook/capabilities

Browser capability checks. Entry: `capabilities.js`; implementations in `_lib/`.

## Exports

- `isTouch()`: `true` if `'ontouchstart' in window`.

## Repository consumers

`pkg/web-components/player-timeline`.

## Gotchas

- Needs `window` when called; not SSR-safe.
- Detects touch-event support, not the input currently in use.

## Test

`npx vitest run pkg/utils/capabilities`
