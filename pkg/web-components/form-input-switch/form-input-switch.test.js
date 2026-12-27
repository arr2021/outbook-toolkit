import { afterEach, describe, expect, it } from 'vitest';
import './form-input-switch.js';

afterEach(() => document.body.replaceChildren());

describe('outbook-form-input-switch', () => {
  it('keeps the native checkbox in sync after user interaction', async () => {
    const element = document.createElement('outbook-form-input-switch');
    document.body.append(element);
    await element.updateComplete;
    const input = element.shadowRoot.querySelector('input');

    input.click();
    await element.updateComplete;
    element.checked = false;
    await element.updateComplete;

    expect(input.checked).toBe(false);
  });
});
