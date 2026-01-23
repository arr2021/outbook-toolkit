import { FormInputSwitch } from '../../../pkg/form-input-switch/form-input-switch.js';
import { defaultDecorator } from '../js/decorators.js';

export default {
  title: 'WebComponents/FormInputSwitch',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => FormInputSwitch(args),
  args: {
    name: String,
    value: String,
    label: String,
    icon: String,
    inputId: String,
    isChecked: Boolean,
    isDisabled: Boolean
  }
};

const defaultProps = {
  name: 'switch-default',
  value: '1',
  label: 'Example switch',
  icon: 'done',
  inputId: 'switch-default-id',
  isChecked: false,
  isDisabled: false
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const SwitchDefault = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const SwitchDark = {
  args: {
    ...defaultProps,
    name: 'switch-dark',
    inputId: 'switch-dark-id'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const SwitchDisabled = {
  args: {
    ...defaultProps,
    name: 'switch-disabled',
    inputId: 'switch-disabled-id',
    isDisabled: true
  },
  parameters: {
    ...defaultParams
  }
};

export const SwitchDisabledDark = {
  args: {
    ...defaultProps,
    name: 'switch-disabled-dark',
    inputId: 'switch-disabled-dark-id',
    isDisabled: true
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const SwitchChecked = {
  args: {
    ...defaultProps,
    name: 'switch-checked',
    inputId: 'switch-checked-id',
    isChecked: true
  },
  parameters: {
    ...defaultParams
  }
};

export const SwitchCheckedDark = {
  args: {
    ...defaultProps,
    name: 'switch-checked-dark',
    inputId: 'switch-checked-dark-id',
    icon: 'done',
    isChecked: true
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const SwitchEvent = {
  args: {
    ...defaultProps,
    eventFn: ({ detail }) => {
      alert(
        `switch interaction -> ${detail.originalEvent.type} -> ${detail.originalEvent.currentTarget.checked}!`
      );
    }
  },
  parameters: {
    ...defaultParams
  }
};
