import { adoptStyles, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  component
} from 'haunted';
import { INDICATOR_TOP, INDICATOR_BOTTOM } from './_lib/indicators.js';
import { stableId } from './_lib/directives.js';
import styleComponent from './_style/scrollable.style.js';

const SCROLL_TOLERANCE = 1;

function getScrollProperties(target) {
  if (!target) return { top: false, bottom: false };

  const { scrollTop, clientHeight, scrollHeight } = target;
  return {
    top: scrollTop > SCROLL_TOLERANCE,
    bottom: scrollTop + clientHeight < scrollHeight - SCROLL_TOLERANCE
  };
}

function ScrollableComponent(element) {
  const { props = {} } = element;
  const eventScrollToPlayingItem =
    props.eventScrollToPlayingItem ??
    element.eventScrollToPlayingItem ??
    element.hasAttribute('event-scroll-to-playing-item');
  const eventScrollToTop =
    props.eventScrollToTop ??
    element.eventScrollToTop ??
    element.hasAttribute('event-scroll-to-top');
  // Haunted tears effects down on disconnect; this reruns them on reconnect.
  const connection = element._connection;
  const [scrollIndicators, setScrollIndicators] = useState({});
  const scrollRef = useRef(null);

  const getScrollElement = () => {
    if (!scrollRef.current) {
      scrollRef.current =
        element.shadowRoot?.querySelector('[data-scroll]') ?? null;
    }
    return scrollRef.current;
  };

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  const updateIndicators = () => {
    const nextIndicators = getScrollProperties(getScrollElement());
    setScrollIndicators(currentIndicators =>
      currentIndicators.top === nextIndicators.top &&
      currentIndicators.bottom === nextIndicators.bottom
        ? currentIndicators
        : nextIndicators
    );
  };

  useLayoutEffect(() => {
    const list = getScrollElement();
    const slot = element.shadowRoot?.querySelector('slot');
    if (!list || !slot) return;

    let resizeObserver;
    const observeScrollableContent = () => {
      resizeObserver?.disconnect();
      resizeObserver?.observe(list);
      slot
        .assignedElements({ flatten: true })
        .forEach(assignedElement => resizeObserver?.observe(assignedElement));
      updateIndicators();
    };

    slot.addEventListener('slotchange', observeScrollableContent);
    if (typeof ResizeObserver === 'function') {
      resizeObserver = new ResizeObserver(updateIndicators);
      observeScrollableContent();
    } else {
      window.addEventListener('resize', updateIndicators);
      updateIndicators();
    }

    return () => {
      slot.removeEventListener('slotchange', observeScrollableContent);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', updateIndicators);
    };
  }, [connection]);

  useEffect(() => {
    if (!eventScrollToPlayingItem) return;

    const handleScrollToPlayingItem = ev => {
      const list = getScrollElement();
      if (!list) return;

      const { selectedItem, selectedPosition } = ev.detail ?? {};
      if (selectedItem) {
        if (
          !(selectedItem instanceof Element) ||
          !element.contains(selectedItem)
        ) {
          return;
        }

        const listBounds = list.getBoundingClientRect();
        const itemBounds = selectedItem.getBoundingClientRect();
        if (
          itemBounds.top < listBounds.top ||
          itemBounds.bottom > listBounds.bottom
        ) {
          list.scrollTo({
            top: Math.max(
              0,
              list.scrollTop + itemBounds.top - listBounds.top - 12
            )
          });
        }
        return;
      }

      if (!Number.isFinite(selectedPosition)) return;

      if (
        selectedPosition < list.scrollTop ||
        selectedPosition > list.scrollTop + list.clientHeight
      ) {
        list.scrollTo({ top: Math.max(0, selectedPosition - 12) });
      }
    };

    document.addEventListener('scrollToPlayingItem', handleScrollToPlayingItem);
    return () =>
      document.removeEventListener(
        'scrollToPlayingItem',
        handleScrollToPlayingItem
      );
  }, [eventScrollToPlayingItem, connection]);

  useEffect(() => {
    if (!eventScrollToTop) {
      return;
    }

    const handleScrollToTop = () => {
      const list = getScrollElement();
      if (list) list.scrollTo({ top: 0 });
    };

    document.addEventListener('scrollToTop', handleScrollToTop);
    return () => document.removeEventListener('scrollToTop', handleScrollToTop);
  }, [eventScrollToTop, connection]);

  const handleScroll = ev => {
    setScrollIndicators(getScrollProperties(ev.currentTarget));
  };

  const hasScrollIndicators = scrollIndicators?.top || scrollIndicators?.bottom;

  return html`
    <div class="scrollable">
      ${scrollIndicators?.top ? INDICATOR_TOP : nothing}
      <div
        class="scrollable__inner"
        @scroll="${handleScroll}"
        data-scroll="true"
        tabindex="${ifDefined(hasScrollIndicators ? '0' : undefined)}"
      >
        <slot></slot>
      </div>
      ${scrollIndicators?.bottom ? INDICATOR_BOTTOM : nothing}
    </div>
  `;
}

const HauntedScrollable = component(ScrollableComponent, {
  observedAttributes: ['event-scroll-to-playing-item', 'event-scroll-to-top'],
  useShadowDOM: true
});

export class ComponentScrollable extends HauntedScrollable {
  connectedCallback() {
    this._connection = (this._connection ?? 0) + 1;
    super.connectedCallback();
  }
}

if (!customElements.get('outbook-scrollable')) {
  customElements.define('outbook-scrollable', ComponentScrollable);
}

export function Scrollable(props) {
  const { extraClasses, content, id } = props;

  return html`
    <outbook-scrollable
      class="${ifDefined(extraClasses || undefined)}"
      id="${stableId(id)}"
      .props="${props}"
    >
      ${content()}
    </outbook-scrollable>
  `;
}
