import { html, LitElement, nothing } from 'lit';
import { v4 as uuid } from 'uuid';
import styleComponent from './_style/color-switch.style.js';

class ComponentColorSwitch extends LitElement {
  static properties = {
    label: { type: String },
    inputName: { type: String, attribute: 'input-name' },
    items: { type: Array },
    itemsAttr: { type: String, attribute: 'items' },
    selectedColor: { type: String }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.label = 'default label';
    this.items = [];
    this.itemsAttr = '';
    this.inputName = 'color-input';
    this.selectedColor = 'none';
    this._generatedId = `color-switch-${uuid()}`;
  }

  get listItems() {
    if (this.items && this.items.length > 0) {
      return this.items;
    }
    try {
      return JSON.parse(this.itemsAttr) || [];
    } catch {
      return [];
    }
  }

  _getIndexFromId(id) {
    const match = id.match(/-(\d+)$/);
    return match ? parseInt(match[1], 10) : -1;
  }

  _handleColorChange(e) {
    const index = this._getIndexFromId(e.target.id);
    this.selectedColor = this.listItems[index]?.name ?? 'none';
  }

  render() {
    const _items = this.listItems;
    return html`<div class="color-switch">
      <p>${this.label}</p>
      ${_items.length
        ? html`
            <p>Color: ${this.selectedColor}</p>
            <ul class="items">
              ${_items.map((item, index) => {
                const itemId = `${this._generatedId}-${index}`;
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
                      @change="${this._handleColorChange}"
                    />
                    <span class="item-color"></span>
                    <span class="item-name">${item.name}</span>
                  </label>
                </li>`;
              })}
            </ul>
          `
        : nothing}
    </div>`;
  }
}

if (!customElements.get('outbook-color-switch')) {
  customElements.define('outbook-color-switch', ComponentColorSwitch);
}

export function ColorSwitch(props) {
  const { label, items = [], extraClasses } = props;

  return html`<outbook-color-switch
    label="${label}"
    .items="${items}"
    class="${extraClasses ?? ''}"
  ></outbook-color-switch>`;
}
