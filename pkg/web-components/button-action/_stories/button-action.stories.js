import { ButtonAction } from '../button-action.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { ICON_LIST } from '../../../../src/stories/js/icon-list.js';

export default {
  title: 'Components/ButtonAction',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => ButtonAction(args),
  args: {
    text: String,
    isDisabled: Boolean,
    icon: String,
    eventFn: Function
  }
};

const defaultProps = {
  text: 'Download',
  isDisabled: false,
  icon: 'download',
  icons: ICON_LIST,
  eventFn: () => {
    alert('Button action clicked!');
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

export const NoIcon = {
  args: {
    ...defaultProps,
    icon: null,
    icons: null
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
