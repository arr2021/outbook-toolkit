# @outbook/webcomponents-player-audio-decoy

Renders a silent playback decoy for autoplay and media-session workflows.
The package exports a Lit-based custom element for the Web Audio API variant
and a Lit helper that falls back to a muted, looping `<audio>` element backed
by an embedded silent MP3.

## Install

```bash
npm install @outbook/webcomponents-player-audio-decoy
```

## Usage

```js
import { html } from 'lit';
import { PlayerAudioDecoy } from '@outbook/webcomponents-player-audio-decoy';

export function PlayerShell() {
  return html`<section>${PlayerAudioDecoy({ debug: false })}</section>`;
}
```

To use the Web Audio API variant, pass `mode: 'web-audio'`.

```js
PlayerAudioDecoy({ mode: 'web-audio' });
```

`mode: 'auto'` selects the Web Audio variant when the browser supports it and
falls back to the embedded `<audio>` element otherwise.

When `debug` is enabled, the decoy becomes visible so you can inspect it during
development.

```js
PlayerAudioDecoy({ debug: true, mode: 'web-audio' });
```

To use the custom element directly, import the module once and place the tag in
markup:

```js
import '@outbook/webcomponents-player-audio-decoy/player-audio-decoy.js';
```

```html
<outbook-player-audio-decoy debug></outbook-player-audio-decoy>
```

## API

### `PlayerAudioDecoy(options)`

Returns a Lit template for either an `<audio>` element or the
`<outbook-player-audio-decoy>` Lit custom element.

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

- This package exports a Lit custom element plus a Lit template helper.
- The embedded audio is silent and exists to keep browser playback state alive
  without producing audible output.
- Because autoplay policies vary by browser, the element is still subject to
  normal user-agent restrictions.

## Development

Source lives in [`player-audio-decoy.js`](player-audio-decoy.js). The embedded source URI is
generated from [`_lib/audio.mp3.js`](./_lib/audio.mp3.js).
