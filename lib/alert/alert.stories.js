import { Alert } from './alert.js';
import { defaultDecorator } from '../../src/stories/js/decorators.js';

export default {
  title: 'WebComponents/Alert',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => Alert(args),
  argTypes: {
    text: String,
    type: {
      options: ['info', 'success', 'error', 'warning'],
      control: { type: 'radio' }
    },
    size: {
      options: ['default', 'small'],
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

export const AlertInfo = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const AlertSuccess = {
  args: {
    ...defaultProps,
    type: 'success'
  },
  parameters: {
    ...defaultParams
  }
};

export const AlertError = {
  args: {
    ...defaultProps,
    type: 'error'
  },
  parameters: {
    ...defaultParams
  }
};

export const AlertWarning = {
  args: {
    ...defaultProps,
    type: 'warning'
  },
  parameters: {
    ...defaultParams
  }
};

export const AlertInfoSmall = {
  args: {
    ...defaultProps,
    size: 'small'
  },
  parameters: {
    ...defaultParams
  }
};

export const AlertSuccessSmall = {
  args: {
    ...defaultProps,
    type: 'success',
    size: 'small'
  },
  parameters: {
    ...defaultParams
  }
};

export const AlertErrorSmall = {
  args: {
    ...defaultProps,
    type: 'error',
    size: 'small'
  },
  parameters: {
    ...defaultParams
  }
};

export const AlertInfoDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const AlertSuccessDark = {
  args: {
    ...defaultProps,
    type: 'success'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const AlertErrorDark = {
  args: {
    ...defaultProps,
    type: 'error'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const AlertWarningDark = {
  args: {
    ...defaultProps,
    type: 'warning'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
