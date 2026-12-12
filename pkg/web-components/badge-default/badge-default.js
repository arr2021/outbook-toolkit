import { html, LitElement, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import styleComponent from './_style/badge-default.style.js';
import { STATUS_DEFAULT, STATUS_LIST } from './_lib/constants.js';

/**
 * @typedef {'neutral'|'primary'|'success'|'warning'|'danger'} BadgeDefaultStatus
 */

/**
 * @typedef {Object} BadgeDefaultProps
 * @property {string} text
 * @property {BadgeDefaultStatus} [status]
 * @property {boolean} [isLive]
 * @property {string} [extraClasses]
 */

export class ComponentBadgeDefault extends LitElement {
  static properties = {
    text: { type: String },
    status: { type: String },
    live: {
      type: Boolean,
      reflect: true,
      converter: {
        fromAttribute(value) {
          if (value === null) return false;
          return value.toLowerCase() !== 'false';
        }
      }
    }
  };

  static styles = styleComponent;

  render() {
    const status = STATUS_LIST.includes(this.status)
      ? this.status
      : STATUS_DEFAULT;

    const mainClasses = classMap({
      'badge-default': true,
      'badge-default--is-live': this.live,
      [`badge-default--status-${status}`]: true
    });

    return html`<div class="${mainClasses}">
      ${this.live ? html`<div class="badge-default__live-indicator"></div>` : nothing}
      <div class="badge-default__text">${this.text}</div>
    </div>`;
  }
}

if (!customElements.get('outbook-badge-default')) {
  customElements.define('outbook-badge-default', ComponentBadgeDefault);
}

/**
 * Wrapper function
 *
 * @param {BadgeDefaultProps} props
 * @returns {import('lit').TemplateResult}
 */
export function BadgeDefault(props) {
  const { text, status = STATUS_DEFAULT, extraClasses, isLive = false } = props;

  return html`<outbook-badge-default
    text="${text}"
    status="${status}"
    class="${extraClasses ?? ''}"
    .live=${Boolean(isLive)}
  ></outbook-badge-default>`;
}
