import { html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { ref, createRef } from 'lit/directives/ref.js';
import { LuminMystic } from '@outbook/lumin-mystic';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { light_mode, dark_mode } from '@outbook/icons';
import styleComponent from './_style/button-color-scheme.style.js';
import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';

class ComponentButtonColorScheme extends LitElement {
  static properties = {
    isDark: { type: Boolean }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.isDark = false;
  }

  get state() {
    return this.isDark;
  }

  set state(value) {
    this.isDark = value;
  }

  _handleClick(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      this.dispatchEvent(
        new CustomEvent('toggle', { bubbles: true, composed: true })
      );
    }
  }

  render() {
    // Using the imported classMap for cleaner conditional class binding
    const buttonClasses = {
      'button-color-scheme': true,
      'is-checked': this.isDark
    };

    return html`
      <div
        role="button"
        tabindex="0"
        aria-label="${this.isDark
          ? 'Switch to light mode'
          : 'Switch to dark mode'}"
        class="${classMap(buttonClasses)}"
        @click="${this._handleClick}"
        @keydown="${this._handleClick}"
      >
        ${TypeIcon({
          extraClasses: 'button-color-scheme__icon',
          icon: 'current',
          icons: { current: this.isDark ? light_mode : dark_mode }
        })}
      </div>
    `;
  }
}

if (!customElements.get('outbook-button-color-scheme')) {
  customElements.define(
    'outbook-button-color-scheme',
    ComponentButtonColorScheme
  );
}

const toggleElement = createRef();

const themeManager = new LuminMystic({
  eventFn: mode => {
    let isDarkResolved = mode === themeManager.AMBIENT_DARK;
    if (mode === 'auto') {
      isDarkResolved = document.documentElement.classList.contains('is-dark');
    }

    if (toggleElement.value) {
      toggleElement.value.state = isDarkResolved;
    }
  }
});

themeManager.init();

function handleToggle() {
  themeManager.toggleAmbient();
}

export function ButtonColorScheme(props) {
  const { extraClasses } = props;
  const initialState =
    themeManager.AMBIENT_SELECTED === themeManager.AMBIENT_DARK ||
    (themeManager.AMBIENT_SELECTED === themeManager.AMBIENT_AUTO &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);

  return html`<outbook-button-color-scheme
    ${ref(toggleElement)}
    class="${ifDefined(extraClasses)}"
    .state="${initialState}"
    @toggle="${handleToggle}"
  ></outbook-button-color-scheme>`;
}
