export class PlayerController extends EventTarget {
  constructor() {
    super();

    this.audio = new Audio();

    this._state = {
      playlist: [],
      index: -1,
      playing: false,
      expanded: false,
      currentTime: 0,
      duration: 0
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
      this.next();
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
    const index = playlist.length ? 0 : -1;

    this._patch({
      playlist,
      index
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
  }

  togglePlay() {
    if (this.audio.paused) {
      this.play();
    } else {
      this.pause();
    }
  }

  previous() {
    if (!this._state.playlist.length) {
      return;
    }

    this.select(Math.max(0, this._state.index - 1));
  }

  next() {
    if (!this._state.playlist.length) {
      return;
    }

    const index = this._state.index + 1;

    if (index >= this._state.playlist.length) {
      this.pause();
      return;
    }

    this.select(index);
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

  _loadCurrent() {
    const current = this.current;
    const source = current?.src ?? current?.file;

    if (!source) {
      this.audio.removeAttribute('src');
      this.audio.load();
      return;
    }

    this.audio.src = source;
    this.audio.load();
  }

  _patch(patch) {
    this._state = {
      ...this._state,
      ...patch
    };

    this.dispatchEvent(new Event('change'));
  }
}
