import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import './button-color-scheme.js';

beforeAll(() => {
  window.matchMedia = () => ({ matches: false });
});

afterEach(() => document.body.replaceChildren());

function createManager() {
  let eventFn = () => {};
  return {
    AMBIENT_DARK: 'dark',
    AMBIENT_AUTO: 'auto',
    setEventFn: vi.fn(fn => (eventFn = fn)),
    init: vi.fn(),
    destroy: vi.fn(),
    toggleAmbient: () => eventFn('dark')
  };
}

async function create() {
  const element = document.createElement('outbook-button-color-scheme');
  document.body.append(element);
  await element.updateComplete;
  return element;
}

describe('outbook-button-color-scheme', () => {
  it('subscribes to a manager assigned or replaced after connection', async () => {
    const element = await create();
    const first = createManager();
    element.themeManager = first;
    await element.updateComplete;
    const second = createManager();
    element.themeManager = second;
    await element.updateComplete;

    expect(first.init).toHaveBeenCalledTimes(1);
    expect(first.destroy).toHaveBeenCalledTimes(1);
    expect(second.init).toHaveBeenCalledTimes(1);

    element.shadowRoot.querySelector('[role="button"]').click();
    expect(element.isDark).toBe(true);
  });

  it('releases listeners when disconnected', async () => {
    const element = await create();
    const manager = createManager();
    element.themeManager = manager;
    await element.updateComplete;
    element.remove();

    window.dispatchEvent(
      new CustomEvent('lumin-mystic:change', { detail: { isDark: true } })
    );

    expect(manager.destroy).toHaveBeenCalledTimes(1);
    expect(element.isDark).toBe(false);
  });
});
