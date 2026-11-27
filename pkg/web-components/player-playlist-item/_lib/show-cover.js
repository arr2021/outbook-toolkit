import { html } from 'lit';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';
import { SIZES } from './constants.js';

// Stable references: new arrays on each render reset the artwork's error state.
const SIZES_BY_SIZE = Object.fromEntries(
  Object.entries(SIZES).map(([key, { real }]) => [key, [real]])
);
const NO_SOURCES = [];

export const ShowCover = ({ artwork, size }) => {
  return html`
    ${PlayerArtwork({
      src: artwork || undefined,
      sizes: SIZES_BY_SIZE[size],
      sources: NO_SOURCES,
      extraClasses: 'player-playlist__item-block player-playlist__item-image'
    })}
  `;
};
