import { html, LitElement, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIconOpen as TypeIcon } from '@outbook/webcomponents-type-icon/open';
import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import styleComponent from './_style/button-color-scheme.style.js';

class ComponentButtonColorScheme extends LitElement {
  static properties = {

  };

  static styles = styleComponent;

  _handleButtonInteraction(ev) {
    this.dispatchEvent(
      new CustomEvent('button-interaction', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: ev }
      })
    );
  }

  _handleButtonClick(ev) {
    if (isEventClick(ev)) {
      this._handleButtonInteraction(ev);
    }
  }

  _handleButtonKeyDown(ev) {
    if (isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      this._handleButtonInteraction(ev);
    }
  }

  render() {
    const mainClasses = classMap({
      'button-color-scheme': true
    });
    return html`
      <span
        tabindex="${isDisabled ? '-1' : '0'}"
        aria-label="${ifDefined(this.label)}"
        role="button"
        class="${mainClasses}"
        aria-disabled="${ifDefined(isDisabled ? 'true' : undefined)}"
        @click="${ifDefined(isDisabled ? undefined : this._handleButtonClick)}"
        @keydown="${ifDefined(
      isDisabled ? undefined : this._handleButtonKeyDown
    )}"
      >
        ${this.icon
      ? TypeIcon({
        icon: this.icon,
        icons: this.icons || {},
        extraClasses: 'button-default__icon'
      })
      : nothing}
        ${this.text
      ? html`<span class="button-default__text">${this.text}</span>`
      : nothing}
      </span>
    `;
  }
}
if (!customElements.get('outbook-button-color-scheme')) {
  customElements.define(
    'outbook-button-color-scheme',
    ComponentButtonColorScheme
  );
}

export function ButtonColorScheme(props) {
  const { extraClasses, eventFn } = props;

  return html`<outbook-button-color-scheme
    class="${ifDefined(extraClasses)}"
    @button-interaction="${ifDefined(
      eventFn && typeof eventFn === 'function' ? eventFn : undefined
    )}"
  ></outbook-button-color-scheme>`;
}
