import { html, LitElement, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { expand_less, expand_more } from '@outbook/icons';
import styleComponent from './_style/block-detail.style.js';

export class ComponentBlockDetail extends LitElement {
  static properties = {
    title: { type: String },
    isExpanded: { type: Boolean, reflect: true, attribute: 'is-expanded' },
    ariaControls: { type: String, attribute: 'aria-controls' },
    icons: { type: Array },
    size: { type: String },
    ariaLabel: { type: String, attribute: 'aria-label' },
    lang: { type: String }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.title = '';
    this.isExpanded = false;
    this.ariaControls = null;
    this.icons = [expand_more, expand_less];
  }

  _handleToggle = ev => {
    this.isExpanded = ev.currentTarget.open;
    this.dispatchEvent(
      new CustomEvent('block-detail-toggle', {
        bubbles: true,
        composed: true,
        detail: { expanded: this.isExpanded, originalEvent: ev }
      })
    );
  };

  render() {
    const typeIconProps = {
      icon: 'current',
      icons: { current: this.icons[this.isExpanded ? 1 : 0] },
      extraClasses: 'block-detail__icon'
    };

    return html`
      <!-- title="" stops the host title attribute showing as a tooltip -->
      <details
        class="block-detail"
        title=""
        ?open=${this.isExpanded}
        @toggle=${this._handleToggle}
      >
        <summary class="block-detail__toggle">
          ${TypeIcon(typeIconProps)}
          <span class="block-detail__title">${this.title}</span>
        </summary>
        <div class="block-detail__detail">
          <slot name="detail"></slot>
        </div>
      </details>
    `;
  }
}

if (!customElements.get('outbook-block-detail')) {
  customElements.define('outbook-block-detail', ComponentBlockDetail);
}

export function BlockDetail(props) {
  const {
    title = '',
    extraClasses,
    lang = 'en',
    isExpanded = false,
    ariaControls,
    ariaLabel,
    size = 'S',
    content,
    eventFn = () => {}
  } = props;

  return html`<outbook-block-detail
    title="${title}"
    size="${size}"
    .isExpanded="${isExpanded}"
    .ariaControls="${ariaControls}"
    aria-label="${ifDefined(ariaLabel || undefined)}"
    class="${extraClasses ?? ''}"
    lang="${lang}"
    @block-detail-toggle="${eventFn}"
    >${content == null ? nothing : html`<div slot="detail">${content}</div>`}</outbook-block-detail
  >`;
}
