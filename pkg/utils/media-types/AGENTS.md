# @arr2019/media-types

Audio/video extension to MIME lookup. Entry: `index.js`; table: `_lib/core-media-types.js`.

## Exports

- `mediaTypes(extension)`: MIME string.

## Repository consumers

None in this repo.

## Invariants

- Case-insensitive; a leading dot is optional.
- Unknown or non-string input returns `application/octet-stream`.
- Only audio/video types are listed (no images).
- Publishes to `npm.digitalpapyrus.es`, not npmjs.

## Test

`npx vitest run pkg/utils/media-types`
