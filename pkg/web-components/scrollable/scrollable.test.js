import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from 'lit';
import { Scrollable } from './scrollable.js';

const resizeObservers = [];

class ResizeObserverMock {
  constructor(callback) {
    this.callback = callback;
    this.observe = vi.fn();
    this.disconnect = vi.fn();
    resizeObservers.push(this);
  }
}

async function nextRender() {
  await Promise.resolve();
  await Promise.resolve();
}

async function createScrollable(props = {}) {
  const element = document.createElement('outbook-scrollable');
  const item = document.createElement('div');
  element.props = props;
  element.append(item);
  document.body.append(element);
  await nextRender();
  return {
    element,
    item,
    inner: element.shadowRoot.querySelector('[data-scroll]')
  };
}

function setScrollMetrics(inner, { scrollTop, clientHeight, scrollHeight }) {
  Object.defineProperties(inner, {
    scrollTop: { configurable: true, writable: true, value: scrollTop },
    clientHeight: { configurable: true, value: clientHeight },
    scrollHeight: { configurable: true, value: scrollHeight }
  });
}

describe('outbook-scrollable', () => {
  beforeEach(() => {
    resizeObservers.length = 0;
    vi.stubGlobal('ResizeObserver', ResizeObserverMock);
  });

  afterEach(async () => {
    document.body.replaceChildren();
    await nextRender();
    vi.unstubAllGlobals();
  });

  it('updates indicators when observed dimensions change', async () => {
    const { element, inner } = await createScrollable();
    setScrollMetrics(inner, {
      scrollTop: 0,
      clientHeight: 100,
      scrollHeight: 200
    });

    resizeObservers[0].callback();
    await nextRender();

    expect(
      element.shadowRoot.querySelector('.scrollable__indicator--top')
    ).toBeNull();
    expect(
      element.shadowRoot.querySelector('.scrollable__indicator--bottom')
    ).not.toBeNull();
    expect(inner.tabIndex).toBe(0);

    inner.scrollTop = 99.5;
    inner.dispatchEvent(new Event('scroll'));
    await nextRender();

    expect(
      element.shadowRoot.querySelector('.scrollable__indicator--top')
    ).not.toBeNull();
    expect(
      element.shadowRoot.querySelector('.scrollable__indicator--bottom')
    ).toBeNull();
  });

  it('keeps generated IDs stable across parent renders', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const props = { content: () => 'Content' };

    render(Scrollable(props), container);
    const firstId = container.firstElementChild.id;
    render(Scrollable(props), container);

    expect(firstId).toMatch(/^scrollable-/);
    expect(container.firstElementChild.id).toBe(firstId);
  });

  it('scrolls to the selected player item and ignores foreign items', async () => {
    const { element, item, inner } = await createScrollable({
      eventScrollToPlayingItem: true
    });
    setScrollMetrics(inner, {
      scrollTop: 20,
      clientHeight: 100,
      scrollHeight: 300
    });
    inner.getBoundingClientRect = () => ({ top: 100, bottom: 200 });
    item.getBoundingClientRect = () => ({ top: 240, bottom: 280 });
    inner.scrollTo = vi.fn();

    document.dispatchEvent(
      new CustomEvent('scrollToPlayingItem', {
        detail: { selectedItem: item }
      })
    );

    expect(inner.scrollTo).toHaveBeenCalledWith({ top: 148 });

    const foreignItem = document.createElement('div');
    document.dispatchEvent(
      new CustomEvent('scrollToPlayingItem', {
        detail: { selectedItem: foreignItem }
      })
    );
    expect(inner.scrollTo).toHaveBeenCalledTimes(1);
    expect(element.contains(item)).toBe(true);
  });

  it('supports numeric positions and malformed event details', async () => {
    const { inner } = await createScrollable({
      eventScrollToPlayingItem: true
    });
    setScrollMetrics(inner, {
      scrollTop: 100,
      clientHeight: 100,
      scrollHeight: 500
    });
    inner.scrollTo = vi.fn();

    document.dispatchEvent(new CustomEvent('scrollToPlayingItem'));
    document.dispatchEvent(
      new CustomEvent('scrollToPlayingItem', {
        detail: { selectedPosition: 250 }
      })
    );

    expect(inner.scrollTo).toHaveBeenCalledWith({ top: 238 });
  });

  it('supports direct HTML usage and observed event attributes', async () => {
    const element = document.createElement('outbook-scrollable');
    element.setAttribute('event-scroll-to-top', '');
    document.body.append(element);
    await nextRender();
    const inner = element.shadowRoot.querySelector('[data-scroll]');
    inner.scrollTo = vi.fn();

    document.dispatchEvent(new CustomEvent('scrollToTop'));

    expect(inner.scrollTo).toHaveBeenCalledWith({ top: 0 });
  });

  it('honours event JavaScript properties set on the element', async () => {
    const { element, inner } = await createScrollable();
    inner.scrollTo = vi.fn();

    element.eventScrollToTop = true;
    await nextRender();
    document.dispatchEvent(new CustomEvent('scrollToTop'));

    expect(inner.scrollTo).toHaveBeenCalledWith({ top: 0 });
  });

  it('restores listeners and observers after being moved', async () => {
    const { element, inner } = await createScrollable({
      eventScrollToTop: true
    });
    inner.scrollTo = vi.fn();
    const wrapper = document.createElement('div');
    document.body.append(wrapper);

    wrapper.append(element);
    await nextRender();
    document.dispatchEvent(new CustomEvent('scrollToTop'));

    expect(inner.scrollTo).toHaveBeenCalledTimes(1);
    expect(resizeObservers).toHaveLength(2);
    expect(resizeObservers[1].observe).toHaveBeenCalled();
  });

  it('disconnects its resize observer when removed', async () => {
    const { element } = await createScrollable();
    const observer = resizeObservers[0];

    element.remove();
    await nextRender();

    expect(observer.disconnect).toHaveBeenCalled();
  });
});
