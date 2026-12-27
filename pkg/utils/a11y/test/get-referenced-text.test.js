import { afterEach, describe, expect, test } from 'vitest';
import { getReferencedText } from '../a11y.js';

describe('getReferencedText', () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  test('returns the text of referenced elements in ID order', () => {
    document.body.innerHTML = `
      <span id="first">First label</span>
      <span id="second">Second label</span>
      <input id="target" />
    `;

    expect(
      getReferencedText(document.querySelector('#target'), ' second first ')
    ).toBe('Second label First label');
  });

  test('resolves IDs from the same shadow root as the element', () => {
    const host = document.createElement('div');
    const shadowRoot = host.attachShadow({ mode: 'open' });
    shadowRoot.innerHTML = `
      <span id="label">Shadow label</span>
      <input id="target" />
    `;
    document.body.append(host);

    expect(
      getReferencedText(shadowRoot.querySelector('#target'), 'label')
    ).toBe('Shadow label');
  });

  test('ignores missing and empty references', () => {
    document.body.innerHTML = `
      <span id="empty">   </span>
      <input id="target" />
    `;

    expect(
      getReferencedText(document.querySelector('#target'), 'missing empty')
    ).toBeUndefined();
    expect(
      getReferencedText(document.querySelector('#target'), '')
    ).toBeUndefined();
  });
});
