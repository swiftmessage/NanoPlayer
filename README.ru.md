<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0B1026,50:176BDB,100:8B5CF6&height=180&section=header&text=NanoPlayer%202.0.3&fontSize=42&fontColor=ffffff&animation=fadeIn" alt="NanoPlayer 2.0.3" />

### 🎬 Маленький плеер. Большие возможности.

Современный HTML5-видеоплеер на JavaScript с отдельным React-адаптером, шестью темами, русским и английским интерфейсом и расширяемым API.

[![npm](https://img.shields.io/npm/v/nanoplayer?style=for-the-badge&logo=npm)](https://www.npmjs.com/package/nanoplayer)
[![License](https://img.shields.io/badge/license-Apache--2.0-8B5CF6?style=for-the-badge)](LICENSE)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![React](https://img.shields.io/badge/React-Adapter-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)

[**English**](README.md) · **Русский**

[![Открыть демо](https://img.shields.io/badge/▶_Открыть_демо-176BDB?style=for-the-badge&logo=githubpages&logoColor=white)](https://swiftmessage.github.io/NanoPlayer/)

</div>

> **NanoPlayer 2.0.3 готов в исходном коде проекта.** Перед установкой через npm проверьте, что версия `2.0.3` действительно опубликована и включает новые функции: `npm view nanoplayer@2.0.3 version`. Наличие версии в реестре само по себе не подтверждает наличие React-адаптера или локализации; проверьте содержимое пакета.

## 🖼️ Предпросмотр

![Демо NanoPlayer](docs/demo-chromium.png)

## ✨ Возможности

- 🎨 Шесть тем: `dark`, `light`, `midnight`, `ocean`, `purple`, `gold`.
- 🌍 Русский (`ru`) и английский (`en`) языки интерфейса с возможностью переключения без перезапуска видео.
- ▶️ Воспроизведение, пауза, перемотка, повтор, плейлисты и скорость 0.25–4×.
- 📈 Буферизация, главы, предпросмотр времени и необязательные миниатюры WebVTT.
- 🔊 Громкость, отключение звука и поддерживаемые браузером аудиодорожки.
- 🎞️ MP4/WebM, выбор источника качества и HLS (нативный либо с отдельно подключённым `hls.js`).
- 💬 Субтитры WebVTT, Picture-in-Picture, полный экран и театральный режим.
- ⌨️ Клавиатурное и сенсорное управление, состояния загрузки и ошибок.
- ⚛️ React 18+, TypeScript, ESM, UMD, CommonJS и API плагинов.

## 🌍 Языки интерфейса — русский и английский

NanoPlayer 2.0.3 поддерживает **два языка интерфейса**:

| Значение параметра | Язык |
| --- | --- |
| `language: 'ru'` | 🇷🇺 Русский |
| `language: 'en'` | 🇬🇧 Английский (по умолчанию) |

**Язык выбирает сайт, который встраивает плеер.** Для этого при создании NanoPlayer передаётся параметр `language`. Переводятся элементы управления, настройки, подсказки и подписи доступности. Язык интерфейса **не переводит субтитры и не меняет аудиодорожку**.

### 🇷🇺 Включить русский язык

```js
import NanoPlayer from 'nanoplayer';
import 'nanoplayer/dist/nanoplayer.css';

const player = new NanoPlayer('#player', {
  src: '/video.mp4',
  poster: '/poster.jpg',
  theme: 'dark',
  language: 'ru'
});
```

### 🇬🇧 Включить английский язык

```js
const player = new NanoPlayer('#player', {
  src: '/video.mp4',
  language: 'en'
});
```

Если `language` не указан, используется английский интерфейс.

### 🔄 Изменить язык без перезагрузки

Язык можно изменить у уже созданного плеера, не пересоздавая его и не прерывая воспроизведение:

```js
player.setLanguage('ru'); // Русский
player.setLanguage('en'); // English
```

Также можно передать язык через обновление параметров:

```js
player.updateOptions({ language: 'ru' });
```

### ⚛️ Язык в React

```jsx
import { NanoPlayer } from 'nanoplayer/react';
import 'nanoplayer/dist/nanoplayer.css';

export default function App() {
  return (
    <NanoPlayer
      src="/video.mp4"
      theme="ocean"
      language="ru"
    />
  );
}
```

### 🌐 Синхронизация языка сайта и плеера

Если у сайта есть переключатель языка, его можно связать с NanoPlayer. Например, для элемента `<select id="language">`:

```html
<select id="language" aria-label="Язык сайта">
  <option value="ru">Русский</option>
  <option value="en">English</option>
</select>
```

```js
document.querySelector('#language').addEventListener('change', event => {
  player.setLanguage(event.target.value);
});
```

В демонстрационной странице NanoPlayer переключатель **EN / RU** в шапке одновременно меняет язык сайта и встроенного плеера. Выбранный язык сохраняется после обновления страницы.

> **Важно:** поддержка `language`, `setLanguage()` и `updateOptions({ language })` доступна только в сборках NanoPlayer, в которые включена локализация. Перед использованием через npm или CDN проверьте опубликованный пакет.

## 📦 Как скачать и установить NanoPlayer 2.0.3

### Вариант 1 — npm

После подтверждения публикации нужной сборки:

```bash
npm install nanoplayer@2.0.3
```

Проверить опубликованную версию:

```bash
npm view nanoplayer version
npm view nanoplayer@2.0.3 dist.tarball
```

### Вариант 2 — исходный код GitHub

```bash
git clone https://github.com/swiftmessage/NanoPlayer.git
cd NanoPlayer
npm install
npm run build
```

Чтобы получить **именно код релиза 2.0.3**, выберите тег или ветку с этим релизом, если они созданы. Иначе клонируется текущая основная ветка.

### Вариант 3 — локальный npm-архив

В папке исходников выполните:

```bash
npm run build
npm pack
```

Затем в своём приложении:

```bash
npm install /путь/к/nanoplayer-2.0.3.tgz
```

## ⚡ Vanilla JavaScript

```js
import NanoPlayer from 'nanoplayer';
import 'nanoplayer/dist/nanoplayer.css';

const player = new NanoPlayer('#player', {
  src: '/video.mp4',
  poster: '/poster.jpg',
  theme: 'midnight',
  language: 'ru',
  autoplay: false
});

player.on('play', () => console.log('Воспроизведение'));

// При удалении компонента страницы:
player.destroy();
```

## ⚛️ React

> Этот импорт требует сборку NanoPlayer, в которой присутствует экспорт `nanoplayer/react`. Если в опубликованном npm-пакете его нет, установите локальный архив новой сборки.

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

Для Next.js добавьте `'use client'` в начале файла клиентского компонента. Экземпляр доступен через `ref` или `onReady`.

## 🌐 CDN — без сборщика

Если опубликованный архив `2.0.3` содержит соответствующие файлы `dist/`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nanoplayer@2.0.3/dist/nanoplayer.css">
<div id="player"></div>
<script src="https://cdn.jsdelivr.net/npm/nanoplayer@2.0.3/dist/nanoplayer.umd.js"></script>
<script>
  new NanoPlayer('#player', {
    src: '/video.mp4',
    theme: 'dark',
    language: 'ru'
  });
</script>
```

ESM: `https://cdn.jsdelivr.net/npm/nanoplayer@2.0.3/dist/nanoplayer.es.js`.

Если новая сборка ещё не опубликована, используйте локальные `dist/nanoplayer.css` и `dist/nanoplayer.umd.js` после `npm run build`.

## ⌨️ Управление

| Клавиши | Действие |
| --- | --- |
| `Space` / `K` | Воспроизведение / пауза |
| `←` / `→` | Перемотка |
| `↑` / `↓` | Громкость |
| `J` / `L` | −10 / +10 секунд |
| `M` | Выключить звук |
| `F` | Полный экран |
| `P` | Picture-in-Picture |
| `T` | Театральный режим |
| `C` | Субтитры |
| `0–9` | Переход на 0–90% |
| `,` / `.` | Приблизительно на кадр назад / вперёд |

Клавиши работают в активном плеере и не мешают вводу текста.

## 🛠️ Разработка и проверки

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

Демонстрационная страница запускается локально через `npm run dev`. Сборка демо создаётся командой `npm run build:demo`.

Чтобы проверить локализацию вручную, откройте демо, переключите **EN / RU** в шапке и убедитесь, что язык кнопок и настроек плеера также изменился.

## 🔌 API и расширение

Основные методы: `play`, `pause`, `togglePlay`, `seek`, `skip`, `setVolume`, `setPlaybackRate`, `setSource`, `setQuality`, `setSubtitle`, `setLanguage`, `updateOptions`, `next`, `restart`, `destroy`.

Пример переключения языка через API:

```js
player.setLanguage('ru');
player.updateOptions({ language: 'en' });
```

Подписка на события:

```js
player.on('timeupdate', seconds => console.log(seconds));
```

Плагины могут возвращать функцию очистки, а `destroy()` освобождает обработчики, таймеры, HLS и созданный плеером DOM.

## ⚠️ Ограничения

HLS без нативной поддержки требует `hls.js`. Автовоспроизведение зависит от браузера. Покадровая перемотка приблизительная. Реальные Safari/iOS, HLS-потоки и доступность аудиодорожек нужно проверять на устройствах. Демо использует внешние видео.

Локализация переводит интерфейс NanoPlayer, но не содержимое видео, субтитры и тексты самого сайта. Для синхронизации с языком сайта нужно передавать `language` или вызывать `setLanguage()`.

## 📚 Документация

Подробные параметры, события, HLS и плагины — в [English README](README.md). Публикация в npm — [PUBLISHING.md](PUBLISHING.md).

---

<div align="center">

**Создано [SWIFTMESSAGE](https://github.com/swiftmessage)** · [swiftmessage.org](https://www.swiftmessage.org)  
[Apache-2.0](LICENSE)

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:0B1026,50:176BDB,100:8B5CF6&height=100&section=footer" alt="Footer" />

</div>
