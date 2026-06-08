import { html } from 'lit';
import { useState, virtual } from 'haunted';
import { playerAudioDecoy } from '../player-audio-decoy.js';

const MODES = ['audio', 'web-audio', 'auto'];

const interactivePreview = virtual(({ args }) => {
  const [isMounted, setIsMounted] = useState(false);

  return html`
    <section
      style="display:grid;gap:1rem;max-width:42rem;padding:1rem;border:1px solid currentColor;border-radius:0.75rem;"
    >
      <div style="display:grid;gap:0.25rem;">
        <strong>Interactive preview</strong>
        <span>Click mount to start the decoy in a user gesture.</span>
      </div>
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
        <button
          type="button"
          @click=${() => setIsMounted(true)}
          ?disabled=${isMounted}
        >
          Mount decoy
        </button>
        <button
          type="button"
          @click=${() => setIsMounted(false)}
          ?disabled=${!isMounted}
        >
          Unmount decoy
        </button>
      </div>
      <div
        style="min-height:5rem;padding:1rem;border:1px dashed currentColor;border-radius:0.5rem;display:flex;align-items:center;justify-content:center;"
      >
        ${isMounted
          ? playerAudioDecoy({
              ...args,
              mode: 'web-audio'
            })
          : html`<span>Decoy not mounted yet.</span>`}
      </div>
    </section>
  `;
});

export default {
  title: 'Components/PlayerAudioDecoy',
  tags: ['autodocs'],
  render: args => html`
    <section
      style="display:grid;gap:1rem;max-width:42rem;padding:1rem;border:1px solid currentColor;border-radius:0.75rem;"
    >
      <div style="display:grid;gap:0.25rem;">
        <strong>Mode: ${args.mode}</strong>
        <span>Debug: ${String(Boolean(args.debug))}</span>
      </div>
      <div
        style="min-height:5rem;padding:1rem;border:1px dashed currentColor;border-radius:0.5rem;display:flex;align-items:center;justify-content:center;"
      >
        ${playerAudioDecoy(args)}
      </div>
    </section>
  `,
  argTypes: {
    debug: { control: 'boolean' },
    mode: {
      control: { type: 'select' },
      options: MODES
    }
  }
};

export const Audio = {
  args: {
    debug: true,
    mode: 'audio'
  }
};

export const WebAudio = {
  args: {
    debug: true,
    mode: 'web-audio'
  }
};

export const Auto = {
  args: {
    debug: true,
    mode: 'auto'
  }
};

export const Silent = {
  args: {
    debug: false,
    mode: 'audio'
  }
};

export const InteractiveWebAudio = {
  render: args => interactivePreview(args),
  args: {
    debug: true,
    mode: 'web-audio'
  }
};
