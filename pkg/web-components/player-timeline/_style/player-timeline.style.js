/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  color-scheme: inherit;
  display: block;
  width: 100%;
  container-name: player-timeline;
  container-type: inline-size;
  --_background: var(
    --outbook-player-timeline--background,
    light-dark(oklch(92.2% 0 0deg), oklch(26.9% 0 0deg))
  );
  --_background-completed: var(
    --outbook-player-timeline--background-completed,
    light-dark(oklch(26.9% 0 0deg), oklch(92.2% 0 0deg))
  );
  --_chapter-mark-color: var(
    --outbook-player-timeline--chapter-mark-color,
    light-dark(oklch(14.5% 0 0deg), oklch(98.5% 0 0deg))
  );
  --_text-size: 0.75rem;
}
:host .player-timeline__chapter-limit--played {
  --_chapter-mark-color: var(
    --outbook-player-timeline--chapter-played-mark-color,
    light-dark(oklch(98.5% 0 0deg), oklch(14.5% 0 0deg))
  );
}

* {
  box-sizing: border-box;
}

.player-timeline {
  position: relative;
  container-name: player;
  container-type: inline-size;
}

@container player (width >= 740px) {
  .player-timeline__inner {
    --_text-size: 0.875rem;
  }
}
@container player (width >= 820px) {
  .player-timeline__inner {
    --_text-size: 1rem;
  }
}
.player-timeline__track {
  position: relative;
  height: 1rem;
  display: flex;
  align-items: center;
}

.player-timeline__track-real {
  width: 100%;
  height: 100%;
  cursor: pointer;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 4;
}
.player-timeline__track-real:focus-visible {
  outline: var(--outbook--focus-color, light-dark(oklch(48.8% 0.243 264.376deg), oklch(88.2% 0.059 254.128deg))) solid var(--outbook--focus-width, 2px);
  outline-offset: var(--outbook--focus-offset, 2px);
}

.player-timeline__track-fake {
  height: 0.25rem;
  background-color: var(--_background);
  width: 100%;
  position: relative;
  border-radius: 0.25rem;
}

.player-timeline__completed {
  height: 100%;
  position: relative;
  background-color: var(--_background-completed);
  border-radius: 0.25rem 0 0 0.25rem;
  width: var(--_completed-width, 0%);
}

.player-timeline__thumb {
  height: 0.625rem;
  width: 0.625rem;
  border-radius: 50%;
  background-color: var(--_background-completed);
  position: absolute;
  top: -0.1875rem;
  right: -0.1875rem;
  z-index: 3;
}

.player-timeline__numbers {
  display: flex;
  justify-content: space-between;
}
.player-timeline__numbers > div {
  font-size: var(--_text-size);
}

.player-timeline__tooltip {
  position: absolute;
  top: 0;
  transform: translate(-50%, -100%);
  left: var(--timeline-tooltip-position);
  padding-bottom: 0.5rem;
  z-index: 999;
}

.player-timeline__tooltip-inner {
  background-color: oklch(100% 0 0deg);
  color: oklch(37.1% 0 0deg);
  padding: 0.25rem;
  position: relative;
  max-width: 8rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  filter: drop-shadow(0 0 1px oklch(14.5% 0 0deg));
}
.player-timeline__tooltip-inner:after {
  content: "";
  position: absolute;
  background-color: oklch(100% 0 0deg);
  width: 0.75rem;
  height: 0.75rem;
  bottom: -0.375rem;
  left: 50%;
  transform: translateX(-50%) rotate(45deg);
}

.player-timeline__tooltip-time {
  font-size: 1rem;
}

.player-timeline__tooltip-chapter-title {
  font-size: 0.75rem;
  margin-bottom: 0.25rem;
}

.player-timeline__chapter-limit {
  width: 1px;
  height: 0.25rem;
  background-color: var(--_chapter-mark-color);
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: var(--timeline--chapter-limit-position);
  z-index: 2;
}`;
