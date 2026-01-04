import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import { RegisterIcon } from '../icon/icon.js';
import { RegisterAlert } from '../alert/alert.js';
import { loadLiterals } from './_i18n/i18n.js';
import { v4 as uuid } from 'uuid';
import defaultLiterals from './_i18n/en.json';

RegisterIcon();
RegisterAlert();

export class ComponentInputText extends HTMLElement {
  constructor() {
    super();
    this._id = `input-${uuid()}`;
    this.passwordVisible = false;
    this.inputInvalid = false;
    this.internalValue = ''; // Initialize internal value for input
    this.literals = defaultLiterals; // Default literals while loading

    this._handlePasswordVisibility = this._handlePasswordVisibility.bind(this);
    this._handleValidation = this._handleValidation.bind(this);
    this._handleSoftValidation = this._handleSoftValidation.bind(this);
    this._handleKeyup = this._handleKeyup.bind(this);
    this._handleBlur = this._handleBlur.bind(this);
  }

  static get observedAttributes() {
    return [
      'lang',
      'type',
      'input-name',
      'label',
      'input-id',
      'icon',
      'value',
      'required',
      'placeholder',
      'disabled',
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
        this._updateLanguage();
      } else {
        if (name === 'value') {
          this.internalValue = newValue || '';
        }
        this.render();
      }
    }
  }

  get type() {
    return this.getAttribute('type') || 'text';
  }
  get inputName() {
    return this.getAttribute('input-name') || '';
  }
  get label() {
    return this.getAttribute('label') || '';
  }
  get inputId() {
    return this.getAttribute('input-id') || this._id;
  }
  get icon() {
    return this.getAttribute('icon');
  }
  get isRequired() {
    return this.getAttribute('required') === 'required';
  }
  get validateMessage() {
    return this.getAttribute('validate-message') || '';
  }
  get testId() {
    return this.getAttribute('test-id');
  }

  _getLang() {
    if (this.hasAttribute('lang')) {
      return this.getAttribute('lang');
    }
    const parentWithLang = this.closest('[lang]');
    if (parentWithLang) {
      return parentWithLang.getAttribute('lang').split('-')[0];
    }
    return document.documentElement.getAttribute('lang')?.split('-')[0] || 'en';
  }

  async _updateLanguage() {
    const lang = this._getLang();
    this.literals = await loadLiterals(lang);
    this.render();
  }

  get inputElement() {
    return this.querySelector('.input__input');
  }
  get passwordToggleElement() {
    return this.querySelector('.input__toggle-password-visibility');
  }

  _handlePasswordVisibility(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      this.passwordVisible = !this.passwordVisible;
      this.render();
      this.passwordToggleElement?.focus();
    }
  }

  _updateValidationDisplay() {
    const root = this.querySelector('.input');
    if (!root) return;

    const input = this.inputElement;
    const errorContainer = this.querySelector('.input__error');
    const descriptionId = `description-${this.inputId}`;

    if (this.inputInvalid) {
      root.classList.add('input--invalid');
      input?.setAttribute('aria-invalid', 'true');
      input?.setAttribute('aria-describedby', descriptionId);

      if (!errorContainer) {
        let displayValidateMessage = this.validateMessage;
        const literals = this.literals || defaultLiterals;
        if (this.type === 'email') {
          displayValidateMessage = literals.validation.invalidEmail;
        } else if (
          this.isRequired &&
          (!displayValidateMessage || displayValidateMessage.trim() === '')
        ) {
          displayValidateMessage = literals.validation.fieldMandatory;
        }

        const errorDiv = document.createElement('div');
        errorDiv.className = 'input__error';
        errorDiv.innerHTML = `
          <outbook-alert
            text="${displayValidateMessage}"
            type="error"
            size="small"
            description-id="${descriptionId}"
            ${this.testId ? `test-id="validation-error-${this.testId}"` : ''}
          ></outbook-alert>
        `;
        root.appendChild(errorDiv);
      }
    } else {
      root.classList.remove('input--invalid');
      input?.setAttribute('aria-invalid', 'false');
      input?.removeAttribute('aria-describedby');
      errorContainer?.remove();
    }
  }

  _handleValidation(ev) {
    const isValid = this._handleSoftValidation(ev);
    const wasInvalid = this.inputInvalid;
    this.inputInvalid = !isValid;
    if (wasInvalid !== this.inputInvalid) {
      this._updateValidationDisplay();
    }
  }

  _handleSoftValidation(ev) {
    let isValid = null;
    const target = ev?.currentTarget || this.inputElement;
    if (target) {
      isValid = target.validity.valid;
      this.dispatchEvent(
        new CustomEvent('validated', {
          bubbles: true,
          composed: true,
          detail: { isValid }
        })
      );
    }
    return isValid;
  }

  _handleKeyup(ev) {
    this.internalValue = ev.target.value;
    if (this.inputInvalid) {
      this._handleValidation(ev);
    } else {
      this._handleSoftValidation(ev);
    }
    this.dispatchEvent(
      new CustomEvent('input-keyup', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: ev }
      })
    );
  }

  _handleBlur(ev) {
    this._handleValidation(ev);
  }

  render(options = {}) {
    const activeEl = document.activeElement;
    const wasFocused = this.inputElement && this.inputElement === activeEl;
    const {
      selectionStart = wasFocused ? activeEl.selectionStart : null,
      selectionEnd = wasFocused ? activeEl.selectionEnd : null
    } = options;

    const {
      type,
      label,
      inputName,
      inputId,
      icon,
      disabled,
      isRequired,
      inputInvalid,
      passwordVisible,
      placeholder,
      validateMessage: rawValidateMessage,
      testId,
      literals
    } = this;
    const value = this.internalValue;
    const _inputId = inputId;
    const isDisabled = disabled === 'disabled';

    let displayValidateMessage = rawValidateMessage;
    if (this.type === 'email') {
      displayValidateMessage = literals.validation.invalidEmail;
    } else if (
      isRequired &&
      (!rawValidateMessage || rawValidateMessage.trim() === '')
    ) {
      displayValidateMessage = literals.validation.fieldMandatory;
    }

    const mainClasses = [
      'input',
      icon ? 'input--icon' : '',
      type === 'password' ? 'input--password' : '',
      inputInvalid ? 'input--invalid' : '',
      isDisabled ? 'is-disabled' : ''
    ]
      .filter(Boolean)
      .join(' ');

    const descriptionId = `description-${_inputId}`;

    this.innerHTML = `
      <div class="${mainClasses}">
        <div class="input__main">
          <label
            class="input__label"
            for="${_inputId}"
            ${testId ? `data-test-id="label-${testId}"` : ''}
          >
            <span class="input__label-text">${label}</span>
            <span class="input__inner">
              <input
                class="input__input"
                type="${passwordVisible ? 'text' : type}"
                name="${inputName}"
                id="${_inputId}"
                ${isRequired ? 'required' : ''}
                ${isDisabled ? 'disabled' : ''}
                value="${value}"
                ${placeholder ? `placeholder="${placeholder}"` : ''}
                aria-invalid="${inputInvalid}"
                aria-describedby="${inputInvalid ? descriptionId : ''}"
              />
              ${icon ? `<outbook-icon name="${icon}" class="input__icon input__icon--default"></outbook-icon>` : ''}
            </span>
          </label>
          ${
            type === 'password'
              ? `
            <span
              class="input__toggle-password-visibility"
              tabindex="0"
              role="button"
              aria-label="${passwordVisible ? literals.password.visible : literals.password.invisible}"
            >
              <outbook-icon name="${passwordVisible ? 'visibility_off' : 'visibility'}" class="input__toggle-password-visibility-icon"></outbook-icon>
            </span>
          `
              : ''
          }
        </div>
        ${
          inputInvalid
            ? `
          <div class="input__error">
            <outbook-alert
              text="${displayValidateMessage}"
              type="error"
              size="small"
              description-id="${descriptionId}"
              ${testId ? `test-id="validation-error-${testId}"` : ''}
            ></outbook-alert>
          </div>
        `
            : ''
        }
      </div>
    `;

    // Attach event listeners to the newly rendered elements
    if (this.inputElement) {
      this.inputElement.addEventListener('keyup', this._handleKeyup);
      this.inputElement.addEventListener('blur', this._handleBlur);
    }
    if (this.passwordToggleElement) {
      this.passwordToggleElement.addEventListener(
        'click',
        this._handlePasswordVisibility
      );
      this.passwordToggleElement.addEventListener(
        'keydown',
        this._handlePasswordVisibility
      );
    }

    if (wasFocused) {
      this.inputElement.focus();
      if (selectionStart !== null) {
        setTimeout(() => {
          try {
            this.inputElement.setSelectionRange(selectionStart, selectionEnd);
          } catch (error) {
            console.log(error);
            // Acknowledging that some input types don't support selection range.
          }
        }, 0);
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
export function InputText(props) {
  const {
    type,
    name,
    label,
    id,
    icon,
    isDisabled,
    isRequired,
    validateMessage,
    onKeyup,
    validateFn,
    placeholder,
    value,
    testId,
    lang
  } = props;

  const el = document.createElement('outbook-input');

  if (type) el.setAttribute('type', type);
  if (name) el.setAttribute('input-name', name);
  if (label) el.setAttribute('label', label);
  if (placeholder) el.setAttribute('placeholder', placeholder);
  if (id) el.setAttribute('input-id', id);
  if (icon) el.setAttribute('icon', icon);
  if (isDisabled) el.setAttribute('disabled', 'disabled');
  if (isRequired) el.setAttribute('required', 'required');
  if (validateMessage) el.setAttribute('validate-message', validateMessage);
  if (value) el.setAttribute('value', value);
  if (testId) el.setAttribute('test-id', testId);
  if (lang) el.setAttribute('lang', lang);

  if (onKeyup) {
    el.addEventListener('input-keyup', ev => onKeyup(ev.detail.originalEvent));
  }
  if (validateFn) {
    el.addEventListener('validated', ev => {
      validateFn({ isValid: ev.detail.isValid });
    });
  }

  return el;
}
