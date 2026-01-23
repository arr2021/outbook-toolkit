import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { component } from 'haunted';
import { v4 as uuid } from 'uuid';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { SWITCH_ICONS } from './_lib/list-icons.js';

function FormInputSwitchComponent(element) {
  const {
    props,
    name,
    icons = SWITCH_ICONS,
    value = '',
    label = '',
    icon = 'checkmark',
    inputId: id = null,
    testId = null
  } = element;
  const { isChecked = false, fnEvent = () => true, isDisabled = false } = props;
  const baseId = id || `switch-${uuid()}`;
  function handleChange(ev) {
    fnEvent(ev);
  }
  return html`
    <div class="switch">
      <label
        class="switch__inner"
        for="${baseId}"
        data-test-id="${testId || baseId}"
      >
        <input
          type="checkbox"
          class="switch__input"
          id="${baseId}"
          name="${name}"
          value="${value}"
          checked="${ifDefined(isChecked ? 'checked' : undefined)}"
          disabled="${ifDefined(isDisabled ? 'disabled' : undefined)}"
          @change="${handleChange}"
        />
        <span class="switch__track" data-test-id="switch-track">
          <span class="switch__indicator">
            ${TypeIcon({ icon, icons, extraClasses: 'switch__icon' })}
          </span>
        </span>
        <span class="switch__label-text">${label}</span>
      </label>
    </div>
  `;
}

customElements.define(
  'outbook-form-input-switch',
  component(FormInputSwitchComponent, {
    observedAttributes: [
      'icon',
      'label',
      'value',
      'name',
      'input-id',
      'test-id'
    ],
    useShadowDOM: false
  })
);

export function FormInputSwitch(props) {
  const { icon, icons, label, value, name, id, extraClasses, testId } = props;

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
      .props="${props}"
    ></outbook-form-input-switch>
  `;
}
