/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: none;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

:host([open]) {
  display: block;
}

.akorde-panel,
.akorde-panel__inner {
  width: 100%;
  height: 100%;
  overflow: hidden;
  box-sizing: border-box;
}

.akorde-panel {
  container-name: player-panel;
  container-type: inline-size;
}

.akorde-panel__inner {
  padding: 0.125rem 0.5rem 0.5rem 0.5rem;
  background: light-dark(oklch(100% 0 0deg), oklch(26.9% 0 0deg));
  display: flex;
  flex-direction: column;
}

@container player-panel (width >= 620px) {
  .akorde-panel__inner {
    --_track-info-display: flex;
  }
}
.akorde-panel__header {
  display: flex;
  justify-content: flex-end;
  padding: 0 0 0.5rem 0;
  height: 1.5rem;
}

.akorde-panel__toggle {
  height: 100%;
  aspect-ratio: 1/1;
  padding: 0.0625rem;
  cursor: pointer;
  border-radius: 50%;
  color: light-dark(oklch(14.5% 0 0deg), oklch(100% 0 0deg));
  background-color: light-dark(oklch(87% 0 0deg), oklch(43.9% 0 0deg));
}

.akorde-panel__body {
  display: flex;
  flex: 1 0 0;
  overflow: hidden;
  gap: 1.5rem;
}

.akorde-panel__playlist {
  flex: 1 0 0;
  overflow: hidden;
  display: flex;
}

.akorde-panel__track-info {
  width: 33%;
  max-width: 16rem;
  display: var(--_track-info-display, none);
  flex-direction: column;
  gap: 0.5rem;
}

.artist {
  margin-top: 4px;
  font-size: 14px;
}

ol,
li {
  margin: 0;
  padding: 0;
  list-style: none;
}

.akorde-panel__playlist-item {
  border-top: 1px solid light-dark(oklch(37.1% 0 0deg), oklch(92.2% 0 0deg));
}
.akorde-panel__playlist-item:first-child {
  border-top: none;
}
.akorde-panel__playlist-item.is-current {
  background-color: light-dark(oklch(87% 0 0deg), oklch(37.1% 0 0deg));
}

button {
  min-height: 36px;
}`;
