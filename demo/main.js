import '../src/style.css';
import NanoPlayer from '../src/index.js';
const sources = {
  flower: [
    {
      src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      label: 'MP4',
    },
    {
      src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm',
      label: 'WebM',
    },
  ],
  bunny: [
    {
      src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      label: 'Original',
    },
  ],
};
const player = new NanoPlayer('#player', {
  sources: sources.flower,
  poster: import.meta.env.BASE_URL + 'poster.svg',
  name: 'Small wonders · A closer look',
  tracks: [
    { src: import.meta.env.BASE_URL + 'captions.vtt', label: 'English (demo)', srclang: 'en' },
  ],
  chapters: [
    { time: 0, title: 'A closer look' },
    { time: 2, title: 'In bloom' },
    { time: 4, title: 'Small wonders' },
  ],
});
window.demoPlayer = player;
const colors = {
  dark: '#8b9bff',
  light: '#e9edf8',
  midnight: '#384875',
  ocean: '#54e0e5',
  purple: '#c995ff',
  gold: '#f3d68a',
};
for (const [theme, color] of Object.entries(colors)) {
  const button = document.createElement('button');
  button.textContent = theme;
  button.style.setProperty('--swatch', color);
  button.setAttribute('aria-pressed', String(theme === 'dark'));
  button.onclick = () => {
    player.updateOptions({ theme });
    document
      .querySelectorAll('#themes button')
      .forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  };
  document.querySelector('#themes').append(button);
}
document.querySelector('#source').onchange = (e) => {
  player.updateOptions({
    src: '',
    sources: sources[e.target.value],
    name:
      e.target.value === 'flower'
        ? 'Small wonders · A closer look'
        : 'Big Buck Bunny · Blender Foundation',
    chapters:
      e.target.value === 'flower'
        ? [
            { time: 0, title: 'A closer look' },
            { time: 2, title: 'In bloom' },
            { time: 4, title: 'Small wonders' },
          ]
        : [],
    tracks:
      e.target.value === 'flower'
        ? [
            {
              src: import.meta.env.BASE_URL + 'captions.vtt',
              label: 'English (demo)',
              srclang: 'en',
            },
          ]
        : [],
  });
  document.querySelector('#subtitles').checked = false;
  document.querySelector('#subtitles').disabled = e.target.value !== 'flower';
};
document.querySelector('#loop').onchange = (e) => player.updateOptions({ loop: e.target.checked });
document.querySelector('#controls').onchange = (e) =>
  player.updateOptions({ controls: e.target.checked });
document.querySelector('#subtitles').onchange = (e) =>
  player.setSubtitle(e.target.checked ? 0 : -1);
const examples = {
  js: `import NanoPlayer from 'nanoplayer';\nimport 'nanoplayer/dist/nanoplayer.css';\n\nconst player = new NanoPlayer('#player', {\n  src: '/video.mp4',\n  theme: 'midnight',\n  poster: '/poster.jpg'\n});\n\nplayer.on('ended', () => console.log('Encore?'));`,
  react: `import { NanoPlayer } from 'nanoplayer/react';\nimport 'nanoplayer/dist/nanoplayer.css';\n\nexport default function App() {\n  return <NanoPlayer\n    src="/video.mp4"\n    theme="midnight"\n    onPlay={() => console.log('Playing')}\n  />;\n}`,
  cdn: `<!-- Serve these files from your local 2.0 build. -->\n<link rel="stylesheet" href="./dist/nanoplayer.css">\n<div id="player"></div>\n<script src="./dist/nanoplayer.umd.js"><\/script>\n<script>\n  new NanoPlayer('#player', {\n    src: '/video.mp4', theme: 'midnight'\n  });\n<\/script>`,
};
const code = document.querySelector('#code');
code.textContent = examples.js;
document.querySelectorAll('[data-code]').forEach(
  (button) =>
    (button.onclick = () => {
      code.textContent = examples[button.dataset.code];
      document
        .querySelectorAll('[data-code]')
        .forEach((b) => b.setAttribute('aria-selected', String(b === button)));
    }),
);
document.querySelector('#copy').onclick = async (e) => {
  try {
    await navigator.clipboard.writeText(code.textContent);
    e.target.textContent = 'Copied';
  } catch {
    e.target.textContent = 'Select code to copy';
  }
  setTimeout(() => (e.target.textContent = 'Copy'), 1500);
};
window.addEventListener('pagehide', () => player.destroy(), { once: true });
