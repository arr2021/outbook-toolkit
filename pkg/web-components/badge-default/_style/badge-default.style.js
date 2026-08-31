/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  color-scheme: inherit;
  display: inline-block;
  --_border-color: var(
    --outbook-badge-default--border-color,
    light-dark(oklch(43.9% 0 0deg), oklch(87% 0 0deg))
  );
  --_text-color: var(
    --outbook-badge-default--text-color,
    light-dark(oklch(37.1% 0 0deg), oklch(92.2% 0 0deg))
  );
}
:host .badge-default--status-primary {
  --_border-color: var(
    --outbook-badge-default--status-primary--border-color,
    light-dark(oklch(54.6% 0.245 262.881deg), oklch(80.9% 0.105 251.813deg))
  );
  --_text-color: var(
    --outbook-badge-default--status-primary--text-color,
    light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))
  );
}
:host .badge-default--status-success {
  --_border-color: var(
    --outbook-badge-default--status-success--border-color,
    light-dark(oklch(62.7% 0.194 149.214deg), oklch(87.1% 0.15 154.449deg))
  );
  --_text-color: var(
    --outbook-badge-default--status-success--text-color,
    light-dark(oklch(52.7% 0.154 150.069deg), oklch(92.5% 0.084 155.995deg))
  );
}
:host .badge-default--status-warning {
  --_border-color: var(
    --outbook-badge-default--status-warning--border-color,
    light-dark(oklch(68.1% 0.162 75.834deg), oklch(90.5% 0.182 98.111deg))
  );
  --_text-color: var(
    --outbook-badge-default--status-warning--text-color,
    light-dark(oklch(55.4% 0.135 66.442deg), oklch(94.5% 0.129 101.54deg))
  );
}
:host .badge-default--status-danger {
  --_border-color: var(
    --outbook-badge-default--status-danger--border-color,
    light-dark(oklch(57.7% 0.245 27.325deg), oklch(80.8% 0.114 19.571deg))
  );
  --_text-color: var(
    --outbook-badge-default--status-danger--text-color,
    light-dark(oklch(50.5% 0.213 27.518deg), oklch(88.5% 0.062 18.334deg))
  );
}

.badge-default {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  border: 1px solid var(--_border-color);
  border-radius: 0.25rem;
  padding: 0 0.25rem;
  height: 1.25rem;
  text-align: center;
}

.badge-default__text {
  font-size: 0.75rem;
  color: var(--_text-color);
  line-height: 1.125rem;
}

.badge-default__live-indicator {
  width: 0.5rem;
  height: 0.5rem;
  background-color: var(--_border-color);
  border-radius: 50%;
  display: inline-block;
  position: relative;
  animation: pulse 2s ease-in-out infinite;
}

/* Outer glow ring */
.badge-default__live-indicator::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background-color: var(--_text-color);
  animation: ripple 2s ease-out infinite;
}

@keyframes pulse {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0.7;
    transform: scale(1);
  }
}
@keyframes ripple {
  0% {
    width: 100%;
    height: 100%;
    opacity: 0.4;
  }
  100% {
    width: 200%;
    height: 200%;
    opacity: 0;
  }
}`;
