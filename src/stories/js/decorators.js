import { html, nothing } from 'lit';

export const defaultDecorator = (Story, { args, parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  return html` <div
    class="storybook-decorator ${isDark
      ? 'is-dark'
      : 'is-light'} accent-${accent}"
  >
    ${args.labelledby
      ? html`
          <div class="storybook-decorator__inner">
            ${externalLabel({ labelledby: args.labelledby })}
          </div>
        `
      : nothing}
    <div class="storybook-decorator__inner">${Story()}</div>
  </div>`;
};

export const themeToggleDecorator = (Story, { parameters }) => {
  const { accent = 'indigo' } = parameters;
  return html` <div class="storybook-decorator accent-${accent}">
    <div class="storybook-decorator__inner">${Story()}</div>
  </div>`;
};

export const externalLabel = ({ labelledby, text = 'External label' }) => {
  return html`<p id="${labelledby}">${text}</p>`;
};
