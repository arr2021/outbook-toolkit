import { adoptStyles, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { v4 as uuid } from 'uuid';
import { useState, useRef, component, useEffect } from 'haunted';
import {
  isEventClick,
  isKeyArrowLeft,
  isKeyArrowRight,
  isKeyEnterOrKeySpace,
  isKeyHome,
  isKeyEnd
} from '@outbook/a11y';
import { Scrollable } from '@outbook/webcomponents-scrollable';
import styleComponent from './_style/tabs.style.js';

// https://www.w3.org/WAI/ARIA/apg/patterns/tabs/examples/tabs-automatic/
// https://www.w3.org/WAI/ARIA/apg/patterns/tabs/examples/tabs-manual/

function ComponentTabs(element) {
  const { props } = element;
  const {
    items = [],
    currentTabIndex: _currentTabIndex = 0,
    isInDialog = false,
    ariaLabel,
    activationMode = 'manual'
  } = props || {};

  const baseIdRef = useRef(`tabs-${uuid()}`);
  const baseId = baseIdRef.current;
  const normalizeIndex = index =>
    Number.isInteger(index) && index >= 0 && index < items.length ? index : 0;
  const [currentTabIndex, setCurrentTabIndex] = useState(
    normalizeIndex(_currentTabIndex)
  );
  const selectedTabIndex = normalizeIndex(currentTabIndex);

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  const handleTab = index => ev => {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      setCurrentTabIndex(index);
      ev.currentTarget.focus();
      return;
    }

    const isLeft = isKeyArrowLeft(ev);
    const isRight = isKeyArrowRight(ev);
    const isHome = isKeyHome(ev);
    const isEnd = isKeyEnd(ev);

    if (isLeft || isRight || isHome || isEnd) {
      ev.stopPropagation();
      ev.preventDefault();
      const tabItems = element.shadowRoot.querySelectorAll('[role="tab"]');
      const totalTabs = tabItems.length;
      let nextIndex;

      if (isHome) {
        nextIndex = 0;
      } else if (isEnd) {
        nextIndex = totalTabs - 1;
      } else if (isLeft) {
        nextIndex = index === 0 ? totalTabs - 1 : index - 1;
      } else {
        nextIndex = index === totalTabs - 1 ? 0 : index + 1;
      }

      if (activationMode === 'automatic') {
        setCurrentTabIndex(nextIndex);
      }
      tabItems[nextIndex].focus();
    }
  };

  const mainClasses = classMap({
    tabs: true,
    'tabs--in-dialog': isInDialog
  });

  const renderTabContent = (item, index) => {
    const isSelected = selectedTabIndex === index;
    const contentClasses = classMap({
      tabs__content: true,
      'is-hidden': !isSelected
    });

    const slotContent = html`
      <div class="tabs__content-inner">
        <slot name="slot-${item.id || index}"></slot>
      </div>
    `;

    return html`
      <div
        class="${contentClasses}"
        id="${baseId}-content-${index}"
        aria-labelledby="${baseId}-tab-${index}"
        role="tabpanel"
        tabindex="0"
        hidden="${ifDefined(isSelected ? undefined : '')}"
      >
        ${
          isInDialog
            ? Scrollable({
                extraClasses: 'tabs__scrollable',
                content: () => slotContent
              })
            : slotContent
        }
      </div>
    `;
  };

  const renderTab = (item, index) => {
    const isSelected = selectedTabIndex === index;
    const tabClasses = classMap({
      tabs__tab: true,
      'is-selected': isSelected
    });

    return html`
      <div class="${tabClasses}">
        <button
          type="button"
          class="tabs__tab-inner"
          role="tab"
          aria-selected="${isSelected}"
          tabindex="${isSelected ? '0' : '-1'}"
          aria-controls="${baseId}-content-${index}"
          id="${baseId}-tab-${index}"
          @click="${handleTab(index)}"
          @keydown="${handleTab(index)}"
          aria-label="${ifDefined(item.ariaLabel || undefined)}"
        >
          ${item.title}
        </button>
      </div>
    `;
  };

  return html`
    <div class="${mainClasses}">
      <div class="tabs__list">
        <div
          class="tabs__list-inner"
          role="tablist"
          aria-label="${ifDefined(ariaLabel || undefined)}"
          aria-orientation="horizontal"
        >
          <div class="tabs__border tabs__border--first"></div>
          ${items.map(renderTab)}
          <div class="tabs__border tabs__border--last"></div>
        </div>
      </div>
      ${items.map(renderTabContent)}
    </div>
  `;
}

if (!customElements.get('outbook-tabs')) {
  customElements.define(
    'outbook-tabs',
    component(ComponentTabs, {
      observedAttributes: [],
      useShadowDOM: true
    })
  );
}

export function Tabs(props) {
  const { extraClasses, items } = props;

  return html`
    <outbook-tabs
      class="${ifDefined(extraClasses || undefined)}"
      .props="${props}"
    >
      ${items.map(
        (item, index) => html`
          <div slot="slot-${item.id || index}">${item.content()}</div>
        `
      )}
    </outbook-tabs>
  `;
}
