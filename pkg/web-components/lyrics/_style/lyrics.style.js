/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  display: block;
  color-scheme: inherit;
  container-name: lyricsBox;
  container-type: inline-size;
  --_text-size: 1.25rem;
  --_text-color: var(
    --outbook-lyrics--color-text,
    light-dark(oklch(0% 0 0deg), oklch(100% 0 0deg))
  );
  --_shadow-color: var(
    --outbook-lyrics--color-shadow,
    light-dark(oklch(100% 0 0deg), oklch(0% 0 0deg))
  );
}

* {
  box-sizing: border-box;
}

@container lyricsBox (min-width: 360px) {
  .lyrics {
    --_text-size: 1.375rem;
  }
}
@container lyricsBox (min-width: 540px) {
  .lyrics {
    --_text-size: 1.5rem;
  }
}
@container lyricsBox (min-width: 720px) {
  .lyrics {
    --_text-size: 2rem;
  }
}

.lyrics__inner {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 9rem;
  padding: 2rem 0.5rem 0.5rem 0.5rem;
  position: relative;
}

.lyrics__title {
  position: absolute;
  top: 0.25rem;
  left: 0.5rem;
  display: flex;
  align-items: center;
}

.lyrics__title-icon {
  margin-right: 0.25rem;
  height: 1.5rem;
  width: 1.5rem;
}

.lyrics__title-text {
  font-size: 1rem;
  line-height: 1.5rem;
  font-weight: 500;
}

.lyrics__text,
.lyrics__icon {
  color: var(--_text-color);
  text-shadow: 0 0 12px var(--_shadow-color);
}

.lyrics__text {
  font-size: var(--_text-size);
}

.lyrics__icon {
  width: var(--_text-size);
  height: var(--_text-size);
}

.lyrics__text {
  text-align: center;
}

.lyrics__icons {
  display: flex;
}

.lyrics__icon {
  margin-left: 0.5rem;
}
.lyrics__icon:first-child {
  margin-left: 0;
}`;
