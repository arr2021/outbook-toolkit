import { afterEach, describe, expect, it } from 'vitest';
import './button-toggle.js';

async function create(attributes = {}) {
  const element = document.createElement('outbook-button-toggle');
  Object.entries(attributes).forEach(([name, value]) =>
    element.setAttribute(name, value)
  );
  document.body.append(element);
  await element.updateComplete;
  return element;
}

afterEach(() => {
  document.body.replaceChildren();
  delete HTMLButtonElement.prototype.ariaControlsElements;
});

describe('outbook-button-toggle', () => {
  it('keeps focus() callable and the focus attribute working', async () => {
    const element = await create({ focus: 'visible' });

    expect(() => element.focus()).not.toThrow();
    expect(element.shadowRoot.querySelector('button').dataset.focus).toBe(
      'visible'
    );
  });

  it('links aria-controls to an element outside the shadow root', async () => {
    Object.defineProperty(HTMLButtonElement.prototype, 'ariaControlsElements', {
      configurable: true,
      writable: true,
      value: null
    });
    const panel = document.createElement('div');
    panel.id = 'panel';
    document.body.append(panel);
    const element = await create({ 'aria-controls': 'panel' });

    expect(
      element.shadowRoot.querySelector('button').ariaControlsElements
    ).toEqual([panel]);
  });
});
