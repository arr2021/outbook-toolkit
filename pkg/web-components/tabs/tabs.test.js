import { afterEach, describe, expect, it } from 'vitest';
import { html } from 'lit';
import './tabs.js';

const items = [
  { title: 'Overview', content: () => html`<p>Overview content</p>` },
  {
    title: 'Details',
    ariaLabel: 'Detailed information',
    content: () => html`<p>Details content</p>`
  },
  { title: 'History', content: () => html`<p>History content</p>` }
];

async function nextRender() {
  await Promise.resolve();
  await Promise.resolve();
}

async function createTabs(props = {}) {
  const element = document.createElement('outbook-tabs');
  element.props = { items, ariaLabel: 'Product sections', ...props };
  document.body.append(element);
  await nextRender();
  return { element, root: element.shadowRoot };
}

function keydown(element, key) {
  const event = new KeyboardEvent('keydown', {
    key,
    bubbles: true,
    cancelable: true
  });
  element.dispatchEvent(event);
  return event;
}

afterEach(async () => {
  document.body.replaceChildren();
  await nextRender();
});

describe('outbook-tabs accessibility', () => {
  it('exposes the tab, tablist and tabpanel relationships', async () => {
    const { root } = await createTabs();
    const tablist = root.querySelector('[role="tablist"]');
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const panels = [...root.querySelectorAll('[role="tabpanel"]')];

    expect(tablist.getAttribute('aria-label')).toBe('Product sections');
    expect(tablist.getAttribute('aria-orientation')).toBe('horizontal');
    expect(tabs).toHaveLength(items.length);
    expect(panels).toHaveLength(items.length);

    tabs.forEach((tab, index) => {
      expect(tab.getAttribute('aria-controls')).toBe(panels[index].id);
      expect(panels[index].getAttribute('aria-labelledby')).toBe(tab.id);
      expect(panels[index].tabIndex).toBe(0);
    });
    expect(tabs[1].getAttribute('aria-label')).toBe('Detailed information');
  });

  it('selects one tab and hides every inactive panel', async () => {
    const { root } = await createTabs({ currentTabIndex: 1 });
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    const panels = [...root.querySelectorAll('[role="tabpanel"]')];

    expect(tabs.map(tab => tab.getAttribute('aria-selected'))).toEqual([
      'false',
      'true',
      'false'
    ]);
    expect(tabs.map(tab => tab.tabIndex)).toEqual([-1, 0, -1]);
    expect(panels.map(panel => panel.hidden)).toEqual([true, false, true]);
  });

  it('moves focus without activation in manual mode by default', async () => {
    const { root } = await createTabs();
    const tabs = [...root.querySelectorAll('[role="tab"]')];

    tabs[0].focus();
    expect(keydown(tabs[0], 'ArrowLeft').defaultPrevented).toBe(true);
    await nextRender();
    expect(root.activeElement).toBe(tabs[2]);
    expect(tabs[0].tabIndex).toBe(0);
    expect(tabs[2].tabIndex).toBe(-1);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');

    keydown(tabs[2], 'Home');
    await nextRender();
    expect(root.activeElement).toBe(tabs[0]);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');

    keydown(tabs[0], 'End');
    await nextRender();
    expect(root.activeElement).toBe(tabs[2]);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
  });

  it('moves focus and activates in automatic mode', async () => {
    const { root } = await createTabs({ activationMode: 'automatic' });
    const tabs = [...root.querySelectorAll('[role="tab"]')];

    tabs[0].focus();
    keydown(tabs[0], 'ArrowLeft');
    await nextRender();
    expect(root.activeElement).toBe(tabs[2]);
    expect(tabs[2].tabIndex).toBe(0);
    expect(tabs[2].getAttribute('aria-selected')).toBe('true');

    keydown(tabs[2], 'Home');
    await nextRender();
    expect(root.activeElement).toBe(tabs[0]);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');

    keydown(tabs[0], 'End');
    await nextRender();
    expect(root.activeElement).toBe(tabs[2]);
    expect(tabs[2].getAttribute('aria-selected')).toBe('true');
  });

  it('activates a focused tab with Enter or Space and prevents scrolling', async () => {
    const { root } = await createTabs();
    let tabs = [...root.querySelectorAll('[role="tab"]')];

    keydown(tabs[0], 'ArrowRight');
    await nextRender();
    tabs = [...root.querySelectorAll('[role="tab"]')];
    expect(keydown(tabs[1], ' ').defaultPrevented).toBe(true);
    await nextRender();

    tabs = [...root.querySelectorAll('[role="tab"]')];
    const panels = [...root.querySelectorAll('[role="tabpanel"]')];
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
    expect(panels.map(panel => panel.hidden)).toEqual([true, false, true]);

    keydown(tabs[1], 'ArrowRight');
    await nextRender();
    tabs = [...root.querySelectorAll('[role="tab"]')];
    keydown(tabs[2], 'Enter');
    await nextRender();
    expect(tabs[2].getAttribute('aria-selected')).toBe('true');
  });

  it('falls back safely for invalid indices and empty item lists', async () => {
    const { root } = await createTabs({ currentTabIndex: 99 });
    expect(
      root.querySelector('[role="tab"]').getAttribute('aria-selected')
    ).toBe('true');

    const empty = await createTabs({ items: [] });
    expect(empty.root.querySelectorAll('[role="tab"]')).toHaveLength(0);
    expect(empty.root.querySelectorAll('[role="tabpanel"]')).toHaveLength(0);
  });
});
