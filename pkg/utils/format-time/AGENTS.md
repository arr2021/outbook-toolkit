# @outbook/format-time

Seconds formatter. Entry: `format-time.js`; shared logic in `_lib/`.

## Exports

- `readable(seconds)`: `04:05`, or `1:04:05` with hours.
- `iso(seconds)`: ISO 8601 duration, e.g. `PT4M5S`.

## Repository consumers

`pkg/web-components/player-timeline`, `pkg/web-components/player-playlist-item`.

## Gotchas

- Input is floored seconds; non-finite input counts as `0`. Negative values are not supported.
- Some consumers pin an exact version; check their `package.json` when releasing.

## Test

`npx vitest run pkg/utils/format-time`
