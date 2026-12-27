# @outbook/numbers

Number predicates. Entry: `index.js`; one file and test per predicate in `src/`.

## Exports

- `isInteger(n)`, `isEven(n)`, `isOdd(n)`, `isHexadecimal(value)`.

## Repository consumers

None in this repo.

## Invariants

- `isEven`/`isOdd` throw `TypeError` for non-integers; `isInteger` returns `false`.
- `isHexadecimal`: strings only, trimmed, optional `#`, exactly 3, 6 or 8 hex digits (4 is rejected).

## Test

`npx vitest run pkg/utils/numbers`
