/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  color-scheme: inherit;
  container-name: modalDialog;
  container-type: inline-size;
  --outbook-scrollable--indicator-max-width: 60rem;
  --_container-max-width: 60rem;
  --_height: 100dvh;
  --_button-close-text-display: none;
  --_main-text-color: light-dark(
    oklch(20.5% 0 0deg),
    oklch(98.5% 0 0deg)
  );
  --_main-background-color: light-dark(
    oklch(100% 0 0deg),
    oklch(14.5% 0 0deg)
  );
  --_header-background-color: light-dark(
    oklch(92.2% 0 0deg),
    oklch(43.9% 0 0deg)
  );
}
:host .dialog--in-element {
  --_height: 100%;
}

* {
  box-sizing: border-box;
}

@container modalDialog (min-width: 540px) {
  .dialog {
    --_button-close-text-display: inline-block;
  }
}
.dialog {
  position: fixed;
  width: 100%;
  height: var(--_height);
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--background-color);
  color: var(--_main-text-color);
  z-index: 2;
  transition: background-color 0.3s, color 0.3s;
}

.dialog__close-button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.dialog__close-button:focus-visible {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: calc(-1 * (var(--outbook--focus-offset, 2px) + var(--outbook--focus-width, 2px)));
}

.dialog__close-button-icon {
  width: 1.5rem;
  height: 1.5rem;
}

.dialog__close-button-text {
  display: var(--_button-close-text-display);
  font-size: 1rem;
  line-height: 1.5rem;
  margin-left: 0.25rem;
}

.dialog__inner {
  background-color: var(--_main-background-color);
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.dialog__header {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.dialog__header > * {
  width: 100%;
  max-width: var(--_container-max-width, 87.5rem);
}
.dialog__header {
  margin-bottom: 0.5rem;
  background-color: var(--_header-background-color);
  padding: 0.75rem 0.5rem;
}

.dialog__header-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0.5rem;
  height: 1.5rem;
}

.dialog__title {
  font-size: 1.375rem;
  font-weight: normal;
  line-height: 1.5rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dialog--scroll .dialog__content-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.dialog--scroll .dialog__content-wrapper > * {
  width: 100%;
  max-width: var(--_container-max-width, 87.5rem);
}

.dialog__content-scroll {
  flex: 1 0 0;
  overflow-y: auto;
  padding: 0 0.5rem 1rem 0.5rem;
}

.dialog__content {
  padding: 0.5rem 0.5rem 0 1rem;
}
.dialog--no-scroll .dialog__content, .dialog--no-scroll .dialog__content slot {
  max-height: calc(100dvh - 3.5rem);
  overflow: hidden;
  display: block;
}

.dialog__footer {
  padding: 0 0.5rem 1rem 0.5rem;
  display: flex;
  justify-content: center;
}

.dialog__footer-actions {
  list-style: none;
  display: flex;
  padding: 0;
  margin: 0;
  width: 100%;
  max-width: var(--_container-max-width);
}

.dialog__action {
  padding: 0;
  margin-left: 1rem;
  --outbook--button-background-color: var(
    --outbook-modal-dialog--neutral-background,
    light-dark(oklch(37.1% 0 0deg), oklch(92.2% 0 0deg))
  );
  --outbook--button-hover-background-color: var(
    --outbook-modal-dialog--neutral-background-hover,
    light-dark(oklch(20.5% 0 0deg), oklch(70.8% 0 0deg))
  );
  --outbook--button-text-color: light-dark(
    oklch(98.5% 0 0deg),
    oklch(14.5% 0 0deg)
  );
}
.dialog__action:first-child {
  margin-left: 0;
}
.dialog__action.positive {
  --outbook--button-background-color: var(
    --outbook-modal-dialog--positive-background,
    light-dark(oklch(52.7% 0.154 150.069deg), oklch(92.5% 0.084 155.995deg))
  );
  --outbook--button-hover-background-color: var(
    --outbook-modal-dialog--positive-background-hover,
    light-dark(oklch(39.3% 0.095 152.535deg), oklch(79.2% 0.209 151.711deg))
  );
  --outbook--button-text-color: light-dark(
    oklch(98.2% 0.018 155.826deg),
    oklch(26.6% 0.065 152.934deg)
  );
}
.dialog__action.negative {
  --outbook--button-background-color: var(
    --outbook-modal-dialog--negative-background,
    light-dark(oklch(50.5% 0.213 27.518deg), oklch(88.5% 0.062 18.334deg))
  );
  --outbook--button-hover-background-color: var(
    --outbook-modal-dialog--negative-background-hover,
    light-dark(oklch(39.6% 0.141 25.723deg), oklch(70.4% 0.191 22.216deg))
  );
  --outbook--button-text-color: light-dark(
    oklch(97.1% 0.013 17.38deg),
    oklch(25.8% 0.092 26.042deg)
  );
}`;
