import { html, adoptStyles } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { component, useMemo, useState, useEffect } from 'haunted';
import { v4 as uuid } from 'uuid';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { SWITCH_ICONS } from './_lib/list-icons.js';
import styleComponent from './_style/_form-input-switch.style.js';

function FormInputSwitchComponent(element) {
  const {
    name,
    value = '',
    label = '',
    inputId: id = null,
    status = 'enabled',
    checked = 'false',
    testId = null
  } = element;

  const [isChecked, setIsChecked] = useState(checked === 'true');

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  useEffect(() => {
    setIsChecked(checked === 'true');
  }, [checked]);

  const isDisabled = useMemo(() => status === 'disabled', [status]);

  const mainClasses = useMemo(() => {
    return classMap({
      'form-input-switch': true,
      'is-disabled': isDisabled
    });
  }, [isDisabled]);

  const baseId = id || `switch-${uuid()}`;

  function handleChange(ev) {
    const newChecked = ev.target.checked;
    setIsChecked(newChecked);
    this.dispatchEvent(
      new CustomEvent('input-change', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: ev, checked: newChecked }
      })
    );
  }

  return html`
    <div class="${mainClasses}">
      <label
        class="form-input-switch__inner"
        for="${baseId}"
        data-test-id="${testId || baseId}"
      >
        <input
          type="checkbox"
          class="form-input-switch__input"
          id="${baseId}"
          name="${name}"
          value="${value}"
          ?checked="${isChecked}"
          ?disabled="${isDisabled}"
          @change="${handleChange}"
          role="switch"
        />
        <span class="form-input-switch__track" data-test-id="switch-track">
          <span class="form-input-switch__indicator">
            ${TypeIcon({
              icon: isChecked ? 'done' : 'close',
              icons: SWITCH_ICONS,
              extraClasses: 'form-input-switch__icon'
            })}
          </span>
        </span>
        <span class="form-input-switch__label-text">${label}</span>
      </label>
    </div>
  `;
}

if (!customElements.get('outbook-form-input-switch')) {
  customElements.define(
    'outbook-form-input-switch',
    component(FormInputSwitchComponent, {
      observedAttributes: [
        'label',
        'value',
        'name',
        'input-id',
        'test-id',
        'status',
        'checked'
      ],
      useShadowDOM: true
    })
  );
}

export function FormInputSwitch(props) {
  const {
    label,
    value,
    name,
    id,
    extraClasses,
    testId,
    isDisabled = false,
    isChecked = false,
    eventFn
  } = props;

  return html`
    <outbook-form-input-switch
      input-id="${ifDefined(id || undefined)}"
      label="${ifDefined(label || undefined)}"
      value="${ifDefined(value || undefined)}"
      name="${ifDefined(name || undefined)}"
      class="${ifDefined(extraClasses || undefined)}"
      test-id="${ifDefined(testId || undefined)}"
      status="${isDisabled ? 'disabled' : 'enabled'}"
      checked="${isChecked ? 'true' : 'false'}"
      @input-change="${ifDefined(
        eventFn && typeof eventFn === 'function' ? eventFn : undefined
      )}"
    ></outbook-form-input-switch>
  `;
}
