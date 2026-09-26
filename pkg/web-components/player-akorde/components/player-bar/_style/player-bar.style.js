/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  width: 100%;
  box-sizing: border-box;
  --outbook-player-controls--item-size: 2.5rem;
}

.akorde-bar {
  padding: 0.5rem 0;
  container-name: player-bar;
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@container player-bar (width >= 620px) {
  .akorde-bar__row {
    --outbook-player-controls--item-size: 4rem;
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
.akorde-bar__row {
  display: flex;
  gap: 1rem;
  padding: 0 0.5rem;
}
.akorde-bar__row.akorde-bar__row--wrap {
  flex-direction: var(--_row-flex-direction, column);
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
  background-color: lime;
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
  height: 100%;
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
}`;
