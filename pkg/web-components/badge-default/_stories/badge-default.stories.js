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
    text: String,
    status: {
      control: 'select',
      options: ['default', 'success', 'warning', 'error']
    }
  }
};

const defaultProps = {
  text: 'Badge text',
  status: 'default'
};

const defaultParams = {
  isDark: false,
  accent: 'default'
};

async function assertComponent(canvasElement, { text, status, isDark, accent }) {
  const host = await getHostElement(canvasElement, 'outbook-badge-default');
  const shadow = await getShadowRoot(host);
  const main = await getShadowElement(shadow, '.badge-default');
  await getShadowElement(shadow, `.badge-default--status-${status}`);
  await expectText(main, text);
  await expectDecoratorTheme(canvasElement, { isDark, accent });
}

const play = async ({ canvasElement, args, parameters }) => {
  await assertComponent(canvasElement, {
    text: args.text,
    status: args.status,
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

export const StatusSuccess = {
  args: {
    ...defaultProps,
    status: 'success'
  },
  parameters: {
    ...defaultParams
  },
  play
};

export const StatusSuccessDark = {
  args: {
    ...defaultProps,
    status: 'success'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  },
  play
};

export const StatusWarning = {
  args: {
    ...defaultProps,
    status: 'warning'
  },
  parameters: {
    ...defaultParams
  },
  play
};

export const StatusWarningDark = {
  args: {
    ...defaultProps,
    status: 'warning'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  },
  play
};

export const StatusError = {
  args: {
    ...defaultProps,
    status: 'error'
  },
  parameters: {
    ...defaultParams
  },
  play
};

export const StatusErrorDark = {
  args: {
    ...defaultProps,
    status: 'error'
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
