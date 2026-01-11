import { FormInputText } from '@arr2019/webcomponents-form-input-text';
import { defaultDecorator, externalLabelDecorator } from '../js/decorators.js';

export default {
  title: 'WebComponents/FormInputText',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => FormInputText(args),
  argTypes: {
    type: {
      options: ['text', 'password'],
      control: { type: 'radio' }
    },
    theme: {
      options: ['default', 'glass'],
      control: { type: 'radio' }
    },
    labelledby: String,
    name: String,
    label: String,
    id: String,
    icon: String,
    isRequired: Boolean,
    isDisabled: Boolean,
    validateMessage: String,
    validateFn: Function
  }
};

const defaultProps = {
  type: 'text',
  name: 'default',
  label: 'Label text',
  icon: '',
  id: '',
  labelledby: null,
  inputValue: '',
  isRequired: true,
  isDisabled: false,
  validateMessage: 'Field mandatory',
  theme: 'default',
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

export const Email = {
  args: {
    ...defaultProps,
    icon: 'login',
    name: 'email',
    id: 'input-email',
    type: 'email'
  },
  parameters: {
    ...defaultParams
  }
};

export const Password = {
  args: {
    ...defaultProps,
    icon: 'password',
    name: 'password',
    id: 'input-password',
    type: 'password'
  },
  parameters: {
    ...defaultParams
  }
};

export const PasswordDark = {
  args: {
    ...defaultProps,
    icon: 'password',
    name: 'password-dark',
    id: 'input-password-dark',
    type: 'password'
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

export const LanguageTh = {
  args: {
    ...defaultProps,
    validateMessage: null,
    lang: 'th'
  },
  parameters: {
    ...defaultParams
  }
};

export const LanguageEs = {
  args: {
    ...defaultProps,
    type: 'password',
    validateMessage: null,
    lang: 'es'
  },
  parameters: {
    ...defaultParams
  }
};
