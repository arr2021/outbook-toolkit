import { BadgeDefault } from '../badge-default.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import {
  expectDecoratorTheme,
  expectText,
  getHostElement,
  getShadowElement,
  getShadowRoot
} from '../../../../src/stories/js/story-test-helpers.js';
import { STATUS_LIST, STATUS_DEFAULT } from '../_lib/constants.js';

export default {
  component: 'outbook-badge-default',
  title: 'Components/BadgeDefault',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => BadgeDefault(args),
  argTypes: {
    text: String,
    isLive: Boolean,
    status: {
      control: 'select',
      options: STATUS_LIST
    }
  }
};

const defaultProps = {
  text: 'Badge text',
  isLive: false,
  status: STATUS_DEFAULT
};

const defaultParams = {
  isDark: false,
  accent: 'default'
};

async function assertComponent(
  canvasElement,
  { text, status, isDark, accent }
) {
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
    isLive: args.isLive,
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

export const Live = {
  args: {
    ...defaultProps,
    isLive: true
  },
  parameters: {
    ...defaultParams
  },
  play
};

export const DarkLive = {
  args: {
    ...defaultProps,
    isLive: true
  },
  parameters: {
    ...defaultParams,
    isDark: true
  },
  play
};

export const StatusPrimary = {
  args: {
    ...defaultProps,
    status: 'primary'
  },
  parameters: {
    ...defaultParams
  },
  play
};

export const StatusPrimaryDark = {
  args: {
    ...defaultProps,
    status: 'primary'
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

export const StatusDanger = {
  args: {
    ...defaultProps,
    status: 'danger'
  },
  parameters: {
    ...defaultParams
  },
  play
};

export const StatusDangerDark = {
  args: {
    ...defaultProps,
    status: 'danger'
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
