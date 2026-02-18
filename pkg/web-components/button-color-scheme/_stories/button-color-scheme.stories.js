import { ButtonColorScheme } from '../button-color-scheme.js';
import { themeToggleDecorator } from '../../../../src/stories/js/decorators.js';
import { availableLanguages } from '../../../../config/available_translations.js';

export default {
  title: 'Components/ButtonColorScheme',
  tags: ['autodocs'],
  decorators: [themeToggleDecorator],
  render: args => ButtonColorScheme(args),
  argTypes: {
    lang: {
      control: 'select',
      options: availableLanguages,
      description: 'Language for aria labels'
    },
    textVisibility: {
      control: 'select',
      options: ['visible', 'label'],
      description: 'Text visibility'
    }
  }
};

const defaultProps = {
  lang: 'en',
  textVisibility: 'label'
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

export const TextVisible = {
  args: {
    ...defaultProps,
    textVisibility: 'visible'
  },
  parameters: {
    ...defaultParams
  }
};

export const Accent = {
  args: {
    ...defaultProps,
    textVisibility: 'visible'
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};
