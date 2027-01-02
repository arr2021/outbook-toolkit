import { LitElement, html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { v4 as uuid } from 'uuid';
import { TypeLink } from '@outbook/webcomponents-type-link';
import styleComponent from './_style/page-block.style.js';
import {
  ALLOWED_HEADING_LEVELS,
  DEFAULT_HEADING_LEVEL,
  TITLE_SIZE_LIST,
  DEFAULT_TITLE_SIZE
} from './_lib/constants.js';

export class ComponentPageBlock extends LitElement {
  static properties = {
    title: { type: String },
    subtitle: { type: String },
    headingLevel: { type: Number, attribute: 'heading-level' },
    titleSize: { type: String, attribute: 'title-size' },
    link: { type: Object },
    hasAccent: { type: Boolean, attribute: 'has-accent', reflect: true },
    isHero: { type: Boolean, attribute: 'is-hero', reflect: true },
    isDecorative: { type: Boolean, attribute: 'is-decorative', reflect: true }
  };

  static styles = styleComponent;

  constructor() {
    super();
    this.title = '';
    this.subtitle = '';
    this.headingLevel = DEFAULT_HEADING_LEVEL;
    this.titleSize = DEFAULT_TITLE_SIZE;
    this.link = {
      text: '',
      icon: '',
      icons: {},
      isButton: false,
      eventFn: () => {}
    };
    this.hasAccent = false;
    this.isHero = false;
    this.isDecorative = false;
    this._titleId = `page-block-title-${uuid()}`;
  }

  hasHeaderSlot() {
    return this.querySelector(':scope > [slot="header"]') !== null;
  }

  render() {
    const headingLevel = ALLOWED_HEADING_LEVELS.includes(this.headingLevel)
      ? this.headingLevel
      : DEFAULT_HEADING_LEVEL;
    const titleSize = TITLE_SIZE_LIST.includes(this.titleSize)
      ? this.titleSize
      : DEFAULT_TITLE_SIZE;
    const mainClasses = classMap({
      'page-block': true,
      'has-accent': this.hasAccent,
      'is-default': !this.hasAccent,
      'is-hero': this.isHero
    });
    const titleClasses = classMap({
      'page-block__title': true,
      [`page-block__title--${titleSize}`]: true
    });
    return html`
      <!-- title="" stops the host title attribute showing as a tooltip -->
      <div
        class="${mainClasses}"
        title=""
        role="${this.isDecorative ? undefined : this.title ? 'region' : undefined}"
        aria-labelledby="${this.isDecorative ? undefined : this.title ? this._titleId : undefined}"
      >
        ${
          this.isDecorative
            ? nothing
            : html`
                <div class="page-block__header">
                  <div class="page-block__header-text">
                    ${
                      this.isHero
                        ? html`
                            <div class="page-block__title-hero">
                              ${
                                this.title
                                  ? html`<div
                                      class="page-block__hero-level-1"
                                      role="heading"
                                      aria-level="${headingLevel}"
                                      id="${this._titleId}"
                                    >
                                      ${this.title}
                                    </div>`
                                  : nothing
                              }
                              <div class="page-block__hero-level-2">
                                ${this.subtitle}
                              </div>
                            </div>
                          `
                        : html`
                            ${
                              this.title
                                ? html`<div
                                    class="${titleClasses}"
                                    role="heading"
                                    aria-level="${headingLevel}"
                                    id="${this._titleId}"
                                  >
                                    ${this.title}
                                  </div>`
                                : nothing
                            }
                            ${
                              this.subtitle
                                ? html`<p class="page-block__subtitle">
                                    ${this.subtitle}
                                  </p>`
                                : nothing
                            }
                          `
                    }
                  </div>
                  <div
                    class="page-block__header-slot"
                    ?hidden="${!this.hasHeaderSlot()}"
                  >
                    <slot
                      name="header"
                      @slotchange="${() => this.requestUpdate()}"
                    ></slot>
                  </div>
                  ${
                    this.link.text
                      ? html`
                          <div class="page-block__link">
                            ${TypeLink({ ...this.link })}
                          </div>
                        `
                      : nothing
                  }
                </div>
              `
        }
        <div class="page-block__content">
          <slot></slot>
        </div>
      </div>
    `;
  }
}

if (!customElements.get('outbook-page-block')) {
  customElements.define('outbook-page-block', ComponentPageBlock);
}

export function PageBlock(props) {
  const {
    title,
    headingLevel = 2,
    titleSize = 'M',
    subtitle = '',
    content = () => html``,
    headerSlot = null,
    hasAccent = false,
    isHero = false,
    isDecorative = false,
    link = {
      text: '',
      icon: '',
      icons: {},
      isButton: false,
      eventFn: () => {}
    },
    extraClasses = '',
    testId = ''
  } = props;

  return html`
    <outbook-page-block
      class="${extraClasses}"
      title="${title}"
      subtitle="${subtitle}"
      heading-level="${headingLevel}"
      title-size="${titleSize}"
      ?has-accent="${hasAccent}"
      ?is-hero="${isHero}"
      ?is-decorative="${isDecorative}"
      .link="${link}"
      data-test-id="${ifDefined(testId || undefined)}"
    >
      ${headerSlot ? html`<div slot="header">${headerSlot()}</div>` : nothing}
      ${content()}
    </outbook-page-block>
  `;
}
