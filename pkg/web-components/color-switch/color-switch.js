import { html, LitElement, nothing } from 'lit';
import styleComponent from './_style/color-switch.style.js';

class ComponentColorSwitch extends LitElement {
  static properties = {
    label: { type: String },
    items: { type: Array },
    itemsAttr: { type: String, attribute: 'items' }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.label = 'default label';
    this.items = [];
    this.itemsAttr = '';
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

  render() {
    const _items = this.listItems;
    return html`<div class="color-switch">
      <p>${this.label}</p>
      ${_items.length
        ? html`
            <ul>
              ${_items.map(item => {
                return html`<li>
                  ${item.name} -> ${item.value} -> ${item.code}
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
