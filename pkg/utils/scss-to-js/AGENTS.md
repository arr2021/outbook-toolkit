# @arr2019/scss-to-js

SCSS to Lit `css` module compiler (Node). Entry: `scss-to-js.js`.

## Exports

- `scssToJs({ watch, entryPattern, watchPattern, style, linter })`: returns a chokidar watcher when `watch` is true.

## Repository consumers

`vite-plugin-scss-to-lit.js` (root): changes affect every `*.style.js`.

## Invariants

- Writes `*.style.js` next to `*.style.scss`; `@use` paths resolve from `node_modules` relative to cwd.
- Compile errors reject the call, except in watch mode (logged only).
- CSS is escaped for the `css` template literal.
- Dependency graph is module-global.
- Chokidar 5 takes no globs: the static prefix of `watchPattern` is watched.

## Test

`npx vitest run pkg/utils/scss-to-js`
