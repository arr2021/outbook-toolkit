# @outbook/random-integer

Random integer in a range. Entry: `index.js`; logic: `src/random-integer.js`.

## Exports

- `randomInteger({ min = 0, max = 10, inclusive = false })`.

## Repository consumers

None in this repo.

## Invariants

- `max` is excluded unless `inclusive: true`.
- Throws `TypeError` for non-finite/non-number bounds, `RangeError` if `min > max`.
- Pass integer bounds; uses `Math.random()` (not cryptographic).

## Test

`npx vitest run pkg/utils/random-integer`
