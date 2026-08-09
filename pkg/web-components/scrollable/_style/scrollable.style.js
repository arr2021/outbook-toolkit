/* oxlint-disable */
import { css } from 'lit';

export default css`:host {
  --_indicator-max-width: var(--outbook-scrollable--indicator-max-width, 100%);
  --_indicator-color: var(
    --outbook-scrollable--indicator-color,
    light-dark(oklch(20.5% 0 0deg), oklch(92.2% 0 0deg))
  );
  overflow: auto;
  display: block;
  color-scheme: inherit;
}

:host(.scrollable--default) {
  flex: 1 0 0;
}

* {
  box-sizing: border-box;
}

.scrollable {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0.5rem 0;
}

.scrollable__indicator-inner,
.scrollable__indicator-pinnacle {
  opacity: 0.6;
}

.scrollable__indicator-inner {
  border-color: var(--_indicator-color);
  border-style: solid;
}

.scrollable__indicator {
  position: absolute;
  display: flex;
  justify-content: space-between;
  z-index: 2;
  height: 0.5rem;
  width: 100%;
  max-width: var(--_indicator-max-width);
  left: 50%;
  transform: translateX(-50%);
  overflow: hidden;
}

.scrollable__indicator-inner {
  height: 100%;
  width: calc(50% - 6px);
}

.scrollable__indicator-pinnacle {
  width: 0;
  height: 0;
  border-left: 0.5rem solid transparent;
  border-right: 0.5rem solid transparent;
}

.scrollable__indicator--top {
  top: 0;
}
.scrollable__indicator--top .scrollable__indicator-inner {
  border-width: 0 0 1px 0;
}
.scrollable__indicator--top .scrollable__indicator-pinnacle {
  border-bottom: 0.5rem solid var(--_indicator-color);
}

.scrollable__indicator--bottom {
  bottom: 0;
}
.scrollable__indicator--bottom .scrollable__indicator-inner {
  border-width: 1px 0 0 0;
}
.scrollable__indicator--bottom .scrollable__indicator-pinnacle {
  border-top: 0.5rem solid var(--_indicator-color);
}

.scrollable__inner {
  width: 100%;
  height: 100%;
  padding: 0 0.5rem 0 0;
  overflow-x: hidden;
  overflow-y: auto;
  position: relative;
  z-index: 1;
  scrollbar-width: thin;
}
.scrollable__inner::-webkit-scrollbar {
  width: 0.25rem;
}`;
