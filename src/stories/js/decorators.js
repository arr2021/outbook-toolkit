import { html } from 'lit';

export const defaultDecorator = (Story, { parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  return html` <div
    class="storybook-decorator ${isDark
      ? 'is-dark'
      : 'is-light'} accent-${accent}"
  >
    <div class="storybook-decorator__inner">${Story()}</div>
  </div>`;
};

export const themeToggleDecorator = (Story, { parameters }) => {
  const { accent = 'indigo' } = parameters;
  return html` <div class="storybook-decorator accent-${accent}">
    <div class="storybook-decorator__inner">${Story()}</div>
  </div>`;
};

export const artworkDecorator = (Story, { parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  const pixelDensity = window.devicePixelRatio;
  return html` <div
    class="storybook-decorator ${isDark
      ? 'is-dark'
      : 'is-light'} accent-${accent}"
  >
    <div class="storybook-decorator__inner">
      <div class="w-48">${Story()}</div>
      <div class="m-8">Pixel ratio: ${pixelDensity}x</div>
    </div>
  </div>`;
};

export const externalLabel = ({ labelledby, text = 'External label' }) => {
  return html`<p id="${labelledby}">${text}</p>`;
};

export const externalLabelDecorator = (Story, { args, parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  return html` <div
    class="storybook-decorator ${isDark
      ? 'is-dark'
      : 'is-light'} accent-${accent}"
  >
    <div class="storybook-decorator__inner">
      ${externalLabel({ labelledby: args.labelledby })}
      ${Story()}
    </div>
  </div>`;
};
