import { useState, useEffect, component } from 'haunted';
import { html, nothing, svg } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { v4 as uuid } from 'uuid';
import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import { NotificationAlert } from '@outbook/webcomponents-notification-alert';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json' with { type: 'json' };

const ICON_LIST_PASSWORD = {
  visibility: svg`<path d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-134 0-244.5-72T61-462q-5-9-7.5-18.5T51-500q0-10 2.5-19.5T61-538q64-118 174.5-190T480-800q134 0 244.5 72T899-538q5 9 7.5 18.5T909-500q0 10-2.5 19.5T899-462q-64 118-174.5 190T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z"/>`,
  visibility_off: svg`<path d="M607-627q29 29 42.5 66t9.5 76q0 15-11 25.5T622-449q-15 0-25.5-10.5T586-485q5-26-3-50t-25-41q-17-17-41-26t-51-4q-15 0-25.5-11T430-643q0-15 10.5-25.5T466-679q38-4 75 9.5t66 42.5Zm-127-93q-19 0-37 1.5t-36 5.5q-17 3-30.5-5T358-742q-5-16 3.5-31t24.5-18q23-5 46.5-7t47.5-2q137 0 250.5 72T904-534q4 8 6 16.5t2 17.5q0 9-1.5 17.5T905-466q-18 40-44.5 75T802-327q-12 11-28 9t-26-16q-10-14-8.5-30.5T753-392q24-23 44-50t35-58q-50-101-144.5-160.5T480-720Zm0 520q-134 0-245-72.5T60-463q-5-8-7.5-17.5T50-500q0-10 2-19t7-18q20-40 46.5-76.5T166-680l-83-84q-11-12-10.5-28.5T84-820q11-11 28-11t28 11l680 680q11 11 11.5 27.5T820-84q-11 11-28 11t-28-11L624-222q-35 11-71 16.5t-73 5.5ZM222-624q-29 26-53 57t-41 67q50 101 144.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z"/>`
};

function getValidateMessage({ literals, type, isRequired }) {
  return type === 'email'
    ? literals.validation.invalidEmail
    : isRequired
      ? literals.validation.fieldMandatory
      : '';
}

function ComponentFormInputText(element) {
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
  const icons = element.icons || {};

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
    const input = element.querySelector('input');
    if (!input) return;

    // Expose methods in element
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

    element.getValue = () => input.value;

    // Initial validation
    const timer = setTimeout(() => {
      handleSoftValidation(null);
    }, 100);

    return () => clearTimeout(timer);
  }, [isRequired]);

  // Load literals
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
  }, [lang, _validateMessage, type, isRequired]);

  function handlePasswordVisibility(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      setPasswordVisible(prev => !prev);
    }
  }

  function handleSoftValidation(ev) {
    const target =
      ev?.currentTarget || element.querySelector(`[name="${inputName}"]`);
    if (!target) return null;

    const isValid = target.validity.valid;
    element.dispatchEvent(
      new CustomEvent('validated', {
        bubbles: true,
        composed: true,
        detail: { isValid }
      })
    );

    return isValid;
  }

  function handleValidation(ev) {
    const isValid = handleSoftValidation(ev);
    if (isValid !== null) {
      setInputInvalid(!isValid);
    }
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

  const mainClasses = classMap({
    'form-input-text': true,
    'has-icon': icon !== null,
    'has-password': type === 'password',
    'is-invalid': inputInvalid,
    'is-disabled': isDisabled
  });

  const descriptionId = `description-${_inputId}`;

  return html`
    <div class="${mainClasses}">
      <div class="form-input-text__main">
        <label
          class="form-input-text__label"
          for="${_inputId}"
          data-test-id="${ifDefined(testId ? `label-${testId}` : undefined)}"
        >
          ${label
            ? html`<span class="form-input-text__label-text">${label}</span>`
            : nothing}
          <span class="form-input-text__inner">
            <input
              class="form-input-text__input"
              type="${passwordVisible ? 'text' : type}"
              name="${inputName}"
              id="${_inputId}"
              aria-labelledby="${ifDefined(labelledby || undefined)}"
              ?required="${isRequired}"
              ?disabled="${isDisabled}"
              .value="${inputValue}"
              placeholder="${ifDefined(placeholder || undefined)}"
              aria-invalid="${inputInvalid ? 'true' : 'false'}"
              aria-describedby="${ifDefined(
                inputInvalid ? descriptionId : undefined
              )}"
              @keyup="${handleKeyup}"
              @blur="${handleBlur}"
            />
            ${icon
              ? TypeIcon({
                  icon,
                  icons,
                  extraClasses:
                    'form-input-text__icon form-input-text__icon--default'
                })
              : nothing}
          </span>
        </label>
        ${type === 'password'
          ? html`
              <span
                class="form-input-text__toggle-password-visibility"
                tabindex="0"
                role="button"
                aria-label="${passwordVisible
                  ? literals?.password.visible
                  : literals?.password.invisible}"
                @click="${handlePasswordVisibility}"
                @keydown="${handlePasswordVisibility}"
              >
                ${TypeIcon({
                  icon: passwordVisible ? 'visibility_off' : 'visibility',
                  icons: ICON_LIST_PASSWORD,
                  extraClasses:
                    'form-input-text__toggle-password-visibility-icon'
                })}
              </span>
            `
          : nothing}
      </div>
      ${inputInvalid
        ? html`
            <div class="form-input-text__error">
              ${NotificationAlert({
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

if (!customElements.get('outbook-form-input-text')) {
  customElements.define(
    'outbook-form-input-text',
    component(ComponentFormInputText, {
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

export function FormInputText(props) {
  const {
    type,
    inputName,
    label,
    labelledby,
    placeholder,
    inputValue = '',
    id,
    icon,
    icons = {},
    isRequired,
    validateMessage,
    isDisabled = false,
    lang = 'en',
    testId,
    theme = 'default',
    validateFn = () => true,
    onKeyup = () => true
  } = props;

  return html`
    <outbook-form-input-text
      type="${type || 'text'}"
      input-name="${inputName}"
      label="${ifDefined(label || undefined)}"
      labelledby="${ifDefined(labelledby || undefined)}"
      placeholder="${ifDefined(placeholder || undefined)}"
      input-id="${ifDefined(id || undefined)}"
      icon="${ifDefined(icon || undefined)}"
      .icons="${icons}"
      required="${isRequired ? 'required' : 'optional'}"
      ?disabled="${isDisabled}"
      validate-message="${ifDefined(validateMessage || undefined)}"
      test-id="${ifDefined(testId || undefined)}"
      lang="${lang}"
      theme="${theme}"
      input-value="${inputValue}"
      @validated="${validateFn}"
      @input-keyup="${onKeyup}"
    ></outbook-form-input-text>
  `;
}
