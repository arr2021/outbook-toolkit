import { ButtonDefault } from './button-default.js';
import { defaultDecorator } from '../../src/stories/js/decorators.js';

export default {
  title: 'WebComponents/ButtonDefault',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => ButtonDefault(args),
  args: {
    text: String,
    isDisabled: Boolean,
    icon: String,
    eventFn: Function
  }
};

const defaultProps = {
  text: 'Button text',
  isDisabled: false,
  icon: 'login',
  eventFn: () => {
    alert('button interaction!');
  }
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const Default = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const IconFromFont = {
  args: {
    ...defaultProps,
    icon: 'audiotrack'
  },
  parameters: {
    ...defaultParams
  }
};

export const ButtonNoIcon = {
  args: {
    ...defaultProps,
    icon: null
  },
  parameters: {
    ...defaultParams
  }
};

export const ButtonOnlyIcon = {
  args: {
    ...defaultProps,
    text: null,
    label: 'Button label'
  },
  parameters: {
    ...defaultParams
  }
};

export const ButtonDisabled = {
  args: {
    ...defaultProps,
    isDisabled: true
  },
  parameters: {
    ...defaultParams
  }
};

export const ButtonDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
