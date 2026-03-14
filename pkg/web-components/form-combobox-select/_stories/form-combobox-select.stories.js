import { html } from 'lit';
import { FormComboboxSelect } from '../form-combobox-select.js';
import {
  listboxDecorator,
  externalLabelDecorator
} from '../../../../src/stories/js/decorators.js';
import { availableLanguages } from '../../../../config/available_translations.js';
import { optionsDefault, optionsShort } from './_lib/options.js';

export default {
  title: 'Components/FormComboboxSelect',
  tags: ['autodocs'],
  decorators: [listboxDecorator],
  render: args => FormComboboxSelect(args),
  argTypes: {
    theme: {
      options: ['default', 'glass'],
      control: { type: 'radio' }
    },
    labelledby: String,
    lang: {
      options: Object.keys(availableLanguages),
      control: { type: 'select', labels: availableLanguages }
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
  decorators: [externalLabelDecorator],
  args: {
    ...defaultProps,
    label: null,
    labelledby: 'id-label-external'
  },
  parameters: {
    ...defaultParams
  }
};
