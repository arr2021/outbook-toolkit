# AGENTS.md

`outbook-player`: audio player with playlist. Haunted component; wrapper `Player(props)`.

## Layout

- `player.js` - state, `<audio>` control, rendering.
- `_lib/playlist`, `_lib/track-info`, `_lib/controls`, `_lib/track-text` - internal render parts.
- `_lib/setup-media-session.js` - OS media controls.
- `_lib/get-background-color.js`, `order-by-luminance.js`, `rgb-to-hex.js` - cover-derived gradient (`color.js`).
- `_style/player.style.scss` includes the mixins in `_style/_modules/`.

## API

- Attributes: `lang`, `show-artwork`, `show-track-number`, `show-file-extension` (`"false"` disables), `playlist-align` (`left`/`right`).
- `playlist` is a JS property only. Track: `file` (required), `title`, `artist`, `album`, `artwork` (`[size]`/`[density]` template), `duration`, `format`; `cover.extension` only sets the Media Session MIME type; `metadata.chapters` feeds the timeline.
- `Player({ extraClasses, ... })` maps `extraClasses` to the host `class`.
- No public events of its own.

## Interaction with sibling packages

- `player-playlist-item`: one per track; `eventFn` selects it, `chapterFn` seeks. Track fields are spread into its props; `lang` and the current item's `currentTime` are passed on.
- `player-timeline`: receives `duration`, `currentTime`, `currentItem`, `lang`; its `reposition` event seeks.
- `player-artwork`: track info cover.
- `player-audio-decoy`: rendered in `auto` mode only while playing.
- `scrollable`: scrolls to the item on the document-level `scrollToPlayingItem` event (next/previous/auto-advance).

## Invariants and gotchas

- Track validity is defined by `isValidTrackIndex` (non-empty string `file`).
- Changing the file at the selected index stops playback.
- Media Session is a page-wide singleton: only the owner `Symbol` may clear it or set playback state.
- Autoplay of a selected track is guarded by `playbackRequestRef`; cancel it on stop/pause/error so stale `canplay` listeners cannot start audio.
- `isPlaying` follows native `play`/`pause` events.
- The playlist item list is a haunted `virtual()`.
- Disabled opacity comes from `props.disabled-opacity()` (`@outbook/design-decisions/custom-properties`).

## Testing

- From repo root: `npx vitest run pkg/web-components/player/` (trailing slash excludes sibling `player-*`).
- Tests cover `_lib` and language forwarding (`player.test.js`).
- Verify playback manually in Storybook (`_stories/_lib/playlists.js`).
