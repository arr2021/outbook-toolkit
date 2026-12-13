import { ButtonAction } from '../button-action.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';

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
  icon: 'play_arrow',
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
