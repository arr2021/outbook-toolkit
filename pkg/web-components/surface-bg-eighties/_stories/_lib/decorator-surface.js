import { html } from 'lit';

export const decoratorSurface = (Story, { parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  return html` <div
    class="storybook-decorator ${isDark
      ? 'is-dark'
      : 'is-light'} accent-${accent}"
  >
    <div
      class="storybook-decorator__inner storybook-decorator__inner--pb-large"
    >
      ${Story()}
    </div>
  </div>`;
};
