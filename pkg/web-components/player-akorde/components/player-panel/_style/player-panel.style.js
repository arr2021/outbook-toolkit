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

.akorde-panel {
  width: 100%;
  height: 100%;
  overflow: auto;
  box-sizing: border-box;
  padding: 1rem;
  background: #f5f5f5;
  border-bottom: 1px solid #ccc;
}

.akorde-panel__close {
  height: 2rem;
  width: 2rem;
}

.akorde-panel__body {
  display: flex;
  gap: 1.5rem;
}

.akorde-panel__playlist {
  flex: 1 0 0;
}

.akorde-panel__track-info {
  width: 33%;
  max-width: 16rem;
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
