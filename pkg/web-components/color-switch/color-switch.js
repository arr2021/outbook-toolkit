import { html, LitElement, nothing } from 'lit';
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
    lang: { type: String },
    inputName: { type: String, attribute: 'input-name' },
    items: {
      attribute: 'items',
      converter: itemsConverter
    },
    selectedValue: {
      type: String,
      attribute: 'selected-value'
    }
  };

  static styles = styleComponent;

  get resolvedLocale() {
    return resolveLocale(this);
  }

  constructor() {
    super();
    this.label = '';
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

  _selectItem(item) {
    const value = String(item.value);

    if (value === this.selectedValue) {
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
    const selectedItem = _items.find(
      item => String(item.value) === this.selectedValue
    );
    return html`
      <fieldset class="color-switch">
        <legend class="color-switch__label">${this.label}</legend>
        ${_items.length
          ? html`
              <p aria-live="polite" class="color-switch__selected">
                <span class="color-switch__selected-label"
                  >${literals.selected}:</span
                >
                <span class="color-switch__selected-text">
                  ${selectedItem?.name ?? literals.noSelected}
                </span>
              </p>
              <ul class="items">
                ${_items.map((item, index) => {
                  const itemId = `${this._generatedId}-${index}`;
                  const isChecked = this.selectedValue === String(item.value);
                  return html`<li
                    class="item"
                    style="--_item-color: ${item.code};"
                  >
                    <label for="${itemId}">
                      <input
                        id="${itemId}"
                        type="radio"
                        name="${this.inputName}"
                        value="${item.value}"
                        .checked=${isChecked}
                        @change=${() => this._selectItem(item)}
                      />
                      <span class="item-color">
                        ${isChecked
                          ? TypeIcon({
                              icon: 'current',
                              icons: { current: done }
                            })
                          : nothing}
                      </span>
                      <span class="item-name">${item.name}</span>
                    </label>
                  </li>`;
                })}
              </ul>
            `
          : nothing}
      </fieldset>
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
    inputName = `input-${uuid()}`,
    lang = 'en'
  } = props;

  return html`<outbook-color-switch
    label="${label}"
    .items=${items}
    class="${extraClasses ?? ''}"
    selected-value="${selectedValue}"
    lang="${lang}"
    input-name="${inputName}"
    @color-change="${eventFn}"
  ></outbook-color-switch>`;
}
