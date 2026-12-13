/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: inline-flex;
}

button {
  cursor: pointer;
  padding: 0;
  border: 0;
  font-family: inherit;
  background: none;
}

.button-action {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.375rem;
  padding: 0.5rem 1rem;
  background-color: light-dark(var(--color-accent-100), var(--color-accent-800));
  color: light-dark(var(--color-accent-950), var(--color-accent-50));
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
  transition-property: color, background-color, border-color, box-shadow;
  transition-duration: 150ms;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
.button-action:hover:not(:disabled) {
  background-color: light-dark(var(--color-accent-300), var(--color-accent-600));
}
.button-action:active:not(:disabled) {
  box-shadow: none;
}
.button-action:disabled {
  cursor: not-allowed;
  opacity: 0.55;
  box-shadow: none;
}
.button-action:focus-visible {
  outline: var(--outbook-outline--color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid 2px;
  outline-offset: 2px;
}`;
