import { html } from 'lit';
import { ButtonDefault } from '../button-default.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { ICON_LIST } from '../../../../src/stories/js/icon-list.js';
import { LIST_ROLES, DEFAULT_ROLE } from '../_lib/constants.js';

export default {
  component: 'outbook-button-default',
  title: 'Components/ButtonDefault',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => ButtonDefault(args),
  argTypes: {
    text: String,
    role: {
      control: 'select',
      options: LIST_ROLES
    },
    isDisabled: Boolean,
    icon: String,
    truncateText: Boolean,
    eventFn: Function
  }
};

const defaultProps = {
  text: 'Button text',
  isDisabled: false,
  icon: 'login',
  icons: ICON_LIST,
  size: 'default',
  role: DEFAULT_ROLE,
  eventFn: ({ detail }) => {
    alert(`button interaction -> ${detail.originalEvent.type}!`);
  }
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

export const RoleLink = {
  args: {
    ...defaultProps,
    role: 'link'
  },
  parameters: {
    ...defaultParams
  }
};

export const NoIcon = {
  args: {
    ...defaultProps,
    icon: null
  },
  parameters: {
    ...defaultParams
  }
};

export const OnlyIcon = {
  args: {
    ...defaultProps,
    text: null,
    icon: 'search',
    label: 'Button label'
  },
  parameters: {
    ...defaultParams
  }
};

export const Compact = {
  args: {
    ...defaultProps,
    size: 'compact'
  },
  parameters: {
    ...defaultParams
  }
};

export const CompactNoIcon = {
  args: {
    ...defaultProps,
    icon: null,
    size: 'compact'
  },
  parameters: {
    ...defaultParams
  }
};

export const CompactOnlyIcon = {
  args: {
    ...defaultProps,
    text: null,
    icon: 'search',
    label: 'Button label',
    size: 'compact'
  },
  parameters: {
    ...defaultParams
  }
};

export const TruncateText = {
  render: args => html`<div style="width: 180px">${ButtonDefault(args)}</div>`,
  args: {
    ...defaultProps,
    text: 'This button text is intentionally too long to fit',
    truncateText: true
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

export const Dark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const Accent = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};
