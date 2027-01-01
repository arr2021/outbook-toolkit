/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: inline-flex;
  max-width: 100%;
  --_background: var(--outbook--button-background-color, light-dark(oklch(97% 0 0deg), oklch(26.9% 0 0deg)));
  --_text-color: var(--outbook--button-text-color, light-dark(oklch(14.5% 0 0deg), oklch(98.5% 0 0deg)));
  --_hover-background: var(--outbook--button-hover-background-color, light-dark(oklch(87% 0 0deg), oklch(43.9% 0 0deg)));
  --_padding: 1rem 1.5rem;
  --_text-size: 1.25rem;
  --_text-height: 1.75rem;
}

button {
  cursor: pointer;
  padding: 0;
  border: 0;
  font-family: inherit;
  background: none;
}

.button-default {
  display: flex;
  max-width: 100%;
  align-items: center;
  gap: 0.5rem;
  border-radius: 0.375rem;
  padding: var(--_padding);
  background-color: var(--_background);
  color: var(--_text-color);
  font-size: var(--_text-size);
  line-height: var(--_text-height);
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
  transition-property: color, background-color, border-color, box-shadow;
  transition-duration: 150ms;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
.button-default.button-default--square {
  padding: 1rem;
}
.button-default.button-default--size-compact {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
}
.button-default.button-default--size-compact .button-default__text {
  line-height: 1.5rem;
}
.button-default:hover:not(:disabled) {
  background-color: var(--_hover-background);
}
.button-default:active:not(:disabled) {
  box-shadow: none;
}
.button-default:disabled {
  cursor: not-allowed;
  opacity: var(--outbook--disabled-opacity, 0.4);
  box-shadow: none;
}
.button-default:focus-visible {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: var(--outbook--focus-offset, 2px);
}
.button-default.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.button-default.truncate .button-default__text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.button-default__text {
  line-height: var(--_text-height);
}`;
