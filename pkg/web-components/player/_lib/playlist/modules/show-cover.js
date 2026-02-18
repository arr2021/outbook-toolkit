import { html } from 'lit';
import { getCover } from '../../get-cover.js';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';

export const ShowCover = ({ cover }) => {
  return html`
    ${PlayerArtwork({
      src1x: cover ? getCover(cover) : undefined,
      extraClasses: 'myth-playlist__item-block myth-playlist__item-image'
    })}
  `;
};
