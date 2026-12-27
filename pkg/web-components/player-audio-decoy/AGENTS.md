# AGENTS.md

`outbook-player-audio-decoy`: silent looping playback. Lit element; wrapper `PlayerAudioDecoy({ debug, mode })`.

## Layout

- `player-audio-decoy.js` - element and wrapper.
- `_lib/audio.mp3.js` - embedded silent MP3 data URI (`AUDIO_URI_MP3`).

## API

- `mode: 'audio'` (default) renders a plain muted `<audio autoplay loop>`, not the custom element.
- `mode: 'web-audio'` or `'auto'` renders the custom element when `AudioContext` exists, else the `<audio>` fallback.
- Element attribute: `debug` (shows the element). No events.

## Invariants and gotchas

- Must stay inaudible: gain 0 and an empty buffer.
- `disconnectedCallback` stops the source and closes the `AudioContext`; keep that cleanup.
- Autoplay policy can leave the context suspended.
- `player` renders it with `mode: 'auto'` only while playing.

## Testing

- No unit tests. Use the Storybook stories (`Audio`, `WebAudio`, `Auto`).
