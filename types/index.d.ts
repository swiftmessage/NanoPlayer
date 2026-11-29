export type Theme = 'dark' | 'light' | 'midnight' | 'ocean' | 'purple' | 'gold';
export interface Track {
  src: string;
  label: string;
  srclang: string;
  default?: boolean;
}
export interface Source {
  src: string;
  type?: string;
  label?: string;
  poster?: string;
  tracks?: Track[];
}
export interface Chapter {
  time: number;
  title: string;
}
export interface Thumbnail {
  start: number;
  end: number;
  src: string;
  xywh?: [number, number, number, number];
}
export interface HlsInstance {
  attachMedia(video: HTMLVideoElement): void;
  loadSource(url: string): void;
  destroy(): void;
  on(event: string, callback: (event: string, data: any) => void): void;
  audioTracks: Array<{ name?: string; lang?: string }>;
  audioTrack: number;
}
export interface HlsConstructor {
  new (): HlsInstance;
  isSupported(): boolean;
  Events: { ERROR: string; MANIFEST_PARSED: string };
}
export type Plugin =
  | ((player: NanoPlayer) => void | (() => void))
  | { setup(player: NanoPlayer): void | (() => void) };
export interface Options {
  src?: string | Source;
  name?: string;
  poster?: string | null;
  theme?: Theme;
  language?: 'en' | 'ru';
  controls?: boolean;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  volume?: number;
  persistVolume?: boolean;
  playbackRate?: number;
  playbackRates?: number[];
  seekStep?: number;
  frameRate?: number;
  autoHide?: number;
  sources?: Source[];
  tracks?: Track[];
  chapters?: Chapter[];
  thumbnails?: Thumbnail[] | string;
  playlist?: Array<Source | string>;
  hls?: HlsConstructor;
  plugins?: Plugin[];
}
export interface Events {
  play: undefined;
  pause: undefined;
  ended: undefined;
  timeupdate: number;
  volumechange: number;
  ratechange: number;
  error: Error;
  warning: Error;
  sourcechange: Source;
  qualitychange: Source;
  subtitlechange: number;
  theaterchange: boolean;
  loadedmetadata: undefined;
  durationchange: undefined;
  progress: undefined;
  waiting: undefined;
  playing: undefined;
  canplay: undefined;
  seeking: undefined;
  seeked: undefined;
}
export default class NanoPlayer {
  constructor(target: string | HTMLElement, options?: Options);
  readonly container: HTMLElement;
  readonly wrapper: HTMLDivElement;
  readonly video: HTMLVideoElement;
  readonly options: Options;
  readonly destroyed: boolean;
  play(): Promise<void>;
  pause(): void;
  togglePlay(): Promise<void>;
  seek(seconds: number): void;
  skip(seconds: number): void;
  frame(direction?: number): void;
  setVolume(value: number): void;
  setLanguage(language: 'en' | 'ru'): void;
  setPlaybackRate(rate: number): void;
  toggleMute(): void;
  restart(): Promise<void>;
  retry(): Promise<void>;
  next(): boolean;
  setSource(source: string | Source, options?: { preserveTime?: boolean }): void;
  setQuality(index: number): void;
  setSubtitle(index: number): void;
  toggleSubtitles(): void;
  setAudioTrack(index: number): void;
  enterFullscreen(): Promise<void>;
  exitFullscreen(): Promise<void>;
  toggleFullscreen(): Promise<void>;
  togglePiP(): Promise<void>;
  toggleTheater(): boolean;
  updateOptions(options: Partial<Options>): void;
  formatTime(seconds: number): string;
  on<K extends keyof Events>(event: K, callback: (payload: Events[K]) => void): this;
  off<K extends keyof Events>(event: K, callback: (payload: Events[K]) => void): this;
  on(event: string, callback: (payload: any) => void): this;
  off(event: string, callback: (payload: any) => void): this;
  emit(event: string, payload?: unknown): void;
  use(plugin: Plugin): this;
  removePlugin(plugin: Plugin): this;
  destroy(): void;
}
