import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { ProgressLoading } from '../progress-loading.js';

export default {
  title: 'Components/ProgressLoading',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: ProgressLoading,
  args: {
    size: String,
    text: String,
    live: Boolean
  }
};

const defaultProps = {
  live: false,
  text: null,
  size: 'L'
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
