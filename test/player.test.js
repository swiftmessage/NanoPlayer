import { describe, it, expect, vi, afterEach } from 'vitest';
import NanoPlayer from '../src/NanoPlayer.js';
import { parseThumbnails } from '../src/utils.js';
const players = [];
function create(options = {}) {
  const container = document.createElement('div');
  document.body.append(container);
  const p = new NanoPlayer(container, { src: '/video.mp4', ...options });
  players.push(p);
  Object.defineProperty(p.video, 'duration', { configurable: true, value: 100 });
  return p;
}
afterEach(() => {
  players.splice(0).forEach((p) => p.destroy());
  document.body.replaceChildren();
  vi.useRealTimers();
});
describe('player', () => {
  it('creates without replacing existing container content', () => {
    const p = create();
    expect(p.wrapper.parentNode).toBe(p.container);
    expect(p.video.src).toContain('video.mp4');
  });
  it('plays, pauses and emits numeric time', async () => {
    const p = create();
    const fn = vi.fn();
    p.on('play', fn);
    await p.play();
    expect(fn).toHaveBeenCalledOnce();
    p.pause();
    expect(p.video.paused).toBe(true);
    p.off('play', fn);
    await p.play();
    expect(fn).toHaveBeenCalledOnce();
    const time = vi.fn();
    p.on('timeupdate', time);
    p.seek(30);
    p.video.dispatchEvent(new Event('timeupdate'));
    expect(time).toHaveBeenCalledWith(30);
  });
  it('clamps seek, volume and playback rate', () => {
    const p = create();
    p.seek(999);
    expect(p.video.currentTime).toBe(100);
    p.seek(-2);
    expect(p.video.currentTime).toBe(0);
    p.setVolume(2);
    expect(p.video.volume).toBe(1);
    p.setPlaybackRate(9);
    expect(p.video.playbackRate).toBe(4);
  });
  it('keeps keyboard shortcuts local and ignores editing', async () => {
    const a = create(),
      b = create();
    a.wrapper.dispatchEvent(new KeyboardEvent('keydown', { key: 'l', bubbles: true }));
    await Promise.resolve();
    expect(a.video.currentTime).toBe(10);
    expect(b.video.currentTime).toBe(0);
    a.volumeSlider.dispatchEvent(new KeyboardEvent('keydown', { key: 'l', bubbles: true }));
    await Promise.resolve();
    expect(a.video.currentTime).toBe(10);
  });
  it('does not intercept native Space on a button', () => {
    const p = create();
    const e = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    p.playBtn.dispatchEvent(e);
    expect(e.defaultPrevented).toBe(false);
  });
  it('steps frames only while paused', async () => {
    const p = create();
    p.frame();
    expect(p.video.currentTime).toBeCloseTo(1 / 30);
    await p.play();
    p.frame();
    expect(p.video.currentTime).toBeCloseTo(1 / 30);
  });
  it('preserves position and playing state across quality changes', async () => {
    const p = create({
      sources: [
        { src: '/a.mp4', label: '720p' },
        { src: '/b.mp4', label: '1080p' },
      ],
    });
    p.seek(42);
    await p.play();
    p.setQuality(1);
    p.video.dispatchEvent(new Event('loadedmetadata'));
    expect(p.video.currentTime).toBe(42);
    expect(p.video.paused).toBe(false);
  });
  it('cleans plugins, timers and DOM exactly once', () => {
    vi.useFakeTimers();
    const cleanup = vi.fn();
    const plugin = vi.fn(() => cleanup);
    const p = create({ plugins: [plugin] });
    p.wake();
    p.destroy();
    p.destroy();
    expect(cleanup).toHaveBeenCalledOnce();
    expect(p.container.children.length).toBe(0);
    expect(vi.getTimerCount()).toBe(0);
  });
  it('renders names as text and rejects script URLs', () => {
    const p = create({ name: '<img src=x onerror=alert(1)>' });
    expect(p.title.querySelector('img')).toBeNull();
    expect(() => p.setSource('javascript:alert(1)')).toThrow('protocol');
  });
  it('supports six themes and dynamic controls', () => {
    const p = create();
    for (const theme of ['dark', 'light', 'midnight', 'ocean', 'purple', 'gold']) {
      p.updateOptions({ theme });
      expect(p.wrapper.dataset.theme).toBe(theme);
    }
    p.updateOptions({ controls: false });
    expect(p.controls.hidden).toBe(true);
  });
  it('restores persisted volume only when enabled', () => {
    localStorage.setItem('nanoplayer-volume', '.3');
    expect(create({ persistVolume: true }).video.volume).toBe(0.3);
    expect(create().video.volume).toBe(1);
  });
  it('advances a playlist and provides retry on unsupported HLS', () => {
    const p = create({ src: '', playlist: ['/a.mp4', '/b.mp4'] });
    expect(p.next()).toBe(true);
    expect(p.video.src).toContain('/b.mp4');
    expect(p.next()).toBe(false);
    p.setSource('/stream.m3u8');
    expect(p.errorBox.hidden).toBe(false);
  });
  it('parses thumbnail VTT sprites and relative URLs', () => {
    expect(
      parseThumbnails(
        'WEBVTT\n\n00:00.000 --> 00:10.000\nsprite.jpg#xywh=0,90,160,90',
        'https://example.com/thumbs/a.vtt',
      ),
    ).toEqual([
      { start: 0, end: 10, src: 'https://example.com/thumbs/sprite.jpg', xywh: [0, 90, 160, 90] },
    ]);
  });
  it('hides unsupported browser capabilities', () => {
    const p = create();
    expect(p.pipBtn.hidden).toBe(true);
    expect(p.fullscreenBtn.hidden).toBe(true);
  });
});

it('disposes the optional HLS engine on source replacement and teardown', () => {
  const instances = [];
  class Hls {
    static Events = { ERROR: 'error', MANIFEST_PARSED: 'manifest' };
    static isSupported() {
      return true;
    }
    constructor() {
      this.destroy = vi.fn();
      this.handlers = {};
      this.audioTracks = [{ name: 'English' }, { name: 'French' }];
      instances.push(this);
    }
    attachMedia(video) {
      this.video = video;
    }
    loadSource(src) {
      this.src = src;
    }
    on(event, fn) {
      this.handlers[event] = fn;
    }
  }
  const p = create({ src: '/a.m3u8', hls: Hls });
  expect(instances).toHaveLength(1);
  instances[0].handlers.manifest();
  expect(p.audioSelect.parentElement.hidden).toBe(false);
  p.setAudioTrack(1);
  expect(instances[0].audioTrack).toBe(1);
  p.setSource('/b.m3u8');
  expect(instances[0].destroy).toHaveBeenCalledOnce();
  p.destroy();
  expect(instances[1].destroy).toHaveBeenCalledOnce();
});
it('aborts pending thumbnail requests on destruction', () => {
  const original = globalThis.fetch;
  let signal;
  globalThis.fetch = vi.fn((url, options) => {
    signal = options.signal;
    return new Promise(() => {});
  });
  try {
    const p = create({ thumbnails: '/preview.vtt' });
    p.destroy();
    expect(signal.aborted).toBe(true);
  } finally {
    globalThis.fetch = original;
  }
});
it('removes document listeners when destroyed', () => {
  const p = create();
  const close = vi.spyOn(p, 'closeSettings');
  p.destroy();
  document.dispatchEvent(new Event('pointerdown'));
  expect(close).not.toHaveBeenCalled();
});
