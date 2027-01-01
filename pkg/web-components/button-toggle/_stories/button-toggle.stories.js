import { ButtonToggle } from '../button-toggle.js';
import { buttonToggleDecorator } from './decorator.js';
import { SIZES } from '../_lib/constants.js';

export default {
  component: 'outbook-button-toggle',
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
      options: SIZES
    }
  }
};

const defaultProps = {
  text: 'Show details'
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const Default = {
  args: {
    ...defaultProps,
    isExpanded: false,
    ariaControls: 'details',
    size: 'S'
  },
  parameters: defaultParams
};

export const SizeM = {
  args: {
    ...defaultProps,
    isExpanded: false,
    ariaControls: 'details',
    size: 'M'
  },
  parameters: defaultParams
};

export const SizeCustom = {
  args: {
    ...defaultProps,
    isExpanded: false,
    ariaControls: 'details',
    size: 'CUSTOM'
  },
  parameters: defaultParams
};

export const Expanded = {
  args: {
    ...defaultProps,
    text: 'Hide details',
    isExpanded: true,
    ariaControls: 'details',
    size: 'S'
  },
  parameters: defaultParams
};

export const Dark = {
  args: {
    ...defaultProps,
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
    ...defaultProps,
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
