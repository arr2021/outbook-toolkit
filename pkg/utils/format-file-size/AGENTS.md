# @outbook/format-file-size

Byte-size formatter. Entry: `index.js`; logic: `src/format-file-size.js`.

## Exports

- `formatFileSize({ size })`: string such as `"2 KB"`.

## Repository consumers

None in this repo.

## Invariants

- Base 1024, labels `B`–`TB`.
- Integers have no decimals; other values have two.
- Negative or non-numeric input returns `"0 B"`.
- Takes an object argument, not a number.

## Test

`npx vitest run pkg/utils/format-file-size`
