import { FormInputSwitch } from '../form-input-switch.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';

export default {
  title: 'Components/FormInputSwitch',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => FormInputSwitch(args),
  args: {
    name: String,
    value: String,
    label: String,
    inputId: String,
    isChecked: Boolean,
    isDisabled: Boolean
  }
};

const defaultProps = {
  name: 'switch-default',
  value: '1',
  label: 'Example switch',
  inputId: 'switch-default-id',
  isChecked: false,
  isDisabled: false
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
    name: 'switch-dark',
    inputId: 'switch-dark-id'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const Disabled = {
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

export const DisabledDark = {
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

export const Checked = {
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

export const CheckedDark = {
  args: {
    ...defaultProps,
    name: 'switch-checked-dark',
    inputId: 'switch-checked-dark-id',
    isChecked: true
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const Event = {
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

export const AccentColor = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};
