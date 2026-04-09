import { adoptStyles, html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { useEffect, useState, component } from 'haunted';
import { Scrollable } from '@outbook/webcomponents-scrollable';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { ButtonDefault } from '@outbook/webcomponents-button-default';
import { close } from '@outbook/icons';
import { DialogBase } from './_lib/dialog-base.js';
import { Tabs } from '@outbook/webcomponents-tabs';
import { getI18n } from './_i18n/i18n.js';
import styleComponentContent from './_style/modal-dialog-content.style.js';
import styleComponentMessage from './_style/modal-dialog-message.style.js';

export function ModalDialog(props) {
  DialogBase({
    ...props,
    literals: getI18n(),
    localComponent: DialogUi
  });
}

function DialogUi(props) {
  const {
    literals,
    baseId,
    handlers,
    portalWrapperId,
    view = null,
    tabs = [],
    type = 'content'
  } = props;
  const dialogContent =
    view !== null
      ? view({ closeDialog: handlers.close })
      : tabs.length
        ? Tabs({ items: tabs, isInDialog: true })
        : nothing;

  return html`
    <outbook-modal-dialog
      class="dialog--host"
      type="${type}"
      .props="${{
        ...props,
        literals,
        handlers,
        dialogId: baseId,
        portalWrapperId
      }}"
      >${dialogContent}</outbook-modal-dialog
    >
  `;
}

function DialogUiComponent(element) {
  const { props, type } = element;
  const {
    title,
    dialogId,
    handlers,
    literals,
    portalWrapperId,
    hasScroll: _hasScroll = true,
    tabs = [],
    actions = [],
    content
  } = props;
  const [initialized, setInitialized] = useState(false);
  const hasScroll = tabs.length > 0 || type !== 'content' ? false : _hasScroll;

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [
        type === 'message' ? styleComponentMessage : styleComponentContent
      ]);
    }
  }, []);

  function refocusStart() {
    element.shadowRoot.getElementById(`${dialogId}-main`).focus();
  }

  function refocusEnd() {
    element.shadowRoot.getElementById(`${dialogId}-close`).focus();
  }

  useEffect(() => {
    if (!initialized) {
      setInitialized(true);
      element.shadowRoot.getElementById(`${dialogId}-main`).focus();
    }
  }, [initialized]);

  const mainClasses = classMap({
    dialog: true,
    [`dialog--type-${type}`]: portalWrapperId,
    'dialog--in-element': portalWrapperId,
    'dialog--no-scroll': !hasScroll,
    'dialog--scroll': hasScroll
  });

  function contentSlot() {
    return html`
      <div class="dialog__content-wrapper">
        <div class="dialog__content" id="${dialogId}-view">
          <slot>${content ? content() : nothing}</slot>
        </div>
      </div>
    `;
  }

  return html`
    <div tabindex="0" @focus="${refocusEnd}"></div>
    <div class="${mainClasses}">
      <div
        class="dialog__inner"
        tabindex="-1"
        id="${dialogId}-main"
        @keydown="${handlers.escape}"
        role="dialog"
        aria-labelledby="${dialogId}-title"
      >
        <div class="dialog__header">
          <div class="dialog__header-inner">
            <div
              role="heading"
              aria-level="1"
              class="dialog__title"
              data-test-id="dialog-title"
              id="${dialogId}-title"
            >
              ${title}
            </div>
            <div
              class="dialog__close-button"
              id="${dialogId}-close"
              tabindex="0"
              role="button"
              @click="${handlers.close}"
              @keydown="${handlers.close}"
              aria-label="${literals.close}"
              data-test-id="dialog-close"
            >
              ${TypeIcon({
                icon: 'close',
                icons: { close },
                extraClasses: 'dialog__close-button-icon'
              })}
              <span class="dialog__close-button-text" aria-hidden="true">
                ${literals.close}
              </span>
            </div>
          </div>
        </div>
        ${hasScroll
          ? Scrollable({
              extraClasses: 'dialog__content-scroll',
              content: contentSlot
            })
          : contentSlot()}
        ${actions.length > 0
          ? html`
              <div class="dialog__footer">
                <ul class="dialog__footer-actions">
                  ${actions.map(
                    ({
                      type: _type = 'neutral',
                      text,
                      handler,
                      eventFn = () => {}
                    }) => {
                      const namedHandler =
                        typeof handler === 'string'
                          ? handlers?.[handler]
                          : undefined;
                      const buttonEventFn = namedHandler
                        ? ev => namedHandler(ev?.detail?.originalEvent || ev)
                        : eventFn;

                      return html`
                        <li class="dialog__action ${_type}">
                          ${ButtonDefault({
                            text,
                            size: 'compact',
                            eventFn: buttonEventFn
                          })}
                        </li>
                      `;
                    }
                  )}
                </ul>
              </div>
            `
          : nothing}
      </div>
    </div>
    <div tabindex="0" @focus="${refocusStart}"></div>
  `;
}

if (!customElements.get('outbook-modal-dialog')) {
  customElements.define(
    'outbook-modal-dialog',
    component(DialogUiComponent, {
      observedAttributes: ['type'],
      useShadowDOM: true
    })
  );
}
