import { html, nothing } from 'lit';
import { v4 as uuid } from 'uuid';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { ClipFlag } from '@outbook/webcomponents-clip-flag';
import { component } from 'haunted';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { check } from '@outbook/icons/material';

const RADIO_ICONS = {
  done: check
};

export function FormInputRadioComponent(element) {
  const { props, icon, icons, flag, value, label, name, image } = element;
  const {
    eventFn,
    isChecked,
    isDisabled = false,
    isColorSelection = false,
    isImageSelection = false
  } = props;
  const radioId = `radio-${uuid()}`;
  const mainClasses = classMap({
    'radio-input': true,
    'radio-input--checked': isChecked,
    'radio-input--disabled': isDisabled,
    'radio-input--color-selection': isColorSelection,
    'radio-input--image-selection': isImageSelection
  });

  return html`
    <label for="${radioId}" class="${mainClasses}">
      <input
        class="radio-input__input"
        type="radio"
        name="${name}"
        value="${value}"
        id="${radioId}"
        @change="${eventFn}"
        checked="${ifDefined(isChecked || undefined)}"
        .checked="${Boolean(isChecked)}"
        ?disabled="${isDisabled}"
      />
      <span class="radio-input__label">
        ${
          isColorSelection
            ? html`
                <span class="radio-input__color">
                  <span class="radio-input__color-inner" part="color-${value}">
                    ${TypeIcon({
                      icon: 'done',
                      icons: RADIO_ICONS,
                      extraClasses: 'radio-input__color-checked-icon',
                      size: 'S'
                    })}
                  </span>
                </span>
              `
            : nothing
        }
        <span class="radio-input__label-body">
          ${
            icon
              ? TypeIcon({ icon, icons, extraClasses: 'radio-input__icon' })
              : nothing
          }
          ${
            flag
              ? ClipFlag({ code: flag, extraClasses: 'radio-input__flag' })
              : nothing
          }
          ${
            image
              ? html`
                  <span class="radio-input__media">
                    <img
                      src="${image}"
                      alt=""
                      aria-hidden="true"
                      class="radio-input__media-image"
                    />
                  </span>
                `
              : nothing
          }
          <span class="radio-input__text">${label}</span>
        </span>
      </span>
    </label>
  `;
}

if (!customElements.get('outbook-form-input-radio')) {
  customElements.define(
    'outbook-form-input-radio',
    component(FormInputRadioComponent, {
      observedAttributes: ['icon', 'flag', 'value', 'label', 'name', 'image'],
      useShadowDOM: false
    })
  );
}

export function FormInputRadio(props) {
  const {
    icon,
    icons = {},
    flag,
    value,
    label,
    name,
    image,
    extraClasses
  } = props;

  return html`
    <outbook-form-input-radio
      class="${ifDefined(extraClasses || undefined)}"
      icon="${ifDefined(icon || undefined)}"
      flag="${ifDefined(flag || undefined)}"
      value="${ifDefined(value || undefined)}"
      label="${ifDefined(label || undefined)}"
      name="${ifDefined(name || undefined)}"
      image="${ifDefined(image || undefined)}"
      .props="${props}"
      .icons="${icons}"
    ></outbook-form-input-radio>
  `;
}
