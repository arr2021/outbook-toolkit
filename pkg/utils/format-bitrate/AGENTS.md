# @outbook/format-bitrate

Bits-per-second formatter. Entry: `index.js`; logic: `src/format-bitrate.js`.

## Exports

- `formatBitrateDecimal({ bitrate })`: `Kbps`/`Mbps`, base 1000.
- `formatBitrateBinary({ bitrate })`: `Kibps`/`Mibps`, base 1024.

## Repository consumers

None in this repo.

## Invariants

- Returns `null` for missing, blank, negative or non-finite input.
- Two decimals, runtime locale.
- `formatBitrate` with `threshold`/`locale` options is internal (not exported by the entry).

## Test

`npx vitest run pkg/utils/format-bitrate`
