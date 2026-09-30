import { html, LitElement, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { v4 as uuid } from 'uuid';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { done } from '@outbook/icons';
import styleComponent from './_style/color-switch.style.js';
import { getI18n } from './_i18n/i18n.js';
import { resolveLocale } from '@outbook/resolve-locale';

const itemsConverter = {
  fromAttribute(value) {
    if (!value) {
      return [];
    }

    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
};

class ComponentColorSwitch extends LitElement {
  static properties = {
    label: { type: String },
    labelSelected: { type: String, attribute: 'label-selected' },
    lang: { type: String },
    inputName: { type: String, attribute: 'input-name' },
    items: {
      attribute: 'items',
      converter: itemsConverter
    },
    selectedValue: {
      type: String,
      attribute: 'selected-value',
      reflect: true
    }
  };

  static styles = styleComponent;

  get resolvedLocale() {
    return resolveLocale(this);
  }

  constructor() {
    super();
    this.label = '';
    this.labelSelected = '';
    this.items = [];
    this.inputName = 'color-input';
    this.selectedValue = '';
    this.lang = 'en';
    this._generatedId = `color-switch-${uuid()}`;
  }

  get normalizedItems() {
    if (!Array.isArray(this.items)) {
      return [];
    }

    return this.items.filter(
      item =>
        item &&
        typeof item === 'object' &&
        typeof item.name === 'string' &&
        item.value != null
    );
  }

  get normalizedSelectedValue() {
    return this.selectedValue == null ? '' : String(this.selectedValue);
  }

  _selectItem(item) {
    const value = String(item.value);

    if (value === this.normalizedSelectedValue) {
      return;
    }

    this.selectedValue = value;

    this.dispatchEvent(
      new CustomEvent('color-change', {
        detail: {
          value,
          item
        },
        bubbles: true,
        composed: true
      })
    );
  }

  render() {
    const literals = getI18n(this.resolvedLocale);
    const _items = this.normalizedItems;
    const selectedValue = this.normalizedSelectedValue;
    const selectedItem = _items.find(
      item => String(item.value) === selectedValue
    );
    return html`
      <div class="color-switch">
        ${_items.length
          ? html`
              <p aria-live="polite" aria-atomic="true" class="sr-only">
                ${this.labelSelected || literals.selected}:
                ${selectedItem?.name ?? literals.noSelected}
              </p>
              <div class="color-switch__label" aria-hidden="true">
                ${this.labelSelected ? `${this.labelSelected}: ` : ''}
                ${selectedItem?.name ?? literals.noSelected}
              </div>
              <div
                class="items"
                role="radiogroup"
                aria-label="${this.label || literals.selected}"
              >
                ${_items.map((item, index) => {
                  const itemId = `${this._generatedId}-${index}`;
                  const isChecked = selectedValue === String(item.value);
                  const isDisabled = Boolean(item.disabled);
                  const colorCode =
                    typeof item.code === 'string' ? item.code : 'transparent';
                  return html`
                    <div class="item" style="--_item-color: ${colorCode};">
                      <label for="${itemId}">
                        <input
                          id="${itemId}"
                          type="radio"
                          name="${this.inputName}"
                          value="${item.value}"
                          .checked=${isChecked}
                          ?disabled=${isDisabled}
                          @change=${() => this._selectItem(item)}
                        />
                        <span class="item-color">
                          ${isChecked
                            ? TypeIcon({
                                icon: 'current',
                                icons: { current: done },
                                extraClasses: 'item-check'
                              })
                            : nothing}
                        </span>
                        <span class="item-name">${item.name}</span>
                      </label>
                    </div>
                  `;
                })}
              </div>
            `
          : nothing}
      </div>
    `;
  }
}

if (!customElements.get('outbook-color-switch')) {
  customElements.define('outbook-color-switch', ComponentColorSwitch);
}

export function ColorSwitch(props) {
  const {
    label,
    items = [],
    extraClasses,
    eventFn = () => {},
    selectedValue = '',
    labelSelected,
    inputName = `input-${uuid()}`,
    lang = 'en'
  } = props;

  return html`<outbook-color-switch
    .label=${label ?? ''}
    .labelSelected=${labelSelected ?? ''}
    .items=${items}
    class="${extraClasses ?? ''}"
    .selectedValue=${selectedValue == null ? '' : String(selectedValue)}
    .lang=${lang}
    .inputName=${ifDefined(inputName)}
    @color-change="${eventFn}"
  ></outbook-color-switch>`;
}
