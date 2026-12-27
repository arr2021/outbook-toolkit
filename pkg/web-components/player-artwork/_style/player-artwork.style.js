/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  --_ratio: 1 / 1;
  --_radius: var(--outbook-player-artwork--radius, 0.375rem);
  --_background-color: var(
    --outbook-player-artwork--background-color,
    light-dark(oklch(92.2% 0 0deg), oklch(37.1% 0 0deg))
  );
  --_text-color: var(
    --outbook-player-artwork--text-color,
    light-dark(oklch(20.5% 0 0deg), oklch(98.5% 0 0deg))
  );
  --crystal--background: var(
    --outbook-player-artwork--crystal-background,
    light-dark(oklch(97% 0 0deg), oklch(20.5% 0 0deg))
  );
  --crystal--border: var(
    --outbook-player-artwork--crystal-border,
    light-dark(oklch(92.2% 0 0deg), oklch(43.9% 0 0deg))
  );
}

:host([natural-ratio]) {
  --_ratio: unset;
  aspect-ratio: unset;
}

.player-artwork {
  border-radius: var(--_radius);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  width: 100%;
  height: 100%;
  background-color: var(--_background-color);
  color: var(--_text-color);
}

.player-artwork--image {
  aspect-ratio: var(--_ratio);
}
.player-artwork--image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.player-artwork--image.player-artwork--natural-ratio img {
  height: auto;
  object-fit: unset;
}

.player-artwork--fallback {
  aspect-ratio: 1 / 1;
}
.player-artwork--fallback.has-crystal {
  /* From https://css.glass */
  background-color: oklch(from var(--crystal--background) l c h / 0.57);
  border-radius: 0.75rem;
  backdrop-filter: blur(2px) saturate(180%);
  -webkit-backdrop-filter: blur(2px);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.125);
  box-shadow: inset 0 0 4px oklch(from var(--crystal--border) l c h / 0.4);
}

.player-artwork__icon {
  width: 50%;
  height: 50%;
  color: var(--_text-color);
}`;
