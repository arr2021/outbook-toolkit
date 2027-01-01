import { TypeTitle } from '../type-title.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';

export default {
  component: 'outbook-type-title',
  title: 'Components/TypeTitle',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => TypeTitle(args),
  argTypes: {
    primary: String,
    secondary: String,
    date: String
  }
};

const defaultProps = {
  primary: 'Primary title',
  secondary: 'Secondary title',
  date: ''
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

export const Date = {
  args: {
    ...defaultProps,
    date: '2026-08-27 23:23:59'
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

export const CustomProperties = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};

export const DarkCustomProperties = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true,
    accent: 'emerald'
  }
};
