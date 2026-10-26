import { html, nothing } from 'lit';
import { externalLabel } from '../../../../../src/stories/js/decorators.js';

export const decoratorListbox = (Story, { args, parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  return html` <div
    class="storybook-decorator ${
      isDark ? 'is-dark' : 'is-light'
    } accent-${accent}"
  >
    ${
      args.labelledby
        ? html`
            <div class="storybook-decorator__inner">
              ${externalLabel({ labelledby: args.labelledby })}
            </div>
          `
        : nothing
    }
    <div
      class="storybook-decorator__inner storybook-decorator__inner--pb-large"
    >
      ${Story()}
    </div>
  </div>`;
};
