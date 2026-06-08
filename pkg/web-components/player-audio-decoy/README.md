# @outbook/webcomponents-player-audio-decoy

Renders a silent playback decoy for autoplay and media-session workflows.
The default implementation uses a muted, looping `<audio>` element backed by an
embedded silent MP3. A Web Audio API variant is also available when you want a
context-driven decoy instead of a media element.

## Install

```bash
npm install @outbook/audio-decoy
```

## Usage

```js
import { html } from 'lit';
import { playerAudioDecoy } from '@outbook/webcomponents-player-audio-decoy';

export function PlayerShell() {
  return html` <section>${playerAudioDecoy({ debug: false })}</section> `;
}
```

To use the Web Audio API variant, pass `mode: 'web-audio'`.

```js
playerAudioDecoy({ mode: 'web-audio' });
```

`mode: 'auto'` selects the Web Audio variant when the browser supports it and
falls back to the embedded `<audio>` element otherwise.

When `debug` is enabled, the decoy becomes visible so you can inspect it during
development.

```js
playerAudioDecoy({ debug: true, mode: 'web-audio' });
```

## API

### `playerAudioDecoy(options)`

Returns a Lit template for either an `<audio>` element or a Web Audio decoy.

- `options.debug`:
  - `false` by default.
  - When `true`, makes the decoy visible for inspection.
- `options.mode`:
  - `"audio"` by default.
  - `"web-audio"` renders the Web Audio API variant when available.
  - `"auto"` uses the Web Audio API variant when available and otherwise falls
    back to the embedded `<audio>` element.

Rendered element behavior:

- The `<audio>` variant uses an embedded `data:` URI as its source.
- The `<audio>` variant sets `autoplay`, `loop`, `muted`, and `preload="auto"`.
- The Web Audio variant creates a silent looping buffer inside an
  `AudioContext`.
- Both variants stay hidden in normal use.

## Notes

- This package exports a Lit template helper.
- The embedded audio is silent and exists to keep browser playback state alive
  without producing audible output.
- Because autoplay policies vary by browser, the element is still subject to
  normal user-agent restrictions.

## Development

Source lives in [`player-audio-decoy.js`](player-audio-decoy.js). The embedded source URI is
generated from [`_lib/audio.mp3.js`](./_lib/audio.mp3.js).
