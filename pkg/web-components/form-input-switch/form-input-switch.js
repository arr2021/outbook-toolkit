import { html, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { v4 as uuid } from 'uuid';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { SWITCH_ICONS } from './_lib/list-icons.js';
import { LIST_SIZES, DEFAULT_SIZE } from './_lib/constants.js';
import styleComponent from './_style/form-input-switch.style.js';

class ComponentFormInputSwitch extends LitElement {
  static properties = {
    label: { type: String },
    size: { type: String },
    value: { type: String },
    name: { type: String },
    inputId: { type: String, attribute: 'input-id' },
    testId: { type: String, attribute: 'test-id' },
    status: { type: String },
    checked: {
      converter: {
        fromAttribute(value) {
          return value === 'true';
        },
        toAttribute(value) {
          return value ? 'true' : 'false';
        }
      }
    }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.status = 'enabled';
    this.checked = false;
    this.size = DEFAULT_SIZE;
  }

  get baseId() {
    return (
      this.inputId ||
      `switch-${this._instanceId || (this._instanceId = uuid())}`
    );
  }

  handleChange(ev) {
    const newChecked = ev.target.checked;

    if (this.checked !== newChecked) {
      this.checked = newChecked;
      this.dispatchEvent(
        new CustomEvent('input-change', {
          bubbles: true,
          composed: true,
          detail: { originalEvent: ev, checked: newChecked }
        })
      );
    }
  }

  render() {
    const isDisabled = this.status === 'disabled';
    const _size = LIST_SIZES.includes(this.size) ? this.size : DEFAULT_SIZE;
    const mainClasses = classMap({
      'form-input-switch': true,
      [`size-${_size}`]: true,
      'is-disabled': isDisabled
    });
    const _baseId = this.baseId;
    return html`
      <div class="${mainClasses}">
        <label
          class="form-input-switch__inner"
          for="${_baseId}"
          data-test-id="${this.testId || _baseId}"
        >
          <input
            type="checkbox"
            class="form-input-switch__input"
            id="${_baseId}"
            name="${this.name}"
            value="${this.value}"
            ?checked="${this.checked}"
            ?disabled="${isDisabled}"
            @change="${this.handleChange}"
            role="switch"
          />
          <span class="form-input-switch__track" data-test-id="switch-track">
            <span class="form-input-switch__indicator">
              ${TypeIcon({
                icon: this.checked ? 'done' : 'close',
                icons: SWITCH_ICONS,
                extraClasses: 'form-input-switch__icon'
              })}
            </span>
          </span>
          <span class="form-input-switch__label-text">${this.label}</span>
        </label>
      </div>
    `;
  }
}

if (!customElements.get('outbook-form-input-switch')) {
  customElements.define('outbook-form-input-switch', ComponentFormInputSwitch);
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
    size = DEFAULT_SIZE,
    eventFn = () => {}
  } = props;

  return html`
    <outbook-form-input-switch
      input-id="${ifDefined(id || undefined)}"
      label="${ifDefined(label || undefined)}"
      value="${ifDefined(value || undefined)}"
      name="${ifDefined(name || undefined)}"
      size="${ifDefined(size || undefined)}"
      class="${ifDefined(extraClasses || undefined)}"
      test-id="${ifDefined(testId || undefined)}"
      status="${isDisabled ? 'disabled' : 'enabled'}"
      checked="${isChecked ? 'true' : 'false'}"
      @input-change="${eventFn}"
    ></outbook-form-input-switch>
  `;
}
