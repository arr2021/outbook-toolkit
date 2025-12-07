import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import { RegisterIcon } from '../icon/icon.js';
import { RegisterAlert } from '../alert/alert.js';
import { loadLiterals } from './_i18n/i18n.js'; // Import loadLiterals

RegisterIcon();
RegisterAlert();

function uuid() {
  return Math.random().toString(36).substring(2, 9);
}

export class ComponentInputText extends HTMLElement {
  constructor() {
    super();
    this._id = `input-${uuid()}`;
    this.passwordVisible = false;
    this.inputInvalid = false;
    this.internalValue = ''; // Initialize internal value for input
    this.literals = { // Default literals while loading
      password: {
        invisible: "Show password",
        visible: "Hide password"
      }
    };

    this._handlePasswordVisibility = this._handlePasswordVisibility.bind(this);
    this._handleValidation = this._handleValidation.bind(this);
    this._handleSoftValidation = this._handleSoftValidation.bind(this);
    this._handleKeyup = this._handleKeyup.bind(this);
    this._handleBlur = this._handleBlur.bind(this);
  }

  static get observedAttributes() {
    return [
      'lang', // Observe 'lang' attribute
      'type',
      'input-name',
      'label',
      'input-id',
      'icon',
      'value', // Keep 'value' in observedAttributes to react to external changes
      'required',
      'validate-message',
      'test-id'
    ];
  }

  connectedCallback() {
    this.internalValue = this.getAttribute('value') || '';
    this._updateLanguage(); // Initial language load and render

    setTimeout(() => {
      this._handleSoftValidation(null);
    }, 100);
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      if (name === 'lang') {
        this._updateLanguage(); // Load new language on lang attribute change
      } else {
        if (name === 'value') {
          this.internalValue = newValue || '';
        }
        this.render(); // Re-render for other attribute changes
      }
    }
  }

  get type() { return this.getAttribute('type') || 'text'; }
  get inputName() { return this.getAttribute('input-name') || ''; }
  get label() { return this.getAttribute('label') || ''; }
  get inputId() { return this.getAttribute('input-id') || this._id; }
  get icon() { return this.getAttribute('icon'); }
  get isRequired() { return this.getAttribute('required') === 'required'; }
  get validateMessage() { return this.getAttribute('validate-message') || ''; }
  get testId() { return this.getAttribute('test-id'); }

  _getLang() {
    if (this.hasAttribute('lang')) { return this.getAttribute('lang'); }
    const parentWithLang = this.closest('[lang]');
    if (parentWithLang) { return parentWithLang.getAttribute('lang').split('-')[0]; }
    return document.documentElement.getAttribute('lang')?.split('-')[0] || 'en';
  }

  async _updateLanguage() {
    const lang = this._getLang();
    this.literals = await loadLiterals(lang);
    this.render();
  }

  // Removed 'value' getter, as internalValue is the source of truth for input content

  get inputElement() { return this.querySelector('.input__input'); }

  get inputElement() { return this.querySelector('.input__input'); }
  get passwordToggleElement() { return this.querySelector('.input__toggle-password-visibility'); }

  _handlePasswordVisibility(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      this.passwordVisible = !this.passwordVisible;
      this.render();
      this.inputElement?.focus();
    }
  }

  _handleValidation(ev) {
    const isValid = this._handleSoftValidation(ev);
    const wasInvalid = this.inputInvalid;
    this.inputInvalid = !isValid;
    if (wasInvalid !== this.inputInvalid) {
      this.render();
    }
  }

  _handleSoftValidation(ev) {
    let isValid = null;
    const target = ev?.currentTarget || this.inputElement;
    if (target) {
      isValid = target.validity.valid;
      this.dispatchEvent(new CustomEvent('validated', {
        bubbles: true,
        composed: true,
        detail: { isValid }
      }));
    }
    return isValid;
  }

  _handleKeyup(ev) {
    this.internalValue = ev.target.value; // Update internal value from user input
    if (this.inputInvalid) {
      this._handleValidation(ev);
    } else {
      this._handleSoftValidation(ev);
    }
    this.dispatchEvent(new CustomEvent('input-keyup', {
      bubbles: true,
      composed: true,
      detail: { originalEvent: ev }
    }));
  }

  _handleBlur(ev) {
    this._handleValidation(ev);
  }

  render() {
    const activeEl = document.activeElement;
    const wasFocused = this.inputElement && this.inputElement === activeEl;
    const selectionStart = wasFocused ? activeEl.selectionStart : null;
    const selectionEnd = wasFocused ? activeEl.selectionEnd : null;

    // Destructure properties from 'this', and use this.literals
    const {
      type,
      label,
      inputName,
      inputId,
      icon,
      isRequired,
      inputInvalid,
      passwordVisible,
      validateMessage,
      testId,
      literals, // Now destructure literals from 'this'
    } = this;
    const value = this.internalValue; // Use the managed internal value

    const mainClasses = [
        'input',
        icon ? 'input--icon' : '',
        type === 'password' ? 'input--password' : '',
        inputInvalid ? 'input--invalid' : ''
    ].filter(Boolean).join(' ');

    const descriptionId = `description-${inputId}`;

    this.innerHTML = `
      <div class="${mainClasses}">
        <div class="input__main">
          <label
            class="input__label"
            for="${inputId}"
            ${testId ? `data-test-id="label-${testId}"` : ''}
          >
            <span class="input__label-text">${label}</span>
            <span class="input__inner">
              <input
                class="input__input"
                type="${passwordVisible ? 'text' : type}"
                name="${inputName}"
                id="${inputId}"
                ${isRequired ? 'required' : ''}
                value="${value}"
                aria-invalid="${inputInvalid}"
                aria-describedby="${inputInvalid ? descriptionId : ''}"
              />
              ${icon ? `<outbook-icon name="${icon}" class="input__icon input__icon--default"></outbook-icon>` : ''}
            </span>
          </label>
          ${type === 'password' ? `
            <span
              class="input__toggle-password-visibility"
              tabindex="0"
              role="button"
              aria-label="${passwordVisible ? literals.password.visible : literals.password.invisible}"
            >
              <outbook-icon name="${passwordVisible ? 'visibility_off' : 'visibility'}" class="input__toggle-password-visibility-icon"></outbook-icon>
            </span>
          ` : ''}
        </div>
        ${inputInvalid ? `
          <div class="input__error">
            <outbook-alert
              text="${validateMessage}"
              type="error"
              size="small"
              description-id="${descriptionId}"
              ${testId ? `test-id="validation-error-${testId}"` : ''}
            ></outbook-alert>
          </div>
        ` : ''}
      </div>
    `;

    // Attach event listeners to the newly rendered elements
    if (this.inputElement) {
        this.inputElement.addEventListener('keyup', this._handleKeyup);
        this.inputElement.addEventListener('blur', this._handleBlur);
    }
    if (this.passwordToggleElement) {
        this.passwordToggleElement.addEventListener('click', this._handlePasswordVisibility);
        this.passwordToggleElement.addEventListener('keydown', this._handlePasswordVisibility);
    }

    if (wasFocused) {
      this.inputElement.focus();
      if (selectionStart !== null) {
        try {
          this.inputElement.setSelectionRange(selectionStart, selectionEnd);
        } catch(e) {
          // Acknowledging that some input types don't support selection range.
        }
      }
    }
  }
}

export function RegisterInputText() {
    if (!customElements.get('outbook-input')) {
        customElements.define('outbook-input', ComponentInputText);
    }
}

RegisterInputText();

// Wrapper function
export function Input(props) {
  const {
    type, name, label, id, icon, isRequired, validateMessage, onKeyup, validateFn, value, testId, lang
  } = props;

  const el = document.createElement('outbook-input');

  if (type) el.setAttribute('type', type);
  if (name) el.setAttribute('input-name', name);
  if (label) el.setAttribute('label', label);
  if (id) el.setAttribute('input-id', id);
  if (icon) el.setAttribute('icon', icon);
  if (isRequired) el.setAttribute('required', 'required');
  if (validateMessage) el.setAttribute('validate-message', validateMessage);
  if (value) el.setAttribute('value', value);
  if (testId) el.setAttribute('test-id', testId);
  if (lang) el.setAttribute('lang', lang);

  if (onKeyup) {
      el.addEventListener('input-keyup', (ev) => onKeyup(ev.detail.originalEvent));
  }
  if (validateFn) {
      el.addEventListener('validated', (ev) => validateFn(ev.detail.isValid));
  }

  return el;
}
