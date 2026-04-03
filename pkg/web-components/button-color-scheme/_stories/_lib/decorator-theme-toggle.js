import { html } from 'lit';

export const decoratorThemeToggle = (Story, { parameters }) => {
  const { accent = 'indigo' } = parameters;
  return html` <div class="storybook-decorator accent-${accent}">
    <div class="storybook-decorator__inner">${Story()}</div>
  </div>`;
};
