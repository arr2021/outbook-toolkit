/* oxlint-disable */
import { css } from 'lit';

export default css`.skeleton-loader {
  --pulse-bg-start: blue;
  --pulse-bg-end: red;
}
@keyframes colorPulse {
  from {
    background-color: var(--pulse-bg-start);
  }
  to {
    background-color: var(--pulse-bg-end);
  }
}
.skeleton-loader {
  background-color: var(--pulse-bg-start);
  animation: colorPulse 3.2s ease infinite alternate-reverse;
  opacity: 0.3;
}

:host {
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
  --_more-options-size: 3rem;
  --pulse-bg-start: var(
    --player-playlist-item--pulse-bg-start,
    light-dark(oklch(97% 0 0deg), oklch(43.9% 0 0deg))
  );
  --pulse-bg-end: var(
    --player-playlist-item--pulse-bg-end,
    light-dark(oklch(92.2% 0 0deg), oklch(55.6% 0 0deg))
  );
}

:host([size=M]) {
  --_playlist-font-size: 1rem;
  --_playlist-font-size-small: 0.75rem;
  --_playlist-item-image-size: 3rem;
}

:host([size=L]) {
  --_playlist-font-size: 1.25rem;
  --_playlist-font-size-small: 1rem;
  --_playlist-item-image-size: 6rem;
}

:host([size=XL]) {
  --_playlist-font-size: 1.375rem;
  --_playlist-font-size-small: 1.125rem;
  --_playlist-item-image-size: 8rem;
}

@container playlist-item (width >= 640px) {
  .player-playlist-item {
    --_block-time-format-direction: row;
    --_indicators-columns: 4;
  }
}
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

.player-playlist-item-wrapper {
  border-top: 1px solid var(--border-separator-color, currentColor);
  position: relative;
}
:host(:first-child) .player-playlist-item-wrapper {
  border-top: 0;
}
.player-playlist-item-wrapper.is-current > .player-playlist-item__row:before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
}
@keyframes colorPulse {
  from {
    background-color: var(--pulse-bg-start);
  }
  to {
    background-color: var(--pulse-bg-end);
  }
}
.player-playlist-item-wrapper.is-current > .player-playlist-item__row:before {
  background-color: var(--pulse-bg-start);
  animation: colorPulse 3.2s ease infinite alternate-reverse;
  opacity: 0.3;
}

.player-playlist-item__row {
  display: flex;
  position: relative;
}

.more-options {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: var(--_more-options-size);
}

.more-options__button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  cursor: pointer;
}
.more-options__button:focus-visible {
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: -4px;
}

.expandable {
  padding: 0.5rem 1.5rem 0.5rem 0.5rem;
}
.expandable[hidden] {
  display: none;
}

.chapter-list {
  display: flex;
  flex-direction: column;
  padding: 0.5rem 0.5rem 0.5rem 2rem;
}

.chapter-list__toggle {
  margin-bottom: 0.5rem;
}

.chapter-list__toggle-button {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}
.chapter-list__toggle-button:focus-visible {
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: -4px;
}

.chapter-list__toggle-button-text {
  margin-right: 0.5rem;
  font-size: 0.875rem;
}

.chapter-item {
  --_chapter-weight: normal;
  --_chapter-radius: 0;
  position: relative;
  margin-bottom: 0.25rem;
  cursor: pointer;
}
.chapter-item:last-child {
  margin-bottom: 0;
}
.chapter-item.is-playing {
  --_chapter-weight: 500;
  --_chapter-radius: 0.375rem;
}
.chapter-item.is-playing:before {
  content: "";
  border-radius: var(--_chapter-radius);
  position: absolute;
  inset: 0;
  pointer-events: none;
}
@keyframes colorPulse {
  from {
    background-color: var(--pulse-bg-start);
  }
  to {
    background-color: var(--pulse-bg-end);
  }
}
.chapter-item.is-playing:before {
  background-color: var(--pulse-bg-start);
  animation: colorPulse 3.2s ease infinite alternate-reverse;
  opacity: 0.3;
}

.chapter-item__inner {
  padding: 0.25rem 0.375rem;
  display: flex;
  align-items: center;
  position: relative;
}
.chapter-item__inner:focus-visible {
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: -4px;
}

.chapter-item__status-play {
  margin-right: 0.5rem;
}

.chapter-item__title {
  font-weight: var(--_chapter-weight);
  flex: 1 0 0;
  font-size: 0.875rem;
}

.chapter-item__time-wrapper {
  margin-left: auto;
  display: flex;
}

.chapter-item__time {
  font-size: 0.75rem;
  line-height: 1.25rem;
}

.chapter-item__time--start {
  margin-left: 0.5rem;
  font-size: 0.625rem;
  padding-top: 0.25rem;
}

.player-playlist-item {
  display: flex;
  gap: 1rem;
  flex: 1 1 0;
  min-width: 0;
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
  grid-template-columns: repeat(min(var(--_indicators-columns), var(--_indicators-count, 1)), auto);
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
