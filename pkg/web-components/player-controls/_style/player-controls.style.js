/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  width: 100%;
  --_item-size: var(
    --outbook-player-controls--item-size,
    1.75rem
  );
  --_more-controls-bg-color: var(--outbook-player-controls--bg-color);
  --_color-neutral: var(--outbook-player-controls--color-neutral);
  --_color-hover: var(--outbook-player-controls--color-hover);
}

[role=link],
[role=button],
button {
  cursor: pointer;
}
[role=link]:focus-visible,
[role=button]:focus-visible,
button:focus-visible {
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: 2px;
}

button {
  text-decoration: none;
  background-color: transparent;
  border: 0;
}

ul,
li {
  list-style: none;
  margin: 0;
}

.player-controls {
  position: relative;
}

.player-controls__body {
  display: flex;
  justify-content: center;
}

.player-controls__list {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 0;
}

.player-controls__list--overflow {
  position: relative;
}

.player-controls__more-controls {
  width: var(--_item-size);
  position: relative;
  margin-left: 0.5rem;
  display: flex;
  align-items: center;
}

.player-controls__more-controls-container {
  position: absolute;
  right: 0;
  bottom: 0;
  transform: translateY(-100%);
  max-width: 80dvw;
}

.player-controls__more-controls-container__inner {
  padding: 0.5rem;
  position: relative;
  background-color: var(--background-color);
}
.player-controls__more-controls-container__inner:after {
  content: "";
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 4px 6.9px 4px;
  border-color: transparent transparent var(--background-color) transparent;
  position: absolute;
  top: 100%;
  right: calc(var(--_item-size) / 2);
  transform: translateX(50%) rotate(180deg);
}

.player-controls__item {
  margin-right: 0.5rem;
  width: var(--_item-size);
  height: var(--_item-size);
  aspect-ratio: 1/1;
}
.player-controls__item.is-dummy {
  visibility: hidden;
  pointer-events: none;
  aspect-ratio: unset;
  height: 0;
  position: absolute;
}
.player-controls__more-controls > .player-controls__item {
  margin-right: 0;
}
.player-controls__list > .player-controls__item:last-child {
  margin-right: 0;
}

.player-controls__item-button {
  border: 0;
  padding: 0;
}

.player-controls__item-button,
.player-controls__item-button-icon {
  width: 100%;
  height: 100%;
  aspect-ratio: 1/1;
}

.player-controls__item-button {
  color: var(--_color-neutral);
  border-radius: 0.375rem;
}
.player-controls__item-button:hover {
  color: var(--_color--hover);
}
.player-controls__item-button.is-disabled {
  opacity: 0.4;
  cursor: default;
}
.player-controls__item-button.is-disabled:hover {
  color: var(--_color-neutral);
}

.player-controls__item-button-icon {
  font-size: var(--_item-size);
  text-decoration: none;
}`;
