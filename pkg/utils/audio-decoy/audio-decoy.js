import { AUDIO_URI_MP3 } from './_lib/audio.mp3.js';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

export function audioDecoy({ debug = false }) {
  return html`
    <audio
      src="${AUDIO_URI_MP3}"
      loop
      autoplay
      preload="auto"
      muted
      controls="${ifDefined(debug ? 'controls' : undefined)}"
      hidden="${ifDefined(debug ? 'hidden' : undefined)}"
    ></audio>
  `;
}
