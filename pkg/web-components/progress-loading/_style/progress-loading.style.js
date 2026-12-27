/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  --_size: 5rem;
  --_color-primary: var(
    --outbook-progress-loading--color-primary,
    light-dark(oklch(43.9% 0 0deg), oklch(97% 0 0deg))
  );
  --_color-secondary: var(
    --outbook-progress-loading--color-secondary,
    light-dark(oklch(92.2% 0 0deg), oklch(55.6% 0 0deg))
  );
}

.progress--size-S {
  --_size: 2.5rem;
}

.progress--size-M {
  --_size: 3.75rem;
}

.progress {
  display: inline-flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
}

.progress__item {
  aspect-ratio: 1 / 1;
  width: var(--_size);
  height: var(--_size);
  display: flex;
  justify-content: center;
  align-items: center;
}
.progress__item:after {
  content: " ";
  display: block;
  width: calc(var(--_size) * 0.8);
  height: calc(var(--_size) * 0.8);
  border-radius: 50%;
  border-width: calc(var(--_size) / 15);
  border-style: solid;
  border-color: var(--_color-primary) var(--_color-secondary) var(--_color-primary) var(--_color-secondary);
  animation: loading-animation 1.2s linear infinite;
  aspect-ratio: 1 / 1;
}

.progress__text {
  margin-top: 0.5rem;
}

.progress__sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

@keyframes loading-animation {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  .progress__item:after {
    animation: none;
  }
}`;
