/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  width: 100%;
  --_radius: var(--outbook-player-mix-artwork--radius, 0.375rem);
  --outbook-player-artwork--radius: none;
  --_size: 2;
  --_background: var(
    --outbook-player-mix-artwork--background,
    light-dark(oklch(87% 0 0deg), oklch(37.1% 0 0deg))
  );
  --_gap: var(--outbook-player-mix-artwork--gap, 0);
}

.size-3 {
  --_size: 3;
}

.size-4 {
  --_size: 4;
}

.player-mix-artwork {
  position: relative;
  overflow: hidden;
  border-radius: var(--_radius);
  display: grid;
  grid-template-columns: repeat(var(--_size), 1fr);
  grid-template-rows: repeat(var(--_size), 1fr);
  gap: var(--_gap);
  background-color: var(--_background);
}`;
