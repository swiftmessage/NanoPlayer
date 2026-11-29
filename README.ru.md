# NanoPlayer 2.0

[English](README.md) · **Русский**

Лёгкий HTML5-видеоплеер: шесть тем, клавиатура и сенсорное управление, WebVTT, главы, предпросмотр, качество, HLS, плагины и отдельный React-адаптер.

**Статус:** версия 2.0.0 подготовлена локально, но ещё не опубликована. В npm на 29 ноября 2026 доступна 0.1.7. Команда `npm install nanoplayer` до публикации установит старую версию без React-адаптера.

![Демо NanoPlayer](docs/demo-chromium.png)

## Запуск

```sh
npm install
npm run dev
```

## Сборка и проверки

```sh
npm run build
npm test
npm run test:types
npm run test:package
npx playwright install chromium
npm run test:e2e
npm run build:demo
npm pack --dry-run
```

## React

Сначала установите локальный архив, созданный `npm pack`, в своё приложение:

```sh
npm install /путь/к/nanoplayer-2.0.0.tgz
```

```jsx
import { NanoPlayer } from 'nanoplayer/react';
import 'nanoplayer/dist/nanoplayer.css';
export default function App() {
  return <NanoPlayer src="/video.mp4" theme="midnight" onPlay={() => console.log('Play')} />;
}
```

Для Next.js используйте клиентский компонент с `'use client'`. Сам импорт SSR-safe. Доступ к экземпляру — через ref или onReady.

## Обычный HTML

```html
<link rel="stylesheet" href="./dist/nanoplayer.css">
<div id="player"></div>
<script src="./dist/nanoplayer.umd.js"></script>
<script>new NanoPlayer('#player', { src: '/video.mp4', theme: 'ocean' });</script>
```

## Управление

Space/K — воспроизведение; стрелки — время и громкость; J/L — ±10 секунд; M — звук; F — полный экран; P — PiP; T — театральный режим; C — субтитры; цифры — проценты видео; запятая/точка — приблизительный кадр. Клавиши работают только внутри выбранного плеера и не мешают вводу.

Методы: `play`, `pause`, `togglePlay`, `seek`, `skip`, `setVolume`, `setPlaybackRate`, `setSource`, `setQuality`, `setSubtitle`, `next`, `restart`, `destroy`. `destroy()` удаляет обработчики, таймеры, HLS и DOM плеера. Плагины возвращают функцию очистки.

Подробные таблицы параметров, событий, методов и примеры HLS/плагинов — в [английском README](README.md). Пошаговая публикация — [PUBLISHING.md](PUBLISHING.md).

## Ограничения

HLS без нативной поддержки требует отдельно установленного hls.js. Для нескольких аудиодорожек браузер или HLS должен предоставлять API. Автовоспроизведение зависит от политики браузера. Покадровая перемотка рассчитывается по frameRate. Реальные Safari/iOS и HLS-потоки требуют дополнительной проверки на устройствах. Демо использует внешние видео. GitHub Pages включается вручную; несуществующую ссылку на опубликованное демо проект не обещает.

Лицензия: [Apache-2.0](LICENSE). Автор: [SWIFTMESSAGE](https://www.swiftmessage.org).
