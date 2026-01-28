import { NotificationAlert } from 'pkg/notification-alert/notification-alert.js';
import { defaultDecorator } from '../../../src/stories/js/decorators.js';

export default {
  title: 'WebComponents/NotificationAlert',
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

export const Info = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const Success = {
  args: {
    ...defaultProps,
    type: 'success'
  },
  parameters: {
    ...defaultParams
  }
};

export const Error = {
  args: {
    ...defaultProps,
    type: 'error'
  },
  parameters: {
    ...defaultParams
  }
};

export const Warning = {
  args: {
    ...defaultProps,
    type: 'warning'
  },
  parameters: {
    ...defaultParams
  }
};

export const InfoSmall = {
  args: {
    ...defaultProps,
    size: 'small'
  },
  parameters: {
    ...defaultParams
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
  }
};

export const InfoDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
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
  }
};
