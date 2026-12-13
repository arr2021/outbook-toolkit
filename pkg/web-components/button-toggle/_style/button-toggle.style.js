/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  --_size: 1rem;
}

button {
  cursor: pointer;
  padding: 0;
  border: 0;
  font-family: inherit;
  background: none;
}

.size-M {
  --_size: var(--navigation--font-size);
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
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: 2px;
}

.button-toggle__text {
  font-weight: 500;
  text-align: left;
}

.button-toggle__icon {
  width: var(--_size);
  height: var(--_size);
  aspect-ratio: 1/1;
}`;
