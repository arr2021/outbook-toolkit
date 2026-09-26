/* oxlint-disable */
import { css } from 'lit';

export default css`.akorde-bar__toggle {
  height: 100%;
  aspect-ratio: 1/1;
  padding: 0.0625rem;
  cursor: pointer;
  border-radius: 50%;
  color: light-dark(oklch(14.5% 0 0deg), oklch(100% 0 0deg));
  background-color: light-dark(oklch(87% 0 0deg), oklch(43.9% 0 0deg));
}
.akorde-bar__toggle {
  height: 1.5rem;
}

.akorde-bar__track-info {
  display: flex;
  gap: 1rem;
  height: 6rem;
}

.akorde-bar__artwork {
  height: 100%;
  aspect-ratio: 1/1;
}

.akorde-bar__track-info-items {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1 0 0;
}

.akorde-bar__track-info-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.75rem;
}`;
