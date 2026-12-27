import { afterEach, describe, expect, it } from 'vitest';
import './clip-flag.js';

afterEach(() => document.body.replaceChildren());

describe('outbook-clip-flag', () => {
  it('returns to the placeholder when code is cleared', async () => {
    const element = document.createElement('outbook-clip-flag');
    element.code = 'es';
    document.body.append(element);
    await element.updateComplete;
    element.code = null;
    await element.updateComplete;

    expect(
      element.shadowRoot.querySelector('.flag__placeholder')
    ).not.toBeNull();
  });
});
