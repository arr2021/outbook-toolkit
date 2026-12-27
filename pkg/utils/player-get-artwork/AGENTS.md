# @outbook/player-get-artwork

Artwork URL templating. Entry: `player-get-artwork.js`.

## Exports

- `playerGetArtwork({ artwork, size, density })`: URL or `undefined`.

## Repository consumers

`pkg/web-components/player` (`_lib/get-cover-url.js`, `_lib/setup-media-session.js`).

## Invariants

- Replaces every `[size]` and `[density]`; values are URI-encoded.
- Returns `undefined` for blank artwork or a placeholder without a value.
- URLs without placeholders are returned trimmed.

## Test

`npx vitest run pkg/utils/player-get-artwork`
