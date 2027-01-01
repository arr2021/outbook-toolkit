/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  color-scheme: inherit;
  container-name: modalDialog;
  container-type: inline-size;
  --outbook-scrollable--indicator-max-width: 60rem;
  --_container-max-width: 60rem;
  --_button-close-text-display: none;
  --_main-text-color: light-dark(
    oklch(20.5% 0 0deg),
    oklch(98.5% 0 0deg)
  );
  --_main-background-color: light-dark(
    oklch(100% 0 0deg),
    oklch(14.5% 0 0deg)
  );
  --_veil-background-color: var(
    --outbook-modal-dialog--veil-color,
    light-dark(oklch(70.8% 0 0deg), oklch(26.9% 0 0deg))
  );
  --_header-background-color: light-dark(
    oklch(92.2% 0 0deg),
    oklch(43.9% 0 0deg)
  );
}

* {
  box-sizing: border-box;
}

.dialog:before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  height: 100dvh;
  width: 100%;
  background-color: var(--_veil-background-color);
  opacity: 0.85;
  z-index: 2;
}

.dialog__inner {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80%;
  max-width: 60rem;
  min-height: 20rem;
  max-height: 80dvh;
  color: var(--_main-text-color);
  background: var(--_main-background-color);
  border-radius: 0.75rem;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  z-index: 2;
}

.dialog__header {
  margin-bottom: 1rem;
}

.dialog__header-inner {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
}

.dialog__title {
  font-size: 1.5rem;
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
  display: none;
}

.dialog__content-wrapper {
  min-height: 0;
  overflow-y: auto;
}

.dialog__footer {
  margin-top: auto;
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
