/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  --_size: var(--outbook-button-toggle--size, 1rem);
}

button {
  cursor: pointer;
  padding: 0;
  border: 0;
  font-family: inherit;
  background: none;
}

.size-S {
  --_size: 1rem;
}

.size-M {
  --_size: 1.5rem;
}

.size-CUSTOM {
  --_size: var(--outbook-button-toggle--size, 1rem);
}

.button-toggle {
  display: flex;
  align-items: center;
  font-size: var(--_size);
  color: var(--link-color);
  cursor: pointer;
}
.button-toggle:hover {
  color: var(--link-color--hover);
}
.button-toggle:focus-visible {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: var(--outbook--focus-offset, 2px);
}

.button-toggle__text {
  font-weight: 500;
  text-align: left;
}

.button-toggle__icon {
  width: var(--_size);
  height: var(--_size);
  aspect-ratio: 1 / 1;
}`;
