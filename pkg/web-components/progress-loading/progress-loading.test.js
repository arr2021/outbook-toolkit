import { afterEach, describe, expect, it } from 'vitest';
import { render } from 'lit';
import { ProgressLoading } from './progress-loading.js';

async function status(container) {
  const element = container.querySelector('outbook-progress-loading');
  await element.updateComplete;
  return element.shadowRoot.querySelector('[role="status"]');
}

function mount() {
  const container = document.createElement('div');
  document.body.append(container);
  return container;
}

afterEach(() => document.body.replaceChildren());

describe('outbook-progress-loading', () => {
  it('lets the wrapper turn live and busy off', async () => {
    const container = mount();
    render(ProgressLoading({ ariaLive: false, ariaBusy: false }), container);
    const region = await status(container);

    expect(region.getAttribute('aria-live')).toBe('off');
    expect(region.getAttribute('aria-busy')).toBe('false');
  });

  it('honours live="false" and busy="false" in HTML', async () => {
    const container = mount();
    container.innerHTML =
      '<outbook-progress-loading live="false" busy="false"></outbook-progress-loading>';
    const region = await status(container);

    expect(region.getAttribute('aria-live')).toBe('off');
    expect(region.getAttribute('aria-busy')).toBe('false');
  });

  it('has announceable content when the text is hidden', async () => {
    const container = mount();
    render(ProgressLoading({ text: 'Fetching' }), container);
    const region = await status(container);

    expect(region.textContent.trim()).toBe('Fetching');
  });
});
