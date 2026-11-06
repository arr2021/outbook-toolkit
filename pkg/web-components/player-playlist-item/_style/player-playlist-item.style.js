/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  container-name: playlist-item;
  container-type: inline-size;
  display: block;
  --_playlist-font-weight: normal;
  --_playlist-size-factor: 1;
  --_playlist-font-size: 0.75rem;
  --_playlist-font-size-small: 0.625rem;
  --_playlist-item-image-size: 3rem;
  --_block-time-format-direction: column;
  --_indicators-columns: 2;
}

:host([size=S]) {
  --_playlist-font-size: 0.6875rem;
  --_playlist-font-size-small: 0.5625rem;
  --_playlist-item-image-size: 2.5rem;
  --_format-scale: 0.75;
}

:host([size=M]) {
  --_playlist-font-size: 0.75rem;
  --_playlist-font-size-small: 0.625rem;
  --_playlist-item-image-size: 3rem;
}

:host([size=L]) {
  --_playlist-font-size: 1rem;
  --_playlist-font-size-small: 0.75rem;
  --_playlist-item-image-size: 6rem;
}

:host([size=XL]) {
  --_playlist-font-size: 1.25rem;
  --_playlist-font-size-small: 0.875rem;
  --_playlist-item-image-size: 8rem;
}

@container playlist-item (width >= 640px) {
  .player-playlist-item {
    --_block-time-format-direction: row;
    --_indicators-columns: 4;
  }
}
@container playlist-item (width >= 896px) {}
* {
  box-sizing: border-box;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.track-text__item {
  font-weight: var(--_playlist-font-weight);
  font-size: var(--_playlist-font-size);
  line-height: 150%;
}
.track-text__item.size-small {
  font-size: var(--_playlist-font-size-small);
}

.player-playlist-item {
  display: flex;
  gap: 1rem;
  width: 100%;
  border: 0;
  padding: 0.5rem;
  position: relative;
  align-items: center;
  color: inherit;
  background: transparent;
  font: inherit;
  text-align: inherit;
  cursor: pointer;
}
.player-playlist-item:focus-visible {
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: -4px;
}
.player-playlist-item.is-current {
  --_playlist-font-weight: 600;
}

.player-playlist__item-group,
.player-playlist__item-block {
  display: flex;
  align-items: center;
  gap: 1rem;
  height: var(--_playlist-item-image-size);
}
.player-playlist__item-group.is-last-right,
.player-playlist__item-block.is-last-right {
  margin-left: auto;
  padding-left: 0.5rem;
}

.player-playlist__item-image {
  width: var(--_playlist-item-image-size);
  height: var(--_playlist-item-image-size);
  flex-shrink: 0;
}

.player-playlist__item-playing-icon {
  width: 1rem;
  height: 1rem;
  display: flex;
  align-items: center;
}

.player-playlist__item-playing-icon-inner {
  width: 100%;
  aspect-ratio: 1/1;
}

.group-items--indicators {
  display: grid;
  grid-template-columns: repeat(var(--_indicators-columns), auto);
  align-items: center;
  justify-items: center;
  gap: 0.5rem;
}

.player-playlist__item-indicator {
  display: flex;
  align-items: center;
}

.group-items--time-format {
  display: flex;
  align-items: center;
  flex-direction: var(--_block-time-format-direction);
  justify-content: center;
  gap: 0.5rem;
}

.group-items--file-format {
  transform: scale(var(--_format-scale, 1));
}`;
