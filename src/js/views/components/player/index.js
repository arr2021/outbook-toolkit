import { html } from 'lit';
import '@outbook/webcomponents-player';
import { defaultPlaylist } from '../../../../../pkg/web-components/player/_stories/_lib/playlists.js';

export function ViewComponentPlayer() {
  return html`
    <div class="rounded-lg relative overflow-hidden shadow-2xl">
      <outbook-player .playlist="${defaultPlaylist}"></outbook-player>
    </div>
  `;
}
