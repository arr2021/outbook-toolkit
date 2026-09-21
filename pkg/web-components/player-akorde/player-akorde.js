import { html } from 'lit';
import './components/player-bar/player-bar.js';
import './components/player-panel/player-panel.js';

export function PlayerAkordeBar() {
  return html`<audio-player-bar player-id="main-player"></audio-player-bar>`;
}

export function PlayerAkordePanel() {
  return html`<audio-player-panel
    player-id="main-player"
  ></audio-player-panel>`;
}
