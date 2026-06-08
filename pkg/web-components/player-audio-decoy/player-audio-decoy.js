import { AUDIO_URI_MP3 } from './_lib/audio.mp3.js';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';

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

class AudioDecoyWebAudioElement extends HTMLElement {
  static observedAttributes = ['debug'];

  #audioContext = null;
  #gainNode = null;
  #sourceNode = null;
  #debug = false;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.#debug = this.getAttribute('debug') !== null;
    this.#render();
    void this.#start();
  }

  disconnectedCallback() {
    this.#stop();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) {
      return;
    }

    if (name === 'debug') {
      this.#debug = newValue !== null;
    }

    if (this.isConnected) {
      this.#render();
    }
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
        if (this.#debug) {
          console.warn('Audio decoy resume failed', err);
        }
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
      if (this.#debug) {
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

  #render() {
    if (!this.shadowRoot) {
      return;
    }

    this.hidden = !this.#debug;
    this.shadowRoot.innerHTML = this.#debug
      ? `
          <style>
            :host {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              min-width: 12rem;
              min-height: 2rem;
              padding: 0.25rem 0.5rem;
              border-radius: 0.5rem;
              font: 12px/1.4 system-ui, sans-serif;
              color: inherit;
              background: color-mix(in oklab, currentColor 12%, transparent);
            }
          </style>
          <span>Web Audio decoy active</span>
        `
      : '';
  }
}

if (!customElements.get(WEB_AUDIO_DECOY_TAG)) {
  customElements.define(WEB_AUDIO_DECOY_TAG, AudioDecoyWebAudioElement);
}

export function playerAudioDecoy({ debug = false, mode = 'audio' } = {}) {
  const shouldUseWebAudio =
    mode === 'web-audio'
      ? supportsWebAudio()
      : mode === 'auto' && supportsWebAudio();

  if (shouldUseWebAudio) {
    return html` <outbook-audio-decoy ?debug=${debug}></outbook-audio-decoy> `;
  }

  return renderAudioElement({ debug });
}
