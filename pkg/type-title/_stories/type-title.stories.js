import { TypeTitle } from 'pkg/type-title/type-title.js';
import { defaultDecorator } from '../../../src/stories/js/decorators.js';

export default {
  title: 'WebComponents/TypeTitle',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => TypeTitle(args),
  argTypes: {
    primary: String,
    secondary: String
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

export const TypeTitleCustomProperties = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};

export const TypeTitleDarkCustomProperties = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true,
    accent: 'emerald'
  }
};
