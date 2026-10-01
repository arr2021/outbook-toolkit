import { html } from 'lit';
import { getPlayerController } from '../_lib/player-registry.js';
import { PlayerAkordeBar, PlayerAkordePanel } from '../player-akorde.js';
import { longPlaylist } from '../../player/_stories/_lib/playlists.js';
import { palettes } from '@outbook/colorful';

const { oklch: colorful } = palettes;
const player = getPlayerController('main-player');

player.setPlaylist(longPlaylist);

const viewportHeight = '60dvh';

const compoundDecorator = (Story, { parameters }) => {
  return html`
    <style>
      * {
        box-sizing: border-box;
      }

      :root {
        color-scheme: light;
      }
      :root:has(.is-dark) {
        color-scheme: dark;
      }

      html,
      body {
        margin: 0;
        min-height: 100%;
        font-family: system-ui, sans-serif;
      }

      body {
        min-height: ${viewportHeight};
      }

      .app {
        min-height: ${viewportHeight};
        display: grid;
        grid-template-rows: minmax(0, 1fr) auto;
        padding: 8px;
        color: light-dark(${colorful.neutral['900']}, ${colorful.basic.white});
      }

      main {
        position: relative;
        min-height: 0;
        overflow: hidden;
        padding: 24px;
        background: light-dark(
          ${colorful.neutral['200']},
          ${colorful.neutral['900']}
        );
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
      class="${parameters.isDark === true ? 'is-dark' : 'is-light'} accent-${parameters.accent || 'default'}"
    >
      <div class="app">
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
    </div>
  `;
};

export default {
  title: 'Components/PlayerAkorde',
  tags: ['autodocs'],
  decorators: [compoundDecorator],
  render: () => PlayerAkordePanel()
};

const defaultParams = {
  isDark: false,
  accent: 'default'
};

export const Default = {
  parameters: {
    ...defaultParams
  }
};

export const Dark = {
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const Accent = {
  parameters: {
    ...defaultParams,
    accent: 'indigo'
  }
};

export const DarkAccent = {
  parameters: {
    ...defaultParams,
    isDark: true,
    accent: 'indigo'
  }
};
