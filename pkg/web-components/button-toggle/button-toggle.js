import { html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { isEventClick, isKeyEnterOrKeySpace } from '@outbook/a11y';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { expand_less, expand_more } from '@outbook/icons';
import { SIZES } from './_lib/constants.js';
import styleComponent from './_style/button-toggle.style.js';

export class ComponentButtonToggle extends LitElement {
  static properties = {
    text: { type: String },
    isExpanded: { type: Boolean, reflect: true, attribute: 'is-expanded' },
    ariaControls: { type: String, attribute: 'aria-controls' },
    icons: { type: Array },
    size: { type: String },
    // Not named `focus`: that would shadow HTMLElement.focus()
    dataFocus: { type: String, attribute: 'focus' },
    ariaLabel: { type: String, attribute: 'aria-label' }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.text = '';
    this.isExpanded = false;
    this.ariaControls = null;
    this.icons = [expand_more, expand_less];
    this.size = 'S';
    this.dataFocus = null;
  }

  updated() {
    // aria-controls cannot reference IDs outside the shadow root; reflect the
    // element itself where supported
    const button = this.renderRoot.querySelector('button');
    if (!('ariaControlsElements' in button)) return;

    const root = this.getRootNode();
    const targets = (this.ariaControls ?? '')
      .split(/\s+/)
      .map(id => id && root.getElementById?.(id))
      .filter(Boolean);
    if (targets.length) {
      button.ariaControlsElements = targets;
    }
  }

  _handleButton = ev => {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      this.dispatchEvent(
        new CustomEvent('button-toggle-interaction', {
          bubbles: true,
          composed: true,
          detail: { originalEvent: ev }
        })
      );
    }
  };

  render() {
    const typeIconProps = {
      icon: 'current',
      icons: { current: this.icons[this.isExpanded ? 1 : 0] },
      extraClasses: 'button-toggle__icon'
    };
    const mainClasses = classMap({
      'button-toggle': true,
      [`size-${this.size}`]: true
    });
    return html`
      <button
        type="button"
        class="${mainClasses}"
        data-focus="${ifDefined(this.dataFocus)}"
        aria-expanded="${this.isExpanded ? 'true' : 'false'}"
        aria-controls="${ifDefined(this.ariaControls)}"
        aria-label="${ifDefined(this.text ? undefined : this.ariaLabel || undefined)}"
        @click="${this._handleButton}"
      >
        ${TypeIcon(typeIconProps)}
        <span class="button-toggle__text">${this.text}</span>
      </button>
    `;
  }
}

if (!customElements.get('outbook-button-toggle')) {
  customElements.define('outbook-button-toggle', ComponentButtonToggle);
}

export function ButtonToggle(props) {
  const {
    extraClasses,
    text = '',
    isExpanded = false,
    ariaControls,
    ariaLabel,
    size: _size = 'S',
    eventFn = () => {}
  } = props;
  const size = SIZES.includes(_size) ? _size : 'S';
  return html`
    <outbook-button-toggle
      text="${text}"
      size="${size}"
      .isExpanded="${isExpanded}"
      .ariaControls="${ariaControls}"
      aria-label="${ifDefined(ariaLabel || undefined)}"
      .props="${props}"
      class="${extraClasses}"
      @button-toggle-interaction="${eventFn}"
    ></outbook-button-toggle>
  `;
}
