import { html } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { audiotrack } from '@outbook/icons';
import { component } from 'haunted';

function CoverFallbackComponent(element) {
  const { props, icon = 'audiotrack' } = element;
  const { isInFileItem } = props;
  const mainClasses = classMap({
    'cover-fallback': true,
    'cover-fallback--in-file-item': isInFileItem
  });
  return html`
    <div class="${mainClasses}">
      <div class="cover-fallback__icon">
        ${TypeIcon({
          icon,
          icons: { audiotrack },
          extraClasses: 'cover-fallback__icon-inner'
        })}
      </div>
    </div>
  `;
}

if (!customElements.get('mythical-cover-fallback')) {
  customElements.define(
    'mythical-cover-fallback',
    component(CoverFallbackComponent, {
      observedAttributes: ['icon'],
      useShadowDOM: false
    })
  );
}

export function CoverFallback(props) {
  const { extraClasses, icon = null } = props;

  return html`
    <mythical-cover-fallback
      class="${ifDefined(extraClasses || undefined)}"
      icon="${ifDefined(icon || undefined)}"
      .props="${props}"
    ></mythical-cover-fallback>
  `;
}
