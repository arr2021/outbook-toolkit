/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: inline-block;
  color-scheme: inherit;
  --_height: 100%;
  --_font-size: inherit;
  --_color: var(
    --outbook-button-color-scheme--color,
    light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))
  );
  --_color-hover: var(
    --outbook-button-color-scheme--color-hover,
    light-dark(oklch(55.5% 0.163 48.998deg), oklch(92.4% 0.12 95.746deg))
  );
  --outbook-outline--color: var(--_color);
}

.size-XS {
  --_height: 1rem;
  --_font-size: 0.75rem;
}

.size-S {
  --_height: 1.5rem;
  --_font-size: 0.875rem;
}

.size-M {
  --_height: 2rem;
  --_font-size: 1rem;
}

.size-L {
  --_height: 3rem;
  --_font-size: 1.5rem;
}

* {
  box-sizing: border-box;
}

.button-color-scheme {
  height: var(--_height);
  cursor: pointer;
}
.button-color-scheme:focus-visible {
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: 2px;
}
.button-color-scheme.has-text {
  display: flex;
  align-items: center;
}
.button-color-scheme .button-color-scheme__text,
.button-color-scheme .button-color-scheme__icon {
  color: var(--_color);
}
.button-color-scheme:hover {
  --outbook-outline--color: var(--_color-hover);
}
.button-color-scheme:hover .button-color-scheme__text,
.button-color-scheme:hover .button-color-scheme__icon {
  color: var(--_color-hover);
}

.button-color-scheme__icon {
  aspect-ratio: 1 / 1;
  height: var(--_height);
}

.button-color-scheme__text {
  font-size: var(--_font-size);
  line-height: var(--_height);
  margin-left: 0.5rem;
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
}`;
