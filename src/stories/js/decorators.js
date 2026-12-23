import { html, nothing } from 'lit';

export const defaultDecorator = (Story, { args, parameters }) => {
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
      class="storybook-decorator__inner ${
        parameters.align === 'center'
          ? 'text-center'
          : parameters.align === 'right'
            ? 'text-right'
            : ''
      }"
    >
      ${Story()}
    </div>
  </div>`;
};

export const tallDecorator = (Story, { parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  return html` <div
    class="storybook-decorator ${
      isDark ? 'is-dark' : 'is-light'
    } accent-${accent}"
  >
    <div class="storybook-decorator__inner h-96 py-8 pr-">
      <div class="flex justify-end">${Story()}</div>
    </div>
  </div>`;
};

export const externalLabel = ({ labelledby, text = 'External label' }) => {
  return html`<p id="${labelledby}">${text}</p>`;
};
