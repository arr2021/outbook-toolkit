/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
}

* {
  margin: 0;
  padding: 0;
}

.page-block {
  box-sizing: border-box;
  height: 100%;
  border: 1px solid transparent;
  border-radius: 0.75rem;
  padding: var(--outbook-page-block--padding, 1.5rem);
  background-color: var(--outbook-page-block--background-color, light-dark(oklch(from oklch(100% 0 0deg) l c h / 60%), oklch(from oklch(0% 0 0deg) l c h / 60%)));
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%); /* Safari support */
  box-shadow: inset 0 1px 0 light-dark(rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.12)), 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
}
.page-block.is-default {
  color: var(--outbook--text-color, currentColor);
  border-color: var(--outbook-page-block--border-color, light-dark(oklch(92.2% 0 0deg), oklch(37.1% 0 0deg)));
}
.page-block.has-accent {
  --_tint: var(
    --outbook-page-block--accent-background-color,
    light-dark(oklch(92.2% 0 0deg), oklch(20.5% 0 0deg))
  );
  background-image: linear-gradient(to bottom right, color-mix(in oklab, var(--_tint) 70%, transparent), color-mix(in oklab, var(--_tint) 45%, transparent), color-mix(in oklab, var(--_tint) 20%, transparent));
  color: var(--outbook-page-block--accent-text-color, light-dark(oklch(20.5% 0 0deg), oklch(98.5% 0 0deg)));
  border-color: var(--outbook-page-block--accent-border-color, light-dark(oklch(87% 0 0deg), oklch(37.1% 0 0deg)));
}

@media (prefers-reduced-transparency: reduce) {
  .page-block {
    background-color: Canvas;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}
.page-block__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;
}

.page-block__header-text {
  flex: 1 1 12rem;
  min-width: 0;
  overflow-wrap: anywhere;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.page-block__title {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.025em;
}
.page-block__title.page-block__title--S {
  font-size: 1rem;
}
.page-block__title.page-block__title--L {
  font-size: 1.5rem;
}

.page-block__subtitle {
  font-size: 0.875rem;
  font-weight: 400;
}

.page-block__title-hero {
  font-weight: 600;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.page-block__hero-level-1 {
  font-size: 1.25rem;
}

.page-block__hero-level-2 {
  font-size: 2.25rem;
}

.page-block__link {
  padding-top: 0.125rem;
  --type-link--font-size: 0.875rem;
  --type-link--font-weight: 600;
}

.page-block__content {
  height: inherit;
}`;
