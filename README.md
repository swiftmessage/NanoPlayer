<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0B1026,50:176BDB,100:8B5CF6&height=180&section=header&text=NanoPlayer%202.0.2&fontSize=42&fontColor=ffffff&animation=fadeIn" alt="NanoPlayer 2.0.2" />

### 🎬 Small player. Big atmosphere.

A modern HTML5 video player powered by Vanilla JavaScript, with a dedicated React adapter, six themes, bilingual UI, and a flexible API.

[![npm](https://img.shields.io/npm/v/nanoplayer?style=for-the-badge&logo=npm)](https://www.npmjs.com/package/nanoplayer)
[![License](https://img.shields.io/badge/license-Apache--2.0-8B5CF6?style=for-the-badge)](LICENSE)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![React](https://img.shields.io/badge/React-Adapter-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)

**English** · [Русский](README.ru.md)

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-176BDB?style=for-the-badge&logo=githubpages&logoColor=white)](https://swiftmessage.github.io/NanoPlayer/)

</div>

> **NanoPlayer 2.0.2 is the version described by this repository.** Before installing from npm, verify that `2.0.2` has been published: `npm view nanoplayer@2.0.2 version`. Confirm the published package includes the features and entry points you need.

## 🖼️ Preview

![NanoPlayer demo](docs/demo-chromium.png)

## ✨ Features

- 🎨 Six complete themes: `dark`, `light`, `midnight`, `ocean`, `purple`, and `gold`.
- 🌍 English (`en`) and Russian (`ru`) player interface, configurable by the embedding website and switchable at runtime.
- ▶️ Playback, seeking, looping, playlists, restart, and 0.25–4× speed.
- 📈 Buffered progress, chapter markers, time previews, and optional WebVTT thumbnails.
- 🔊 Volume controls, mute, and audio-track selection where supported.
- 🎞️ MP4/WebM, selectable quality sources, and native or optional `hls.js` HLS playback.
- 💬 WebVTT subtitles, Picture-in-Picture, fullscreen, and theater mode.
- ⌨️ Focus-aware keyboard shortcuts, touch gestures, loading and retry states.
- ⚛️ React 18+ integration, TypeScript declarations, ESM, UMD, CommonJS, and plugins.

## 🌍 Player interface languages — English & Russian

NanoPlayer supports **two interface languages**: English (`en`, default) and Russian (`ru`). The **embedding website chooses the language** through the `language` option. It affects player controls, settings, tooltips, and accessibility labels; it does **not** translate video subtitles or audio tracks.

### Set the language when creating the player

```js
import NanoPlayer from 'nanoplayer';
import 'nanoplayer/dist/nanoplayer.css';

const player = new NanoPlayer('#player', {
  src: '/video.mp4',
  theme: 'dark',
  language: 'ru' // Russian player interface
});
```

To use English, set `language: 'en'` or omit the option.

### Switch languages without recreating the player

```js
player.setLanguage('ru'); // Russian
player.setLanguage('en'); // English

// You can also update the option:
player.updateOptions({ language: 'ru' });
```

Changing the interface language does not restart video playback.

### React

```jsx
import { NanoPlayer } from 'nanoplayer/react';
import 'nanoplayer/dist/nanoplayer.css';

export default function App() {
  return <NanoPlayer src="/video.mp4" theme="ocean" language="ru" />;
}
```

### Synchronize your website's language selector

A website can update the player whenever its own language changes:

```html
<select id="language" aria-label="Website language">
  <option value="en">English</option>
  <option value="ru">Русский</option>
</select>
```

```js
// Assumes `player` has already been created.
document.querySelector('#language').addEventListener('change', event => {
  player.setLanguage(event.target.value);
});
```

On the NanoPlayer **Demo page**, the header **EN / RU** switch changes both the website text and the embedded player interface. The demo remembers the selected language after reload. On other websites, connect your own language selector as shown above.

| Option | Interface language |
| --- | --- |
| `language: 'en'` | English (default) |
| `language: 'ru'` | Russian |

> Language support requires a NanoPlayer build that includes the `language`, `setLanguage()`, and `updateOptions()` implementation. Check the contents of the npm/CDN version before relying on these APIs.

## 📦 Download & install NanoPlayer 2.0.2

### Option 1 — npm

Once the updated package is confirmed as published:

```bash
npm install nanoplayer@2.0.2
```

Check the registry:

```bash
npm view nanoplayer version
npm view nanoplayer@2.0.2 dist.tarball
```

### Option 2 — GitHub source

```bash
git clone https://github.com/swiftmessage/NanoPlayer.git
cd NanoPlayer
npm install
npm run build
```

To obtain the **exact 2.0.2 source**, check out the matching release tag or branch if available. Cloning without a checkout uses the repository's current default branch.

### Option 3 — local npm tarball

In the source directory:

```bash
npm run build
npm pack
```

Then, inside your application:

```bash
npm install /path/to/nanoplayer-2.0.2.tgz
```

## ⚡ Vanilla JavaScript

```js
import NanoPlayer from 'nanoplayer';
import 'nanoplayer/dist/nanoplayer.css';

const player = new NanoPlayer('#player', {
  src: '/video.mp4',
  poster: '/poster.jpg',
  theme: 'midnight',
  language: 'en',
  autoplay: false
});

player.on('play', () => console.log('Playing'));

// When removing the owning view:
player.destroy();
```

## ⚛️ React

> This import requires a build that exports `nanoplayer/react`. If the published npm package does not include that entry point, install the locally packed updated build instead.

```jsx
import { NanoPlayer } from 'nanoplayer/react';
import 'nanoplayer/dist/nanoplayer.css';

export default function App() {
  return (
    <NanoPlayer
      src="/video.mp4"
      poster="/poster.jpg"
      theme="ocean"
      language="ru"
      controls
      onPlay={() => console.log('Play')}
    />
  );
}
```

For Next.js, place `'use client'` at the top of the client component. Access the player instance via `ref` or `onReady`. The React adapter is designed for React 18+ and safe server-side imports.

## 🌐 CDN / plain HTML

If the published `2.0.2` tarball contains the expected `dist/` files:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nanoplayer@2.0.2/dist/nanoplayer.css">
<div id="player"></div>
<script src="https://cdn.jsdelivr.net/npm/nanoplayer@2.0.2/dist/nanoplayer.umd.js"></script>
<script>
  new NanoPlayer('#player', {
    src: '/video.mp4',
    theme: 'dark',
    language: 'ru'
  });
</script>
```

ESM URL: `https://cdn.jsdelivr.net/npm/nanoplayer@2.0.2/dist/nanoplayer.es.js`.

If the updated package is not published yet, serve `dist/nanoplayer.css` and `dist/nanoplayer.umd.js` locally after `npm run build`.

## ⌨️ Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Space` / `K` | Play / pause |
| `←` / `→` | Seek backward / forward |
| `↑` / `↓` | Volume up / down |
| `J` / `L` | −10 / +10 seconds |
| `M` | Mute |
| `F` | Fullscreen |
| `P` | Picture-in-Picture |
| `T` | Theater mode |
| `C` | Toggle captions |
| `0–9` | Seek to 0–90% |
| `,` / `.` | Approximate frame stepping |

Shortcuts are scoped to the active player and do not interfere with typing.

## 🛠️ Development & validation

```bash
npm install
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

Run the local playground with `npm run dev`. Generate the standalone demo with `npm run build:demo`.

To test the bilingual interface locally, open the Demo, use the **EN / RU** header switch, and open the player's settings menu. You can also run `demoPlayer.setLanguage('ru')` or `demoPlayer.setLanguage('en')` in the browser console.

## 🔌 API & extensibility

Methods: `play`, `pause`, `togglePlay`, `seek`, `skip`, `setVolume`, `setPlaybackRate`, `setSource`, `setQuality`, `setSubtitle`, `setLanguage`, `updateOptions`, `next`, `restart`, `destroy`.

Subscribe to events:

```js
player.on('timeupdate', seconds => console.log(seconds));
```

Plugins can return cleanup functions. Calling `destroy()` cleans up event listeners, timers, HLS resources, and player-created DOM.

## ⚠️ Browser notes

HLS requires `hls.js` where native support is unavailable. Autoplay depends on browser policies. Frame stepping is approximate. Test Safari/iOS, real HLS streams, and audio-track capabilities on target devices. Demo media is externally hosted.

## 📚 More documentation

For detailed configuration, events, HLS, and plugins, consult the source documentation and API implementation. See [PUBLISHING.md](PUBLISHING.md) for the release guide and [README.ru.md](README.ru.md) for the Russian version.

---

<div align="center">

**Made by [SWIFTMESSAGE](https://github.com/swiftmessage)** · [swiftmessage.org](https://www.swiftmessage.org)  
[Apache-2.0](LICENSE)

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0B1026,50:176BDB,100:8B5CF6&height=100&section=footer" alt="Footer" />

</div>
