# AGENTS.md

`outbook-player-playlist-item`: Lit playlist row. Wrapper `PlayerPlaylistItem(props)`.

## Layout

- `player-playlist-item.js` - element, events, wrapper.
- `_lib/` - cover, text, duration, play state, chapter time, track number; `constants.js` (`SIZES` M/L/XL).
- `_i18n/i18n.js` - synchronous `getStrings(lang)`, shallow merge over English.

## API

- Properties are listed in `README.md`; `chapters` and `indicators` are properties only.
- Indicators: `favorite`, `lyrics`, `chapters` (auto-added), `explicit`.
- Events (bubbling, composed): `playlist-item-action`, `playlist-item-toggle` (`expanded`), `playlist-item-chapter` (`timeInit` seconds, `trackIndex`).
- Wrapper callbacks: `eventFn`, `toggleFn`, `chapterFn`; `content` goes to slot `expandable`.

## Invariants and gotchas

- Row, expand toggle and chapters are `role="button"` divs: keep `tabindex` and Enter/Space handling.
- The toggle is a sibling of the main row, never nested in it.
- Chapter list renders only when `isCurrent`; highlighting needs `currentTime`.
- Play-state icon needs `isCurrent` and `playState` `playing`/`paused`.
- `ShowCover` passes module-level arrays to `player-artwork`; published artwork versions reset the error state on new arrays.
- `L`/`XL` hide track number and meta.
- `show-*` default to `true`; the converter treats `"false"` as false.

## Testing

- From repo root: `npx vitest run pkg/web-components/player-playlist-item` (only `trackNumber`); check the rest in Storybook.
