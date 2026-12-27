# @outbook/router

Minimal SPA router. Entry: `index.js`; logic: `_lib/router.js`.

## Exports

- `Router` (alias `MythicalRouter`): `get(path, handler).setName(name)`, `goTo(url)`, `notFoundHandler(cb)`, `init()`.

## Local validation consumer

- `src/js/main.js` uses the published package in the repository's demo/testing
  site. Keep this example working, but do not treat the demo as part of the
  package's publishable API.

## Invariants

- `{name}` matches one segment; the decoded value is in `req.param.name`.
- Handlers receive `(req, router)`; first registered match wins.
- Other path characters are used as regex source.
- History mode (default) matches `location.pathname`; `historyMode: false` matches the hash.
- Names are stored, but there is no lookup API.

## Test

`npx vitest run pkg/utils/router`
