import { html } from 'lit';
import { isEventClick, isKeyEnterOrKeySpace } from '@outbook/a11y';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { expand_more, expand_less } from '@outbook/icons';

export function tmplToggle({
  eventFn,
  label,
  isExpanded = true,
  itemClass = 'akorde-player__toggle'
}) {
  const currentIcon = isExpanded ? expand_more : expand_less;

  const handleButton = ev => {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      eventFn(ev);
    }
  };

  return html`
    <div
      role="button"
      tabindex="0"
      @click=${handleButton}
      @keydown=${handleButton}
      aria-expanded=${String(isExpanded)}
      aria-label="${label}"
      class="${itemClass}"
    >
      ${TypeIcon({
        icons: { currentIcon },
        icon: 'currentIcon',
        size: 'auto'
      })}
    </div>
  `;
}
