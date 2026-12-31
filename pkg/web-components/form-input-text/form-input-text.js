import { useState, useEffect, component } from 'haunted';
import { adoptStyles, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { v4 as uuid } from 'uuid';
import {
  getReferencedText,
  isEventClick,
  isKeyEnter,
  isKeyEnterOrKeySpace
} from '@outbook/a11y';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json';
import { ICON_LIST_PASSWORD } from './_lib/icon-list.js';
import styleComponent from './_style/form-input-text.style.js';
import { useLangObserver } from '@outbook/hooks';
import {
  renderError,
  renderDescription,
  isAttributeEnabled
} from '@outbook/commons-form';

function getValidateMessage({ literals, type, isRequired }) {
  return type === 'email'
    ? literals.validation.invalidEmail
    : isRequired
      ? literals.validation.fieldMandatory
      : '';
}

// Template renders into the shadow root (useShadowDOM), so the internal input
// is never in the element's light DOM.
function getInternalInput(element) {
  return element?.shadowRoot?.querySelector('input') ?? null;
}

function ComponentFormInputText(element) {
  const {
    type,
    inputName,
    description,
    label,
    labelledby,
    placeholder,
    autocomplete,
    inputId,
    icon = null,
    required = 'optional',
    disabled,
    validateMessage: _validateMessage = null,
    testId = null
  } = element;

  const inputValue = element.getAttribute('input-value') || '';
  const icons = element.icons || {};

  const _inputId = inputId || `input-${uuid()}`;
  const isDisabled = isAttributeEnabled(disabled);
  const isRequired = required === 'required';

  const currentLang = useLangObserver(element);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [inputInvalid, setInputInvalid] = useState(false);
  const [validateMessage, setValidateMessage] = useState(
    _validateMessage ||
      getValidateMessage({ literals: _literals, type, isRequired })
  );
  const [literals, setLiterals] = useState(_literals);

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  useEffect(() => {
    const input = getInternalInput(element);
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

    element.focus = () => input.focus();

    // Initial validation
    const timer = setTimeout(() => {
      handleSoftValidation(null);
    }, 100);

    return () => clearTimeout(timer);
  }, [isRequired]);

  // Controlled value sync: rewrite only when the attribute changes and the
  // user has not already typed the same value (keeps the caret in place).
  useEffect(() => {
    const input = getInternalInput(element);
    if (input && input.value !== inputValue) {
      input.value = inputValue;
    }
  }, [inputValue]);

  // Load literals when language changes
  useEffect(() => {
    let isMounted = true;

    loadLiterals(currentLang).then(data => {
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
  }, [currentLang, _validateMessage, type, isRequired]);

  function handlePasswordVisibility(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      // Keeps Space from scrolling the page
      if (ev.type === 'keydown') ev.preventDefault();
      setPasswordVisible(prev => !prev);
    }
  }

  function handleSoftValidation(ev) {
    const target = ev?.currentTarget || getInternalInput(element);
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

  function handleInput(ev) {
    element.dispatchEvent(
      new CustomEvent('input-change', {
        bubbles: true,
        composed: true,
        detail: { value: ev.target.value, originalEvent: ev }
      })
    );
  }

  function handleKeydown(ev) {
    // IME composition Enter confirms a candidate, it is not a submit.
    if (!isKeyEnter(ev) || ev.isComposing) {
      return;
    }
    element.dispatchEvent(
      new CustomEvent('input-submit', {
        bubbles: true,
        composed: true,
        detail: { value: ev.target.value, originalEvent: ev }
      })
    );
  }

  function handleBlur(ev) {
    handleValidation(ev);
  }

  const mainClasses = classMap({
    'form-input-text': true,
    'form-element': true,
    'has-icon': icon !== null,
    'has-password': type === 'password',
    'is-invalid': inputInvalid,
    'is-disabled': isDisabled
  });

  const descriptionIdInfo = `description-${_inputId}`;
  const descriptionIdError = `error-${_inputId}`;
  const describedBy =
    inputInvalid || description
      ? `${inputInvalid ? descriptionIdError : ''} ${description ? descriptionIdInfo : ''}`.trim()
      : undefined;

  return html`
    <div class="${mainClasses}">
      <div class="form-element__main">
        <label
          class="form-element__label"
          for="${_inputId}"
          data-test-id="${ifDefined(testId ? `label-${testId}` : undefined)}"
        >
          ${
            label
              ? html`<span class="form-element__label-text">${label}</span>`
              : nothing
          }
          <span class="form-element__inner">
            <input
              class="form-element__input form-input-text__input"
              type="${passwordVisible ? 'text' : type}"
              name="${ifDefined(inputName || undefined)}"
              autocomplete="${ifDefined(
                // haunted turns an empty attribute into true
                typeof autocomplete === 'string' && autocomplete
                  ? autocomplete
                  : undefined
              )}"
              id="${_inputId}"
              aria-labelledby="${ifDefined(labelledby || undefined)}"
              aria-label="${ifDefined(getReferencedText(element, labelledby))}"
              ?required="${isRequired}"
              ?disabled="${isDisabled}"
              placeholder="${ifDefined(placeholder || undefined)}"
              aria-invalid="${inputInvalid ? 'true' : 'false'}"
              aria-describedby="${ifDefined(describedBy || undefined)}"
              @input="${handleInput}"
              @keydown="${handleKeydown}"
              @keyup="${handleKeyup}"
              @blur="${handleBlur}"
            />
            ${
              icon
                ? TypeIcon({
                    icon,
                    icons,
                    extraClasses:
                      'form-input-text__icon form-input-text__icon--default'
                  })
                : nothing
            }
          </span>
        </label>
        ${
          type === 'password' && !isDisabled
            ? html`
                <span
                  class="form-input-text__toggle-password-visibility"
                  tabindex="0"
                  role="button"
                  aria-label="${
                    passwordVisible
                      ? literals?.password.visible
                      : literals?.password.invisible
                  }"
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
            : nothing
        }
      </div>
      ${renderError({
        inputInvalid,
        validateMessage,
        literals,
        descriptionId: descriptionIdError,
        testId
      })}
      ${renderDescription({
        description,
        descriptionId: descriptionIdInfo,
        testId
      })}
    </div>
  `;
}

if (!customElements.get('outbook-form-input-text')) {
  customElements.define(
    'outbook-form-input-text',
    component(ComponentFormInputText, {
      observedAttributes: [
        'type',
        'test-id',
        'input-name',
        'label',
        'description',
        'labelledby',
        'placeholder',
        'autocomplete',
        'input-id',
        'icon',
        'input-value',
        'required',
        'validate-message',
        'disabled',
        'lang'
      ],
      useShadowDOM: true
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
    autocomplete,
    description,
    inputValue = '',
    id,
    icon,
    icons = {},
    isRequired,
    validateMessage,
    isDisabled = false,
    lang = 'en',
    testId,
    size,
    theme = 'default',
    validateFn = () => true,
    onKeyup = () => true,
    onInput = () => true,
    onSubmit = () => true
  } = props;

  return html`
    <outbook-form-input-text
      type="${type || 'text'}"
      input-name="${ifDefined(inputName || undefined)}"
      label="${ifDefined(label || undefined)}"
      description="${ifDefined(description || undefined)}"
      labelledby="${ifDefined(labelledby || undefined)}"
      placeholder="${ifDefined(placeholder || undefined)}"
      autocomplete="${ifDefined(autocomplete || undefined)}"
      input-id="${ifDefined(id || undefined)}"
      icon="${ifDefined(icon || undefined)}"
      .icons="${icons}"
      required="${isRequired ? 'required' : 'optional'}"
      ?disabled="${isDisabled}"
      validate-message="${ifDefined(validateMessage || undefined)}"
      test-id="${ifDefined(testId || undefined)}"
      lang="${lang}"
      theme="${theme}"
      size="${ifDefined(size || undefined)}"
      input-value="${inputValue}"
      @validated="${validateFn}"
      @input-keyup="${onKeyup}"
      @input-change="${onInput}"
      @input-submit="${onSubmit}"
    ></outbook-form-input-text>
  `;
}
