import { FormComboboxSelect } from '../form-combobox-select.js';
import { decoratorListbox } from './_lib/decorator-listbox.js';
import { LOCALES, LIST_LOCALES } from '@outbook/i18n';
import { optionsDefault, optionsShort } from './_lib/options.js';

export default {
  component: 'outbook-form-combobox-select',
  title: 'Components/FormComboboxSelect',
  tags: ['autodocs'],
  decorators: [decoratorListbox],
  render: args => FormComboboxSelect(args),
  argTypes: {
    size: {
      options: ['default', 'compact'],
      control: { type: 'radio' }
    },
    theme: {
      options: ['default', 'glass'],
      control: { type: 'radio' }
    },
    labelledby: String,
    lang: {
      options: LIST_LOCALES,
      control: { type: 'select', labels: LOCALES }
    },
    placeholder: String,
    name: String,
    description: String,
    label: String,
    id: String,
    icon: String,
    icons: Object,
    isRequired: Boolean,
    isDisabled: Boolean,
    validateMessage: String,
    validateFn: Function
  }
};

const defaultProps = {
  lang: 'en',
  name: 'default',
  description: 'This is a description',
  label: 'Label text',
  placeholder: '',
  icon: '',
  icons: {},
  id: '',
  labelledby: null,
  inputValue: '',
  isRequired: true,
  isDisabled: false,
  validateMessage: 'Field mandatory',
  theme: 'default',
  options: optionsDefault,
  validateFn: () => isValid => isValid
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

export const NoDescription = {
  args: {
    ...defaultProps,
    description: null
  },
  parameters: {
    ...defaultParams
  }
};

export const ShortOptions = {
  args: {
    ...defaultProps,
    options: optionsShort
  },
  parameters: {
    ...defaultParams
  }
};

export const ValidateMessageNotSet = {
  args: {
    ...defaultProps,
    validateMessage: null
  },
  parameters: {
    ...defaultParams
  }
};

export const Dark = {
  args: {
    ...defaultProps,
    name: 'dark',
    id: 'input-dark'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const NotRequired = {
  args: {
    ...defaultProps,
    isRequired: false
  },
  parameters: {
    ...defaultParams
  }
};

export const Disabled = {
  args: {
    ...defaultProps,
    isDisabled: true
  },
  parameters: {
    ...defaultParams
  }
};

export const DisabledDark = {
  args: {
    ...defaultProps,
    isDisabled: true
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const ExternalLabel = {
  args: {
    ...defaultProps,
    label: null,
    labelledby: 'id-label-external'
  },
  parameters: {
    ...defaultParams
  }
};

export const Compact = {
  args: {
    ...defaultProps,
    size: 'compact',
    id: 'input-compact',
    description: null
  },
  parameters: {
    ...defaultParams
  }
};
