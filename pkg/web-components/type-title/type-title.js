import { html, nothing, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import styleComponent from './_style/type-title.style.js';

class TypeTitleComponent extends LitElement {
  static properties = {
    primary: { type: String },
    secondary: { type: String },
    date: { type: String }
  };

  static styles = styleComponent;

  get formattedDate() {
    if (!this.date) {
      return '';
    }

    const value = new Date(this.date);
    if (Number.isNaN(value.getTime())) {
      return this.date;
    }

    // Date-only ISO strings parse as UTC midnight; format them in UTC too
    const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(this.date);

    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeZone: isDateOnly ? 'UTC' : undefined
    }).format(value);
  }

  render() {
    return html`
      <span class="type-title">
        ${
          this.primary
            ? html`
                <span class="type-title__text-primary" part="primary-text">
                  ${this.primary}
                </span>
              `
            : nothing
        }
        ${
          this.date
            ? html`
                <time
                  datetime="${this.date}"
                  class="type-title__text-secondary"
                  part="secondary-text"
                >
                  ${this.formattedDate}
                </time>
              `
            : this.secondary
              ? html`
                  <span
                    class="type-title__text-secondary"
                    part="secondary-text"
                  >
                    ${this.secondary}
                  </span>
                `
              : nothing
        }
      </span>
    `;
  }
}

if (!customElements.get('outbook-type-title')) {
  customElements.define('outbook-type-title', TypeTitleComponent);
}

export function TypeTitle(props) {
  const { primary, secondary, date, extraClasses } = props;

  return html`
    <outbook-type-title
      primary="${ifDefined(primary || undefined)}"
      secondary="${ifDefined(secondary || undefined)}"
      date="${ifDefined(date || undefined)}"
      class="${ifDefined(extraClasses || undefined)}"
    ></outbook-type-title>
  `;
}
