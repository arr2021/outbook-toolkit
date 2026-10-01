/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: none;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  --outbook-badge-default--text-color: ;
  --_accent-0: oklch(100% 0 0deg);
  --_accent-50: var(--akorde-player--color-accent-50, oklch(98.5% 0 0deg));
  --_accent-100: var(--akorde-player--color-accent-100, oklch(97% 0 0deg));
  --_accent-200: var(--akorde-player--color-accent-200, oklch(92.2% 0 0deg));
  --_accent-300: var(--akorde-player--color-accent-300, oklch(87% 0 0deg));
  --_accent-400: var(--akorde-player--color-accent-400, oklch(70.8% 0 0deg));
  --_accent-500: var(--akorde-player--color-accent-500, oklch(55.6% 0 0deg));
  --_accent-600: var(--akorde-player--color-accent-600, oklch(43.9% 0 0deg));
  --_accent-700: var(--akorde-player--color-accent-700, oklch(37.1% 0 0deg));
  --_accent-800: var(--akorde-player--color-accent-800, oklch(26.9% 0 0deg));
  --_accent-900: var(--akorde-player--color-accent-900, oklch(20.5% 0 0deg));
  --_accent-950: var(--akorde-player--color-accent-950, oklch(14.5% 0 0deg));
  --_accent-1000: oklch(0% 0 0deg);
  --_bg-color: light-dark(var(--_accent-0), var(--_accent-600));
  --outbook-player-artwork--background-color: light-dark(
    var(--_accent-200),
    var(--_accent-700)
  );
  --outbook-player-artwork--text-color: light-dark(
    var(--_accent-900),
    var(--_accent-50)
  );
  --outbook-player-artwork--crystal-background: light-dark(
    var(--_accent-100),
    var(--_accent-900)
  );
  --outbook-player-artwork--crystal-border: light-dark(
    var(--_accent-200),
    var(--_accent-600)
  );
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
  background: var(--_bg-color);
  display: flex;
  flex-direction: column;
  position: relative;
  background: light-dark(oklch(98.5% 0 0deg), oklch(20.5% 0 0deg));
}
.akorde-panel__inner.has-gradient::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.45;
  pointer-events: none;
  background: linear-gradient(145deg, var(--akorde--main-color-0) 0%, var(--akorde--main-color-1) 25%, var(--akorde--main-color-2) 50%, var(--akorde--main-color-3) 75%, var(--akorde--main-color-4) 100%);
}
.akorde-panel__inner > * {
  position: relative;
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

.akorde-panel__artwork {
  aspect-ratio: 1/1;
}

.akorde-panel__track-info-items {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1 0 0;
}

.akorde-panel__track-info-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 1rem;
}

.akorde-panel__artwork {
  width: 100%;
}

.akorde-panel__track-info {
  width: 33%;
  max-width: 16rem;
  display: var(--_track-info-display, none);
  flex-direction: column;
  gap: 0.5rem;
}

ol,
li {
  margin: 0;
  padding: 0;
  list-style: none;
}

.akorde-panel__playlist-item {
  border-top: 1px solid light-dark(oklch(87% 0 0deg), oklch(70.8% 0 0deg));
}
.akorde-panel__playlist-item:first-child {
  border-top: none;
}
.akorde-panel__playlist-item.is-current {
  background-color: light-dark(var(--_accent-200), var(--_accent-700));
}

button {
  min-height: 36px;
}`;
