import { BadgeFileExtension } from '../badge-file-extension.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import {
  expectDecoratorTheme,
  expectText,
  getHostElement,
  getShadowElement,
  getShadowRoot
} from '../../../../src/stories/js/story-test-helpers.js';

export default {
  component: 'outbook-badge-file-extension',
  title: 'Components/BadgeFileExtension',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => BadgeFileExtension(args),
  argTypes: {
    text: String
  }
};

const defaultProps = {
  text: 'flac'
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

async function assertComponent(canvasElement, { text, isDark, accent }) {
  const host = await getHostElement(
    canvasElement,
    'outbook-badge-file-extension'
  );
  const shadow = await getShadowRoot(host);
  const main = await getShadowElement(shadow, '.badge-default__text');
  await expectText(main, text);
  await expectDecoratorTheme(canvasElement, { isDark, accent });
}

const play = async ({ canvasElement, args, parameters }) => {
  await assertComponent(canvasElement, {
    text: args.text,
    isDark: parameters.isDark,
    accent: parameters.accent
  });
};

export const Default = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  },
  play
};

export const Dark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  },
  play
};
