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

export const artworkDecorator = (Story, { parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  const pixelDensity = window.devicePixelRatio;
  return html` <div
    class="storybook-decorator ${isDark
      ? 'is-dark'
      : 'is-light'} accent-${accent}"
  >
    <div class="storybook-decorator__inner">
      <div class="w-sm">${Story()}</div>
      <div class="m-8">Pixel ratio: ${pixelDensity}x</div>
    </div>
  </div>`;
};

export const externalLabelDecorator = (Story, { args, parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  return html` <div
    class="storybook-decorator ${isDark
      ? 'is-dark'
      : 'is-light'} accent-${accent}"
  >
    <div class="storybook-decorator__inner">
      <p id="${args.labelledby}">External label</p>
      ${Story()}
    </div>
  </div>`;
};
