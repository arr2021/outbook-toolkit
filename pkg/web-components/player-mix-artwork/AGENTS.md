# AGENTS.md

`outbook-player-mix-artwork`: square grid of artwork tiles. Lit element; wrapper `PlayerMixArtwork({ items, size, shuffle })`.

## Layout

- `player-mix-artwork.js` - element and wrapper.
- `_lib/constants.js` - `SIZES` (2, 3, 4), `DEFAULT_SIZE` (2).

## API

- `items` (property): array of `{ src, sizes, sources }`, forwarded to `outbook-player-artwork`.
- `size`: grid side; other values fall back to 2.
- `shuffle`: boolean. No events.

## Behaviour and gotchas

- Shows the first `size * size` items, padded with empty (fallback) tiles; shuffle only reorders that selection.
- Shuffle runs on every render, so any re-render may reorder tiles.
- A null/undefined `items` is treated as empty.
- The host sets `--outbook-player-artwork--radius: none`; the grid rounds its own corners.
- Tiles are decorative; consumers provide any label.
- Not used by `outbook-player`.

## Testing

- No unit tests. Check the Storybook stories.
