import { html, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { AUDIO_URI_MP3 } from './_lib/audio.mp3.js';
import styleComponent from './_style/player-audio-decoy.style.js';

const WEB_AUDIO_DECOY_TAG = 'outbook-player-audio-decoy';

function supportsWebAudio() {
  if (typeof window === 'undefined') {
    return false;
  }

  return Boolean(window.AudioContext || window.webkitAudioContext);
}

function renderAudioElement({ debug = false }) {
  return html`
    <audio
      src="${AUDIO_URI_MP3}"
      loop
      autoplay
      preload="auto"
      muted
      controls="${ifDefined(debug ? 'controls' : undefined)}"
      hidden="${ifDefined(debug ? undefined : 'hidden')}"
    ></audio>
  `;
}

class PlayerAudioDecoyElement extends LitElement {
  static properties = {
    debug: { type: Boolean, reflect: true }
  };

  static styles = styleComponent;

  #audioContext = null;
  #gainNode = null;
  #sourceNode = null;

  constructor() {
    super();
    this.debug = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this.hidden = !this.debug;
    void this.#start();
  }

  updated(changedProperties) {
    if (changedProperties.has('debug')) {
      this.hidden = !this.debug;

      if (this.debug) {
        void this.#start();
      }
    }
  }

  disconnectedCallback() {
    this.#stop();
    super.disconnectedCallback();
  }

  async #start() {
    if (!supportsWebAudio()) {
      return;
    }

    const AudioContextImpl = window.AudioContext || window.webkitAudioContext;

    if (!this.#audioContext) {
      this.#audioContext = new AudioContextImpl();
      this.#gainNode = this.#audioContext.createGain();
      this.#gainNode.gain.value = 0;
      this.#gainNode.connect(this.#audioContext.destination);
    }

    const audioContext = this.#audioContext;

    if (audioContext.state === 'suspended') {
      try {
        await audioContext.resume();
      } catch (err) {
        if (this.debug) {
          console.warn('Audio decoy resume failed', err);
        }
        return;
      }
    }

    this.#stopSource();

    const sourceNode = audioContext.createBufferSource();
    const silentBuffer = audioContext.createBuffer(
      1,
      audioContext.sampleRate,
      audioContext.sampleRate
    );

    sourceNode.buffer = silentBuffer;
    sourceNode.loop = true;
    sourceNode.connect(this.#gainNode || audioContext.destination);
    sourceNode.start();
    this.#sourceNode = sourceNode;
  }

  #stopSource() {
    if (!this.#sourceNode) {
      return;
    }

    try {
      this.#sourceNode.onended = null;
      this.#sourceNode.stop();
      this.#sourceNode.disconnect();
    } catch (err) {
      if (this.debug) {
        console.warn('Audio decoy stop failed', err);
      }
    }

    this.#sourceNode = null;
  }

  #stop() {
    this.#stopSource();

    if (this.#audioContext && this.#audioContext.state !== 'closed') {
      this.#audioContext.close().catch(() => {});
    }

    this.#audioContext = null;
    this.#gainNode = null;
  }

  render() {
    const mainClasses = classMap({
      'player-audio-decoy': true,
      'player-audio-decoy--debug': this.debug
    });
    if (!this.debug) {
      return html``;
    }

    return html`<div class="${mainClasses}">Web Audio decoy active</div>`;
  }
}

if (!customElements.get(WEB_AUDIO_DECOY_TAG)) {
  customElements.define(WEB_AUDIO_DECOY_TAG, PlayerAudioDecoyElement);
}

export function PlayerAudioDecoy({ debug = false, mode = 'audio' } = {}) {
  const shouldUseWebAudio =
    mode === 'web-audio'
      ? supportsWebAudio()
      : mode === 'auto' && supportsWebAudio();

  if (shouldUseWebAudio) {
    return html`
      <outbook-player-audio-decoy ?debug=${debug}></outbook-player-audio-decoy>
    `;
  }

  return renderAudioElement({ debug });
}
