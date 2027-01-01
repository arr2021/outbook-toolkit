import { html } from 'lit';
import { PageBlock } from '../page-block.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { news } from '@outbook/icons';
import {
  ALLOWED_HEADING_LEVELS,
  DEFAULT_HEADING_LEVEL,
  TITLE_SIZE_LIST,
  DEFAULT_TITLE_SIZE
} from '../_lib/constants.js';

export default {
  component: 'outbook-page-block',
  title: 'Components/PageBlock',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => PageBlock(args),
  argTypes: {
    title: String,
    subtitle: String,
    headingLevel: {
      options: ALLOWED_HEADING_LEVELS,
      control: {
        type: 'select'
      }
    },
    hasAccent: Boolean,
    link: Object,
    content: Function,
    headerSlot: Function,
    eventLinkFn: Function,
    titleSize: {
      options: TITLE_SIZE_LIST,
      control: {
        type: 'select'
      }
    }
  }
};

const defaultProps = {
  title: 'Block title',
  subtitle: 'Block subtitle text goes here',
  headingLevel: DEFAULT_HEADING_LEVEL,
  content: () => html`Empty message content`,
  titleSize: DEFAULT_TITLE_SIZE,
  link: {
    text: 'Link text',
    icon: 'news',
    icons: { news },
    isButton: false,
    eventFn: () => {
      alert('Link clicked');
    }
  },
  hasAccent: false,
  isHero: false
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

export const WithheaderSlot = {
  args: {
    ...defaultProps,
    link: { ...defaultProps.link, text: '' },
    headerSlot: () =>
      html`<button
        type="button"
        data-test-id="page-block-header-action"
        @click=${() => alert('Header action clicked')}
      >
        Header action
      </button>`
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
    ...defaultProps,
    hasAccent: true,
    isHero: true
  },
  parameters: {
    ...defaultParams
  }
};
export const AccentDark = {
  args: {
    ...defaultProps,
    hasAccent: true,
    isHero: true
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
