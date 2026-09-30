/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  width: 100%;
  box-sizing: border-box;
  --outbook-player-controls--item-size: 2.5rem;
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

.akorde-bar {
  padding: 0.5rem 0;
  container-name: player-bar;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: var(--_bg-color);
  position: relative;
}
.akorde-bar.has-gradient::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.65;
  pointer-events: none;
  background: linear-gradient(145deg, var(--akorde--main-color-0) 0%, var(--akorde--main-color-1) 25%, var(--akorde--main-color-2) 50%, var(--akorde--main-color-3) 75%, var(--akorde--main-color-4) 100%);
}
.akorde-bar > * {
  position: relative;
}

@container player-bar (width >= 620px) {
  .akorde-bar__row {
    --outbook-player-controls--item-size: 3.5rem;
  }
  .akorde-bar__row--wrap {
    --_row-flex-direction: row;
    --_track-info-width: 33.33%;
    --_track-info-max-width: 18rem;
  }
  .is-expanded .akorde-bar__row--wrap {
    --_track-info-display: none;
  }
}
/*
.akorde-bar__row {
  display: flex;
  gap: 1rem;
  padding: 0 0.5rem;
  &.akorde-bar__row--wrap {
    flex-direction: var(--_row-flex-direction, column);
  }
}*/
.akorde-bar__row {
  display: flex;
  gap: 1rem;
}
.akorde-bar__row .akorde-bar__control-row {
  flex: 1 0 0;
}
.akorde-bar__row.akorde-bar__row--wrap {
  flex-direction: var(--_row-flex-direction, column);
  padding: 0 0.5rem;
}

.akorde-bar__track-info {
  width: var(--_track-info-width, 100%);
  max-width: var(--_track-info-max-width, 100%);
  display: var(--_track-info-display, flex);
  gap: 1rem;
  height: 4.5rem;
}

.akorde-bar__controls {
  flex: 1 0 0;
  display: flex;
  align-items: center;
}

.akorde-bar__progress {
  flex: 1 0 0;
}

.akorde-bar__toggle {
  height: 100%;
  aspect-ratio: 1/1;
  padding: 0.0625rem;
  cursor: pointer;
  border-radius: 50%;
  color: light-dark(oklch(14.5% 0 0deg), oklch(100% 0 0deg));
  background-color: light-dark(oklch(87% 0 0deg), oklch(43.9% 0 0deg));
}
.akorde-bar__toggle {
  height: 1.5rem;
}

.akorde-bar__artwork {
  aspect-ratio: 1/1;
}

.akorde-bar__track-info-items {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1 0 0;
}

.akorde-bar__track-info-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.75rem;
}

.akorde-bar__artwork {
  height: 100%;
}`;
