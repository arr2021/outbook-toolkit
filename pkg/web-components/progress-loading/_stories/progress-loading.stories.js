import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { ProgressLoading } from '../progress-loading.js';
import { SIZES } from '../_lib/constants.js';
import { LOCALES, LIST_LOCALES } from '@outbook/i18n';

export default {
  component: 'outbook-progress-loading',
  title: 'Components/ProgressLoading',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => ProgressLoading(args),
  argTypes: {
    lang: {
      options: LIST_LOCALES,
      control: { type: 'select', labels: LOCALES }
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
    ariaBusy: {
      control: { type: 'boolean' }
    },
    ariaLive: {
      control: { type: 'boolean' }
    }
  }
};

const defaultProps = {
  ariaLive: true,
  ariaBusy: true,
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
