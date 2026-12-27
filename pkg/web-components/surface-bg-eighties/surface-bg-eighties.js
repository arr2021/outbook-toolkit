import { component, useEffect } from 'haunted';
import { html, adoptStyles } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { model } from './_lib/model.js';
import styleComponent from './_style/surface-bg-eighties.style.js';

const DAYLIGHT_ON = 'on';
const DAYLIGHT_OFF = 'off';

function ComponentSurfaceBgEighties(element) {
  const { dayLight = DAYLIGHT_OFF } = element;

  const mainClasses = classMap({
    'surface-bg-eighties': true,
    'surface-bg-eighties--shutdown': dayLight === DAYLIGHT_OFF
  });

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  return html`
    <div class="${mainClasses}" aria-hidden="true">
      <div class="surface-bg-eighties__inner">
        <div class="surface-bg-eighties__sky">
          <div class="surface-bg-eighties__stars">
            ${model.stars.map(({ left, top, scale }) => {
              return html`<div
                class="surface-bg-eighties__star"
                style="left: ${left}%; top: ${top}%; transform: scale(${scale});"
              ></div>`;
            })}
          </div>
          <div class="surface-bg-eighties__sun-wrap">
            <div class="surface-bg-eighties__sun"></div>
          </div>
          <div class="surface-bg-eighties__mountains">
            <div
              class="surface-bg-eighties__mountain surface-bg-eighties__mountain--left"
            ></div>
            <div
              class="surface-bg-eighties__mountain surface-bg-eighties__mountain--right"
            ></div>
          </div>
          <div class="surface-bg-eighties__city-wrap">
            <div class="surface-bg-eighties__city">
              ${model.buildings.map(({ left, height, width, antenna }) => {
                const buildingClasses = classMap({
                  'surface-bg-eighties__building': true,
                  'surface-bg-eighties__building--antenna': antenna
                });
                return html`
                  <div
                    style="left: ${left}%; height: ${height}%; width: ${width}%;"
                    class="${buildingClasses}"
                  ></div>
                `;
              })}
            </div>
          </div>
        </div>
        <div class="surface-bg-eighties__ground">
          <div class="surface-bg-eighties__lines-wrap">
            <div class="surface-bg-eighties__lines">
              <div class="surface-bg-eighties__lines--vertical">
                ${Array.from(Array(53)).map(() => {
                  return html`<div
                    class="surface-bg-eighties__line--vertical"
                  ></div>`;
                })}
              </div>
              <div class="surface-bg-eighties__lines--horizontal">
                ${Array.from(Array(8)).map(() => {
                  return html`<div
                    class="surface-bg-eighties__line--horizontal"
                  ></div>`;
                })}
              </div>
            </div>
          </div>
          <div class="surface-bg-eighties__ground-shadow"></div>
        </div>
      </div>
    </div>
  `;
}

if (!customElements.get('outbook-surface-bg-eighties')) {
  customElements.define(
    'outbook-surface-bg-eighties',
    component(ComponentSurfaceBgEighties, {
      observedAttributes: ['day-light'],
      useShadowDOM: true
    })
  );
}

export function SurfaceBgEighties(props) {
  const { dayLight, extraClasses } = props;

  return html`
    <outbook-surface-bg-eighties
      class="${ifDefined(extraClasses || undefined)}"
      day-light="${dayLight ? DAYLIGHT_ON : DAYLIGHT_OFF}"
    ></outbook-surface-bg-eighties>
  `;
}
