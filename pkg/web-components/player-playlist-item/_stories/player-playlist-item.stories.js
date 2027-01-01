import { html } from 'lit';
import { PlayerPlaylistItem } from '../player-playlist-item.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { SIZES } from '../_lib/constants.js';

export default {
  component: 'outbook-player-playlist-item',
  title: 'Components/PlayerPlaylistItem',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => PlayerPlaylistItem(args),
  argTypes: {
    size: {
      options: SIZES,
      control: { type: 'select' }
    },
    playState: {
      options: ['playing', 'paused', 'stopped'],
      control: { type: 'select' }
    },
    indicators: Array,
    isCurrent: Boolean,
    showArtwork: Boolean,
    showTrackNumber: Boolean,
    showFileExtension: Boolean,
    artwork: String,
    trackNumber: String,
    trackIndex: Number,
    title: String,
    artist: String,
    album: String,
    duration: Number,
    format: String
  }
};

const defaultProps = {
  size: 'M',
  artwork: '/artwork/[size]/[density]/01_Starlight_Keycode.jpg',
  trackIndex: 2,
  title: 'Starlight Keycode',
  artist: 'C Developer',
  album: 'Electric Ambient',
  duration: 223,
  format: 'mp3',
  playState: 'stopped',
  isCurrent: false,
  showArtwork: true,
  showTrackNumber: true,
  showFileExtension: true,
  indicators: []
};

const defaultParams = {
  isDark: false,
  accent: 'default'
};

export const Default = {
  args: { ...defaultProps },
  parameters: { ...defaultParams }
};

export const Indicators = {
  args: {
    ...defaultProps,
    indicators: ['favorite', 'lyrics', 'chapters', 'explicit']
  },
  parameters: { ...defaultParams }
};

export const SizeM = {
  args: { ...defaultProps, size: 'M' },
  parameters: { ...defaultParams }
};

export const SizeL = {
  args: {
    ...defaultProps,
    size: 'L',
    indicators: ['favorite', 'lyrics']
  },
  parameters: { ...defaultParams }
};

export const SizeXL = {
  args: {
    ...defaultProps,
    size: 'XL',
    indicators: ['favorite', 'lyrics']
  },
  parameters: { ...defaultParams }
};

export const Current = {
  args: { ...defaultProps, isCurrent: true },
  parameters: { ...defaultParams }
};

export const Playing = {
  args: { ...defaultProps, isCurrent: true, playState: 'playing' },
  parameters: { ...defaultParams }
};

export const Paused = {
  args: { ...defaultProps, isCurrent: true, playState: 'paused' },
  parameters: { ...defaultParams }
};

export const PlayingNotCurrent = {
  args: { ...defaultProps, playState: 'playing', isCurrent: false },
  parameters: { ...defaultParams }
};

export const WithoutArtwork = {
  args: { ...defaultProps, showArtwork: false },
  parameters: { ...defaultParams }
};

export const WithoutTrackNumber = {
  args: { ...defaultProps, showTrackNumber: false },
  parameters: { ...defaultParams }
};

export const WithoutFileExtension = {
  args: { ...defaultProps, showFileExtension: false },
  parameters: { ...defaultParams }
};

export const CustomTrackNumber = {
  args: { ...defaultProps, trackNumber: 'A1' },
  parameters: { ...defaultParams }
};

export const NoMetadata = {
  args: {
    ...defaultProps,
    artwork: '',
    title: '',
    artist: '',
    album: '',
    duration: 0,
    format: ''
  },
  parameters: { ...defaultParams }
};

export const LongText = {
  args: {
    ...defaultProps,
    title:
      'Harbor Of Glass Part 1 (Extended Ambient Mix with Long Subtitle Text)',
    artist: 'A JS Developer featuring Several Guest Performers',
    album: 'Ambient Songs – Deluxe Edition Remastered Collection'
  },
  parameters: { ...defaultParams }
};

export const Dark = {
  args: { ...defaultProps, isCurrent: true, playState: 'playing' },
  parameters: { ...defaultParams, isDark: true }
};

export const DarkStopped = {
  args: { ...defaultProps },
  parameters: { ...defaultParams, isDark: true }
};

const chapters = [
  { time_base: '1/1000', start: 0, end: 90000, tags: { title: 'Intro' } },
  { time_base: '1/1000', start: 90000, end: 200000, tags: { title: 'Verse' } },
  { time_base: '1/1000', start: 200000, end: 223000, tags: { title: 'Outro' } }
];

export const ChaptersAndExpandable = {
  args: {
    ...defaultProps,
    isCurrent: true,
    playState: 'playing',
    indicators: ['chapters'],
    chapters,
    currentTime: 120,
    expanded: true,
    content: html`<button>Favorite</button> <button>Share</button>`
  },
  parameters: { ...defaultParams }
};
