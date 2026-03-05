import { useState, useEffect, component } from 'haunted';
import { adoptStyles, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { v4 as uuid } from 'uuid';
import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import { NotificationAlert } from '@outbook/webcomponents-notification-alert';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import styleComponent from './_style/form-input-text.style.js';
import { useLangObserver } from '@outbook/hooks';
import _literals from './_i18n/en.json';
import { loadLiterals } from './_i18n/i18n.js';

function getValidateMessage({ literals, isRequired }) {
  return isRequired ? literals.validation.fieldMandatory : '';
}

function ComponentFormComboboxSelect(element) {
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
    validateMessage: _validateMessage = null
  } = element;

  const inputValue = element.getAttribute('input-value') || '';
  const icons = element.icons || {};

  const _inputId = inputId || `input-${uuid()}`;
  const isDisabled = disabled === 'disabled';
  const isRequired = required === 'required';

  const currentLang = useLangObserver(element);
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
  }, [currentLang, _validateMessage, isRequired]);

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

  function handleBlur(ev) {
    handleValidation(ev);
  }

  const mainClasses = classMap({
    'form-combobox-select': true,
    'is-invalid': inputInvalid,
    'is-disabled': isDisabled
  });

  const descriptionId = `description-${_inputId}`;

  return html`
    <div class="${mainClasses}">

    </div>
  `;
}

if (!customElements.get('outbook-form-combobox-select')) {
  customElements.define(
    'outbook-form-combobox-select',
    component(ComponentFormComboboxSelect, {
      observedAttributes: [],
      useShadowDOM: true
    })
  );
}

export function FormComboboxSelect(props) {
  const { validateFn = () => true, onKeyup = () => true } = props;

  return html`
    <outbook-form-combobox-select
      @validated="${validateFn}"
      @input-keyup="${onKeyup}"
    ></outbook-form-combobox-select>
  `;
}
