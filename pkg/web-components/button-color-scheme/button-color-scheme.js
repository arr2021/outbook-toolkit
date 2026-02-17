import { html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { light_mode, dark_mode } from '@outbook/icons';
import styleComponent from './_style/button-color-scheme.style.js';
import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import { LuminMystic } from '@outbook/lumin-mystic';

class ComponentButtonColorScheme extends LitElement {
  static properties = {
    isDark: { type: Boolean },
    themeManager: { attribute: false } // passed as a property, not an attribute
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.isDark = false;
    this.themeManager = null;
    this._onThemeChange = null;
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this.themeManager) return;

    this._onThemeChange = mode => {
      const isDarkResolved =
        mode === this.themeManager.AMBIENT_DARK ||
        (mode === this.themeManager.AMBIENT_AUTO &&
          window.matchMedia('(prefers-color-scheme: dark)').matches);
      this.isDark = isDarkResolved;
    };

    this.themeManager.setEventFn(this._onThemeChange);
    this.themeManager.init();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    // Reset eventFn to a no-op so stale references don't linger
    if (this.themeManager) {
      this.themeManager.setEventFn(() => {});
    }
  }

  _handleClick(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      this.themeManager?.toggleAmbient();
    }
  }

  render() {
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

export function ButtonColorScheme(props) {
  const {
    extraClasses,
    classDark = 'is-dark',
    classLight = 'is-light',
    storageContext = 'session'
  } = props;
  const themeManager = new LuminMystic({
    classDark,
    classLight,
    storageContext
  });

  return html`<outbook-button-color-scheme
    class="${ifDefined(extraClasses)}"
    .themeManager="${themeManager}"
  ></outbook-button-color-scheme>`;
}
