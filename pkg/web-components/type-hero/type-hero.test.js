import { afterEach, describe, expect, it } from 'vitest';
import { render } from 'lit';
import { TypeHero } from './type-hero.js';

afterEach(() => document.body.replaceChildren());

describe('outbook-type-hero', () => {
  it('adds no weight class unless a weight is requested', async () => {
    render(TypeHero({ primary: 'Hi' }), document.body);
    const element = document.body.querySelector('outbook-type-hero');
    await element.updateComplete;
    const text = element.shadowRoot.querySelector('.type-hero');

    expect(text.className).not.toContain('type-hero--weight-');
  });
});
