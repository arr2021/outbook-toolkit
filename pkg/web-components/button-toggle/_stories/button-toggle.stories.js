import { ButtonToggle } from '../button-toggle.js';
import { buttonToggleDecorator } from './decorator.js';

export default {
  title: 'Components/ButtonToggle',
  tags: ['autodocs'],
  decorators: [buttonToggleDecorator],
  render: args => ButtonToggle(args),
  argTypes: {
    text: {
      control: 'text'
    },
    isExpanded: {
      control: 'boolean'
    },
    size: {
      control: 'select',
      options: ['S', 'M']
    }
  }
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const Default = {
  args: {
    text: 'Show details',
    isExpanded: false,
    ariaControls: 'details',
    size: 'S'
  },
  parameters: defaultParams
};

export const Expanded = {
  args: {
    text: 'Hide details',
    isExpanded: true,
    ariaControls: 'details',
    size: 'S'
  },
  parameters: defaultParams
};

export const Dark = {
  args: {
    text: 'Show details',
    isExpanded: false,
    ariaControls: 'details',
    size: 'S'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const ExpandedDark = {
  args: {
    text: 'Hide details',
    isExpanded: true,
    ariaControls: 'details',
    size: 'S'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
