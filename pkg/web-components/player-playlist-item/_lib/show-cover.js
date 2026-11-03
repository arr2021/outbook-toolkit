import { html } from 'lit';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';
import { SIZES } from './constants.js';

export const ShowCover = ({ artwork, size }) => {
  return html`
    ${PlayerArtwork({
      src: artwork || undefined,
      sizes: [SIZES[size].real],
      extraClasses: 'player-playlist__item-block player-playlist__item-image'
    })}
  `;
};
