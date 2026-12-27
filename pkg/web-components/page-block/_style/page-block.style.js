/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  --_accent-950: var(
    --outbook-page-block--color-accent-950,
    oklch(14.5% 0 0deg)
  );
  --_accent-900: var(
    --outbook-page-block--color-accent-900,
    oklch(20.5% 0 0deg)
  );
  --_accent-800: var(
    --outbook-page-block--color-accent-800,
    oklch(26.9% 0 0deg)
  );
  --_accent-700: var(
    --outbook-page-block--color-accent-700,
    oklch(37.1% 0 0deg)
  );
  --_accent-600: var(
    --outbook-page-block--color-accent-600,
    oklch(43.9% 0 0deg)
  );
  --_accent-500: var(
    --outbook-page-block--color-accent-500,
    oklch(55.6% 0 0deg)
  );
  --_accent-400: var(
    --outbook-page-block--color-accent-400,
    oklch(70.8% 0 0deg)
  );
  --_accent-300: var(
    --outbook-page-block--color-accent-300,
    oklch(87% 0 0deg)
  );
  --_accent-200: var(
    --outbook-page-block--color-accent-200,
    oklch(92.2% 0 0deg)
  );
  --_accent-100: var(
    --outbook-page-block--color-accent-100,
    oklch(97% 0 0deg)
  );
  --_accent-50: var(
    --outbook-page-block--color-accent-50,
    oklch(98.5% 0 0deg)
  );
}

* {
  margin: 0;
  padding: 0;
}

.page-block {
  box-sizing: border-box;
  height: 100%;
  border-radius: 0.75rem;
  padding: var(--outbook-page-block--padding, 1.5rem);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px); /* Safari support */
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
}
.page-block.is-default {
  background-color: light-dark(oklch(from oklch(100% 0 0deg) l c h / 45%), oklch(from oklch(0% 0 0deg) l c h / 25%));
  border: 1px solid light-dark(oklch(92.2% 0 0deg), oklch(37.1% 0 0deg));
}
.page-block.has-accent {
  background-image: linear-gradient(to bottom right, light-dark(color-mix(in oklab, var(--_accent-200) 70%, transparent), color-mix(in oklab, var(--_accent-900) 40%, transparent)), light-dark(color-mix(in oklab, var(--_accent-100) 55%, transparent), color-mix(in oklab, var(--_accent-800) 25%, transparent)), light-dark(color-mix(in oklab, var(--_accent-50) 35%, transparent), color-mix(in oklab, var(--_accent-700) 5%, transparent)));
  color: light-dark(var(--color-accent-900, var(--_accent-900)), var(--color-accent-50, var(--_accent-50)));
  border: 1px solid light-dark(var(--_accent-200), var(--_accent-950));
}

.page-block__header {
  display: flex;
  margin-bottom: 1rem;
}

.page-block__header-slot,
.page-block__link {
  margin-left: auto;
}

.page-block__header-text {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.page-block__title {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.025em;
}
.page-block__title.page-block__title--size-L {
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
