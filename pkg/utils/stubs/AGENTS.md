# @outbook/stubs

Tiny placeholder functions. Entry: `index.js`; groups in `_lib/`.

## Exports

- Subpaths `./functions`, `./predicates`, `./async`, `./events`, all re-exported from the root.

## Repository consumers

`pkg/web-components/type-link` (`empty` from `@outbook/stubs/functions`).

## Invariants

- A new module needs both an `index.js` re-export and a `package.json` `exports` entry.
- `empty()` returns `undefined` (unlike `@arr2019/empty`, which returns `true`).
- Keep the README API list in sync.

## Test

`npx vitest run pkg/utils/stubs`
