import { NotificationAlert } from '../notification-alert.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import {
  expectAttribute,
  expectClass,
  expectDecoratorTheme,
  expectText,
  getHostElement,
  getShadowElement,
  getShadowRoot
} from '../../../../src/stories/js/story-test-helpers.js';

export default {
  component: 'outbook-notification-alert',
  title: 'Components/NotificationAlert',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => NotificationAlert(args),
  argTypes: {
    text: String,
    testId: String,
    type: {
      options: ['info', 'success', 'error', 'warning'],
      control: { type: 'radio' }
    },
    size: {
      options: ['medium', 'small'],
      control: { type: 'radio' }
    }
  }
};

const defaultProps = {
  text: 'Alert example text',
  size: 'default',
  type: 'info',
  testId: 'text-for-test-id'
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

async function assertComponent(
  canvasElement,
  { type, size, text, parameters }
) {
  const host = await getHostElement(
    canvasElement,
    'outbook-notification-alert'
  );
  const shadow = await getShadowRoot(host);
  const main = await getShadowElement(shadow, '.notification-alert');
  await expectAttribute(main, 'role', 'alert');
  await expectClass(main, `notification-alert--${type}`);
  await expectClass(main, `notification-alert--size-${size}`);
  const textEl = await getShadowElement(shadow, '.notification-alert__text');
  await expectText(textEl, text);
  await expectDecoratorTheme(canvasElement, parameters);
}

export const Info = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'info',
      size: 'medium',
      text: args.text,
      parameters
    });
  }
};

export const Success = {
  args: {
    ...defaultProps,
    type: 'success'
  },
  parameters: {
    ...defaultParams
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'success',
      size: 'medium',
      text: args.text,
      parameters
    });
  }
};

export const Error = {
  args: {
    ...defaultProps,
    type: 'error'
  },
  parameters: {
    ...defaultParams
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'error',
      size: 'medium',
      text: args.text,
      parameters
    });
  }
};

export const Warning = {
  args: {
    ...defaultProps,
    type: 'warning'
  },
  parameters: {
    ...defaultParams
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'warning',
      size: 'medium',
      text: args.text,
      parameters
    });
  }
};

export const InfoSmall = {
  args: {
    ...defaultProps,
    size: 'small'
  },
  parameters: {
    ...defaultParams
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'info',
      size: 'small',
      text: args.text,
      parameters
    });
  }
};

export const SuccessSmall = {
  args: {
    ...defaultProps,
    type: 'success',
    size: 'small'
  },
  parameters: {
    ...defaultParams
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'success',
      size: 'small',
      text: args.text,
      parameters
    });
  }
};

export const ErrorSmall = {
  args: {
    ...defaultProps,
    type: 'error',
    size: 'small'
  },
  parameters: {
    ...defaultParams
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'error',
      size: 'small',
      text: args.text,
      parameters
    });
  }
};

export const InfoDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'info',
      size: 'medium',
      text: args.text,
      parameters
    });
  }
};

export const SuccessDark = {
  args: {
    ...defaultProps,
    type: 'success'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'success',
      size: 'medium',
      text: args.text,
      parameters
    });
  }
};

export const ErrorDark = {
  args: {
    ...defaultProps,
    type: 'error'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'error',
      size: 'medium',
      text: args.text,
      parameters
    });
  }
};

export const WarningDark = {
  args: {
    ...defaultProps,
    type: 'warning'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  },
  play: async ({ canvasElement, args, parameters }) => {
    await assertComponent(canvasElement, {
      type: 'warning',
      size: 'medium',
      text: args.text,
      parameters
    });
  }
};
