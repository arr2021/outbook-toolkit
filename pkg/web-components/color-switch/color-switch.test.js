import { afterEach, describe, expect, it } from 'vitest';
import { render } from 'lit';
import { ColorSwitch } from './color-switch.js';

afterEach(() => document.body.replaceChildren());

describe('outbook-color-switch', () => {
  it('inherits the language from an ancestor', async () => {
    const container = document.createElement('div');
    container.lang = 'es';
    document.body.append(container);
    render(
      ColorSwitch({ items: [{ name: 'Rojo', value: 1, code: 'red' }] }),
      container
    );
    const element = container.querySelector('outbook-color-switch');
    await element.updateComplete;

    expect(element.resolvedLocale).toBe('es');
  });
});
