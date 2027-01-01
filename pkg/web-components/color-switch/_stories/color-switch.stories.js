import { ColorSwitch } from '../color-switch.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { LIST_LOCALES } from '@outbook/i18n';
import { v4 as uuid } from 'uuid';

export default {
  component: 'outbook-color-switch',
  title: 'Components/ColorSwitch',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => ColorSwitch(args),
  argTypes: {
    lang: {
      control: 'select',
      options: LIST_LOCALES,
      description: 'Language for literals'
    },
    label: {
      control: 'text',
      description: 'Label text'
    },
    selectedValue: {
      control: 'text',
      description: 'Selected value'
    },
    items: {
      control: 'object',
      description: 'Color list'
    }
  }
};

const defaultProps = {
  label: 'Select color',
  labelSelected: '',
  selectedValue: '',
  items: [
    { name: 'Red', value: 'red', code: 'oklch(63.7% 0.237 25.331)' },
    { name: 'Orange', value: 'orange', code: 'oklch(70.5% 0.213 47.604)' },
    { name: 'Yellow', value: 'yellow', code: 'oklch(79.5% 0.184 86.047)' },
    { name: 'Lime', value: 'lime', code: 'oklch(76.8% 0.233 130.85)' },
    { name: 'Green', value: 'green', code: 'oklch(72.3% 0.219 149.579)' },
    {
      name: 'Teal',
      value: 'teal',
      code: 'oklch(70.4% 0.14 182.503)',
      disabled: true
    },
    { name: 'Blue', value: 'blue', code: 'oklch(62.3% 0.214 259.815)' },
    { name: 'Purple', value: 'purple', code: 'oklch(62.7% 0.265 303.9)' },
    {
      name: 'Pink',
      value: 'pink',
      code: 'oklch(65.6% 0.241 354.308)',
      disabled: true
    },
    { name: 'Gray', value: 'gray', code: 'oklch(55.1% 0.027 264.364)' },
    { name: 'Olive', value: 'olive', code: 'oklch(58% 0.031 107.3)' }
  ]
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const Default = {
  args: {
    ...defaultProps,
    name: `input-${uuid()}`
  },
  parameters: {
    ...defaultParams,
    accent: 'indigo'
  }
};

export const SelectedValue = {
  args: {
    ...defaultProps,
    labelSelected: 'Accent',
    selectedValue: 'lime',
    name: `input-${uuid()}`
  },
  parameters: {
    ...defaultParams
  }
};

export const Dark = {
  args: {
    ...defaultProps,
    name: `input-${uuid()}`
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const Accent = {
  args: {
    ...defaultProps,
    selectedValue: 'lime',
    labelSelected: 'Accent',
    name: `input-${uuid()}`
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};

export const AccentDark = {
  args: {
    ...defaultProps,
    selectedValue: 'lime',
    labelSelected: 'Accent',
    name: `input-${uuid()}`
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald',
    isDark: true
  }
};
