import { html } from 'lit';
import { getPlayerController } from '../_lib/player-registry.js';
import { PlayerAkordeBar, PlayerAkordePanel } from '../player-akorde.js';
import { defaultPlaylist } from '../../player/_stories/_lib/playlists.js';

const player = getPlayerController('main-player');

// oxlint-disable-next-line no-unused-vars
const helixPlaylist = [
  {
    id: '1',
    title: 'SoundHelix Song 1',
    artist: 'SoundHelix',
    format: 'mp3',
    duration: 0,
    file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: '2',
    title: 'SoundHelix Song 2',
    artist: 'SoundHelix',
    format: 'mp3',
    duration: 0,
    file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: '3',
    title: 'SoundHelix Song 3',
    artist: 'SoundHelix',
    format: 'mp3',
    duration: 0,
    file: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  }
];

player.setPlaylist(defaultPlaylist);

const compoundDecorator = (Story, { parameters }) => {
  return html`
    <style>
      * {
        box-sizing: border-box;
      }

      html,
      body {
        margin: 0;
        min-height: 100%;
        font-family: system-ui, sans-serif;
        background: #fff;
        color: #111;
      }

      body {
        min-height: 50dvh;
      }

      .app {
        min-height: 50dvh;
        display: grid;
        grid-template-rows: minmax(0, 1fr) auto;
      }

      main {
        position: relative;
        min-height: 0;
        overflow: hidden;
        padding: 24px;
      }

      .content {
        max-width: 760px;
      }

      .secondary-area {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }

      .secondary-area audio-player-panel[open] {
        pointer-events: auto;
      }

      footer {
        position: sticky;
        bottom: 0;
      }
    </style>
    <div
      class="app ${parameters.isDark === true ? 'is-dark' : 'is-light'} accent-${parameters.accent || 'default'}"
    >
      <main>
        <div class="content">
          <h1>Compound audio player</h1>
          <p>
            El área primaria vive en el footer y el panel secundario ocupa el
            área principal. Ambos comparten el mismo controller mediante
            <code>player-id="main-player"</code>.
          </p>
        </div>

        <div class="secondary-area">${Story()}</div>
      </main>

      <footer>${PlayerAkordeBar()}</footer>
    </div>
  `;
};

export default {
  title: 'Components/PlayerAkorde',
  tags: ['autodocs'],
  decorators: [compoundDecorator],
  render: () => PlayerAkordePanel()
};

export const Default = {};
