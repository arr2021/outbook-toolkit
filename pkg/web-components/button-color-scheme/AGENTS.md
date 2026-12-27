# AGENTS.md

`outbook-button-color-scheme`: light/dark toggle. Wrapper `ButtonColorScheme(props)`.

## Layout

- `_lib/constants.js`: sizes `auto` (default), `XS`, `S`, `M`, `L`.
- `_i18n/i18n.js`: `getStrings(lang)`, exact key match with `en` fallback.

## Theme handling

- State lives in a `LuminMystic` instance (`@outbook/lumin-mystic`) passed as the `themeManager` property.
  It sets classes on `<html>` and persists the choice in storage.
- The wrapper creates a new manager on every call
  (`classDark`, `classLight`, `storageContext` default `session`).
- `_syncThemeManager()` subscribes and calls `init()` for whichever manager is assigned while connected,
  and calls `destroy()` on the replaced or disconnected one. Use one manager per element.
- Instances sync through the `window` event `lumin-mystic:change`, detail `{ isDark }`.

## API

- Properties: `themeManager` (no attribute), `textVisibility` (`text-visibility`: `label` or `visible`),
  `size`, `lang`, `isDark`.
- The control is a `div role="button"`; keep Enter/Space handling and the text label
  (visually hidden unless `visible`).
- CSS: `--outbook-button-color-scheme--color`, `--outbook-button-color-scheme--color-hover`.

Test: `npx vitest run pkg/web-components/button-color-scheme`.
