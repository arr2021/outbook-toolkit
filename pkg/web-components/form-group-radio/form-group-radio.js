import { html } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { component, useEffect, useState, useMemo } from 'haunted';
import { adoptStyles } from 'lit';
import styleComponent from './_style/form-group-radio.style.js';
import { FormInputRadio } from './_lib/form-input-radio.js';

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

function FormGroupRadioComponent(element) {
  const {
    props,
    labelledby,
    name,
    icons = {},
    orientation = 'horizontal'
  } = element;
  const {
    items = [],
    currentValue: _currentValue = null,
    isColorSelection = false,
    isImageSelection = false
  } = props || {};
  const isVertical = orientation === 'vertical';
  const mainClasses = useMemo(() => {
    return classMap({
      'radio-group': true,
      'radio-group--vertical': isVertical,
      'radio-group--color-selection': isColorSelection,
      'radio-group--image-selection': isImageSelection
    });
  }, [isVertical, isColorSelection, isImageSelection]);
  const [currentValue, setCurrentValue] = useState(_currentValue);
  useEffect(() => {
    setCurrentValue(_currentValue);
  }, [_currentValue]);
  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);
  return html`
    <ul
      class="${mainClasses}"
      role="radiogroup"
      aria-labelledby="${ifDefined(labelledby || undefined)}"
      aria-label="${ifDefined(getReferencedText(element, labelledby))}"
    >
      ${items.map(itemProps => {
        return html`
          <li class="radio-group__item">
            ${FormInputRadio({
              extraClasses: 'radio-group__item-radio',
              ...itemProps,
              isChecked: itemProps.value === currentValue,
              eventFn: ev => {
                setCurrentValue(ev.currentTarget.value);
                if (typeof itemProps.eventFn === 'function') {
                  itemProps.eventFn(ev);
                }
              },
              isColorSelection,
              isImageSelection,
              icons: itemProps.icons || icons,
              name
            })}
          </li>
        `;
      })}
    </ul>
  `;
}

if (!customElements.get('outbook-form-group-radio')) {
  customElements.define(
    'outbook-form-group-radio',
    component(FormGroupRadioComponent, {
      observedAttributes: ['labelledby', 'name', 'orientation'],
      useShadowDOM: true
    })
  );
}

export function FormGroupRadio(props) {
  const {
    labelledby,
    name,
    icons = {},
    isVertical = false,
    extraClasses
  } = props;

  return html`
    <outbook-form-group-radio
      class="${ifDefined(extraClasses || undefined)}"
      labelledby="${ifDefined(labelledby || undefined)}"
      name="${ifDefined(name || undefined)}"
      orientation="${isVertical ? 'vertical' : 'horizontal'}"
      .icons="${icons}"
      .props="${props}"
    ></outbook-form-group-radio>
  `;
}
