# AGENTS.md

`outbook-lyrics`: haunted component showing the current LRC line. Wrapper `Lyrics(props)`.

## Layout

- `lyrics.js` - loading, sync, rendering.
- `_lib/parse-lyric.js` - LRC to `{ time, text }[]`; `_lib/sync-lyric.js` - time to line index.

## API

- Attributes: `lang`, `route` (URL to fetch), `current-time` (seconds).
- Property `text`: inline LRC; takes precedence over `route`.
- No events. Standalone: not used by `outbook-player`; the consumer feeds the time.

## Behaviour and gotchas

- Parser accepts one leading `[mm:ss]`, `[mm:ss.xx]` or `[mm:ss.xxx]` per line and sorts by time; other lines are dropped.
- Before the first line, or on an empty line, the note-icon placeholder is shown.
- Load/parse failures render `notification-alert` (`role="alert"`).
- Changing `text`/`route` or disconnecting aborts the in-flight `fetch`.

## Testing

- From repo root: `npx vitest run pkg/web-components/lyrics`; Storybook stories cover text, route, empty and error states.
