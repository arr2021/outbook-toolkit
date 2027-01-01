import { BlockDetail } from '../block-detail.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { LOCALES } from '@outbook/i18n';

export default {
  component: 'outbook-block-detail',
  title: 'Components/BlockDetail',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => BlockDetail(args),
  argTypes: {
    title: {
      control: 'text'
    },
    isExpanded: {
      control: 'boolean'
    },
    size: {
      control: 'select',
      options: ['S', 'M', 'CUSTOM']
    },
    lang: {
      control: 'select',
      options: LOCALES,
      description: 'Language for literals'
    }
  }
};

const defaultProps = {
  title: 'Details',
  isExpanded: false,
  ariaControls: 'block-detail-story',
  content: 'Additional detail content'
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

export const Dark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
