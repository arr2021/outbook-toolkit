import { OptionMenu } from '../option-menu.js';
import { tallDecorator } from '../../../../src/stories/js/decorators.js';

export default {
  title: 'Components/OptionMenu',
  tags: ['autodocs'],
  decorators: [tallDecorator],
  render: args => OptionMenu(args),
  args: {
    label: String,
    options: Array
  }
};

const buildLanguages = current =>
  [
    { locale: 'en', name: 'English', href: '#' },
    { locale: 'es', name: 'Español', href: '#' },
    { locale: 'vi', name: 'Tiếng Việt', href: '#' }
  ].map(lang => ({ ...lang, isCurrent: lang.locale === current }));

const defaultProps = {
  label: 'Language',
  options: buildLanguages('en')
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const Default = {
  args: { ...defaultProps },
  parameters: { ...defaultParams }
};

export const Theme = {
  args: {
    label: 'Theme',
    options: [
      { value: 'auto', name: 'Automatic', image: '/assets/images/icon-theme-auto.svg', isCurrent: true },
      { value: 'light', name: 'Light', image: '/assets/images/icon-theme-light.svg' },
      { value: 'dark', name: 'Dark', image: '/assets/images/icon-theme-dark.svg' }
    ]
  },
  parameters: { ...defaultParams }
};

export const Dark = {
  args: { ...defaultProps },
  parameters: { ...defaultParams, isDark: true }
};
