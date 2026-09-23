import { html } from 'lit';
import { playerGetArtwork } from '@outbook/player-get-artwork';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';

export const ShowCover = ({ artwork }) => {
  return html`
    ${PlayerArtwork({
      src1x: artwork ? playerGetArtwork({ src: artwork, size: 48 }) : undefined,
      src2x: artwork ? playerGetArtwork({ src: artwork, size: 96 }) : undefined,
      extraClasses: 'player-playlist__item-block player-playlist__item-image'
    })}
  `;
};
