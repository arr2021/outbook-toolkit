import { useState, useEffect, useCallback, useMemo, component } from 'haunted';
import { adoptStyles, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { v4 as uuid } from 'uuid';
import styleComponent from './_style/form-combobox-select.style.js';
import { useLangObserver } from '@outbook/hooks';
import _literals from './_i18n/en.json';
import { loadLiterals } from './_i18n/i18n.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { expand_more } from '@outbook/icons';
import { SelectActions, SEARCH_RESET_DELAY_MS } from './_lib/constants.js';
import { getIndexByLetter } from './_lib/get-index-by-letter.js';
import { getActionFromKey } from './_lib/get-action-from-key.js';
import { getUpdatedIndex } from './_lib/get-updated-index.js';
import { normalizeOptions } from './_lib/normalize-options.js';
import { renderOption } from './_lib/render-option.js';
import {
  renderError,
  isAttributeEnabled,
  renderDescription
} from '@outbook/commons-form';

// ARIA ID references cannot cross the shadow boundary, so copy the text.
function getReferencedText(element, ids) {
  const root = element.getRootNode();
  const text = String(ids || '')
    .split(/\s+/)
    .map(id => id && root.getElementById?.(id)?.textContent.trim())
    .filter(Boolean)
    .join(' ');
  return text || undefined;
}

function ComponentFormComboboxSelect(element) {
  const {
    inputName,
    description,
    label,
    labelledby,
    inputId,
    placeholder: _placeholder = null,
    required = 'optional',
    disabled,
    validateMessage: _validateMessage = null,
    testId = null
  } = element;

  const isDisabled = isAttributeEnabled(disabled);
  const isRequired = required === 'required';
  const currentLang = useLangObserver(element);

  const options = useMemo(
    () => normalizeOptions(element.options || []),
    [element.options]
  );

  const _inputId = useMemo(() => inputId || `combobox-${uuid()}`, [inputId]);

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [searchString, setSearchString] = useState('');
  const [inputInvalid, setInputInvalid] = useState(false);
  const [literals, setLiterals] = useState(_literals);

  const placeholder = useMemo(() => {
    return _placeholder || literals.placeholder;
  }, [_placeholder, literals]);
  const selectedOption = options[selectedIndex] ?? null;
  const selectedValue = selectedOption?.value ?? '';
  const validateMessage = useMemo(
    () =>
      _validateMessage ||
      (isRequired ? literals.validation.fieldMandatory : ''),
    [_validateMessage, isRequired, literals]
  );

  useEffect(() => {
    if (element.shadowRoot) adoptStyles(element.shadowRoot, [styleComponent]);
  }, []);

  // clamp indexes when options change
  useEffect(() => {
    if (!options.length) {
      setActiveIndex(0);
      setSelectedIndex(null);
      return;
    }

    // find pre-selected option, fallback to null (no selection)
    const preSelectedIndex = options.findIndex(opt => opt.selected);

    setSelectedIndex(prev => {
      if (prev === null) return preSelectedIndex >= 0 ? preSelectedIndex : null;
      return Math.min(prev, options.length - 1);
    });

    setActiveIndex(prev =>
      prev === null ? 0 : Math.min(prev, options.length - 1)
    );
  }, [options.length]);

  // search string auto-reset
  useEffect(() => {
    if (!searchString) return;
    const timer = window.setTimeout(
      () => setSearchString(''),
      SEARCH_RESET_DELAY_MS
    );
    return () => window.clearTimeout(timer);
  }, [searchString]);

  useEffect(() => {
    let isMounted = true;
    loadLiterals(currentLang).then(data => {
      if (isMounted) {
        setLiterals(data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [currentLang]);

  // event emitters (stable refs)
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

  // expose imperative API + run soft validation on selection change
  useEffect(() => {
    element.reset = () => {
      setSelectedIndex(null);
      setActiveIndex(0);
      setIsOpen(false);
      setInputInvalid(false);
      emitValidated(!isRequired);
    };
    element.getValue = () => options[selectedIndex]?.value ?? '';

    const timer = setTimeout(handleSoftValidation, 100);
    return () => clearTimeout(timer);
  }, [isRequired, selectedIndex, options, emitValidated, handleSoftValidation]);

  // on outside click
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

  // scroll active option into view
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

  // option selection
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

  // type-ahead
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

  // keyboard handler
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
        // falls through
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

  const listId = `${_inputId}-listbox`;
  const labelId = `${_inputId}-label`;
  const activeDescendant =
    isOpen && options[activeIndex] ? `${_inputId}-${activeIndex}` : '';
  const descriptionIdInfo = `description-${_inputId}`;
  const descriptionIdError = `error-${_inputId}`;
  const externalLabel = label
    ? undefined
    : getReferencedText(element, labelledby);
  const describedBy =
    inputInvalid || description
      ? `${inputInvalid ? descriptionIdError : ''} ${description ? descriptionIdInfo : ''}`.trim()
      : undefined;

  const mainClasses = classMap({
    'form-combobox-select': true,
    'form-element': true,
    open: isOpen,
    'is-invalid': inputInvalid,
    'is-disabled': isDisabled
  });

  const preventBlurOnOptionClick = ev => ev.preventDefault();

  return html`
    <div class="${mainClasses}">
      <div class="form-element__main">
        ${
          label
            ? html`
                <div
                  id="${labelId}"
                  class="form-element__label"
                  data-test-id="${ifDefined(
                    testId ? `label-${testId}` : undefined
                  )}"
                >
                  <span class="form-element__label-text">${label}</span>
                </div>
              `
            : nothing
        }

        <div class="form-element__inner">
          <div
            aria-controls="${listId}"
            aria-expanded="${isOpen ? 'true' : 'false'}"
            aria-haspopup="listbox"
            aria-labelledby="${ifDefined(
              label ? labelId : labelledby || undefined
            )}"
            aria-label="${ifDefined(externalLabel)}"
            aria-required="${isRequired ? 'true' : 'false'}"
            aria-invalid="${inputInvalid ? 'true' : 'false'}"
            aria-activedescendant="${ifDefined(activeDescendant || undefined)}"
            aria-disabled="${isDisabled ? 'true' : 'false'}"
            aria-describedby="${ifDefined(describedBy || undefined)}"
            id="${_inputId}"
            class="form-element__input form-combobox-select__input"
            role="combobox"
            tabindex="${ifDefined(isDisabled ? undefined : '0')}"
            @click="${() => {
              if (!isDisabled && options.length) setIsOpen(prev => !prev);
            }}"
            @keydown="${handleComboKeyDown}"
            @blur="${handleBlur}"
          >
            ${selectedOption ? selectedOption.content : placeholder}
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
          ${
            isOpen && !isDisabled
              ? html`
                  <div
                    class="listbox"
                    role="listbox"
                    id="${listId}"
                    aria-labelledby="${ifDefined(
                      label ? labelId : labelledby || undefined
                    )}"
                    aria-label="${ifDefined(externalLabel)}"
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
    </div>
  `;
}

if (!customElements.get('outbook-form-combobox-select')) {
  customElements.define(
    'outbook-form-combobox-select',
    component(ComponentFormComboboxSelect, {
      observedAttributes: [
        'input-name',
        'description',
        'label',
        'labelledby',
        'input-id',
        'required',
        'validate-message',
        'disabled',
        'lang',
        'placeholder',
        'test-id'
      ],
      useShadowDOM: true
    })
  );
}

export function FormComboboxSelect(props) {
  const {
    inputName,
    description,
    label,
    labelledby,
    id,
    options = [],
    isRequired,
    validateMessage,
    isDisabled = false,
    lang = 'en',
    placeholder = null,
    testId,
    validateFn = () => true,
    onKeyup = () => true,
    onChange = () => true
  } = props;

  return html`
    <outbook-form-combobox-select
      input-name="${ifDefined(inputName || undefined)}"
      description="${ifDefined(description || undefined)}"
      label="${ifDefined(label || undefined)}"
      labelledby="${ifDefined(labelledby || undefined)}"
      placeholder="${ifDefined(placeholder || undefined)}"
      input-id="${ifDefined(id || undefined)}"
      required="${isRequired ? 'required' : 'optional'}"
      ?disabled="${isDisabled}"
      validate-message="${ifDefined(validateMessage || undefined)}"
      lang="${lang}"
      test-id="${ifDefined(testId || undefined)}"
      .options="${options}"
      @validated="${validateFn}"
      @input-keyup="${onKeyup}"
      @change="${onChange}"
    ></outbook-form-combobox-select>
  `;
}
