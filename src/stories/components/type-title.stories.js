import { TypeTitle } from '@outbook/webcomponents-type-title';
import { defaultDecorator } from '../js/decorators.js';

export default {
  title: 'WebComponents/TypeTitle',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => TypeTitle(args),
  argTypes: {
    text: String
  }
};

const defaultProps = {
  primary: 'Primary title',
  secondary: 'Secondary title'
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const TypeTitleDefault = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const TypeTitleDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
