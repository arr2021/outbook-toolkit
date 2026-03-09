import { useState, useEffect, useCallback, useMemo, component } from 'haunted';
import { adoptStyles, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { v4 as uuid } from 'uuid';
import { NotificationAlert } from '@outbook/webcomponents-notification-alert';
import styleComponent from './_style/form-combobox-select.style.js';
import { useLangObserver } from '@outbook/hooks';
import _literals from './_i18n/en.json';
import { loadLiterals } from './_i18n/i18n.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { expand_more, done } from '@outbook/icons';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const SelectActions = Object.freeze({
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
});

const PAGE_SIZE = 10;
const SEARCH_RESET_DELAY_MS = 500;

// ---------------------------------------------------------------------------
// Pure utility functions
// ---------------------------------------------------------------------------

function isAttributeEnabled(value) {
  return (
    value === true || value === '' || value === 'true' || value === 'disabled'
  );
}

function filterOptions(options = [], filter, exclude = []) {
  const query = String(filter || '').toLowerCase();
  return options.filter(({ label }) => {
    return label.toLowerCase().startsWith(query) && !exclude.includes(label);
  });
}

function getIndexByLetter(options, filter, startIndex = 0) {
  const orderedOptions = [
    ...options.slice(startIndex),
    ...options.slice(0, startIndex)
  ];
  const firstMatch = filterOptions(orderedOptions, filter)[0];

  if (firstMatch) {
    return options.indexOf(firstMatch);
  }

  const allSameLetter = filter.split('').every(l => l === filter[0]);
  if (allSameLetter) {
    const matches = filterOptions(orderedOptions, filter[0]);
    return matches.length > 0 ? options.indexOf(matches[0]) : -1;
  }

  return -1;
}

function getUpdatedIndex(currentIndex, maxIndex, action) {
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
      return Math.max(0, currentIndex - PAGE_SIZE);
    case SelectActions.PageDown:
      return Math.min(maxIndex, currentIndex + PAGE_SIZE);
    default:
      return currentIndex;
  }
}

function getActionFromKey(event, menuOpen) {
  const { key, altKey, ctrlKey, metaKey } = event;

  if (!menuOpen && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
    return SelectActions.Open;
  }
  if (key === 'Home') return SelectActions.First;
  if (key === 'End') return SelectActions.Last;
  if (
    key === 'Backspace' ||
    key === 'Clear' ||
    (key.length === 1 && key !== ' ' && !altKey && !ctrlKey && !metaKey)
  ) {
    return SelectActions.Type;
  }

  if (menuOpen) {
    if (key === 'ArrowUp' && altKey) return SelectActions.CloseSelect;
    if (key === 'ArrowDown' && !altKey) return SelectActions.Next;
    if (key === 'ArrowUp') return SelectActions.Previous;
    if (key === 'PageUp') return SelectActions.PageUp;
    if (key === 'PageDown') return SelectActions.PageDown;
    if (key === 'Escape') return SelectActions.Close;
    if (key === 'Enter' || key === ' ') return SelectActions.CloseSelect;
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
            : typeof option.value === 'string' ||
                typeof option.value === 'number'
              ? String(option.value)
              : `Option ${index + 1}`;

        return {
          value: option.value,
          label,
          content: option.content ?? option.label ?? option.value ?? label,
          key:
            option.key ??
            (option.value !== undefined
              ? `option-${String(option.value)}`
              : `option-${index}`)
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

// ---------------------------------------------------------------------------
// Render helpers
// ---------------------------------------------------------------------------

function renderOption({
  option,
  index,
  inputId,
  isActive,
  isSelected,
  onMouseDown,
  onClick
}) {
  const optionClasses = classMap({
    listbox__option: true,
    'listbox__option--current': isActive
  });
  return html`
    <div
      id="${inputId}-${index}"
      class="${optionClasses}"
      role="option"
      aria-selected="${isSelected ? 'true' : 'false'}"
      @mousedown="${onMouseDown}"
      @click="${onClick}"
    >
      ${option.content}
      ${isSelected
        ? TypeIcon({
            icons: { current: done },
            icon: 'current',
            extraClasses: 'listbox__icon-current',
            size: 'M'
          })
        : nothing}
    </div>
  `;
}

function renderError({ validateMessage, literals, descriptionId, testId }) {
  return html`
    <div class="form-combobox-select__error">
      ${NotificationAlert({
        text: validateMessage || literals.validation.fieldMandatory,
        type: 'error',
        size: 'small',
        descriptionId,
        testId: testId ? `validation-error-${testId}` : null
      })}
    </div>
  `;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function ComponentFormComboboxSelect(element) {
  const {
    inputName,
    label,
    labelledby,
    inputId,
    required = 'optional',
    disabled,
    validateMessage: validateMessageProp = null,
    lang = 'en',
    testId = null
  } = element;

  const isDisabled = isAttributeEnabled(disabled);
  const isRequired = required === 'required';
  const currentLang = useLangObserver(element) || lang;

  const options = useMemo(
    () => normalizeOptions(element.options || []),
    [element.options]
  );

  const _inputId = useMemo(() => inputId || `combobox-${uuid()}`, [inputId]);

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [searchString, setSearchString] = useState('');
  const [inputInvalid, setInputInvalid] = useState(false);
  const [literals, setLiterals] = useState(_literals);

  // Derived — no state needed
  const selectedOption = options[selectedIndex] ?? null;
  const selectedValue = selectedOption?.value ?? '';
  const validateMessage = useMemo(
    () =>
      validateMessageProp ||
      (isRequired ? literals.validation.fieldMandatory : ''),
    [validateMessageProp, isRequired, literals]
  );

  // --- Shadow DOM styles ---
  useEffect(() => {
    if (element.shadowRoot) adoptStyles(element.shadowRoot, [styleComponent]);
  }, []);

  // --- Clamp indices when options change ---
  useEffect(() => {
    if (!options.length) {
      setActiveIndex(0);
      setSelectedIndex(0);
      return;
    }
    setActiveIndex(prev => Math.min(prev, options.length - 1));
    setSelectedIndex(prev => Math.min(prev, options.length - 1));
  }, [options.length]);

  // --- Search string auto-reset ---
  useEffect(() => {
    if (!searchString) return;
    const timer = window.setTimeout(
      () => setSearchString(''),
      SEARCH_RESET_DELAY_MS
    );
    return () => window.clearTimeout(timer);
  }, [searchString]);

  // --- i18n ---
  useEffect(() => {
    let active = true;
    loadLiterals(currentLang).then(data => {
      if (active) setLiterals(data);
    });
    return () => {
      active = false;
    };
  }, [currentLang]);

  // --- Event emitters (stable refs) ---
  const emitValidated = useCallback(
    isValid => {
      element.dispatchEvent(
        new CustomEvent('validated', {
          bubbles: true,
          composed: true,
          detail: { isValid }
        })
      );
    },
    [element]
  );

  const emitChange = useCallback(
    index => {
      const option = options[index];
      element.dispatchEvent(
        new CustomEvent('change', {
          bubbles: true,
          composed: true,
          detail: { index, value: option?.value, label: option?.label, option }
        })
      );
    },
    [element, options]
  );

  // --- Validation ---
  const handleSoftValidation = useCallback(() => {
    const isValid = isRequired
      ? selectedOption !== null && selectedOption !== undefined
      : true;
    emitValidated(isValid);
    return isValid;
  }, [isRequired, selectedOption, emitValidated]);

  const handleValidation = useCallback(() => {
    setInputInvalid(!handleSoftValidation());
  }, [handleSoftValidation]);

  // --- Expose imperative API + run soft validation on selection change ---
  useEffect(() => {
    element.reset = () => {
      setSelectedIndex(0);
      setActiveIndex(0);
      setIsOpen(false);
      setInputInvalid(false);
      emitValidated(!isRequired || options.length > 0);
    };
    element.getValue = () => options[selectedIndex]?.value ?? '';

    const timer = setTimeout(handleSoftValidation, 100);
    return () => clearTimeout(timer);
  }, [isRequired, selectedIndex, options, emitValidated, handleSoftValidation]);

  // --- Close on outside click ---
  useEffect(() => {
    if (!isOpen) return;

    const handleDocumentClick = ev => {
      if (element.contains(ev.target)) return;
      setIsOpen(false);
      handleValidation();
    };

    document.addEventListener('mousedown', handleDocumentClick);
    return () => document.removeEventListener('mousedown', handleDocumentClick);
  }, [isOpen, handleValidation]);

  // --- Scroll active option into view ---
  useEffect(() => {
    if (!isOpen || !options.length) {
      return;
    }

    const activeOptionEl = element.shadowRoot?.getElementById(
      `${_inputId}-${activeIndex}`
    );

    if (activeOptionEl) {
      activeOptionEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, isOpen]);

  // --- Option selection ---
  const selectOption = useCallback(
    (index, shouldClose = true) => {
      if (index < 0 || index >= options.length) return;
      setSelectedIndex(index);
      setActiveIndex(index);
      if (shouldClose) {
        setIsOpen(false);
      }
      setInputInvalid(false);
      emitChange(index);
      emitValidated(true);
    },
    [options.length, emitChange, emitValidated]
  );

  const handleOptionClick = useCallback(
    index => {
      if (!isDisabled) selectOption(index, true);
    },
    [isDisabled, selectOption]
  );

  // --- Type-ahead ---
  const handleComboType = useCallback(
    letter => {
      if (!options.length) return;
      const nextSearch = `${searchString}${letter}`;
      setSearchString(nextSearch);
      if (!isOpen) setIsOpen(true);

      const searchIndex = getIndexByLetter(
        options,
        nextSearch,
        activeIndex + 1
      );
      if (searchIndex >= 0) setActiveIndex(searchIndex);
      else setSearchString('');
    },
    [options, searchString, isOpen, activeIndex]
  );

  // --- Keyboard handler ---
  const handleComboKeyDown = useCallback(
    event => {
      if (isDisabled || !options.length) return;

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
      }
    },
    [
      isDisabled,
      options.length,
      isOpen,
      activeIndex,
      selectOption,
      handleValidation,
      handleComboType,
      element
    ]
  );

  const handleBlur = useCallback(() => {
    if (isOpen) setIsOpen(false);
    handleValidation();
  }, [isOpen, handleValidation]);

  // --- IDs ---
  const listId = `${_inputId}-listbox`;
  const labelId = `${_inputId}-label`;
  const descriptionId = `description-${_inputId}`;
  const activeDescendant =
    isOpen && options[activeIndex] ? `${_inputId}-${activeIndex}` : '';

  const mainClasses = classMap({
    'form-combobox-select': true,
    open: isOpen,
    'is-invalid': inputInvalid,
    'is-disabled': isDisabled
  });

  const preventBlurOnOptionClick = ev => ev.preventDefault();

  return html`
    <div class="${mainClasses}">
      <div class="form-combobox-select__main">
        ${label
          ? html`
              <div
                id="${labelId}"
                class="form-combobox-select__label"
                data-test-id="${ifDefined(
                  testId ? `label-${testId}` : undefined
                )}"
              >
                <span class="form-combobox-select__label-text">${label}</span>
              </div>
            `
          : nothing}

        <div class="form-combobox-select__inner">
          <div
            aria-controls="${listId}"
            aria-expanded="${isOpen ? 'true' : 'false'}"
            aria-haspopup="listbox"
            aria-labelledby="${ifDefined(
              label ? labelId : labelledby || undefined
            )}"
            aria-activedescendant="${ifDefined(activeDescendant || undefined)}"
            aria-disabled="${isDisabled ? 'true' : 'false'}"
            aria-describedby="${ifDefined(
              inputInvalid ? descriptionId : undefined
            )}"
            id="${_inputId}"
            class="form-combobox-select__input"
            role="combobox"
            tabindex="${ifDefined(isDisabled ? undefined : '0')}"
            @click="${() => {
              if (!isDisabled && options.length) setIsOpen(prev => !prev);
            }}"
            @keydown="${handleComboKeyDown}"
            @blur="${handleBlur}"
          >
            ${selectedOption ? selectedOption.content : nothing}
            ${TypeIcon({
              icons: { current: expand_more },
              icon: 'current',
              size: 'M',
              extraClasses: 'form-combobox-select__input-icon'
            })}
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
          ${isOpen && !isDisabled
            ? html`
                <div
                  class="listbox"
                  role="listbox"
                  id="${listId}"
                  aria-labelledby="${ifDefined(
                    label ? labelId : labelledby || undefined
                  )}"
                  tabindex="-1"
                >
                  ${options.map((option, index) =>
                    renderOption({
                      option,
                      index,
                      inputId: _inputId,
                      isActive: index === activeIndex,
                      isSelected: index === selectedIndex,
                      onMouseDown: preventBlurOnOptionClick,
                      onClick: () => handleOptionClick(index)
                    })
                  )}
                </div>
              `
            : nothing}
        </div>

        ${inputInvalid
          ? renderError({ validateMessage, literals, descriptionId, testId })
          : nothing}
      </div>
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
