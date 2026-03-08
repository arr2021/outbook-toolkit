import { useState, useEffect, component } from 'haunted';
import { adoptStyles, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { v4 as uuid } from 'uuid';
import { NotificationAlert } from '@outbook/webcomponents-notification-alert';
import styleComponent from './_style/form-combobox-select.style.js';
import { useLangObserver } from '@outbook/hooks';
import _literals from './_i18n/en.json';
import { loadLiterals } from './_i18n/i18n.js';

const SelectActions = {
  Close: 0,
  CloseSelect: 1,
  First: 2,
  Last: 3,
  Next: 4,
  Open: 5,
  PageDown: 6,
  PageUp: 7,
  Previous: 8,
  Type: 9
};

function getValidateMessage({ literals, isRequired }) {
  return isRequired ? literals.validation.fieldMandatory : '';
}

function isAttributeEnabled(value) {
  return (
    value === true || value === '' || value === 'true' || value === 'disabled'
  );
}

function filterOptions(options = [], filter, exclude = []) {
  const query = String(filter || '').toLowerCase();
  return options.filter(option => {
    const text = option.label.toLowerCase();
    return text.startsWith(query) && !exclude.includes(option.label);
  });
}

function getIndexByLetter(options, filter, startIndex = 0) {
  const orderedOptions = [
    ...options.slice(startIndex),
    ...options.slice(0, startIndex)
  ];
  const firstMatch = filterOptions(orderedOptions, filter)[0];
  const allSameLetter = array => array.every(letter => letter === array[0]);

  if (firstMatch) {
    return options.indexOf(firstMatch);
  }

  if (allSameLetter(filter.split(''))) {
    const matches = filterOptions(orderedOptions, filter[0]);
    return matches.length > 0 ? options.indexOf(matches[0]) : -1;
  }

  return -1;
}

function getUpdatedIndex(currentIndex, maxIndex, action) {
  const pageSize = 10;

  switch (action) {
    case SelectActions.First:
      return 0;
    case SelectActions.Last:
      return maxIndex;
    case SelectActions.Previous:
      return Math.max(0, currentIndex - 1);
    case SelectActions.Next:
      return Math.min(maxIndex, currentIndex + 1);
    case SelectActions.PageUp:
      return Math.max(0, currentIndex - pageSize);
    case SelectActions.PageDown:
      return Math.min(maxIndex, currentIndex + pageSize);
    default:
      return currentIndex;
  }
}

function getActionFromKey(event, menuOpen) {
  const { key, altKey, ctrlKey, metaKey } = event;
  const openKeys = ['ArrowDown', 'ArrowUp', 'Enter', ' '];

  if (!menuOpen && openKeys.includes(key)) {
    return SelectActions.Open;
  }

  if (key === 'Home') {
    return SelectActions.First;
  }
  if (key === 'End') {
    return SelectActions.Last;
  }

  if (
    key === 'Backspace' ||
    key === 'Clear' ||
    (key.length === 1 && key !== ' ' && !altKey && !ctrlKey && !metaKey)
  ) {
    return SelectActions.Type;
  }

  if (menuOpen) {
    if (key === 'ArrowUp' && altKey) {
      return SelectActions.CloseSelect;
    }
    if (key === 'ArrowDown' && !altKey) {
      return SelectActions.Next;
    }
    if (key === 'ArrowUp') {
      return SelectActions.Previous;
    }
    if (key === 'PageUp') {
      return SelectActions.PageUp;
    }
    if (key === 'PageDown') {
      return SelectActions.PageDown;
    }
    if (key === 'Escape') {
      return SelectActions.Close;
    }
    if (key === 'Enter' || key === ' ') {
      return SelectActions.CloseSelect;
    }
  }

  return null;
}

function normalizeOptions(options = []) {
  return options
    .map((option, index) => {
      if (typeof option === 'string') {
        return {
          value: option,
          label: option,
          content: option,
          key: `option-${index}`
        };
      }

      if (option && typeof option === 'object') {
        const label =
          typeof option.label === 'string'
            ? option.label
            : typeof option.value === 'string' || typeof option.value === 'number'
              ? String(option.value)
              : `Option ${index + 1}`;

        return {
          value: option.value,
          label,
          content: option.content ?? option.label ?? option.value ?? label,
          key:
            option.key ||
            (option.value !== undefined ? `option-${String(option.value)}` : `option-${index}`)
        };
      }

      return {
        value: index,
        label: `Option ${index + 1}`,
        content: `Option ${index + 1}`,
        key: `option-${index}`
      };
    })
    .filter(Boolean);
}

function ComponentFormComboboxSelect(element) {
  const {
    inputName,
    label,
    labelledby,
    inputId,
    required = 'optional',
    disabled,
    validateMessage: _validateMessage = null,
    lang = 'en',
    testId = null
  } = element;

  const options = normalizeOptions(element.options || []);
  const _inputId = inputId || `combobox-${uuid()}`;
  const isDisabled = isAttributeEnabled(disabled);
  const isRequired = required === 'required';
  const currentLang = useLangObserver(element) || lang;

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchString, setSearchString] = useState('');
  const [inputInvalid, setInputInvalid] = useState(false);
  const [validateMessage, setValidateMessage] = useState(
    _validateMessage || getValidateMessage({ literals: _literals, isRequired })
  );
  const [literals, setLiterals] = useState(_literals);

  const selectedOption = options[selectedIndex] || null;
  const selectedValue = selectedOption?.value ?? '';

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  useEffect(() => {
    if (!options.length) {
      setActiveIndex(0);
      setSelectedIndex(0);
      return;
    }

    setActiveIndex(prev => Math.max(0, Math.min(prev, options.length - 1)));
    setSelectedIndex(prev => Math.max(0, Math.min(prev, options.length - 1)));
  }, [options.length]);

  useEffect(() => {
    let timer = 0;
    if (searchString) {
      timer = window.setTimeout(() => {
        setSearchString('');
      }, 500);
    }

    return () => {
      if (timer) {
        window.clearTimeout(timer);
      }
    };
  }, [searchString]);

  useEffect(() => {
    const handleDocumentClick = ev => {
      if (!isOpen || !element.contains(ev.target)) {
        return;
      }

      setIsOpen(false);
      handleValidation();
    };

    document.addEventListener('mousedown', handleDocumentClick);

    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
    };
  }, [isOpen, selectedIndex, options.length]);

  useEffect(() => {
    element.reset = () => {
      const nextIndex = 0;
      setSelectedIndex(nextIndex);
      setActiveIndex(nextIndex);
      setIsOpen(false);
      setInputInvalid(false);
      emitValidated(!isRequired || options.length > 0);
    };

    element.getValue = () => {
      const option = options[selectedIndex];
      return option ? option.value : '';
    };

    const timer = setTimeout(() => {
      handleSoftValidation();
    }, 100);

    return () => clearTimeout(timer);
  }, [isRequired, selectedIndex, options]);

  useEffect(() => {
    let isMounted = true;

    loadLiterals(currentLang).then(data => {
      if (isMounted) {
        setLiterals(data);
        setValidateMessage(
          _validateMessage || getValidateMessage({ literals: data, isRequired })
        );
      }
    });

    return () => {
      isMounted = false;
    };
  }, [currentLang, _validateMessage, isRequired]);

  function emitValidated(isValid) {
    element.dispatchEvent(
      new CustomEvent('validated', {
        bubbles: true,
        composed: true,
        detail: { isValid }
      })
    );
  }

  function emitChange(index) {
    const option = options[index];
    element.dispatchEvent(
      new CustomEvent('change', {
        bubbles: true,
        composed: true,
        detail: {
          index,
          value: option?.value,
          label: option?.label,
          option
        }
      })
    );
  }

  function handleSoftValidation() {
    const hasValue = selectedOption !== null && selectedOption !== undefined;
    const isValid = isRequired ? hasValue : true;
    emitValidated(isValid);
    return isValid;
  }

  function handleValidation() {
    const isValid = handleSoftValidation();
    setInputInvalid(!isValid);
  }

  function selectOption(index, shouldClose = true) {
    if (index < 0 || index >= options.length) {
      return;
    }

    setSelectedIndex(index);
    setActiveIndex(index);
    if (shouldClose) {
      setIsOpen(false);
    }
    setInputInvalid(false);
    emitChange(index);
    emitValidated(true);
  }

  function handleOptionClick(index) {
    if (isDisabled) {
      return;
    }
    selectOption(index, true);
  }

  function handleComboType(letter) {
    if (!options.length) {
      return;
    }

    const nextSearch = `${searchString}${letter}`;
    setSearchString(nextSearch);

    if (!isOpen) {
      setIsOpen(true);
    }

    const searchIndex = getIndexByLetter(options, nextSearch, activeIndex + 1);
    if (searchIndex >= 0) {
      setActiveIndex(searchIndex);
    } else {
      setSearchString('');
    }
  }

  function handleComboKeyDown(event) {
    if (isDisabled || !options.length) {
      return;
    }

    element.dispatchEvent(
      new CustomEvent('input-keyup', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: event }
      })
    );

    const action = getActionFromKey(event, isOpen);
    const max = options.length - 1;

    switch (action) {
      case SelectActions.Last:
      case SelectActions.First:
        setIsOpen(true);
      // intentional fallthrough
      case SelectActions.Next:
      case SelectActions.Previous:
      case SelectActions.PageUp:
      case SelectActions.PageDown:
        event.preventDefault();
        setActiveIndex(current => getUpdatedIndex(current, max, action));
        return;
      case SelectActions.CloseSelect:
        event.preventDefault();
        selectOption(activeIndex);
        return;
      case SelectActions.Close:
        event.preventDefault();
        setIsOpen(false);
        handleValidation();
        return;
      case SelectActions.Type:
        handleComboType(event.key);
        return;
      case SelectActions.Open:
        event.preventDefault();
        setIsOpen(true);
        return;
      default:
        return;
    }
  }

  function handleBlur() {
    if (isOpen) {
      setIsOpen(false);
    }
    handleValidation();
  }

  const mainClasses = classMap({
    combo: true,
    'js-select': true,
    open: isOpen,
    'is-invalid': inputInvalid,
    'is-disabled': isDisabled
  });

  const listId = `${_inputId}-listbox`;
  const labelId = `${_inputId}-label`;
  const descriptionId = `description-${_inputId}`;
  const activeDescendant = isOpen && options[activeIndex] ? `${_inputId}-${activeIndex}` : '';

  return html`
    <div class="${mainClasses}">
      ${label
        ? html`
            <label
              id="${labelId}"
              class="combo-label"
              for="${_inputId}"
              data-test-id="${ifDefined(testId ? `label-${testId}` : undefined)}"
            >
              ${label}
            </label>
          `
        : nothing}
      <div
        aria-controls="${listId}"
        aria-expanded="${isOpen ? 'true' : 'false'}"
        aria-haspopup="listbox"
        aria-labelledby="${ifDefined(label ? labelId : labelledby || undefined)}"
        aria-activedescendant="${ifDefined(activeDescendant || undefined)}"
        aria-disabled="${isDisabled ? 'true' : 'false'}"
        aria-describedby="${ifDefined(inputInvalid ? descriptionId : undefined)}"
        id="${_inputId}"
        class="combo-input"
        role="combobox"
        tabindex="${isDisabled ? '-1' : '0'}"
        @click="${() => {
          if (!isDisabled && options.length) {
            setIsOpen(prev => !prev);
          }
        }}"
        @keydown="${handleComboKeyDown}"
        @blur="${handleBlur}"
      >
        ${selectedOption ? selectedOption.content : nothing}
      </div>
      <input
        type="text"
        name="${ifDefined(inputName || undefined)}"
        value="${ifDefined(String(selectedValue || ''))}"
        tabindex="-1"
        aria-hidden="true"
        style="position:absolute;opacity:0;pointer-events:none;width:0;height:0;"
        ?required="${isRequired}"
      />
      <div
        class="combo-menu"
        role="listbox"
        id="${listId}"
        aria-labelledby="${ifDefined(label ? labelId : labelledby || undefined)}"
        tabindex="-1"
      >
        ${options.map((option, index) => {
          const isCurrent = index === activeIndex;
          const isSelected = index === selectedIndex;
          const optionClasses = classMap({
            'combo-option': true,
            'option-current': isCurrent
          });

          return html`
            <div
              id="${_inputId}-${index}"
              class="${optionClasses}"
              role="option"
              aria-selected="${isSelected ? 'true' : 'false'}"
              @mousedown="${ev => ev.preventDefault()}"
              @click="${() => handleOptionClick(index)}"
            >
              ${option.content}
            </div>
          `;
        })}
      </div>
      ${inputInvalid
        ? html`
            <div class="form-combobox-select__error">
              ${NotificationAlert({
                text: validateMessage || literals.validation.fieldMandatory,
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

if (!customElements.get('outbook-form-combobox-select')) {
  customElements.define(
    'outbook-form-combobox-select',
    component(ComponentFormComboboxSelect, {
      observedAttributes: [
        'input-name',
        'label',
        'labelledby',
        'input-id',
        'required',
        'validate-message',
        'disabled',
        'lang',
        'test-id'
      ],
      useShadowDOM: true
    })
  );
}

export function FormComboboxSelect(props) {
  const {
    inputName,
    label,
    labelledby,
    id,
    options = [],
    isRequired,
    validateMessage,
    isDisabled = false,
    lang = 'en',
    testId,
    validateFn = () => true,
    onKeyup = () => true
  } = props;

  return html`
    <outbook-form-combobox-select
      input-name="${ifDefined(inputName || undefined)}"
      label="${ifDefined(label || undefined)}"
      labelledby="${ifDefined(labelledby || undefined)}"
      input-id="${ifDefined(id || undefined)}"
      required="${isRequired ? 'required' : 'optional'}"
      ?disabled="${isDisabled}"
      validate-message="${ifDefined(validateMessage || undefined)}"
      lang="${lang}"
      test-id="${ifDefined(testId || undefined)}"
      .options="${options}"
      @validated="${validateFn}"
      @input-keyup="${onKeyup}"
    ></outbook-form-combobox-select>
  `;
}
