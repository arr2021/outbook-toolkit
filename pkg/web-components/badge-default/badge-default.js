import { html, LitElement } from 'lit';
import {classMap} from 'lit/directives/class-map.js';
import styleComponent from './_style/badge-default.style.js';
import { STATUS_DEFAULT, STATUS_LIST } from './_lib/constants.js'

class ComponentBadgeDefault extends LitElement {
  static properties = {
    text: { type: String },
    status: { type: String },
  };

  static styles = styleComponent;

  render() {
    const status = STATUS_LIST.includes(this.status) ? this.status : STATUS_DEFAULT;

    const mainClasses = classMap({
      'badge-default': true,
      [`badge-default--status-${status}`]: true
    });

    return html`<div class="${mainClasses}">${this.text}</div>`;
  }
}

if (!customElements.get('outbook-badge-default')) {
  customElements.define(
    'outbook-badge-default',
    ComponentBadgeDefault
  );
}

/**
 * Wrapper function
 *
 * @param {Object} props
 * @param {string} props.text - Maps to the 'text' attribute
 * @param {string} [props.status] - Maps to the 'status' attribute
 * @param {string} [props.extraClasses] - Classes to add to the host element
 */
export function BadgeDefault(props) {
  const { text, status = STATUS_DEFAULT, extraClasses } = props;

  return html`<outbook-badge-default
    text="${text}"
    status="${status}"
    class="${extraClasses ?? ''}"
  ></outbook-badge-default>`;
}
