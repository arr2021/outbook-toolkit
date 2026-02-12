import { html } from 'lit';
import '@outbook/webcomponents-player';
import { defaultPlaylist } from '../../../../../pkg/player/_stories/_lib/playlists.js';

export function ViewComponentPlayer() {
  return html`
    <div>
      <outbook-player .playlist="${defaultPlaylist}"></outbook-player>
    </div>
  `;
}
