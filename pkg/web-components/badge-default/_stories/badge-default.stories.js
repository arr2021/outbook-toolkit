import { BadgeDefault } from '../badge-default.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import {
  expectDecoratorTheme,
  expectText,
  getHostElement,
  getShadowElement,
  getShadowRoot
} from '../../../../src/stories/js/story-test-helpers.js';

export default {
  title: 'Components/BadgeDefault',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => BadgeDefault(args),
  argTypes: {
    text: String
  }
};

const defaultProps = {
  text: 'Badge text'
};

const defaultParams = {
  isDark: false,
  accent: ''
};

async function assertComponent(canvasElement, { text, isDark, accent }) {
  const host = await getHostElement(
    canvasElement,
    'outbook-badge-file-extension'
  );
  const shadow = await getShadowRoot(host);
  const main = await getShadowElement(shadow, '.badge-file-extension');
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

export const Accent = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    accent: 'indigo'
  },
  play
};

export const AccentDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true,
    accent: 'indigo'
  },
  play
};
