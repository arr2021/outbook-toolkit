import { html } from '@arr2019/app-libs';

function tmplIndicator({ position }) {
  return html`
    <div class="scrollable__indicator scrollable__indicator--${position}">
      <div class="scrollable__indicator-inner"></div>
      <div class="scrollable__indicator-pinnacle"></div>
      <div class="scrollable__indicator-inner"></div>
    </div>
  `;
}

export const INDICATOR_TOP = tmplIndicator({ position: 'top' });
export const INDICATOR_BOTTOM = tmplIndicator({ position: 'bottom' });
