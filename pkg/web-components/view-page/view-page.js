import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { component, useState, useEffect } from 'haunted';

function ViewPageComponent(element) {
  const { props } = element;
  const { params, literals, View, renderViewElement } = props;
  const [pendingLoading, setPendingLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    if (pendingLoading && isLoaded) {
      setPendingLoading(false);
      setTimeout(() => {
        renderViewElement
          .querySelector('[role="heading"][tabindex="-1"]')
          ?.focus();
      }, 100);
    }
  }, [isLoaded, pendingLoading]);
  return html`${View(params, { literals, setIsLoaded })}`;
}

if (!customElements.get('outbook-view-page')) {
  customElements.define(
    'outbook-view-page',
    component(ViewPageComponent, {
      observedAttributes: [],
      useShadowDOM: false
    })
  );
}

export function ViewPage(props) {
  const { extraClasses } = props;

  return html`
    <outbook-view-page
      class="${ifDefined(extraClasses || undefined)}"
      .props="${props}"
    ></outbook-view-page>
  `;
}

export const BaseView = ViewPage;
