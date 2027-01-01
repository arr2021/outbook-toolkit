import { FormGroupRadio } from '../form-group-radio.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import {
  light_mode,
  dark_mode,
  brightness_auto
} from '@outbook/icons/material';

const ICON_LIST = {
  auto_mode: brightness_auto,
  light_mode,
  dark_mode
};

const accents = ['blue', 'purple'];

const wallpapers = [
  {
    name: 'Image 0',
    value: 'bg-0'
  },
  {
    name: 'Image 1',
    value: 'bg-1'
  },
  {
    name: 'Image 2',
    value: 'bg-2'
  },
  {
    name: 'Image 3',
    value: 'bg-3'
  }
];

export default {
  component: 'outbook-form-group-radio',
  title: 'Components/FormGroupRadio',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => FormGroupRadio(args),
  args: {
    labelledby: String,
    name: String,
    items: Array,
    currentValue: String,
    isVertical: Boolean,
    isColorSelection: Boolean,
    isImageSelection: Boolean
  }
};

const defaultItem = {
  icon: null,
  value: '1',
  label: 'Label',
  isDisabled: false
};

const defaultProps = {
  labelledby: null,
  name: 'group-default',
  currentValue: '1',
  icons: ICON_LIST,
  items: [
    {
      ...defaultItem,
      icon: 'auto_mode',
      label: 'Auto'
    },
    {
      ...defaultItem,
      icon: 'light_mode',
      value: '2',
      label: 'Light mode'
    },
    {
      ...defaultItem,
      icon: 'dark_mode',
      value: '3',
      label: 'Dark mode'
    }
  ],
  isVertical: false,
  isColorSelection: false,
  isImageSelection: false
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
    ...defaultProps,
    name: 'group-dark'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const NoIcons = {
  args: {
    ...defaultProps,
    name: 'group-no-icons',
    currentValue: '2',
    items: [
      {
        ...defaultItem,
        label: 'Option 1'
      },
      {
        ...defaultItem,
        value: '2',
        label: 'Option 2'
      },
      {
        ...defaultItem,
        value: '3',
        label: 'Option 3'
      }
    ]
  },
  parameters: {
    ...defaultParams
  }
};

export const Flags = {
  args: {
    ...defaultProps,
    name: 'group-flags',
    currentValue: 'en',
    items: [
      {
        ...defaultItem,
        flag: 'es',
        value: 'es',
        label: 'Español'
      },
      {
        ...defaultItem,
        flag: 'en',
        value: 'en',
        label: 'English'
      },
      {
        ...defaultItem,
        flag: 'vn',
        value: 'vn',
        label: 'Tiếng Việt'
      }
    ]
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};

export const Vertical = {
  args: {
    ...defaultProps,
    name: 'group-vertical',
    isVertical: true
  },
  parameters: {
    ...defaultParams
  }
};

export const Colors = {
  args: {
    ...defaultProps,
    name: 'group-color',
    currentValue: 'neutral',
    isColorSelection: true,
    items: accents.map(item => {
      return {
        ...defaultItem,
        value: item,
        label: item
      };
    })
  },
  parameters: {
    ...defaultParams,
    accent: 'neutral'
  }
};

export const Image = {
  args: {
    ...defaultProps,
    name: 'group-wallpaper',
    isImageSelection: true,
    items: wallpapers.map(item => {
      return {
        ...defaultItem,
        value: item.value,
        label: item.name,
        image: `/images/${item.value}.jpg`
      };
    })
  },
  parameters: {
    ...defaultParams
  }
};
