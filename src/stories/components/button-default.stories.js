import { ButtonDefault } from '@outbook/webcomponents-button-default';
import { defaultDecorator } from '../js/decorators.js';

export default {
  title: 'WebComponents/ButtonDefault',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => ButtonDefault(args),
  argTypes: {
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
  eventFn: ({ detail }) => {
    alert(`button interaction -> ${detail.originalEvent.type}!`);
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

export const NoIcon = {
  args: {
    ...defaultProps,
    icon: null
  },
  parameters: {
    ...defaultParams
  }
};

export const OnlyIcon = {
  args: {
    ...defaultProps,
    text: null,
    label: 'Button label'
  },
  parameters: {
    ...defaultParams
  }
};

export const Disabled = {
  args: {
    ...defaultProps,
    isDisabled: true
  },
  parameters: {
    ...defaultParams
  }
};

export const Dark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
