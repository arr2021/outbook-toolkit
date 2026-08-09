/* oxlint-disable */
import { css } from 'lit';

export default css`/*

$multipliers: (
  S: 4,
  M: 6,
  L: 8
);

$multipliers: (
  4: 4,
  6: 6,
  8: 8
);

$multipliers: (
  "sm": 4,
  "md": 6,
  "lg": 8,
  "xl": 10,
);

$multipliers: (
  "minor": 4,
  "standard": 6,
  "major": 8,
  "grand": 10,
);

*/
:host {
  color-scheme: inherit;
  --_primary-color: var(
    --outbook-type-hero--text-primary-color,
    light-dark(oklch(14.5% 0 0deg), oklch(100% 0 0deg))
  );
  --_secondary-color-1: var(
    --outbook-type-hero--text-secondary-color-1,
    light-dark(oklch(51.1% 0.262 276.966deg), oklch(87% 0.065 274.039deg))
  );
  --_secondary-color-2: var(
    --outbook-type-hero--text-secondary-color-2,
    light-dark(oklch(64.8% 0.2 131.684deg), oklch(93.8% 0.127 124.321deg))
  );
  --_text-weight: var(--outbook-type-hero--text-weight, 400);
  --_text-size: var(--outbook-type-hero--text-size, 1.5rem);
  --_line-height: var(--outbook-type-hero--line-height, 1.1);
}
:host .type-hero--size-S {
  --_text-size: 2rem;
  --_text-height: 2.5rem;
}
:host .type-hero--size-M {
  --_text-size: 3rem;
  --_text-height: 3.75rem;
}
:host .type-hero--size-L {
  --_text-size: 4rem;
  --_text-height: 5rem;
}
:host .type-hero--weight-thin {
  --_text-weight: 100;
}
:host .type-hero--weight-extra-light {
  --_text-weight: 200;
}
:host .type-hero--weight-light {
  --_text-weight: 300;
}
:host .type-hero--weight-regular {
  --_text-weight: 400;
}
:host .type-hero--weight-medium {
  --_text-weight: 500;
}
:host .type-hero--weight-semi-bold {
  --_text-weight: 600;
}
:host .type-hero--weight-bold {
  --_text-weight: 700;
}
:host .type-hero--weight-extra-bold {
  --_text-weight: 800;
}
:host .type-hero--weight-black {
  --_text-weight: 900;
}

.type-hero {
  font-size: var(--_text-size);
  line-height: var(--_line-height);
  font-weight: var(--_text-weight);
}

:host,
.type-hero,
.type-hero__text-primary,
.type-hero__text-secondary {
  display: inline;
}

.type-hero__text-primary {
  color: var(--_primary-color);
}

@keyframes hero-shine {
  0% {
    background-position: 0 50%;
  }
  15% {
    background-position: 0 50%;
  }
  85% {
    background-position: 100% 100%;
  }
  100% {
    background-position: 100% 100%;
  }
}
.type-hero__text-secondary {
  animation: hero-shine 3s ease-in-out infinite alternate;
  background: radial-gradient(circle at center, var(--_secondary-color-1) 0%, var(--_secondary-color-2) 100%) center;
  background-size: 200% auto;
  color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}`;
