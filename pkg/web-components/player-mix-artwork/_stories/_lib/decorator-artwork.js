import { html } from 'lit';

export const decoratorArtwork = (Story, { parameters }) => {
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
