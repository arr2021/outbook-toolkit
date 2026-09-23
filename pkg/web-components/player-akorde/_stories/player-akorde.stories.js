import { html } from 'lit';
import { getPlayerController } from '../_lib/player-registry.js';
import { PlayerAkordeBar, PlayerAkordePanel } from '../player-akorde.js';
import { defaultPlaylist } from '../../player/_stories/_lib/playlists.js';
import { palettes } from '@outbook/colorful';

const { oklch: colorful } = palettes;
const player = getPlayerController('main-player');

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
        color: #111;
      }

      body {
        min-height: 50dvh;
      }

      .app {
        min-height: 50dvh;
        display: grid;
        grid-template-rows: minmax(0, 1fr) auto;
        padding: 8px;
      }

      main {
        position: relative;
        min-height: 0;
        overflow: hidden;
        padding: 24px;
        background: ${colorful.neutral['200']};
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
