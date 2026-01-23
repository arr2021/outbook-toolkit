import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { component, useMemo } from 'haunted';
import { v4 as uuid } from 'uuid';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { SWITCH_ICONS } from './_lib/list-icons.js';

function FormInputSwitchComponent(element) {
  const {
    name,
    icons = SWITCH_ICONS,
    value = '',
    label = '',
    icon = 'checkmark',
    inputId: id = null,
    status = 'enabled',
    checked = 'false',
    testId = null
  } = element;
  const isDisabled = useMemo(() => status === 'disabled', [status]);
  const isChecked = useMemo(() => checked === 'true', [checked]);
  const mainClasses = useMemo(() =>  {
    return classMap({
      'form-input-switch': true,
      'is-disabled': isDisabled
    });
  }, [checked]);
  const baseId = id || `switch-${uuid()}`;
  function handleChange(ev) {
    this.dispatchEvent(
      new CustomEvent('input-change', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: ev }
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
          checked="${ifDefined(isChecked ? 'checked' : undefined)}"
          disabled="${ifDefined(isDisabled ? 'disabled' : undefined)}"
          @change="${handleChange}"
        />
        <span class="form-input-switch__track" data-test-id="switch-track">
          <span class="form-input-switch__indicator">
            ${TypeIcon({
              icon,
              icons,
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
        'icon',
        'label',
        'value',
        'name',
        'input-id',
        'test-id',
        'status',
        'checked'
      ],
      useShadowDOM: false
    })
  );
}

export function FormInputSwitch(props) {
  const {
    icon,
    icons,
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
      icon="${ifDefined(icon || undefined)}"
      .icons="${ifDefined(icons || undefined)}"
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
