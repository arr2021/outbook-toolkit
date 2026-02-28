import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { ProgressLoading } from '../progress-loading.js';
import { SIZES } from '../_lib/constants.js';
import { availableLanguages } from '../../../../config/available_translations.js';

export default {
  title: 'Components/ProgressLoading',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: ProgressLoading,
  argTypes: {
    lang: {
      options: Object.keys(availableLanguages),
      control: { type: 'select', labels: availableLanguages }
    },
    size: {
      control: { type: 'radio' },
      options: SIZES
    },
    text: {
      control: { type: 'text' }
    },
    showText: {
      control: { type: 'boolean' }
    },
    busy: {
      control: { type: 'boolean' }
    },
    live: {
      control: { type: 'boolean' }
    }
  }
};

const defaultProps = {
  live: true,
  busy: true,
  text: null,
  size: 'L',
  showText: false
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const Default = {
  args: {
    ...defaultProps,
    showText: true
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

export const SizeS = {
  args: {
    ...defaultProps,
    size: 'S'
  },
  parameters: {
    ...defaultParams
  }
};

export const SizeM = {
  args: {
    ...defaultProps,
    size: 'M'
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
