import { afterEach, describe, expect, it, vi } from 'vitest';
import './type-link.js';

async function create(attributes) {
  const element = document.createElement('outbook-type-link');
  Object.entries(attributes).forEach(([name, value]) =>
    element.setAttribute(name, value)
  );
  document.body.append(element);
  await element.updateComplete;
  return element;
}

afterEach(() => document.body.replaceChildren());

describe('outbook-type-link', () => {
  it('shows the localized new-tab notice, also in aria-label', async () => {
    const element = await create({
      url: '/a',
      target: '_blank',
      label: 'Docs',
      lang: 'en'
    });
    const { shadowRoot } = element;
    const notice = shadowRoot.querySelector('.sr-only').textContent.trim();

    expect(notice).toMatch(/^\(.+\)$/);
    expect(shadowRoot.querySelector('a').getAttribute('aria-label')).toBe(
      `Docs ${notice}`
    );
  });

  it('does not navigate or emit from a disabled anchor', async () => {
    const element = await create({
      url: '/a',
      target: '_self',
      'is-disabled': ''
    });
    const listener = vi.fn();
    element.addEventListener('type-link-interaction', listener);
    const anchor = element.shadowRoot.querySelector('a');
    anchor.click();

    expect(anchor.hasAttribute('href')).toBe(false);
    expect(anchor.getAttribute('aria-disabled')).toBe('true');
    expect(listener).not.toHaveBeenCalled();
  });
});
