import { html } from 'lit';
import { FormComboboxSelect } from '../form-combobox-select.js';
import {
  listboxDecorator,
  externalLabelDecorator
} from '../../../../src/stories/js/decorators.js';
import { availableLanguages } from '../../../../config/available_translations.js';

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

const optionsDefault = [
  { text: 'Afghanistan', value: 'AF' },
  { text: 'Albania', value: 'AL' },
  { text: 'Algeria', value: 'DZ' },
  { text: 'Argentina', value: 'AR' },
  { text: 'Australia', value: 'AU' },
  { text: 'Austria', value: 'AT' },
  { text: 'Belgium', value: 'BE' },
  { text: 'Brazil', value: 'BR' },
  { text: 'Canada', value: 'CA' },
  { text: 'Chile', value: 'CL' },
  { text: 'China', value: 'CN' },
  { text: 'Denmark', value: 'DK' },
  { text: 'Egypt', value: 'EG' },
  { text: 'Finland', value: 'FI' },
  { text: 'France', value: 'FR' },
  { text: 'Germany', value: 'DE' },
  { text: 'Greece', value: 'GR' },
  { text: 'India', value: 'IN' },
  { text: 'Indonesia', value: 'ID' },
  { text: 'Ireland', value: 'IE' },
  { text: 'Italy', value: 'IT' },
  { text: 'Japan', value: 'JP' },
  { text: 'Kenya', value: 'KE' },
  { text: 'Mexico', value: 'MX' },
  { text: 'Netherlands', value: 'NL' },
  { text: 'New Zealand', value: 'NZ' },
  { text: 'Norway', value: 'NO' },
  { text: 'Portugal', value: 'PT' },
  { text: 'Singapore', value: 'SG' },
  { text: 'South Africa', value: 'ZA' },
  { text: 'South Korea', value: 'KR' },
  { text: 'Spain', value: 'ES' },
  { text: 'Sweden', value: 'SE' },
  { text: 'Switzerland', value: 'CH' },
  { text: 'Thailand', value: 'TH' },
  { text: 'Turkey', value: 'TR' },
  { text: 'United Kingdom', value: 'GB' },
  { text: 'United States', value: 'US' },
  { text: 'Vietnam', value: 'VN' }
].map(item => {
  return {
    content: html`${item.text}`,
    value: item.value,
    selected: false
  };
});

const optionsShort = [
  { content: html`Option 1`, value: 1 },
  { content: html`Option 2`, value: 2, selected: true }
];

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
