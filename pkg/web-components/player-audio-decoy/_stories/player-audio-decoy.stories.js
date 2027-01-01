import { html } from 'lit';
import { PlayerAudioDecoy } from '../player-audio-decoy.js';

const MODES = ['audio', 'web-audio', 'auto'];

export default {
  component: 'outbook-player-audio-decoy',
  title: 'Components/PlayerAudioDecoy',
  tags: ['autodocs'],
  render: args => html`
    <div class="story-player-audio-decoy">
      <div class="story-player-audio-decoy__info">
        <strong>Mode: ${args.mode}</strong>
        <span>Debug: ${String(Boolean(args.debug))}</span>
      </div>
      <div class="story-player-audio-decoy__media">
        ${PlayerAudioDecoy(args)}
      </div>
    </div>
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
