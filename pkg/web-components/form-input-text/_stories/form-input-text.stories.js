import { FormInputText } from '../form-input-text.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { ICON_LIST } from '../../../../src/stories/js/icon-list.js';
import { LOCALES, LIST_LOCALES } from '@outbook/i18n';

export default {
  title: 'Components/FormInputText',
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
    autocomplete: String,
    lang: {
      options: LIST_LOCALES,
      control: { type: 'select', labels: LOCALES }
    },
    name: String,
    label: String,
    description: String,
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
  type: 'text',
  name: 'default',
  label: 'Label text',
  description: 'This is a description',
  icon: '',
  icons: {},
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

export const NoDescription = {
  args: {
    ...defaultProps,
    description: null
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

export const Email = {
  args: {
    ...defaultProps,
    icon: 'login',
    icons: ICON_LIST,
    name: 'email',
    id: 'input-email',
    type: 'email',
    autocomplete: 'username'
  },
  parameters: {
    ...defaultParams
  }
};

export const Password = {
  args: {
    ...defaultProps,
    icon: 'password',
    icons: ICON_LIST,
    name: 'password',
    id: 'input-password',
    type: 'password',
    autocomplete: 'current-password'
  },
  parameters: {
    ...defaultParams
  }
};

export const PasswordDark = {
  args: {
    ...defaultProps,
    icon: 'password',
    icons: ICON_LIST,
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
