import { isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import { RegisterIcon } from '../icon/icon.js';
import { RegisterAlert } from '../alert/alert.js';
import { loadLiterals } from '../input-text/_i18n/i18n.js';
import defaultLiterals from '../input-text/_i18n/en.json';
import styles from './_input-text.scss?inline';

// IF NO BUNDLER, PASTE COMPILED CSS HERE:
/* const styles = `
  :host { display: block; --input-border-color: #ccc; }
  /* ... paste full compiled CSS here ...
`;*/

RegisterIcon();
RegisterAlert();

const template = document.createElement('template');
template.innerHTML = `
  <style>${styles}</style>
  <div class="input">
    <div class="input__main">
      <label class="input__label">
        <span class="input__label-text"></span>
        <div class="input__inner">
          <outbook-icon class="input__icon" style="display:none"></outbook-icon>
          <input class="input__input" />
          <span class="input__toggle-password-visibility" tabindex="0" role="button" style="display:none">
            <outbook-icon class="input__toggle-password-visibility-icon" name="visibility"></outbook-icon>
          </span>
        </div>
      </label>
    </div>
    <div class="input__error-container"></div>
  </div>
`;

export class ComponentInputText extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.appendChild(template.content.cloneNode(true));

    // Cache elements for performance
    this._refs = {
      root: this.shadowRoot.querySelector('.input'),
      label: this.shadowRoot.querySelector('.input__label'),
      labelText: this.shadowRoot.querySelector('.input__label-text'),
      input: this.shadowRoot.querySelector('.input__input'),
      icon: this.shadowRoot.querySelector('.input__icon'),
      toggle: this.shadowRoot.querySelector(
        '.input__toggle-password-visibility'
      ),
      toggleIcon: this.shadowRoot.querySelector(
        '.input__toggle-password-visibility-icon'
      ),
      errorContainer: this.shadowRoot.querySelector('.input__error-container')
    };

    // State
    this._id = `input-${Math.random().toString(36).substr(2, 9)}`;
    this.passwordVisible = false;
    this.inputInvalid = false;
    this.literals = defaultLiterals;

    // Bindings
    this._handlePasswordVisibility = this._handlePasswordVisibility.bind(this);
    this._handleValidation = this._handleValidation.bind(this);
    this._handleKeyup = this._handleKeyup.bind(this);
  }

  static get observedAttributes() {
    return [
      'label',
      'type',
      'value',
      'required',
      'input-id',
      'input-name',
      'icon',
      'validate-message',
      'lang'
    ];
  }

  connectedCallback() {
    this._updateLanguage();

    // Setup ID associations
    const id = this.getAttribute('input-id') || this._id;
    this._refs.input.id = id;
    this._refs.label.htmlFor = id;

    // Event Listeners
    this._refs.input.addEventListener('keyup', this._handleKeyup);
    this._refs.input.addEventListener('blur', this._handleValidation);
    this._refs.toggle.addEventListener('click', this._handlePasswordVisibility);
    this._refs.toggle.addEventListener('keydown', e => {
      if (isKeyEnterOrKeySpace(e)) this._handlePasswordVisibility(e);
    });

    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      if (name === 'lang') {
        this._updateLanguage();
      } else {
        this.render();
      }
    }
  }

  async _updateLanguage() {
    const lang =
      this.getAttribute('lang') || document.documentElement.lang || 'en';
    this.literals = await loadLiterals(lang.split('-')[0]);
    this.render(); // Re-render to update toggle aria-labels or error messages
  }

  _handlePasswordVisibility(ev) {
    // Prevent label click from triggering input focus when clicking toggle
    ev.preventDefault();
    ev.stopPropagation();

    this.passwordVisible = !this.passwordVisible;
    this.render(); // Updates icon and input type
    this._refs.input.focus();
  }

  _handleValidation(ev) {
    const isValid = this._refs.input.checkValidity();

    this.dispatchEvent(
      new CustomEvent('validated', {
        bubbles: true,
        composed: true,
        detail: { isValid }
      })
    );

    if (!isValid) {
      this.inputInvalid = true;
      this._showError();
    } else if (this.inputInvalid) {
      this.inputInvalid = false;
      this._clearError();
    }
  }

  _showError() {
    this._refs.root.classList.add('input--invalid');
    this._refs.input.setAttribute('aria-invalid', 'true');

    let message =
      this.getAttribute('validate-message') ||
      this.literals.validation.fieldMandatory;
    if (this.getAttribute('type') === 'email')
      message = this.literals.validation.invalidEmail;

    // Using innerHTML is fine here as Alert component is trusted
    this._refs.errorContainer.innerHTML = `
        <outbook-alert type="error" size="small" text="${message}"></outbook-alert>
    `;
  }

  _clearError() {
    this._refs.root.classList.remove('input--invalid');
    this._refs.input.setAttribute('aria-invalid', 'false');
    this._refs.errorContainer.innerHTML = '';
  }

  _handleKeyup(ev) {
    this.dispatchEvent(
      new CustomEvent('input-keyup', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: ev }
      })
    );
    if (this.inputInvalid) this._handleValidation(ev);
  }

  render() {
    // 1. Handle Input Type & Password Visibility
    const baseType = this.getAttribute('type') || 'text';
    if (baseType === 'password') {
      this._refs.input.type = this.passwordVisible ? 'text' : 'password';
      this._refs.toggle.style.display = 'inline-flex';

      const iconName = this.passwordVisible ? 'visibility_off' : 'visibility';
      this._refs.toggleIcon.setAttribute('name', iconName);

      const ariaLabel = this.passwordVisible
        ? this.literals.password.visible
        : this.literals.password.invisible;
      this._refs.toggle.setAttribute('aria-label', ariaLabel);
    } else {
      this._refs.input.type = baseType;
      this._refs.toggle.style.display = 'none';
    }

    // 2. Pass through standard attributes
    this._refs.input.name = this.getAttribute('input-name') || '';
    if (
      this.hasAttribute('value') &&
      this._refs.input.value !== this.getAttribute('value')
    ) {
      this._refs.input.value = this.getAttribute('value');
    }

    if (this.hasAttribute('required'))
      this._refs.input.setAttribute('required', '');
    else this._refs.input.removeAttribute('required');

    // 3. Update Label
    this._refs.labelText.textContent = this.getAttribute('label') || '';

    // 4. Update Icon
    const icon = this.getAttribute('icon');
    if (icon) {
      this._refs.icon.setAttribute('name', icon);
      this._refs.icon.style.display = 'inline-flex';
    } else {
      this._refs.icon.style.display = 'none';
    }
  }
}

export function RegisterInputText() {
  if (!customElements.get('outbook-input-shadow')) {
    customElements.define('outbook-input-shadow', ComponentInputText);
  }
}

RegisterInputText();

export function InputText(props) {
  const {
    type,
    name,
    label,
    id,
    icon,
    isRequired,
    validateMessage,
    onKeyup,
    validateFn,
    value,
    testId,
    lang
  } = props;

  const el = document.createElement('outbook-input-shadow');

  // Map Args to Attributes
  if (type) el.setAttribute('type', type);
  if (name) el.setAttribute('input-name', name);
  if (label) el.setAttribute('label', label);
  if (id) el.setAttribute('input-id', id);
  if (icon) el.setAttribute('icon', icon);
  if (isRequired) el.setAttribute('required', ''); // Boolean attribute
  if (validateMessage) el.setAttribute('validate-message', validateMessage);
  if (value) el.setAttribute('value', value);
  if (testId) el.setAttribute('test-id', testId);
  if (lang) el.setAttribute('lang', lang);

  // Map Args to Event Listeners
  if (onKeyup) {
    el.addEventListener('input-keyup', (ev) => onKeyup(ev.detail.originalEvent));
  }

  // Handle Validation Callback
  if (validateFn) {
    el.addEventListener('validated', (ev) => {
      validateFn(ev.detail.isValid);
    });
  }

  return el;
}
