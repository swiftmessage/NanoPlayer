<div align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&amp;color=0:161b33,55:6463ad,100:c1a0df&amp;height=160&amp;section=header&amp;text=NanoPlayer&amp;fontSize=46&amp;fontColor=ffffff" alt="NanoPlayer" />

### Small player. Big atmosphere.

A considered HTML5 video experience. Vanilla JavaScript at the core. React when you need it.

[![npm](https://img.shields.io/npm/v/nanoplayer?color=9699ef)](https://www.npmjs.com/package/nanoplayer)
[![License](https://img.shields.io/badge/license-Apache--2.0-b5a0df)](LICENSE)
[![Build tool](https://img.shields.io/badge/build-Vite-8c93ef)](https://vite.dev)
[![GitHub](https://img.shields.io/badge/GitHub-swiftmessage-30364e?logo=github)](https://github.com/swiftmessage/NanoPlayer)

**English** · [Русский](README.ru.md)

[Explore the local demo](#live-demo) · [API](#api) · [Publishing](PUBLISHING.md)
</div>

> **Release status:** this checkout is the unpublished **2.0.0** release candidate. The npm registry currently serves **0.1.7** (verified 2026-11-29). The React entry and new features below require this checkout or the eventual 2.0 release. No publication is performed automatically.

## Preview

![NanoPlayer playground, captured in Chromium](docs/demo-chromium.png)

## Live demo

Run `npm install`, then `npm run dev`, and open the URL Vite prints. The product playground includes six themes, two videos, MP4/WebM source switching, captions, repeat, controls and copyable integration examples. `npm run build:demo` writes a portable site to `demo-dist/`. The manual Pages workflow deploys it after GitHub Pages is configured for Actions. No hosted demo URL is advertised until deployment succeeds.

Demo media: [MDN flower (CC0)](https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4), [Big Buck Bunny (Blender Foundation, CC BY 3.0)](https://peach.blender.org/). The landscape poster is an original SVG illustration included in `public/poster.svg`. MP4/WebM choices demonstrate source switching, not different resolutions; supply your own bitrate/resolution sources for a quality ladder.

## Features

- Six complete themes: dark, light, midnight, ocean, purple and gold; scoped CSS variables.
- Play/pause, seek, restart, loop, playlist advance, 0.25–4× speed, configurable frame stepping.
- Buffered ranges, chapter marks and selection, time preview, optional image/VTT sprite thumbnails.
- Volume, mute and opt-in volume persistence. Native/HLS audio selection when available.
- Source quality selection, MP4/WebM, native HLS or explicitly supplied hls.js.
- WebVTT subtitles, fullscreen, Picture-in-Picture and theater mode with feature detection.
- Focus-scoped keyboard shortcuts, double click fullscreen, double tap seeking, retry UI.
- Independent instances, deterministic teardown and small cleanup-based plugins.
- ESM, CommonJS, browser UMD, TypeScript declarations and optional React 18+ adapter.

## Installation

```sh
# Existing public release (0.1.7, legacy API):
npm install nanoplayer

# Try this unpublished release from a local checkout:
npm install
npm pack
# In your consuming application:
npm install /absolute/path/to/nanoplayer-2.0.0.tgz
```

## CDN / plain HTML

The **currently published legacy** release has these pinned paths. It does not contain the 2.0 React adapter or themes:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nanoplayer@0.1.7/dist/nanoplayer.css">
<div id="player"></div>
<script src="https://cdn.jsdelivr.net/npm/nanoplayer@0.1.7/dist/nanoplayer.umd.js"></script>
<script>new NanoPlayer('#player', { src: '/video.mp4' });</script>
```

Legacy ESM: `https://cdn.jsdelivr.net/npm/nanoplayer@0.1.7/dist/nanoplayer.es.js`.

For **this 2.0 build**, serve the output locally over HTTP:

```html
<link rel="stylesheet" href="./dist/nanoplayer.css">
<div id="player"></div>
<script src="./dist/nanoplayer.umd.js"></script>
<script>const player = new NanoPlayer('#player', { src: '/video.mp4', theme: 'midnight' });</script>
```

Or use `<script type="module">` and `import NanoPlayer from './dist/nanoplayer.es.js'`. Both files are emitted by `npm run build`. After publishing, verify all three CDN paths before replacing the pinned legacy version; see [PUBLISHING.md](PUBLISHING.md).

## Vanilla JavaScript

```js
import NanoPlayer from 'nanoplayer';
import 'nanoplayer/dist/nanoplayer.css';

const player = new NanoPlayer('#player', {
  src: '/video.mp4', poster: '/poster.jpg', theme: 'dark', autoplay: false
});
player.on('timeupdate', seconds => console.log(seconds));
// When the owning view is removed:
player.destroy();
```

Pass a selector or an HTMLElement. Existing container children are preserved. The constructor attaches one wrapper; importing the package never touches the DOM.

## React

React and React DOM are optional peers, never included in the core bundle. Install React in the consuming app. Import the CSS once:

```tsx
'use client'; // only needed at a Next.js client boundary
import { useRef } from 'react';
import { NanoPlayer } from 'nanoplayer/react';
import type Player from 'nanoplayer';
import 'nanoplayer/dist/nanoplayer.css';

export default function App() {
  const ref = useRef<Player>(null);
  return <NanoPlayer ref={ref} src="/video.mp4" theme="midnight"
    controls autoplay={false} onPlay={() => console.log('Playing')}
    onReady={player => console.log(player.video)} />;
}
```

The adapter updates changed options without replacing the player, reads the latest event callbacks, and cleans up on unmount and StrictMode remount. Keep arrays/objects stable with `useMemo` when possible. `useNanoPlayer(options, ref?)` returns `{ containerRef, playerRef }` for a custom host. Imports and server rendering are safe; construction occurs in an effect. `onReady` runs for every mount, including StrictMode's development remount. A ref is available after the mount effect.

## TypeScript

```ts
import NanoPlayer, { type Options, type Plugin } from 'nanoplayer';
const options: Options = { src: '/movie.webm', theme: 'ocean' };
const player = new NanoPlayer(document.getElementById('player')!, options);
player.on('timeupdate', seconds => seconds.toFixed(1));
```

## Configuration

| Option | Default | Purpose |
| --- | --- | --- |
| `src` | `''` | URL or `{ src, type?, label?, poster?, tracks? }` |
| `name`, `poster` | empty | Title (text only), poster URL |
| `theme` | `dark` | One of the six themes |
| `controls`, `autoplay`, `muted`, `loop` | true, false, false, false | Playback/UI behavior |
| `volume`, `persistVolume` | 1, false | 0–1; opt-in localStorage persistence |
| `playbackRate` | 1 | 0.25–4 |
| `playbackRates` | .25, .5, .75, 1, 1.25, 1.5, 2, 3, 4 | Speed menu |
| `seekStep`, `frameRate`, `autoHide` | 5, 30, 2500 | Seconds, estimated FPS, milliseconds |
| `sources` | [] | Labeled quality/source alternatives |
| `tracks` | [] | `{ src, label, srclang, default? }` WebVTT subtitles |
| `chapters` | [] | Ordered `{ time, title }` markers, time in seconds |
| `thumbnails` | none | VTT URL or `{ start, end, src, xywh? }[]` |
| `playlist` | [] | Sources in playback order; starts at first if `src` is empty |
| `hls` | none | Explicit hls.js constructor; never downloaded automatically |
| `plugins` | [] | Setup functions or `{ setup(player) }` objects |

`src` takes priority over `sources[0]`, then `playlist[0]`. Playlist auto-advance uses the ordered playlist and stops at the end; repeat loops the current video. Source changes preserve volume/speed; `setQuality()` also restores time and playing state after metadata. Use absolute or relative HTTP(S), blob or file media URLs; javascript/data URLs are rejected. Cross-origin subtitles, thumbnails and HLS need appropriate server CORS headers.

### HLS, subtitles and previews

```js
import Hls from 'hls.js'; // npm install hls.js, only if needed
new NanoPlayer('#player', {
  src: '/stream.m3u8', hls: Hls,
  sources: [{ src: '/720.mp4', label: '720p' }, { src: '/1080.mp4', label: '1080p' }],
  tracks: [{ src: '/en.vtt', label: 'English', srclang: 'en' }],
  chapters: [{ time: 0, title: 'Intro' }, { time: 60, title: 'Chapter two' }],
  thumbnails: '/thumbnails.vtt'
});
```

Thumbnail VTT cue text is an image URL, optionally followed by `#xywh=0,90,160,90`. Preview generation is never required. HLS uses native support first, then the supplied constructor. Adaptive HLS quality remains automatic; the quality menu switches explicit sources. Audio selection appears only for multiple exposed tracks.

## API

| Method | Result / behavior |
| --- | --- |
| `play()`, `togglePlay()` | Promise; playback rejection is observable by the caller |
| `pause()` | Pause immediately |
| `seek(seconds)`, `skip(delta)` | Absolute/clamped or relative seek |
| `frame(direction = 1)` | Step by configured FPS while paused |
| `setVolume(value)`, `toggleMute()` | Volume and mute |
| `setPlaybackRate(rate)` | Clamp to 0.25–4 |
| `setSource(source, { preserveTime? })` | Replace source and dispose old HLS engine |
| `setQuality(index)` | Switch `sources[index]`, preserve position |
| `setSubtitle(index)` | Track index, or -1 for off |
| `setAudioTrack(index)` | Select exposed audio track |
| `restart()`, `retry()` | Promise; replay from start / reload current source |
| `next()` | Advance playlist; boolean indicates whether item exists |
| `enterFullscreen()`, `exitFullscreen()`, `toggleFullscreen()` | Promise; supported browser API |
| `togglePiP()` | Promise; no-op if unsupported |
| `toggleTheater()` | Toggle wide aspect ratio; return boolean |
| `updateOptions(options)` | Update options; changing source-related options reloads media |
| `on(event, fn)`, `off(event, fn)` | Subscribe/unsubscribe; chainable |
| `use(plugin)`, `removePlugin(plugin)` | Attach/cleanup; chainable |
| `destroy()` | Idempotent teardown of listeners, timers, requests, engine and wrapper |

`video`, `wrapper` and `container` expose the underlying elements. Only `destroy()` is guaranteed safe to call after destruction. `formatTime()` and `toggleFullscreen()` remain compatible with 0.1.7. Internal DOM/class structure has changed; custom legacy CSS needs migration.

## Events

| Event | Callback argument |
| --- | --- |
| `play`, `pause`, `ended` | undefined |
| `timeupdate` | Current seconds (number) |
| `volumechange`, `ratechange` | Current volume / playback rate (number) |
| `sourcechange`, `qualitychange` | Source object |
| `subtitlechange` | Track index (-1 means off) |
| `theaterchange` | Boolean |
| `error`, `warning` | Error; thumbnail failures are nonblocking warnings |
| `loadedmetadata`, `durationchange`, `progress`, `waiting`, `playing`, `canplay`, `seeking`, `seeked` | undefined |

React supports `onPlay`, `onPause`, `onEnded`, `onTimeUpdate`, `onError`, `onVolumeChange`, `onRateChange`, `onSourceChange`, `onTheaterChange` and `onReady`. Use the instance for other events. `play()` rejection is not automatically emitted as an error for API calls; handle its Promise. Built-in buttons handle rejection in the UI.

## Keyboard shortcuts

Shortcuts apply only inside the focused player. Text fields, selects, contenteditable and modifier-key combinations are ignored. Native button Space/Enter behavior is preserved.

| Key | Action |
| --- | --- |
| Space / K | Play/pause |
| Left / Right | Seek by configured interval (5/10/30 seconds) |
| Up / Down | Volume ±5% |
| J / L | Seek ±10 seconds |
| 0–9 | Seek to 0–90% |
| M / F / P / T / C | Mute / fullscreen / PiP / theater / subtitles |
| , / . | Previous / next approximate frame while paused |
| Escape | Close settings and return focus |

## Themes and customization

```css
/* Load after nanoplayer.css; custom variables override theme defaults. */
.my-player .nano-player {
  --nano-primary: #a7b4ff;
  --nano-secondary: #dcc298;
  --nano-background: #09090f;
  --nano-controls-bg: rgba(10, 10, 20, .9);
  --nano-text: #f5f6ff;
  --nano-muted: #b6bdd5;
  --nano-border: rgba(170,180,230,.2);
  --nano-radius: 16px;
}
```

Each palette changes backgrounds, controls, text, borders and accents. Focus outlines, accessible labels, range inputs and reduced-motion styles are included. Theater mode changes the player aspect ratio; host layouts can respond to `theaterchange` to expand the container.

## Plugins

```js
function progressLogger() {
  return player => {
    const report = seconds => console.log('Watched to', seconds);
    player.on('timeupdate', report);
    return () => player.off('timeupdate', report);
  };
}
const plugin = progressLogger();
const player = new NanoPlayer('#player', { src: '/video.mp4', plugins: [plugin] });
player.removePlugin(plugin);
```

Cleanup is called on removal and destruction. Plugins own their resources; return a cleanup function. No plugin registry or global player state is required.

## Browser compatibility and limits

Target modern evergreen Chromium, Firefox and Safari. Actual codecs, PiP, fullscreen, audio track exposure and autoplay policy depend on the browser/device. Unsupported capability buttons are hidden. iOS uses its video fullscreen fallback where available; volume may be OS-controlled. Live streams without a finite duration disable absolute timeline seeking. Frame stepping is time-based, not decoder-frame-accurate. Native HLS and actual iOS/Safari behavior need device validation before a release. Remote demo media require network access.

## Development / Build

Node 22.12+ (Node 24 recommended).

```sh
npm ci
npm run dev
npm run build
npm test
npm run test:types
npm run test:package
npx playwright install chromium
npm run test:e2e
npm run build:demo
npm pack --dry-run
```

Core: `src/NanoPlayer.js`; safe DOM/URL/time/VTT helpers: `src/utils.js`; icons: `src/icons.js`; scoped themes/styles: `src/style.css`; optional adapter: `src/react.js`; declarations: `types/`. Vite emits ESM/UMD/CSS and a separate React entry. `.cjs` copies preserve CommonJS use while browser UMD keeps its requested `.js` name.

## Publishing

Read [the Russian first-time publishing guide](PUBLISHING.md). `npm pack` builds first. `npm publish` runs validation; it is an explicit maintainer action. The optional release workflow is manual and requires an approved `npm` environment plus a configured npm trusted publisher. It never runs merely because a PR is opened.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Report browser/version, source type and reproduction steps. Do not add heavy runtime dependencies to the core.

## License / Author

[Apache License 2.0](LICENSE), preserved from the original LICENSE file. The previous package.json MIT label was incorrect and has been corrected without changing the license text.

Created by **[SWIFTMESSAGE](https://github.com/swiftmessage)** · [swiftmessage.org](https://www.swiftmessage.org)

<div align="center">Built for the moments worth watching.<br>✦ NanoPlayer · SwiftMessage</div>
