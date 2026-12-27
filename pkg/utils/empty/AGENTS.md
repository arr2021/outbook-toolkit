# @arr2019/empty

Default no-op callback. Entry: `empty.js`.

## Exports

- `empty()`: returns `true`.

## Repository consumers

`pkg/utils/router-navigate` (default `cb`).

## Gotchas

- Differs from `empty` in `@outbook/stubs`, which returns `undefined`; do not swap them blindly.
- Publishes to `npm.digitalpapyrus.es`, not npmjs.
