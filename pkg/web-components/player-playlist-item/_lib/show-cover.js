import { html } from 'lit';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';

export const ShowCover = ({ artwork }) => {
  return html`
    ${PlayerArtwork({
      src: artwork || undefined,
      sizes: [48],
      extraClasses: 'player-playlist__item-block player-playlist__item-image'
    })}
  `;
};
