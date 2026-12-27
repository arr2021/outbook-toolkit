# AGENTS.md

`outbook-player-artwork`: Lit cover image with fallback icon. Wrapper `PlayerArtwork(props)`.

## Layout

- `player-artwork.js` - element, wrapper; re-exports `DEFAULT_SIZES`, `hasSizeTemplate`.
- `_lib/artwork-src.js` - pure URL/srcset builders.

## API

- `src`: URL, or template with `[size]`/`[density]`.
- `sizes`, `sources` (`{ media, sizes, src }`): property, or JSON attribute.
- `natural-ratio`, `has-crystal` booleans; `icon` (property only, default `music_note`). No events.

## Behaviour and gotchas

- Only `sizes[0]` is used; `srcset` has `1x`/`2x` density descriptors.
- Fallback (no source, or image error) forces `naturalRatio` false and restores it afterwards.
- The error state resets when `src` or the content of `sources` changes.
- The image is decorative (`alt=""`); consumers provide the text alternative.
- Used by `player` (track info), `player-playlist-item` and `player-mix-artwork`; check them after API changes.

## Testing

- From repo root: `npx vitest run pkg/web-components/player-artwork` (needs the root jsdom config).
