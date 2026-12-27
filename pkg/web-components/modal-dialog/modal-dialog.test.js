import { afterEach, describe, expect, it, vi } from 'vitest';
import { html } from 'lit';
import { DialogBase } from './_lib/dialog-base.js';
import { ModalDialog } from './modal-dialog.js';

const openedRoots = [];

async function nextRender() {
  await Promise.resolve();
  await Promise.resolve();
}

async function openDialog(props = {}) {
  const origin = document.createElement('button');
  origin.id = 'dialog-origin';
  document.body.append(origin);
  origin.focus();

  ModalDialog({
    origin: origin.id,
    title: 'Accessible dialog',
    type: 'message',
    view: () => html`<button id="dialog-action">Action</button>`,
    ...props
  });
  await nextRender();

  const portal = document.body.lastElementChild;
  const host = portal.firstElementChild;
  await nextRender();
  openedRoots.push(host.shadowRoot);
  return { origin, portal, host, root: host.shadowRoot };
}

afterEach(() => {
  for (const root of openedRoots) {
    root
      .querySelector('[role="dialog"]')
      ?.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', cancelable: true })
      );
  }
  openedRoots.length = 0;
  document.body.replaceChildren();
  document.body.style.overflow = '';
});

describe('modal-dialog accessibility', () => {
  it('exposes modal semantics and a native close button', async () => {
    const { root } = await openDialog();
    const dialog = root.querySelector('[role="dialog"]');
    const title = root.querySelector('[data-test-id="dialog-title"]');
    const closeButton = root.querySelector('[data-test-id="dialog-close"]');

    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.getAttribute('aria-labelledby')).toBe(title.id);
    expect(closeButton.localName).toBe('button');
    expect(closeButton.type).toBe('button');
    expect(closeButton.getAttribute('aria-label')).toBeTruthy();
  });

  it('moves focus inside and cycles it at both dialog boundaries', async () => {
    const { root } = await openDialog();
    const dialog = root.querySelector('[role="dialog"]');
    const closeButton = root.querySelector('[data-test-id="dialog-close"]');
    const [startGuard, endGuard] = [...root.children].filter(
      element => element.tabIndex === 0
    );

    expect(root.activeElement).toBe(dialog);

    startGuard.dispatchEvent(new FocusEvent('focus'));
    expect(root.activeElement).toBe(closeButton);

    endGuard.dispatchEvent(new FocusEvent('focus'));
    expect(root.activeElement).toBe(dialog);
  });

  it('closes on Escape, prevents further handling and restores focus', async () => {
    const { origin, portal, root } = await openDialog();
    const event = new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
      composed: true,
      cancelable: true
    });
    const stopPropagation = vi.spyOn(event, 'stopPropagation');

    root.querySelector('[role="dialog"]').dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(stopPropagation).toHaveBeenCalledOnce();
    expect(portal.isConnected).toBe(false);
    expect(document.activeElement).toBe(origin);
  });

  it('makes background inert, locks body scroll and restores prior state', async () => {
    const background = document.createElement('main');
    background.inert = true;
    document.body.append(background);
    document.body.style.overflow = 'clip';

    const { root } = await openDialog();

    expect(background.inert).toBe(true);
    expect(document.getElementById('dialog-origin').inert).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');

    root.querySelector('[data-test-id="dialog-close"]').click();

    expect(background.inert).toBe(true);
    expect(document.getElementById('dialog-origin').inert).toBe(false);
    expect(document.body.style.overflow).toBe('clip');
  });

  it('does not unlock or expose the background until nested dialogs close', () => {
    const background = document.createElement('main');
    const origin = document.createElement('button');
    origin.id = 'nested-origin';
    document.body.append(background, origin);
    const closeHandlers = [];
    const localComponent = ({ handlers }) => {
      closeHandlers.push(handlers.close);
      return html`<div></div>`;
    };

    DialogBase({ origin: origin.id, localComponent });
    DialogBase({ origin: origin.id, localComponent });

    expect(background.inert).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');

    closeHandlers[1](new MouseEvent('click'));
    expect(background.inert).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');

    closeHandlers[0](new MouseEvent('click'));
    closeHandlers[0](new MouseEvent('click'));
    expect(background.inert).toBe(false);
    expect(document.body.style.overflow).toBe('');
  });

  it('closes when closeDialog is called without an event', async () => {
    let close;
    const { portal } = await openDialog({
      view: ({ closeDialog }) => {
        close = closeDialog;
        return html``;
      }
    });

    close();
    expect(portal.isConnected).toBe(false);
  });
});
