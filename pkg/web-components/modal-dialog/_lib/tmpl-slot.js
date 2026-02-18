import { html } from 'lit';

export function tmplSlot({ dialogId, content }) {
  return html`
    <div class="dialog__content-wrapper">
      <div class="dialog__content" id="${dialogId}-view">${content()}</div>
    </div>
  `;
}
