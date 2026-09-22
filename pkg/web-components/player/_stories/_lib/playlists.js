const song1 = {
  title: 'Flying Starligth',
  artist: 'Rust Developer',
  album: 'Electric Ambient',
  format: 'mp3',
  duration: 314,
  cover: {
    path: '/media/img/',
    extension: 'png',
    name: '02_Flying_Starligth'
  },
  artwork: {
    src1x: '/artwork/256/02_Flying_Starligth.jpg',
    src2x: '/artwork/512/02_Flying_Starligth.jpg'
  },
  file: '/media/audio/02_Flying_Starligth.mp3'
};

const song2 = {
  title: 'Harbor Of Glass Part 1',
  artist: 'A JS Developer',
  album: 'Ambient Songs',
  format: 'mp3',
  duration: 212,
  cover: {
    path: '/media/img/',
    extension: 'png',
    name: '01_Harbor_Of_Glass_Part_1'
  },
  artwork: {
    src1x: '/artwork/256/01_Harbor_Of_Glass_Part_1.jpg',
    src2x: '/artwork/512/01_Harbor_Of_Glass_Part_1.jpg'
  },
  file: '/media/audio/01_Harbor_Of_Glass_Part_1.mp3'
};

const song3 = {
  title: 'Starlight Keycode',
  artist: 'C Developer',
  album: 'Electric Ambient',
  format: 'mp3',
  duration: 223,
  cover: {
    path: '/media/img/',
    extension: 'jpg',
    name: '01_Starlight_Keycode'
  },
  artwork: {
    src1x: '/artwork/256/01_Starlight_Keycode.jpg',
    src2x: '/artwork/512/01_Starlight_Keycode.jpg'
  },
  file: '/media/audio/01_Starlight_Keycode.mp3'
};

const song4 = {
  title: 'Harbor Of Glass Part 2',
  artist: 'A JS Developer',
  album: 'Ambient Songs',
  format: 'mp3',
  duration: 259,
  cover: {
    path: '/media/img/',
    extension: 'png',
    name: '01_Harbor_Of_Glass_Part_2'
  },
  artwork: {
    src1x: '/artwork/256/01_Harbor_Of_Glass_Part_2.jpg',
    src2x: '/artwork/512/01_Harbor_Of_Glass_Part_2.jpg'
  },
  file: '/media/audio/01_Harbor_Of_Glass_Part_2.mp3'
};

export const defaultPlaylist = [song1, song2, song3, song4];
export const longPlaylist = [
  song1,
  song2,
  song3,
  song4,
  song1,
  song2,
  song3,
  song4
];
