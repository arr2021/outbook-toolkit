import { html } from 'lit';

import { customEventConjurer } from 'custom-event-conjurer';
import { isEventClick, isKeyEnter } from 'a11y-key-conjurer';

function navigate({ url, cb = () => true }) {
  return ev => {
    if (isEventClick(ev) || isKeyEnter(ev)) {
      ev.preventDefault();
      cb({ ev });
      customEventConjurer({
        name: 'goToRoute',
        detail: { url }
      });
    }
  };
}

export function Link({ text, url, cb: _cb = () => true, extraClasses = '' }) {
  const callback = function () {
    _cb();
  };
  const navigateFn = navigate({ url, cb: callback });
  return html`
    <span
      class="link ${extraClasses}"
      tabindex="0"
      role="link"
      @click="${navigateFn}"
      @keydown="${navigateFn}"
    >
      <span class="link__text">${text}</span>
    </span>
  `;
}
