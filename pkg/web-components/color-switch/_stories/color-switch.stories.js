import { ColorSwitch } from '../color-switch.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';

export default {
  title: 'Components/ColorSwitch',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => ColorSwitch(args),
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text'
    },
    items: {
      control: 'object',
      description: 'Color list'
    }
  }
};

const defaultProps = {
  label: 'Select color',
  items: [
    { name: 'Blue', value: 'blue', code: '#0000FF' },
    { name: 'Red', value: 'red', code: '#FF0000' },
    { name: 'Green', value: 'green', code: '#00FF00', isDisabled: true },
    { name: 'Copper', value: 'copper', code: '#B87333' },
    { name: 'Walnut', value: 'walnut', code: '#773F1A' }
  ]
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
