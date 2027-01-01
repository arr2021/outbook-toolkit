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
  --_gap: 0.375rem;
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
  .player-playlist-item__main {
    --_block-time-format-direction: row;
    --_indicators-columns: 4;
    --_gap: 1rem;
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

.text-s {
  font-weight: var(--_playlist-font-weight);
  line-height: 150%;
}
.text-s {
  font-size: var(--_playlist-font-size-small);
}

.text-m {
  font-weight: var(--_playlist-font-weight);
  line-height: 150%;
}
.text-m {
  font-size: var(--_playlist-font-size);
}

.player-playlist-item {
  border-top: 1px solid var(--border-separator-color, currentColor);
  position: relative;
}
:host(:first-child) .player-playlist-item {
  border-top: 0;
}
.player-playlist-item.is-current::before {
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
.player-playlist-item.is-current::before {
  background-color: var(--pulse-bg-start);
  animation: colorPulse 3.2s ease infinite alternate-reverse;
  opacity: 0.3;
}

.player-playlist-item__row {
  display: flex;
  position: relative;
}

.toggle-content {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 3rem;
}

.toggle-content__button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  cursor: pointer;
}
.toggle-content__button:focus-visible {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: calc(-1 * (var(--outbook--focus-offset, 2px) + var(--outbook--focus-width, 2px)));
}

.content {
  padding: 0.5rem 1.5rem 0.5rem 0.5rem;
  z-index: 1;
  position: relative;
}
.content[hidden] {
  display: none;
}

.chapter-list {
  display: flex;
  flex-direction: column;
  padding: 0.5rem 0.5rem 0.5rem 2rem;
}

.chapter-list__toggle {
  z-index: 1;
  margin-bottom: 0.5rem;
}

.chapter-list__toggle-button {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}
.chapter-list__toggle-button:focus-visible {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: var(--outbook--focus-offset, 2px);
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
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: calc(-1 * (var(--outbook--focus-offset, 2px) + var(--outbook--focus-width, 2px)));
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

.player-playlist-item__main {
  display: flex;
  gap: var(--_gap);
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
.player-playlist-item__main:focus-visible {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: calc(-1 * (var(--outbook--focus-offset, 2px) + var(--outbook--focus-width, 2px)));
}
.player-playlist-item__main.is-current {
  --_playlist-font-weight: 500;
}

.player-playlist__item-group,
.player-playlist__item-block {
  display: flex;
  align-items: center;
  gap: var(--_gap);
  min-height: var(--_playlist-item-image-size);
}
.player-playlist__item-group.is-last-right,
.player-playlist__item-block.is-last-right {
  margin-left: auto;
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
  flex-shrink: 0;
}

.player-playlist__item-playing-icon-inner {
  width: 100%;
  aspect-ratio: 1 / 1;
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
  width: 2.375rem;
}`;
