import { adoptStyles, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  component
} from 'haunted';
import { v4 as uuid } from 'uuid';
import { INDICATOR_TOP, INDICATOR_BOTTOM } from './_lib/indicators.js';
import styleComponent from './_style/scrollable.style.js';

function getScrollProperties(target) {
  if (!target) return {};

  const { scrollTop, clientHeight, scrollHeight } = target;
  return {
    top: scrollTop > 0,
    bottom: Math.ceil(scrollTop) + clientHeight < scrollHeight
  };
}

function ScrollableComponent(element) {
  const { props } = element;
  const { eventScrollToPlayingItem = false, eventScrollToTop = false } = props;
  const [scrollIndicators, setScrollIndicators] = useState({});
  const scrollRef = useRef(null);

  // Cache the scroll element reference
  const getScrollElement = () => {
    if (!scrollRef.current) {
      scrollRef.current = element.shadowRoot.querySelector('[data-scroll]');
    }
    return scrollRef.current;
  };

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  // Debounced indicator update
  const updateIndicators = () => {
    setScrollIndicators(getScrollProperties(getScrollElement()));
  };

  useLayoutEffect(() => {
    requestAnimationFrame(() => {
      setTimeout(updateIndicators, 500);
    });
  }, []);

  useEffect(() => {
    const handleResize = () => updateIndicators();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll to playing item handler
  useEffect(() => {
    if (!eventScrollToPlayingItem) return;

    const handleScrollToPlayingItem = ev => {
      const list = getScrollElement();
      if (!list) return;

      const { scrollTop, offsetHeight } = list;
      const { selectedPosition } = ev.detail;

      if (
        selectedPosition < scrollTop ||
        selectedPosition > scrollTop + offsetHeight
      ) {
        list.scrollTo({ top: selectedPosition - 12 });
      }
    };

    document.addEventListener('scrollToPlayingItem', handleScrollToPlayingItem);
    return () =>
      document.removeEventListener(
        'scrollToPlayingItem',
        handleScrollToPlayingItem
      );
  }, [eventScrollToPlayingItem]);

  // Scroll to top handler
  useEffect(() => {
    if (!eventScrollToTop) return;

    const handleScrollToTop = () => {
      const list = getScrollElement();
      if (list) list.scrollTo({ top: 0 });
    };

    document.addEventListener('scrollToTop', handleScrollToTop);
    return () => document.removeEventListener('scrollToTop', handleScrollToTop);
  }, [eventScrollToTop]);

  // Handle scroll event with direct property access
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

if (!customElements.get('outbook-scrollable')) {
  customElements.define(
    'outbook-scrollable',
    component(ScrollableComponent, {
      observedAttributes: [],
      useShadowDOM: true
    })
  );
}

export function Scrollable(props) {
  const { extraClasses, content, id } = props;

  return html`
    <outbook-scrollable
      class="${ifDefined(extraClasses || undefined)}"
      id="${id || `scrollable-${uuid()}`}"
      .props="${props}"
    >
      ${content()}
    </outbook-scrollable>
  `;
}
