import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { done } from '@outbook/icons';
import { TypeIcon } from '@outbook/webcomponents-type-icon';

export function renderOption({
  option,
  index,
  inputId,
  isActive,
  isSelected,
  onMouseDown,
  onClick
}) {
  const optionClasses = classMap({
    listbox__option: true,
    'listbox__option--current': isActive
  });
  return html`
    <div
      id="${inputId}-${index}"
      class="${optionClasses}"
      role="option"
      aria-selected="${isSelected ? 'true' : 'false'}"
      @mousedown="${onMouseDown}"
      @click="${onClick}"
    >
      ${option.content}
      ${
        isSelected
          ? TypeIcon({
              icons: { current: done },
              icon: 'current',
              extraClasses: 'listbox__icon-current',
              size: 'M'
            })
          : nothing
      }
    </div>
  `;
}
