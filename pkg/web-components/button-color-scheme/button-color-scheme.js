import { html, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { dark_mode, light_mode } from '@outbook/icons';
import styleComponent from './_style/button-color-scheme.style.js';
import { isEventClick, isKeyEnterOrKeySpace } from '@outbook/a11y';
import { LuminMystic } from '@outbook/lumin-mystic';
import { getStrings } from './_i18n/i18n.js';
import { SIZE_DEFAULT, SIZE_LIST } from './_lib/constants.js';

/**
 * @typedef {'auto'|'XS'|'S'|'M'|'L'} ButtonColorSchemeSize
 */

/**
 * @typedef {'label'|'visible'} ButtonColorSchemeTextVisibility
 */

/**
 * @typedef {'session'|'local'} ButtonColorSchemeStorageContext
 */

/**
 * @typedef {Object} ButtonColorSchemeProps
 * @property {string} [extraClasses]
 * @property {string} [classDark]
 * @property {string} [classLight]
 * @property {ButtonColorSchemeStorageContext} [storageContext]
 * @property {ButtonColorSchemeTextVisibility} [textVisibility]
 * @property {string} [lang]
 * @property {ButtonColorSchemeSize} [size]
 */

export class ComponentButtonColorScheme extends LitElement {
  static properties = {
    isDark: { type: Boolean },
    textVisibility: { type: String, attribute: 'text-visibility' },
    size: { type: String },
    themeManager: { attribute: false }, // passed as a property, not an attribute
    lang: { type: String }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.isDark = false;
    this.textVisibility = 'label';
    this.themeManager = null;
    this._activeManager = null;
    this.lang = 'en';
    this.size = SIZE_DEFAULT;
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('lumin-mystic:change', this._onExternalChange);
    this._syncThemeManager();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('lumin-mystic:change', this._onExternalChange);
    this._syncThemeManager();
  }

  willUpdate(changedProperties) {
    if (changedProperties.has('themeManager')) {
      this._syncThemeManager();
    }
  }

  // The manager can be assigned or replaced at any time
  _syncThemeManager() {
    const next = this.isConnected ? this.themeManager : null;
    if (next === this._activeManager) return;

    this._activeManager?.setEventFn(() => {});
    this._activeManager?.destroy?.();
    this._activeManager = next;
    next?.setEventFn(this._onThemeChange);
    next?.init();
  }

  _onThemeChange = mode => {
    const isDarkResolved =
      mode === this.themeManager?.AMBIENT_DARK ||
      (mode === this.themeManager?.AMBIENT_AUTO &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);

    this._isBroadcasting = true;
    this.isDark = isDarkResolved;

    window.dispatchEvent(
      new CustomEvent('lumin-mystic:change', {
        detail: { isDark: isDarkResolved }
      })
    );

    this._isBroadcasting = false;
  };

  _onExternalChange = ev => {
    if (this._isBroadcasting) return; // skip own broadcast
    this.isDark = ev.detail.isDark;
  };

  _handleClick(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      this.themeManager?.toggleAmbient();
    }
  }

  render() {
    const strings = getStrings(this.lang);
    const _size = SIZE_LIST.includes(this.size) ? this.size : SIZE_DEFAULT;
    const buttonClasses = {
      'button-color-scheme': true,
      'is-checked': this.isDark,
      'has-text': this.textVisibility === 'visible',
      [`size-${_size}`]: true
    };
    const textClasses = {
      'button-color-scheme__text': this.textVisibility === 'visible',
      'sr-only': this.textVisibility !== 'visible'
    };

    return html`
      <div
        role="button"
        tabindex="0"
        class="${classMap(buttonClasses)}"
        @click="${this._handleClick}"
        @keydown="${this._handleClick}"
      >
        ${TypeIcon({
          extraClasses: 'button-color-scheme__icon',
          icon: 'current',
          icons: { current: this.isDark ? light_mode : dark_mode }
        })}
        <div class="${classMap(textClasses)}">
          ${this.isDark ? strings.toggle_label_dark : strings.toggle_label}
        </div>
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

/**
 * Wrapper function
 *
 * @param {ButtonColorSchemeProps} props
 * @returns {import('lit').TemplateResult}
 */
export function ButtonColorScheme(props) {
  const {
    extraClasses,
    classDark = 'is-dark',
    classLight = 'is-light',
    storageContext = 'session',
    textVisibility: _textVisibility = 'label',
    lang = 'en',
    size = 'auto'
  } = props;
  const themeManager = new LuminMystic({
    classDark,
    classLight,
    storageContext
  });

  const textVisibility = ['label', 'visible'].includes(_textVisibility)
    ? _textVisibility
    : 'label';

  return html`<outbook-button-color-scheme
    class="${ifDefined(extraClasses)}"
    lang="${lang}"
    size="${size}"
    text-visibility="${textVisibility}"
    .themeManager="${themeManager}"
  ></outbook-button-color-scheme>`;
}
