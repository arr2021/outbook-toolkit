import { useState, useEffect, component } from 'haunted';
import { html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { v4 as uuid } from 'uuid';
import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import { Alert } from '../alert/alert.js';
import { Icon } from '../icon/icon.js';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json' with { type: 'json' };

function getValidateMessage({ literals, type, isRequired }) {
  return type === 'email'
    ? literals.validation.invalidEmail
    : isRequired
      ? literals.validation.fieldMandatory
      : '';
}

function ComponentInputText(element) {
  const {
    type,
    inputName,
    label,
    labelledby,
    placeholder,
    inputId,
    icon = null,
    required = 'optional',
    disabled,
    validateMessage: _validateMessage = null,
    lang = 'en',
    testId = null
  } = element;
  const inputValue = element.getAttribute('input-value') || '';

  const _inputId = inputId || `input-${uuid()}`;
  const isDisabled = disabled === 'disabled';
  const isRequired = required === 'required';

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [inputInvalid, setInputInvalid] = useState(false);
  const [validateMessage, setValidateMessage] = useState(
    _validateMessage ||
      getValidateMessage({ literals: _literals, type, isRequired })
  );

  const [literals, setLiterals] = useState(_literals);

  useEffect(() => {
    const input = element.querySelector(`input`);
    element.reset = () => {
      input.value = '';
      element.setAttribute('input-value', '');
      setInputInvalid(false);
      element.dispatchEvent(
        new CustomEvent('validated', {
          bubbles: true,
          composed: true,
          detail: { isValid: !isRequired }
        })
      );
    };
    element.getValue = () => {
      return input.value;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    loadLiterals(lang).then(data => {
      if (isMounted) {
        setLiterals(data);
        setValidateMessage(
          _validateMessage ||
            getValidateMessage({ literals: data, type, isRequired })
        );
      }
    });
    return () => {
      isMounted = false;
    };
  }, [lang]);

  function handlePasswordVisibility(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      setPasswordVisible(!passwordVisible);
    }
  }

  function handleValidation(ev) {
    setInputInvalid(!handleSoftValidation(ev));
  }

  function handleSoftValidation(ev) {
    let isValid = null;
    const target =
      ev?.currentTarget || document.querySelector(`[name="${inputName}"]`);
    if (target) {
      isValid = target.validity.valid;
      element.dispatchEvent(
        new CustomEvent('validated', {
          bubbles: true,
          composed: true,
          detail: { isValid }
        })
      );
    }
    return isValid;
  }

  function handleKeyup(ev) {
    if (inputInvalid) {
      handleValidation(ev);
    } else {
      handleSoftValidation(ev);
    }
    element.dispatchEvent(
      new CustomEvent('input-keyup', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: ev }
      })
    );
  }

  function handleBlur(ev) {
    handleValidation(ev);
  }

  useEffect(() => {
    setTimeout(() => {
      handleSoftValidation(null);
    }, 100);
  }, []);

  const mainClasses = classMap({
    input: true,
    'input--icon': icon !== null,
    'input--password': type === 'password',
    'input--invalid': inputInvalid,
    'is-disabled': isDisabled
  });

  const descriptionId = `description-${_inputId}`;

  return html`
    <div class="${mainClasses}">
      <div class="input__main">
        <label
          class="input__label"
          for="${_inputId}"
          data-test-id="${ifDefined(testId ? `label-${testId}` : undefined)}"
        >
          ${label
            ? html`<span class="input__label-text">${label}</span>`
            : nothing}
          <span class="input__inner">
            <input
              class="input__input"
              type="${passwordVisible ? 'text' : type}"
              name="${inputName}"
              id="${_inputId}"
              aria-labelledby="${ifDefined(labelledby || undefined)}"
              required="${ifDefined(isRequired ? 'required' : undefined)}"
              disabled="${ifDefined(isDisabled ? 'disabled' : undefined)}"
              value="${inputValue}"
              placeholder="${ifDefined(placeholder || undefined)}"
              aria-invalid="${ifDefined(inputInvalid ? 'true' : undefined)}"
              aria-describedby="${ifDefined(
                inputInvalid ? descriptionId : undefined
              )}"
              @keyup="${handleKeyup}"
              @blur="${handleBlur}"
            />
            ${icon
              ? Icon({ icon, extraClasses: 'input__icon input__icon--default' })
              : nothing}
          </span>
        </label>
        ${type === 'password'
          ? html`
              <span
                class="input__toggle-password-visibility"
                tabindex="0"
                role="button"
                aria-label="${passwordVisible
                  ? literals?.password.visible
                  : literals?.password.invisible}"
                @click="${handlePasswordVisibility}"
                @keydown="${handlePasswordVisibility}"
              >
                ${Icon({
                  icon: passwordVisible ? 'visibility_off' : 'visibility',
                  extraClasses: 'input__toggle-password-visibility-icon'
                })}
              </span>
            `
          : nothing}
      </div>
      ${inputInvalid
        ? html`
            <div class="input__error">
              ${Alert({
                text: validateMessage,
                type: 'error',
                size: 'small',
                descriptionId,
                testId: testId ? `validation-error-${testId}` : null
              })}
            </div>
          `
        : nothing}
    </div>
  `;
}

export function RegisterInputText() {
  if (!customElements.get('outbook-input')) {
    customElements.define(
      'outbook-input',
      component(model => ComponentInputText(model), {
        observedAttributes: [
          'type',
          'input-name',
          'label',
          'labelledby',
          'placeholder',
          'input-id',
          'icon',
          'input-value',
          'required',
          'validate-message',
          'disabled',
          'lang'
        ],
        useShadowDOM: false
      })
    );
  }
}

export function InputText(props) {
  RegisterInputText();
  const {
    type,
    name,
    label,
    labelledby,
    placeholder,
    inputValue = '',
    id,
    icon,
    isRequired,
    validateMessage,
    isDisabled = false,
    lang = 'en',
    testId,
    validateFn = () => true,
    onKeyup = () => true
  } = props;

  return html`
    <outbook-input
      type="${type || 'text'}"
      input-name="${name}"
      label="${ifDefined(label || undefined)}"
      labelledby="${ifDefined(labelledby || undefined)}"
      placeholder="${ifDefined(placeholder || undefined)}"
      input-id="${ifDefined(id || undefined)}"
      icon="${ifDefined(icon || undefined)}"
      required="${ifDefined(isRequired ? 'required' : 'optional')}"
      disabled="${ifDefined(isDisabled ? 'disabled' : undefined)}"
      validate-message="${ifDefined(validateMessage || undefined)}"
      test-id="${ifDefined(testId || undefined)}"
      lang="${lang}"
      input-value="${inputValue}"
      @validated="${validateFn}"
      @input-keyup="${onKeyup}"
    ></outbook-input>
  `;
}
