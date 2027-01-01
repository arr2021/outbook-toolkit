import { TypeLink } from '../type-link.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { ICON_LIST } from '../../../../src/stories/js/icon-list.js';

export default {
  component: 'outbook-type-link',
  title: 'Components/TypeLink',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => TypeLink(args),
  argTypes: {
    text: { control: 'text', description: 'Visible link text' },
    label: { control: 'text', description: 'Accessible label (aria-label)' },
    url: { control: 'text', description: 'Destination URL' },
    icon: { control: 'text', description: 'Icon name' },
    target: {
      control: 'select',
      options: [undefined, '_blank', '_self'],
      description: 'Renders a native anchor when set'
    },
    title: { control: 'text', description: 'Title attribute' },
    generated: { control: 'boolean' },
    isButton: { control: 'boolean', description: 'Uses role="button"' },
    isDisabled: { control: 'boolean' },
    extraClasses: { control: 'text' },
    eventFn: { action: 'type-link-interaction' }
  }
};

const defaultProps = {
  text: 'Link text',
  url: '/',
  icons: ICON_LIST
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const Default = {
  args: { ...defaultProps },
  parameters: { ...defaultParams }
};

export const Dark = {
  args: { ...defaultProps },
  parameters: { ...defaultParams, isDark: true }
};

export const WithIcon = {
  args: { ...defaultProps, icon: 'login' },
  parameters: { ...defaultParams }
};

export const External = {
  args: { ...defaultProps, url: 'https://example.com', target: '_blank' },
  parameters: { ...defaultParams }
};

export const AsButton = {
  args: { ...defaultProps, isButton: true },
  parameters: { ...defaultParams }
};

export const Generated = {
  args: { ...defaultProps, generated: true },
  parameters: { ...defaultParams }
};

export const Disabled = {
  args: { ...defaultProps, isDisabled: true },
  parameters: { ...defaultParams }
};
