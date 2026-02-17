import { ButtonColorScheme } from '../button-color-scheme.js';
import { themeToggleDecorator } from '../../../../src/stories/js/decorators.js';

export default {
  title: 'Components/ButtonColorScheme',
  tags: ['autodocs'],
  decorators: [themeToggleDecorator],
  render: args => ButtonColorScheme(args),
  argTypes: {}
};

const defaultProps = {};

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

export const Accent = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};
