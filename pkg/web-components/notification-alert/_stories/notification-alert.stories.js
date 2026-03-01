import { NotificationAlert } from '../notification-alert.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { expect } from 'storybook/test';

export default {
  title: 'Components/NotificationAlert',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => NotificationAlert(args),
  argTypes: {
    text: String,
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
  type: 'info'
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

async function assertNotificationAlert(canvasElement, { type, size, text }) {
  const host = canvasElement.querySelector('outbook-notification-alert');
  await expect(host).not.toBeNull();

  const shadow = host.shadowRoot;
  await expect(shadow).not.toBeNull();

  const main = shadow.querySelector('.notification-alert');
  await expect(main).not.toBeNull();
  await expect(main.getAttribute('role')).toBe('alert');

  await expect(main.classList.contains(`notification-alert--${type}`)).toBe(
    true
  );
  await expect(
    main.classList.contains(`notification-alert--size-${size}`)
  ).toBe(true);

  const textEl = shadow.querySelector('.notification-alert__text');
  await expect(textEl).not.toBeNull();
  await expect(textEl.textContent.trim()).toBe(text);
}

export const Info = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  },
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'info',
      size: 'medium',
      text: args.text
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
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'success',
      size: 'medium',
      text: args.text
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
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'error',
      size: 'medium',
      text: args.text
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
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'warning',
      size: 'medium',
      text: args.text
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
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'info',
      size: 'small',
      text: args.text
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
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'success',
      size: 'small',
      text: args.text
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
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'error',
      size: 'small',
      text: args.text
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
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'info',
      size: 'medium',
      text: args.text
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
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'success',
      size: 'medium',
      text: args.text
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
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'error',
      size: 'medium',
      text: args.text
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
  play: async ({ canvasElement, args }) => {
    await assertNotificationAlert(canvasElement, {
      type: 'warning',
      size: 'medium',
      text: args.text
    });
  }
};
