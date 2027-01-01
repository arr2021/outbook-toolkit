/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  --_color-background: var(
    --outbook-tabs--color-background,
    light-dark(oklch(97% 0 0deg), oklch(37.1% 0 0deg))
  );
  --_color-border: var(
    --outbook-tabs--color-border,
    light-dark(oklch(43.9% 0 0deg), oklch(92.2% 0 0deg))
  );
  --_color-text: var(
    --outbook-tabs--color-text,
    light-dark(oklch(37.1% 0 0deg), oklch(97% 0 0deg))
  );
  color-scheme: inherit;
  display: block;
}

* {
  box-sizing: border-box;
}

.tabs__list-inner {
  display: flex;
}

.tabs__border {
  border-bottom: 0.0625rem solid var(--_color-border);
}

.tabs__border--first {
  width: 0.75rem;
}

.tabs__border--last {
  flex: 1 0 0;
}

.tabs__tab {
  display: flex;
  flex-wrap: nowrap;
}
.tabs__tab:after {
  content: "";
  border-bottom: 0.0625rem solid var(--_color-border);
  width: 0.75rem;
}

.tabs__tab-inner {
  background-color: var(--_color-background);
  color: var(--_color-text);
  border: 0.0625rem solid var(--_color-border);
  border-radius: 0.25rem 0.25rem 0 0;
  overflow: hidden;
  padding: 0.5rem 0.75rem;
  font: inherit;
  font-size: 1rem;
  text-align: inherit;
  cursor: pointer;
}
.tabs__tab-inner[aria-selected=true] {
  background-color: transparent;
  border-bottom: 0;
  padding-bottom: 0.5625rem;
}
.tabs__tab-inner:focus-visible {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: calc(-1 * (var(--outbook--focus-offset, 2px) * 2 + var(--outbook--focus-width, 2px)));
}

.tabs__content {
  padding: 1rem 0.25rem;
}
.tabs__content.is-hidden {
  display: none;
}

.tabs--in-dialog {
  max-height: calc(100dvh - 3.5rem);
}
.tabs--in-dialog .tabs__list,
.tabs--in-dialog .tabs__content-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.tabs--in-dialog .tabs__list > *,
.tabs--in-dialog .tabs__content-inner > * {
  width: 100%;
  max-width: var(--_container-max-width, 87.5rem);
}
.tabs--in-dialog .tabs__content-inner slot {
  display: block;
}
.tabs--in-dialog .tabs__scrollable {
  height: calc(100dvh - 7.8125rem);
}`;
