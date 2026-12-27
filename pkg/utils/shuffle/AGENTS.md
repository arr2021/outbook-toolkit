# @outbook/shuffle

Fisher–Yates shuffle. Entry: `index.js`; logic: `src/shuffle.js`.

## Exports

- `shuffle(source)`: new shuffled array.

## Repository consumers

`pkg/web-components/player-mix-artwork`.

## Invariants

- Never mutates the input; copy is shallow.
- Accepts any iterable; `null`/`undefined` throws.
- Uses `Math.random()` (not cryptographic).

## Test

`npx vitest run pkg/utils/shuffle`
