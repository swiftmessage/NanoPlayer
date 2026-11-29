import '../src/style.css';
import NanoPlayer from '../src/index.js';

const i18n = {
  "nav a[href=\"#playground\"]": [
    "Playground",
    "Демо"
  ],
  "nav a[href=\"#developers\"]": [
    "Developers",
    "Разработчикам"
  ],
  ".hero .eyebrow": [
    "OPEN SOURCE. ENDLESS POSSIBILITIES.",
    "ОТКРЫТЫЙ КОД. БЕЗГРАНИЧНЫЕ ВОЗМОЖНОСТИ."
  ],
  ".hero h1": [
    "Small player.<br /><span>Big atmosphere.</span>",
    "Маленький плеер.<br /><span>Большие возможности.</span>"
  ],
  ".hero > p": [
    "Your videos deserve a better stage. A lightweight, beautifully<br class=\"desktop\" /> considered player for the modern web.",
    "Ваши видео заслуживают лучшего. Лёгкий и красивый<br class=\"desktop\" /> плеер для современного веба."
  ],
  ".hero-actions .primary": [
    "Explore the player",
    "Попробовать плеер"
  ],
  ".hero-actions .secondary": [
    "Start building <span>⌘</span>",
    "Начать разработку <span>⌘</span>"
  ],
  ".hero-note": [
    "Vanilla JavaScript <i>·</i> React ready <i>·</i> Your design, your rules",
    "Чистый JavaScript <i>·</i> Поддержка React <i>·</i> Ваш дизайн — ваши правила"
  ],
  ".section-top .eyebrow": [
    "THE PLAYGROUND",
    "ИНТЕРАКТИВНОЕ ДЕМО"
  ],
  ".section-top h2": [
    "Press play. Make it yours.",
    "Нажмите Play. Настройте под себя."
  ],
  ".section-top .release": [
    "2.0 · local preview",
    "2.0 · локальное демо"
  ],
  ".stage-caption span:first-child": [
    "<strong>Small wonders</strong><br />Sample footage · MDN / CC0",
    "<strong>Маленькие чудеса</strong><br />Демо-видео · MDN / CC0"
  ],
  ".stage-caption span:last-child": [
    "HTML5 VIDEO <b>↗</b>",
    "HTML5 ВИДЕО <b>↗</b>"
  ],
  ".panel-heading": [
    "Your player, remixed.<span>LIVE CONFIGURATION</span>",
    "Ваш плеер — ваши настройки.<span>НАСТРОЙКА В РЕАЛЬНОМ ВРЕМЕНИ</span>"
  ],
  "fieldset legend": [
    "Color story",
    "Цветовая тема"
  ],
  "label.field": [
    "Video source<select id=\"source\"><option value=\"flower\">Flower · MP4 + WebM</option><option value=\"bunny\">Big Buck Bunny · MP4</option></select>",
    "Источник видео<select id=\"source\"><option value=\"flower\">Цветок · MP4 + WebM</option><option value=\"bunny\">Big Buck Bunny · MP4</option></select>"
  ],
  "label[for=\"loop\"]": [
    "Repeat video",
    "Повторять видео"
  ],
  "label[for=\"subtitles\"]": [
    "Show demo captions",
    "Показывать субтитры"
  ],
  "label[for=\"controls\"]": [
    "Show controls",
    "Показывать управление"
  ],
  ".panel-foot": [
    "Every detail, in your control.<br />Try <kbd>K</kbd> to play and <kbd>F</kbd> for fullscreen.",
    "Каждая деталь под вашим контролем.<br />Нажмите <kbd>K</kbd> для воспроизведения и <kbd>F</kbd> для полного экрана."
  ],
  ".features article:nth-child(1) h3": [
    "Less weight. More video.",
    "Меньше кода. Больше видео."
  ],
  ".features article:nth-child(1) p": [
    "No runtime dependencies in the core. HLS and React join only when you need them.",
    "Без обязательных зависимостей в ядре. HLS и React подключаются по необходимости."
  ],
  ".features article:nth-child(2) h3": [
    "Made to feel like yours.",
    "Настройте под свой стиль."
  ],
  ".features article:nth-child(2) p": [
    "Six complete palettes, scoped styles and CSS variables. A natural fit for your product.",
    "Шесть тем, изолированные стили и CSS-переменные для вашего проекта."
  ],
  ".features article:nth-child(3) h3": [
    "Thoughtful by default.",
    "Продумано до мелочей."
  ],
  ".features article:nth-child(3) p": [
    "Keyboard shortcuts, captions, touch seeking and reduced motion. Small details that matter.",
    "Горячие клавиши, субтитры, сенсорная перемотка и уменьшение анимаций."
  ],
  ".developers .eyebrow": [
    "A BETTER DEVELOPER EXPERIENCE",
    "УДОБНО ДЛЯ РАЗРАБОТЧИКОВ"
  ],
  ".developers h2": [
    "A few lines.<br />A whole new experience.",
    "Пара строк кода.<br />Совсем другой опыт."
  ],
  ".developers > div:first-child > p:first-of-type": [
    "One familiar API, wherever you build.<br />Pick your stack and get to the good part.",
    "Единый API для любого проекта.<br />Выбирайте технологию и начинайте работу."
  ],
  ".developers > div:first-child > a:first-of-type": [
    "Read the documentation ↗",
    "Читать документацию ↗"
  ],
  ".release-note": [
    "This is the unpublished 2.0 preview. Install a local tarball to try the new API. npm currently serves 0.1.7.",
    "Это локальное демо версии 2.0. Для проверки нового API установите локальный npm-архив. Уточните актуальную опубликованную версию в npm."
  ],
  ".npm-link": [
    "View package on npm ↗",
    "Открыть пакет в npm ↗"
  ],
  "#copy": [
    "Copy",
    "Копировать"
  ],
  ".code-foot": [
    "Simple to start. Ready to extend.",
    "Простой старт. Готов к расширению."
  ],
  "footer > span:nth-child(2)": [
    "Built with care by <a href=\"https://www.swiftmessage.org\">SWIFTMESSAGE</a>",
    "Создано с заботой командой <a href=\"https://www.swiftmessage.org\">SWIFTMESSAGE</a>"
  ],
  "footer > span:nth-child(3)": [
    "Apache-2.0 · Open source, always.",
    "Apache-2.0 · Всегда открытый код."
  ]
};
const themeNames = {
  dark: ['Dark', 'Тёмная'], light: ['Light', 'Светлая'],
  midnight: ['Midnight', 'Полночь'], ocean: ['Ocean', 'Океан'],
  purple: ['Purple', 'Фиолетовая'], gold: ['Gold', 'Золотая']
};
let currentLanguage = localStorage.getItem('nanoplayer-demo-language') === 'ru' ? 'ru' : 'en';
function applyLanguage(language) {
  currentLanguage = language;
  // Keep the embedded player in sync with the website's language selector.
  // On initial load this function runs after the player has been created.
  if (typeof player !== 'undefined') player.setLanguage(language);
  document.documentElement.lang = language;
  document.title = language === 'ru' ? 'NanoPlayer · Создан для момента' : 'NanoPlayer · Made for the moment';
  document.querySelector('meta[name="description"]').content = language === 'ru'
    ? 'NanoPlayer — лёгкий HTML5-видеоплеер с красивым интерфейсом.'
    : 'NanoPlayer — a small video player with a cinematic point of view.';
  for (const [selector, [en, ru]] of Object.entries(i18n)) {
    const element = document.querySelector(selector);
    if (element) {
      // Preserve current select value and other live form state.
      if (selector === 'label.field') {
        const select = element.querySelector('select');
        element.firstChild.textContent = language === 'ru' ? 'Источник видео' : 'Video source';
        select.options[0].textContent = language === 'ru' ? 'Цветок · MP4 + WebM' : 'Flower · MP4 + WebM';
        select.options[1].textContent = 'Big Buck Bunny · MP4';
      } else {
        element.innerHTML = language === 'ru' ? ru : en;
      }
    }
  }
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === language));
  });
  document.querySelectorAll('#themes button').forEach(button => {
    button.textContent = themeNames[button.dataset.theme][language === 'ru' ? 1 : 0];
  });
  document.querySelector('#copy').textContent = language === 'ru' ? 'Копировать' : 'Copy';
  try { localStorage.setItem('nanoplayer-demo-language', language); } catch {}
}
document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => applyLanguage(button.dataset.lang));
});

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
  language: currentLanguage,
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
  button.dataset.theme = theme;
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
    e.target.textContent = currentLanguage === 'ru' ? 'Скопировано' : 'Copied';
  } catch {
    e.target.textContent = currentLanguage === 'ru' ? 'Выделите код для копирования' : 'Select code to copy';
  }
  setTimeout(() => (e.target.textContent = currentLanguage === 'ru' ? 'Копировать' : 'Copy'), 1500);
};
window.addEventListener('pagehide', () => player.destroy(), { once: true });

applyLanguage(currentLanguage);
