/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: inline-flex;
  max-width: 100%;
  --_background: var(--outbook--button-background-color, light-dark(oklch(97% 0 0deg), oklch(26.9% 0 0deg)));
  --_text-color: var(--outbook--button-text-color, light-dark(oklch(14.5% 0 0deg), oklch(98.5% 0 0deg)));
  --_hover-background: var(--outbook--button-hover-background-color, light-dark(oklch(87% 0 0deg), oklch(43.9% 0 0deg)));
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
  max-width: 100%;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.375rem;
  padding: 0.5rem 1rem;
  background-color: var(--_background);
  color: var(--_text-color);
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
  background-color: var(--_hover-background);
}
.button-action:active:not(:disabled) {
  box-shadow: none;
}
.button-action:disabled {
  cursor: not-allowed;
  opacity: var(--outbook--disabled-opacity, 0.4);
  box-shadow: none;
}
.button-action:focus-visible {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: var(--outbook--focus-offset, 2px);
}
.button-action.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.button-action.truncate .button-action__text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.button-action__text {
  line-height: 1.5rem;
}`;
