import { html } from 'lit';
import { playerGetArtwork } from '@outbook/player-get-artwork';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';

export const ShowCover = ({ cover }) => {
  return html`
    ${PlayerArtwork({
      src1x: cover ? playerGetArtwork(cover) : undefined,
      extraClasses: 'player-playlist__item-block player-playlist__item-image'
    })}
  `;
};
