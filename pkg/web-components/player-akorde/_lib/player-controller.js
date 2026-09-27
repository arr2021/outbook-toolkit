// player-controller.js

import { shuffle } from '@outbook/shuffle';

export class PlayerController extends EventTarget {
  constructor() {
    super();

    this.audio = new Audio();
    this._originalPlaylist = [];

    this._state = {
      playlist: [],
      index: -1,
      playing: false,
      expanded: false,
      currentTime: 0,
      duration: 0,
      shuffle: false,
      repeatMode: 'off'
    };

    this.audio.addEventListener('play', () => {
      this._patch({ playing: true });
    });

    this.audio.addEventListener('pause', () => {
      this._patch({ playing: false });
    });

    this.audio.addEventListener('timeupdate', () => {
      this._patch({ currentTime: this.audio.currentTime });
    });

    this.audio.addEventListener('durationchange', () => {
      this._patch({
        duration: Number.isFinite(this.audio.duration) ? this.audio.duration : 0
      });
    });

    this.audio.addEventListener('ended', () => {
      this._handleEnded();
    });
  }

  get state() {
    return this._state;
  }

  get current() {
    return this._state.playlist[this._state.index] ?? null;
  }

  subscribe(callback) {
    this.addEventListener('change', callback);
    return () => this.removeEventListener('change', callback);
  }

  setPlaylist(playlist) {
    this._originalPlaylist = [...playlist];
    const index = -1;

    this._patch({
      playlist: [...playlist],
      index,
      currentTime: 0,
      duration: 0,
      playing: false
    });

    this._loadCurrent();
  }

  select(index, { autoplay = true } = {}) {
    if (index < 0 || index >= this._state.playlist.length) {
      return;
    }

    this._patch({ index });
    this._loadCurrent();

    if (autoplay) {
      this.play();
    }
  }

  async play() {
    if (!this.current) {
      return;
    }

    try {
      await this.audio.play();
    } catch (error) {
      console.error('Playback failed', error);
    }
  }

  pause() {
    this.audio.pause();
    this._patch({ playing: false, currentTime: this.audio.currentTime });
  }

  stop() {
    this._clearSelection();
  }

  togglePlay() {
    if (this.audio.paused) {
      this.play();
    } else {
      this.pause();
    }
  }

  toggleShuffle() {
    if (!this._originalPlaylist.length) {
      return;
    }

    const current = this.current;
    const wasPlaying = this._state.playing;

    if (!this._state.shuffle) {
      const shuffledPlaylist = current
        ? [
            current,
            ...shuffle(this._originalPlaylist.filter(item => item !== current))
          ]
        : shuffle(this._originalPlaylist);

      this._patch({
        playlist: shuffledPlaylist,
        index: current ? 0 : 0,
        shuffle: true
      });

      if (wasPlaying) {
        this.audio.play();
      }
      return;
    }

    const originalIndex = current
      ? this._originalPlaylist.findIndex(item => item === current)
      : 0;

    this._patch({
      playlist: [...this._originalPlaylist],
      index: originalIndex >= 0 ? originalIndex : 0,
      shuffle: false
    });

    if (wasPlaying) {
      this.audio.play();
    }
  }

  repeatModel() {
    return {
      off: {
        id: 'off',
        next: 'repeatOne'
      },
      repeatOne: {
        id: 'repeatOne',
        next: 'repeatAll'
      },
      repeatAll: {
        id: 'repeatAll',
        next: 'off'
      }
    };
  }

  setRepeatMode(mode) {
    if (
      mode !== 'off' &&
      mode !== 'repeatOne' &&
      mode !== 'repeatAll'
    ) {
      return;
    }

    this._patch({ repeatMode: mode });
  }

  handleRepeat() {
    const nextMode = this.repeatModel()[this._state.repeatMode]?.next ?? 'off';
    this.setRepeatMode(nextMode);
  }

  toggleRepeatOne() {
    const nextMode =
      this._state.repeatMode === 'repeatOne' ? 'off' : 'repeatOne';
    this.setRepeatMode(nextMode);
  }

  toggleRepeatAll() {
    const nextMode =
      this._state.repeatMode === 'repeatAll' ? 'off' : 'repeatAll';
    this.setRepeatMode(nextMode);
  }

  previous() {
    if (!this._state.playlist.length) {
      return;
    }

    if (this._state.shuffle) {
      const index = this._getRandomIndex();
      if (index !== null) {
        this.select(index);
      }
      return;
    }

    const previousIndex =
      this._state.index <= 0
        ? this._state.playlist.length - 1
        : this._state.index - 1;
    this.select(previousIndex);
  }

  next() {
    if (!this._state.playlist.length) {
      return;
    }

    if (this._state.shuffle) {
      const index = this._getRandomIndex();
      if (index !== null) {
        this.select(index);
      }
      return;
    }

    const lastIndex = this._state.playlist.length - 1;

    if (this._state.index >= lastIndex) {
      if (this._state.repeatMode === 'repeatAll') {
        this.select(0);
      } else {
        this.pause();
      }
      return;
    }

    this.select(this._state.index + 1);
  }

  seek(value) {
    this.audio.currentTime = Number(value);
  }

  toggleExpanded() {
    this._patch({ expanded: !this._state.expanded });
  }

  closePanel() {
    this._patch({ expanded: false });
  }

  _getRandomIndex(excludeIndex = this._state.index) {
    if (!this._state.playlist.length) {
      return null;
    }

    if (this._state.playlist.length === 1) {
      return 0;
    }

    let nextIndex = excludeIndex;
    while (nextIndex === excludeIndex) {
      nextIndex = Math.floor(Math.random() * this._state.playlist.length);
    }

    return nextIndex;
  }

  _handleEnded() {
    if (this._state.repeatMode === 'repeatOne') {
      this.audio.currentTime = 0;
      this.play();
      return;
    }

    if (this._state.shuffle) {
      const index = this._getRandomIndex();
      if (index !== null) {
        this.select(index);
      }
      return;
    }

    const lastIndex = this._state.playlist.length - 1;

    if (this._state.index >= lastIndex) {
      if (this._state.repeatMode === 'repeatAll') {
        this.select(0);
      } else {
        this._clearSelection();
      }
      return;
    }

    this.next();
  }

  _clearSelection() {
    this.audio.pause();
    this.audio.currentTime = 0;
    this.audio.removeAttribute('src');
    this.audio.load();
    this._patch({
      index: -1,
      currentTime: 0,
      duration: 0,
      playing: false
    });
  }

  _loadCurrent() {
    const current = this.current;
    const source = current?.src ?? current?.file;

    if (!source) {
      this.audio.removeAttribute('src');
      this.audio.load();
      this._patch({ currentTime: 0, duration: 0 });
      return;
    }

    this.audio.src = source;
    this.audio.currentTime = 0;
    this.audio.load();
    this._patch({ currentTime: 0, duration: 0 });
  }

  _patch(patch) {
    this._state = {
      ...this._state,
      ...patch
    };

    this.dispatchEvent(new Event('change'));
  }
}
