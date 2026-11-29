import { clamp, formatTime, safeURL, element as el, parseThumbnails } from './utils.js';
import { icon } from './icons.js';
const defaults = {
  src: '',
  name: '',
  theme: 'dark',
  language: 'en',
  controls: true,
  volume: 1,
  playbackRate: 1,
  seekStep: 5,
  frameRate: 30,
  autoHide: 2500,
  playbackRates: [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 3, 4],
};

const messages = {
  en: {
    player: 'Video player', playVideo: 'Play video', buffering: 'Buffering',
    retry: 'Retry playback', seek: 'Seek', play: 'Play', pause: 'Pause',
    mute: 'Mute', unmute: 'Unmute', volume: 'Volume', back: 'Back 10 seconds',
    settings: 'Settings', speed: 'Playback speed', quality: 'Quality',
    subtitles: 'Subtitles', audio: 'Audio track', chapter: 'Chapter',
    interval: 'Seek interval', seconds: 'seconds', repeat: 'Repeat video',
    restart: 'Restart video', toggleSubtitles: 'Toggle subtitles',
    pip: 'Picture in picture', fullscreen: 'Fullscreen', theater: 'Theater mode',
    off: 'Off', complete: 'Playback complete',
    failed: 'This video could not be played. Check the source or try again.',
    hlsUnavailable: 'HLS is unavailable. Supply hls.js through the hls option.',
    hlsFailed: 'HLS playback failed'
  },
  ru: {
    player: 'Видеоплеер', playVideo: 'Воспроизвести видео', buffering: 'Загрузка',
    retry: 'Повторить попытку', seek: 'Перемотка', play: 'Воспроизвести',
    pause: 'Пауза', mute: 'Выключить звук', unmute: 'Включить звук',
    volume: 'Громкость', back: 'Назад на 10 секунд',
    settings: 'Настройки', speed: 'Скорость воспроизведения', quality: 'Качество',
    subtitles: 'Субтитры', audio: 'Аудиодорожка', chapter: 'Глава',
    interval: 'Шаг перемотки', seconds: 'секунд', repeat: 'Повторять видео',
    restart: 'Начать сначала', toggleSubtitles: 'Переключить субтитры',
    pip: 'Картинка в картинке', fullscreen: 'Полный экран', theater: 'Режим кинотеатра',
    off: 'Выключено', complete: 'Воспроизведение завершено',
    failed: 'Не удалось воспроизвести видео. Проверьте источник или попробуйте ещё раз.',
    hlsUnavailable: 'HLS недоступен. Передайте hls.js через параметр hls.',
    hlsFailed: 'Ошибка воспроизведения HLS'
  }
};
/** Independent HTML5 player. Importing this module never accesses the DOM. */
export default class NanoPlayer {
  constructor(target, options = {}) {
    this.container = typeof target === 'string' ? document.querySelector(target) : target;
    if (!this.container) throw new Error('NanoPlayer: container not found');
    this.options = { ...defaults, ...options };
    this.options.language = this.options.language === 'ru' ? 'ru' : 'en';
    this.listeners = [];
    this.events = new Map();
    this.plugins = new Map();
    this.sourceId = 0;
    this.playlistIndex = 0;
    this.wrapper = el('div', 'nano-player');
    this.wrapper.tabIndex = 0;
    this.wrapper.setAttribute('role', 'region');
    this.wrapper.setAttribute('aria-label', options.name || this.t('player'));
    this.wrapper.lang = this.options.language;
    this.video = el('video');
    this.video.playsInline = true;
    this.video.preload = 'metadata';
    this.wrapper.append(this.video);
    this.container.append(this.wrapper);
    this.buildUI();
    this.bindEvents();
    try {
      this.updateOptions(this.options);
      (options.plugins || []).forEach((p) => this.use(p));
    } catch (error) {
      this.destroy();
      throw error;
    }
  }
  t(key) { return messages[this.options.language]?.[key] || messages.en[key] || key; }
  setLanguage(language) {
    const next = language === 'ru' ? 'ru' : 'en';
    if (this.options.language === next && this.languageInitialized) return;
    this.options.language = next;
    this.languageInitialized = true;
    this.wrapper.lang = next;
    this.wrapper.setAttribute('aria-label', this.options.name || this.t('player'));
    const controls = [
      [this.bigPlay, 'playVideo'], [this.settingsBtn, 'settings'],
      [this.captionBtn, 'toggleSubtitles'], [this.pipBtn, 'pip'],
      [this.fullscreenBtn, 'fullscreen']
    ];
    for (const [button, key] of controls) {
      button.title = this.t(key);
      button.setAttribute('aria-label', this.t(key));
    }
    const back = this.playBtn.nextElementSibling;
    if (back) { back.title = this.t('back'); back.setAttribute('aria-label', this.t('back')); }
    const theater = this.settingsBtn.nextElementSibling;
    if (theater) { theater.title = this.t('theater'); theater.setAttribute('aria-label', this.t('theater')); }
    const retry = this.errorBox.querySelector('button');
    if (retry) { retry.title = this.t('retry'); retry.setAttribute('aria-label', this.t('retry')); }
    const restart = this.settings.querySelector('button');
    if (restart) { restart.title = this.t('restart'); restart.setAttribute('aria-label', this.t('restart')); }
    this.spinner.setAttribute('aria-label', this.t('buffering'));
    this.progress.setAttribute('aria-label', this.t('seek'));
    this.volumeSlider.setAttribute('aria-label', this.t('volume'));
    this.playBtn.title = this.t(this.video.paused ? 'play' : 'pause');
    this.playBtn.setAttribute('aria-label', this.playBtn.title);
    this.muteBtn.title = this.t(this.video.muted ? 'unmute' : 'mute');
    this.muteBtn.setAttribute('aria-label', this.muteBtn.title);
    const keys = ['speed','quality','subtitles','audio','chapter','interval'];
    this.settings.querySelectorAll('label').forEach((label, index) => {
      if (index < keys.length) {
        const control = label.querySelector('select');
        if (control) {
          label.firstChild.textContent = this.t(keys[index]);
          control.setAttribute('aria-label', this.t(keys[index]));
        }
      } else if (label.contains(this.loopInput)) {
        label.firstChild.textContent = this.t('repeat');
      }
    });
    const skip = this.skipSelect.value;
    this.fillSelect(this.skipSelect, [5, 10, 30].map(v => [v, `${v} ${this.t('seconds')}`]));
    this.skipSelect.value = skip;
    for (const option of this.captionSelect.options) {
      if (option.value === '-1') option.textContent = this.t('off');
    }
  }
  listen(target, event, fn, opts) {
    target.addEventListener(event, fn, opts);
    this.listeners.push(() => target.removeEventListener(event, fn, opts));
  }
  button(label, glyph, action) {
    const button = el('button', 'nano-icon');
    button.type = 'button';
    button.title = label;
    button.dataset.nanoLabel = label;
    button.setAttribute('aria-label', label);
    button.append(icon(glyph));
    this.listen(button, 'click', () => {
      Promise.resolve()
        .then(action)
        .catch((error) => this.showError(error));
    });
    return button;
  }
  buildUI() {
    this.title = el('div', 'nano-title');
    this.bigPlay = this.button(this.t('playVideo'), 'play', () => this.play());
    this.bigPlay.classList.add('nano-big-play');
    this.spinner = el('div', 'nano-spinner');
    this.spinner.setAttribute('aria-label', this.t('buffering'));
    this.feedback = el('div', 'nano-feedback');
    this.feedback.setAttribute('aria-live', 'polite');
    this.errorBox = el('div', 'nano-error');
    this.errorBox.hidden = true;
    this.errorBox.setAttribute('role', 'alert');
    this.errorText = el('p');
    this.errorBox.append(
      this.errorText,
      this.button(this.t('retry'), 'restart', () => this.retry()),
    );
    this.controls = el('div', 'nano-controls');
    this.timeline = el('div', 'nano-timeline');
    this.buffered = el('div', 'nano-buffered');
    this.markers = el('div', 'nano-chapters');
    this.progress = el('input', 'nano-progress');
    Object.assign(this.progress, { type: 'range', min: '0', max: '1000', step: '1', value: '0' });
    this.progress.setAttribute('aria-label', this.t('seek'));
    this.preview = el('div', 'nano-preview');
    this.preview.hidden = true;
    this.previewImage = el('div', 'nano-preview-image');
    this.previewTime = el('span');
    this.preview.append(this.previewImage, this.previewTime);
    this.timeline.append(this.buffered, this.markers, this.progress, this.preview);
    const row = el('div', 'nano-row');
    const left = el('div', 'nano-left');
    const right = el('div', 'nano-right');
    this.playBtn = this.button(this.t('play'), 'play', () => this.togglePlay());
    this.muteBtn = this.button(this.t('mute'), 'volume', () => this.toggleMute());
    this.volumeSlider = el('input', 'nano-volume');
    Object.assign(this.volumeSlider, { type: 'range', min: '0', max: '1', step: '.01' });
    this.volumeSlider.setAttribute('aria-label', this.t('volume'));
    this.timeDisplay = el('span', 'nano-time', '0:00 / 0:00');
    left.append(
      this.playBtn,
      this.button(this.t('back'), 'back', () => this.skip(-10)),
      this.muteBtn,
      this.volumeSlider,
      this.timeDisplay,
    );
    this.settingsBtn = this.button(this.t('settings'), 'settings', () => this.toggleSettings());
    this.settingsBtn.setAttribute('aria-expanded', 'false');
    this.settings = el('div', 'nano-settings');
    this.settings.hidden = true;
    this.speedSelect = this.select(this.t('speed'), (rate) => this.setPlaybackRate(rate));
    this.qualitySelect = this.select(this.t('quality'), (value) => this.setQuality(Number(value)));
    this.captionSelect = this.select(this.t('subtitles'), (value) => this.setSubtitle(Number(value)));
    this.audioSelect = this.select(this.t('audio'), (value) => this.setAudioTrack(Number(value)));
    this.chapterSelect = this.select(this.t('chapter'), (value) => this.seek(Number(value)));
    this.skipSelect = this.select(this.t('interval'), (value) => {
      this.options.seekStep = Number(value);
    });
    this.fillSelect(
      this.skipSelect,
      [5, 10, 30].map((v) => [v, `${v} ${this.t('seconds')}`]),
    );
    this.loopInput = el('input');
    this.loopInput.type = 'checkbox';
    const loopLabel = el('label', '', this.t('repeat'));
    loopLabel.append(this.loopInput);
    this.settings.append(loopLabel);
    this.listen(this.loopInput, 'change', () => {
      this.video.loop = this.loopInput.checked;
    });
    this.settings.append(this.button(this.t('restart'), 'restart', () => this.restart()));
    this.captionBtn = this.button(this.t('toggleSubtitles'), 'captions', () => this.toggleSubtitles());
    this.pipBtn = this.button(this.t('pip'), 'pip', () => this.togglePiP());
    this.fullscreenBtn = this.button(this.t('fullscreen'), 'fullscreen', () => this.toggleFullscreen());
    right.append(
      this.captionBtn,
      this.settingsBtn,
      this.button(this.t('theater'), 'theater', () => this.toggleTheater()),
      this.pipBtn,
      this.fullscreenBtn,
    );
    row.append(left, right);
    this.controls.append(this.timeline, row, this.settings);
    this.wrapper.append(
      this.title,
      this.bigPlay,
      this.spinner,
      this.feedback,
      this.errorBox,
      this.controls,
    );
    this.pipBtn.hidden = !document.pictureInPictureEnabled || !this.video.requestPictureInPicture;
    this.fullscreenBtn.hidden =
      !(this.wrapper.requestFullscreen && document.fullscreenEnabled !== false) &&
      !this.video.webkitEnterFullscreen;
  }
  select(label, action) {
    const wrapper = el('label', '', label);
    const select = el('select');
    select.setAttribute('aria-label', label);
    wrapper.append(select);
    this.settings.append(wrapper);
    this.listen(select, 'change', () => {
      try {
        action(select.value);
      } catch (error) {
        this.showError(error);
      }
    });
    return select;
  }
  fillSelect(select, entries) {
    select.replaceChildren(
      ...entries.map(([value, text]) => {
        const option = el('option', '', text);
        option.value = String(value);
        return option;
      }),
    );
  }
  bindEvents() {
    const v = this.video;
    for (const event of [
      'play',
      'pause',
      'ended',
      'timeupdate',
      'volumechange',
      'ratechange',
      'loadedmetadata',
      'durationchange',
      'progress',
      'waiting',
      'playing',
      'canplay',
      'seeking',
      'seeked',
    ]) {
      this.listen(v, event, () => {
        this.wrapper.classList.toggle('is-playing', !v.paused && !v.ended);
        if (['waiting', 'seeking'].includes(event)) this.wrapper.classList.add('is-loading');
        if (['playing', 'canplay', 'seeked', 'pause', 'ended'].includes(event))
          this.wrapper.classList.remove('is-loading');
        this.playBtn.replaceChildren(icon(v.paused ? 'play' : 'pause'));
        this.playBtn.setAttribute('aria-label', v.paused ? this.t('play') : this.t('pause'));
        this.bigPlay.tabIndex = v.paused ? 0 : -1;
        this.bigPlay.setAttribute('aria-hidden', String(!v.paused));
        this.volumeSlider.value = String(v.muted ? 0 : v.volume);
        this.muteBtn.replaceChildren(icon(v.muted || !v.volume ? 'mute' : 'volume'));
        this.muteBtn.setAttribute('aria-label', v.muted ? this.t('unmute') : this.t('mute'));
        this.speedSelect.value = String(v.playbackRate);
        this.updateTime();
        if (event === 'volumechange' && this.options.persistVolume) {
          try {
            localStorage.setItem('nanoplayer-volume', String(v.volume));
          } catch {}
        }
        if (event === 'play') {
          this.wake();
          this.animateProgress();
        }
        if (event === 'playing') {
          this.errorBox.hidden = true;
          this.wrapper.classList.remove('has-error');
        }
        if (event === 'pause' || event === 'ended') cancelAnimationFrame(this.animationFrame);
        if (event === 'loadedmetadata') this.refreshAudio();
        this.emit(
          event,
          event === 'timeupdate'
            ? v.currentTime
            : event === 'volumechange'
              ? v.volume
              : event === 'ratechange'
                ? v.playbackRate
                : undefined,
        );
        if (event === 'ended') {
          this.announce(this.t('complete'));
          if (!v.loop) this.next();
        }
      });
    }
    this.listen(v, 'error', () =>
      this.showError(
        new Error(
          v.error?.message || this.t('failed'),
        ),
      ),
    );
    this.listen(this.progress, 'input', () =>
      this.seek((Number(this.progress.value) / 1000) * (v.duration || 0)),
    );
    this.listen(this.volumeSlider, 'input', () => {
      v.muted = false;
      this.setVolume(this.volumeSlider.value);
    });
    this.listen(this.timeline, 'pointermove', (e) => this.showPreview(e));
    this.listen(this.timeline, 'pointerleave', () => {
      this.preview.hidden = true;
    });
    this.listen(this.wrapper, 'pointermove', () => this.wake());
    this.listen(this.wrapper, 'focusin', () => this.wake());
    this.listen(this.wrapper, 'keydown', (e) => this.handleKey(e));
    this.listen(v, 'click', (e) => {
      if (this.touchUntil > Date.now()) return;
      this.wrapper.focus();
      if (e.detail === 1) {
        clearTimeout(this.clickTimer);
        this.clickTimer = setTimeout(
          () => this.togglePlay().catch((error) => this.showError(error)),
          230,
        );
      }
    });
    this.listen(v, 'dblclick', () => {
      clearTimeout(this.clickTimer);
      this.toggleFullscreen().catch((error) => this.showError(error));
    });
    this.listen(v, 'pointerup', (e) => {
      if (e.pointerType !== 'touch') return;
      this.touchUntil = Date.now() + 500;
      const r = v.getBoundingClientRect();
      const side = e.clientX - r.left < r.width / 2 ? -1 : 1;
      if (this.lastTap && Date.now() - this.lastTap.time < 320 && this.lastTap.side === side) {
        this.skip(side * 10);
        this.lastTap = null;
      } else {
        this.lastTap = { time: Date.now(), side };
        this.wake();
      }
    });
    this.listen(document, 'pointerdown', (e) => {
      if (!this.settings.contains(e.target) && !this.settingsBtn.contains(e.target))
        this.closeSettings();
    });
    this.listen(document, 'fullscreenchange', () =>
      this.wrapper.classList.toggle('nano-fullscreen', document.fullscreenElement === this.wrapper),
    );
  }
  handleKey(e) {
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.target.closest('input,textarea,select,[contenteditable="true"]')
    )
      return;
    if (e.target.closest('button') && [' ', 'Enter'].includes(e.key)) return;
    const actions = {
      ' ': () => this.togglePlay(),
      k: () => this.togglePlay(),
      ArrowLeft: () => this.skip(-this.options.seekStep),
      ArrowRight: () => this.skip(this.options.seekStep),
      ArrowUp: () => this.setVolume(this.video.volume + 0.05),
      ArrowDown: () => this.setVolume(this.video.volume - 0.05),
      m: () => this.toggleMute(),
      f: () => this.toggleFullscreen(),
      p: () => this.togglePiP(),
      t: () => this.toggleTheater(),
      j: () => this.skip(-10),
      l: () => this.skip(10),
      c: () => this.toggleSubtitles(),
      ',': () => this.frame(-1),
      '.': () => this.frame(1),
      Escape: () => {
        this.closeSettings();
        this.settingsBtn.focus();
      },
    };
    const action = /^\d$/.test(e.key)
      ? () => this.seek((this.video.duration * Number(e.key)) / 10)
      : actions[e.key] || actions[e.key.toLowerCase()];
    if (action) {
      e.preventDefault();
      Promise.resolve()
        .then(action)
        .catch((error) => this.showError(error));
      this.wake();
    }
  }
  wake() {
    this.wrapper.classList.remove('is-idle');
    clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => {
      if (
        !this.video.paused &&
        this.settings.hidden &&
        !this.controls.contains(document.activeElement)
      )
        this.wrapper.classList.add('is-idle');
    }, this.options.autoHide);
  }
  animateProgress() {
    cancelAnimationFrame(this.animationFrame);
    const tick = () => {
      if (this.destroyed || this.video.paused) return;
      const duration = this.video.duration;
      if (Number.isFinite(duration) && duration > 0)
        this.progress.style.setProperty(
          '--progress',
          `${(this.video.currentTime / duration) * 100}%`,
        );
      this.animationFrame = requestAnimationFrame(tick);
    };
    this.animationFrame = requestAnimationFrame(tick);
  }
  announce(text) {
    clearTimeout(this.feedbackTimer);
    this.feedback.textContent = text;
    this.feedback.classList.add('visible');
    this.feedbackTimer = setTimeout(() => this.feedback.classList.remove('visible'), 900);
  }
  toggleSettings() {
    this.settings.hidden = !this.settings.hidden;
    this.settingsBtn.setAttribute('aria-expanded', String(!this.settings.hidden));
    this.wake();
  }
  closeSettings() {
    this.settings.hidden = true;
    this.settingsBtn.setAttribute('aria-expanded', 'false');
  }
  updateTime() {
    const d = Number.isFinite(this.video.duration) ? this.video.duration : 0;
    const t = this.video.currentTime || 0;
    this.progress.disabled = !d;
    this.progress.value = String(d ? (t / d) * 1000 : 0);
    this.progress.style.setProperty('--progress', `${d ? (t / d) * 100 : 0}%`);
    this.progress.setAttribute('aria-valuetext', `${formatTime(t)} of ${formatTime(d)}`);
    this.timeDisplay.textContent = `${formatTime(t)} / ${d ? formatTime(d) : '–:––'}`;
    this.buffered.replaceChildren();
    for (let i = 0; d && i < this.video.buffered.length; i++) {
      const range = el('span');
      range.style.left = `${(this.video.buffered.start(i) / d) * 100}%`;
      range.style.width = `${((this.video.buffered.end(i) - this.video.buffered.start(i)) / d) * 100}%`;
      this.buffered.append(range);
    }
    this.markers.replaceChildren(
      ...(this.options.chapters || []).map((ch) => {
        const mark = el('span');
        mark.style.left = `${d ? (ch.time / d) * 100 : 0}%`;
        mark.title = ch.title;
        return mark;
      }),
    );
  }
  showPreview(e) {
    if (!Number.isFinite(this.video.duration)) return;
    const r = this.timeline.getBoundingClientRect();
    const fraction = clamp((e.clientX - r.left) / r.width, 0, 1);
    const time = fraction * this.video.duration;
    this.preview.hidden = false;
    this.preview.style.left = `${clamp(fraction * 100, 15, 85)}%`;
    const chapter = [...(this.options.chapters || [])].reverse().find((c) => c.time <= time);
    this.previewTime.textContent = `${formatTime(time)}${chapter ? ` · ${chapter.title}` : ''}`;
    const thumb = this.thumbnails?.find((t) => t.start <= time && t.end > time);
    this.previewImage.hidden = !thumb;
    if (thumb) {
      this.previewImage.style.backgroundImage = `url(${JSON.stringify(safeURL(thumb.src))})`;
      const xy = thumb.xywh;
      this.previewImage.style.width = `${xy?.[2] || 160}px`;
      this.previewImage.style.height = `${xy?.[3] || 90}px`;
      this.previewImage.style.backgroundPosition = xy ? `-${xy[0]}px -${xy[1]}px` : 'center';
      this.previewImage.style.backgroundSize = xy ? 'auto' : 'cover';
    }
  }
  async loadThumbnails(value) {
    this.thumbnailAbort?.abort();
    this.thumbnails = [];
    if (Array.isArray(value)) {
      this.thumbnails = value;
      return;
    }
    if (!value) return;
    const controller = new AbortController();
    this.thumbnailAbort = controller;
    try {
      const url = safeURL(value);
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error('Thumbnail VTT could not be loaded');
      const text = await response.text();
      if (!controller.signal.aborted) this.thumbnails = parseThumbnails(text, url);
    } catch (error) {
      if (error.name !== 'AbortError') this.emit('warning', error);
    }
  }
  updateOptions(options = {}) {
    options = Object.fromEntries(
      Object.entries(options).map(([key, value]) => [
        key,
        value === undefined ? defaults[key] : value,
      ]),
    );
    const previous = this.options;
    this.options = { ...previous, ...options };
    if ('language' in options) this.setLanguage(options.language);
    const o = this.options;
    this.wrapper.dataset.theme = o.theme;
    this.title.textContent = o.name || '';
    this.controls.hidden = o.controls === false;
    this.bigPlay.hidden = o.controls === false;
    this.video.autoplay = !!o.autoplay;
    this.video.loop = !!o.loop;
    this.loopInput.checked = !!o.loop;
    this.video.poster = safeURL(o.poster || '');
    if ('muted' in options) this.video.muted = !!o.muted;
    if ('volume' in options) {
      let volume = o.volume;
      if (o.persistVolume && !this.initialized) {
        try {
          const stored = localStorage.getItem('nanoplayer-volume');
          if (stored !== null) volume = Number(stored);
        } catch {}
      }
      this.setVolume(volume);
    }
    if ('playbackRate' in options) this.setPlaybackRate(o.playbackRate);
    this.fillSelect(
      this.speedSelect,
      o.playbackRates.map((v) => [v, `${v}×`]),
    );
    this.speedSelect.value = String(this.video.playbackRate);
    this.fillSelect(
      this.qualitySelect,
      (o.sources || []).map((s, i) => [i, s.label || `${i + 1}`]),
    );
    this.qualitySelect.parentElement.hidden = !o.sources?.length;
    this.fillSelect(
      this.chapterSelect,
      (o.chapters || []).map((c) => [c.time, c.title]),
    );
    this.chapterSelect.parentElement.hidden = !o.chapters?.length;
    this.skipSelect.value = String(o.seekStep);
    if ('tracks' in options || !this.initialized) this.setTracks(o.tracks || []);
    if ('thumbnails' in options) this.loadThumbnails(o.thumbnails);
    if (
      ('src' in options && (options.src !== previous.src || !this.initialized)) ||
      ('sources' in options && options.sources !== previous.sources) ||
      !this.initialized
    ) {
      const source = o.src || o.sources?.[0] || o.playlist?.[0];
      if (source) this.setSource(source);
    }
    if ('plugins' in options && this.initialized) {
      for (const p of this.plugins.keys()) if (!(o.plugins || []).includes(p)) this.removePlugin(p);
      for (const p of o.plugins || []) this.use(p);
    }
    this.initialized = true;
    this.updateTime();
  }
  setTracks(tracks) {
    this.video.querySelectorAll('track').forEach((t) => t.remove());
    tracks.forEach((track) => {
      const node = el('track');
      Object.assign(node, {
        kind: 'subtitles',
        label: track.label,
        srclang: track.srclang,
        src: safeURL(track.src),
        default: !!track.default,
      });
      this.video.append(node);
    });
    this.fillSelect(this.captionSelect, [[-1, this.t('off')], ...tracks.map((t, i) => [i, t.label])]);
    this.captionSelect.value = String(tracks.findIndex((t) => t.default));
    this.captionBtn.hidden = !tracks.length;
    this.captionSelect.parentElement.hidden = !tracks.length;
  }
  setSubtitle(index) {
    Array.from(this.video.textTracks).forEach((t, i) => {
      t.mode = i === index ? 'showing' : 'disabled';
    });
    this.captionSelect.value = String(index);
    this.emit('subtitlechange', index);
  }
  toggleSubtitles() {
    this.setSubtitle(Array.from(this.video.textTracks).some((t) => t.mode === 'showing') ? -1 : 0);
  }
  refreshAudio() {
    const tracks = this.hls?.audioTracks || Array.from(this.video.audioTracks || []);
    this.fillSelect(
      this.audioSelect,
      tracks.map((t, i) => [i, t.name || t.label || t.language || `Track ${i + 1}`]),
    );
    this.audioSelect.parentElement.hidden = tracks.length < 2;
  }
  setAudioTrack(index) {
    if (this.hls) this.hls.audioTrack = index;
    else
      Array.from(this.video.audioTracks || []).forEach((t, i) => {
        t.enabled = i === index;
      });
    this.audioSelect.value = String(index);
  }
  setSource(source, { preserveTime = false } = {}) {
    const item = typeof source === 'string' ? { src: source } : source;
    const url = safeURL(item.src);
    const resume = !this.video.paused;
    const time = preserveTime ? this.video.currentTime : 0;
    const id = ++this.sourceId;
    this.sourceCleanup?.();
    this.hls?.destroy();
    this.hls = null;
    this.source = item;
    this.errorBox.hidden = true;
    this.wrapper.classList.remove('has-error', 'is-loading');
    if (item.poster !== undefined) this.video.poster = safeURL(item.poster);
    if (item.tracks) this.setTracks(item.tracks);
    const ready = () => {
      if (id !== this.sourceId) return;
      if (time) this.seek(time);
      if (resume || this.options.autoplay)
        this.play().catch((error) => {
          if (error.name !== 'NotAllowedError' && id === this.sourceId) this.showError(error);
        });
    };
    this.video.addEventListener('loadedmetadata', ready, { once: true });
    this.sourceCleanup = () => this.video.removeEventListener('loadedmetadata', ready);
    const hlsSource = /\.m3u8(?:$|[?#])/i.test(url) || /mpegurl/i.test(item.type || '');
    if (hlsSource && !this.video.canPlayType('application/vnd.apple.mpegurl')) {
      const Hls = this.options.hls;
      if (!Hls?.isSupported()) {
        this.showError(new Error(this.t('hlsUnavailable')));
        return;
      }
      this.video.removeAttribute('src');
      this.video.load();
      this.hls = new Hls();
      this.hls.attachMedia(this.video);
      this.hls.loadSource(url);
      this.hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal && id === this.sourceId)
          this.showError(new Error(data.details || this.t('hlsFailed')));
      });
      this.hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (id === this.sourceId) this.refreshAudio();
      });
    } else {
      this.video.src = url;
      this.video.load();
    }
    this.emit('sourcechange', item);
  }
  setQuality(index) {
    const source = this.options.sources?.[index];
    if (source) {
      this.setSource(source, { preserveTime: true });
      this.qualitySelect.value = String(index);
      this.emit('qualitychange', source);
    }
  }
  async play() {
    if (!this.destroyed) await this.video.play();
  }
  pause() {
    if (!this.destroyed) this.video.pause();
  }
  async togglePlay() {
    if (this.video.paused) await this.play();
    else this.pause();
  }
  seek(seconds) {
    if (Number.isFinite(Number(seconds)))
      this.video.currentTime = clamp(
        seconds,
        0,
        Number.isFinite(this.video.duration) ? this.video.duration : Number.MAX_SAFE_INTEGER,
      );
  }
  skip(seconds) {
    this.seek(this.video.currentTime + seconds);
    this.announce(`${seconds > 0 ? '+' : ''}${seconds}s`);
  }
  frame(direction = 1) {
    if (this.video.paused)
      this.seek(this.video.currentTime + direction / (this.options.frameRate || 30));
  }
  setVolume(value) {
    this.video.volume = clamp(value, 0, 1);
  }
  setPlaybackRate(value) {
    this.video.defaultPlaybackRate = clamp(value, 0.25, 4);
    this.video.playbackRate = this.video.defaultPlaybackRate;
  }
  toggleMute() {
    this.video.muted = !this.video.muted;
  }
  async restart() {
    this.seek(0);
    await this.play();
  }
  async retry() {
    this.setSource(this.source);
    await this.play();
  }
  next() {
    const item = this.options.playlist?.[this.playlistIndex + 1];
    if (!item) return false;
    this.playlistIndex++;
    this.setSource(item);
    this.play().catch((error) => this.showError(error));
    return true;
  }
  async enterFullscreen() {
    if (this.wrapper.requestFullscreen) await this.wrapper.requestFullscreen();
    else this.video.webkitEnterFullscreen?.();
  }
  async exitFullscreen() {
    if (document.fullscreenElement === this.wrapper) await document.exitFullscreen();
    else this.video.webkitExitFullscreen?.();
  }
  async toggleFullscreen() {
    if (document.fullscreenElement === this.wrapper || this.video.webkitDisplayingFullscreen)
      await this.exitFullscreen();
    else await this.enterFullscreen();
  }
  async togglePiP() {
    if (document.pictureInPictureElement === this.video) await document.exitPictureInPicture();
    else if (!this.pipBtn.hidden) await this.video.requestPictureInPicture();
  }
  toggleTheater() {
    const value = this.wrapper.classList.toggle('nano-theater');
    this.emit('theaterchange', value);
    return value;
  }
  formatTime(seconds) {
    return formatTime(seconds);
  }
  on(event, callback) {
    if (!this.events.has(event)) this.events.set(event, new Set());
    this.events.get(event).add(callback);
    return this;
  }
  off(event, callback) {
    this.events.get(event)?.delete(callback);
    return this;
  }
  emit(event, payload) {
    for (const callback of this.events.get(event) || []) callback(payload);
  }
  showError(error) {
    if (this.destroyed) return;
    this.errorText.textContent = error.message || String(error);
    this.errorBox.hidden = false;
    this.wrapper.classList.add('has-error');
    this.wrapper.classList.remove('is-loading');
    this.emit('error', error);
  }
  use(plugin) {
    if (!this.plugins.has(plugin)) {
      const cleanup = typeof plugin === 'function' ? plugin(this) : plugin.setup(this);
      this.plugins.set(plugin, cleanup);
    }
    return this;
  }
  removePlugin(plugin) {
    const cleanup = this.plugins.get(plugin);
    this.plugins.delete(plugin);
    if (typeof cleanup === 'function') cleanup();
    return this;
  }
  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    clearTimeout(this.hideTimer);
    clearTimeout(this.feedbackTimer);
    clearTimeout(this.clickTimer);
    cancelAnimationFrame(this.animationFrame);
    this.thumbnailAbort?.abort();
    this.sourceCleanup?.();
    this.listeners.splice(0).forEach((remove) => remove());
    for (const plugin of this.plugins.keys()) {
      try {
        this.removePlugin(plugin);
      } catch {}
    }
    this.hls?.destroy();
    this.hls = null;
    if (document.pictureInPictureElement === this.video)
      document.exitPictureInPicture().catch(() => {});
    if (document.fullscreenElement === this.wrapper) document.exitFullscreen().catch(() => {});
    this.video.pause();
    this.video.removeAttribute('src');
    this.video.querySelectorAll('track').forEach((t) => t.remove());
    this.video.load();
    this.wrapper.remove();
    this.events.clear();
  }
}
