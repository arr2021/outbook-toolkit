import { InputText } from './input-text.js';
import {
  defaultDecorator,
  externalLabelDecorator
} from '../../src/stories/js/decorators.js';

export default {
  title: 'WebComponents/InputText',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => InputText(args),
  args: {
    type: {
      type: String,
      options: ['text', 'password'],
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
  validateFn: () => isValid => isValid
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const InputDefault = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const InputDark = {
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

export const InputEmail = {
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

export const InputPassword = {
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

export const InputPasswordDark = {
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

export const InputLanguageTh = {
  args: {
    ...defaultProps,
    validateMessage: null,
    lang: 'th'
  },
  parameters: {
    ...defaultParams
  }
};

export const InputLanguageEs = {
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
