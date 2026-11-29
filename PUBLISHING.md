# Публикация NanoPlayer в npm

Эта инструкция не публикует пакет автоматически. В текущем checkout версия **2.0.0**, в публичном npm на 29.11.2026 — **0.1.7**, maintainer — **swiftmessage**. Убедитесь, что вошли под аккаунтом с правами. Не публикуйте от имени другого владельца.

## 1. Установите Node.js и проверьте npm

Скачайте LTS Node.js с https://nodejs.org/ и перезапустите терминал. Для проекта нужен Node >=22.12, рекомендуем Node 24.

```sh
node --version
npm --version
```

Для trusted publishing используйте актуальный npm (не ниже 11.5.1). Node поставляется с npm. При необходимости:

```sh
npm install -g npm@latest
```

## 2. Вход и проверка владельца

Создайте аккаунт https://www.npmjs.com/, настройте двухфакторную аутентификацию. Затем:

```sh
npm login
npm whoami
npm view nanoplayer version maintainers repository --json
npm owner ls nanoplayer
```

`npm login` откроет браузер. Никому не передавайте одноразовый код и не сохраняйте токены в Git. Если аккаунт не входит в maintainers, попросите владельца дать права. Не переименовывайте пакет только ради обхода этой проверки.

## 3. Установите зависимости и проверьте проект

Откройте терминал в каталоге NanoPlayer:

```sh
npm ci
npm run build
npm test
npm run test:types
npm run test:package
npx playwright install chromium
npm run test:e2e
npm run build:demo
```

`npm ci` использует package-lock.json. `npm run build` создаёт ESM, UMD, CommonJS, CSS, React entry и .d.ts. Браузерные тесты запускают локальный сервер автоматически. Реальные Safari/iOS, HLS, PiP и кодеки проверьте на целевых устройствах отдельно.

## 4. Проверьте package.json и лицензию

```sh
npm pkg get name version main module types exports files sideEffects license repository peerDependencies
```

Имя — nanoplayer. `exports` должен включать корень, `./react`, CSS. React и react-dom — optional peers. `files` включает dist и документацию. `sideEffects` сохраняет CSS. LICENSE содержит Apache-2.0; метаданные приведены к нему. Не заменяйте текст лицензии произвольно.

## 5. Проверьте архив

```sh
npm pack --dry-run
npm pack
```

`prepack` автоматически выполняет сборку. В архиве должны быть:

- dist/nanoplayer.es.js, nanoplayer.umd.js, nanoplayer.umd.cjs;
- dist/nanoplayer.css;
- dist/react.js, react.cjs;
- dist/index.d.ts, react.d.ts;
- package.json, LICENSE, README и инструкции.

Не должны попадать node_modules, тестовые результаты и временные файлы. Установите архив в отдельный тестовый React/Vite-проект:

```sh
npm install /absolute/path/nanoplayer-2.0.0.tgz
```

## 6. Версия и SemVer

MAJOR.MINOR.PATCH: исправления — patch; совместимые функции — minor; несовместимые изменения — major. Переход 0.1.7 → 2.0.0 отражает большой релиз и изменение внутренней DOM/CSS структуры. Старые src/name/poster/autoplay/volume/playbackRates сохранены.

```sh
npm view nanoplayer versions --json
npm version patch --no-git-tag-version
# либо npm version minor --no-git-tag-version
# либо npm version major --no-git-tag-version
```

**Не запускайте bump перед первым релизом 2.0.0 без необходимости:** эта версия уже выставлена. При следующем релизе обновите CHANGELOG и ссылки, пересоберите, закоммитьте package.json и lockfile. Опубликованный номер версии повторно использовать нельзя.

## 7. Публикация — только ваше явное действие

После проверки:

```sh
npm publish --access public
```

npm выполнит prepublishOnly (тесты, типы, проверка пакета), затем prepack (сборку). Поэтому всегда начинайте с `npm run build`. При запросе подтвердите 2FA. Для тестового prerelease используйте отдельный номер, например `2.0.0-rc.1`, и `npm publish --tag next --access public`; не меняйте latest до готовности.

## 8. Проверка опубликованной версии

```sh
npm view nanoplayer@2.0.0 version dist.tarball
npm view nanoplayer dist-tags
```

Откройте https://www.npmjs.com/package/nanoplayer. CDN обновляется не мгновенно. Проверьте HTTP-ответы:

```sh
curl -I https://cdn.jsdelivr.net/npm/nanoplayer@2.0.0/dist/nanoplayer.css
curl -I https://cdn.jsdelivr.net/npm/nanoplayer@2.0.0/dist/nanoplayer.umd.js
curl -I https://cdn.jsdelivr.net/npm/nanoplayer@2.0.0/dist/nanoplayer.es.js
```

В Windows PowerShell при конфликте alias используйте `curl.exe`. Эти URL предназначены **для проверки после публикации**, сейчас 2.0.0 может отвечать 404. Не добавляйте их как рабочие ссылки в README до проверки.

## 9. Подключение в React после публикации

```sh
npm install nanoplayer@2.0.0
```

```jsx
import { NanoPlayer } from 'nanoplayer/react';
import 'nanoplayer/dist/nanoplayer.css';
export default function App() {
  return <NanoPlayer src="/video.mp4" theme="dark" controls />;
}
```

React 18+ и react-dom устанавливаются в приложении. В Next.js добавьте `'use client'` в компонент, создающий плеер.

## 10. CDN после публикации

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nanoplayer@2.0.0/dist/nanoplayer.css">
<div id="player"></div>
<script src="https://cdn.jsdelivr.net/npm/nanoplayer@2.0.0/dist/nanoplayer.umd.js"></script>
<script>new NanoPlayer('#player', { src: '/video.mp4', theme: 'midnight' });</script>
```

ESM: в script type="module" импортируйте тот же закреплённый URL, заменив `umd` на `es`. Не используйте @latest в production, если важна воспроизводимость.

## 11. Обновления и ошибки

Для обновления: измените код, тесты и CHANGELOG, увеличьте версию, выполните все проверки, npm pack, затем npm publish. Типичные ошибки:

| Ошибка | Действие |
| --- | --- |
| E401 / ENEEDAUTH | npm login, затем npm whoami |
| E403 | Проверьте владельца, 2FA, уже опубликованный номер версии и правила аккаунта |
| EPUBLISHCONFLICT | Выпустите новый номер; перезаписать опубликованную версию нельзя |
| E404 | Проверьте имя, версию, registry и задержку CDN |
| ENOTFOUND / ECONNRESET | Проверьте DNS, сеть, proxy и npm config get registry |
| Нет CSS | Импортируйте nanoplayer/dist/nanoplayer.css |
| Не находится nanoplayer/react | Установлена 0.1.7 или старый архив; нужен 2.0+ |
| Autoplay отклонён | Начинайте по действию пользователя либо с muted; обработайте Promise play() |

Не отключайте TLS ради исправления сетевых ошибок.

## 12. Trusted publishing через GitHub Actions

Основано на официальной документации: https://docs.npmjs.com/trusted-publishers/ . Перед настройкой проверьте текущие требования npm.

1. В npm откройте пакет → Settings → Trusted Publisher → GitHub Actions.
2. Укажите owner `swiftmessage`, repository `NanoPlayer`, workflow `release.yml`, environment `npm`.
3. В GitHub создайте environment `npm` и включите обязательное ручное подтверждение владельца.
4. Используйте GitHub-hosted runner, Node 24 и актуальный npm. Workflow содержит `id-token: write` и registry-url.
5. Первый релиз нового пакета при необходимости выполните вручную, затем настройте доверенную публикацию существующего пакета. Для nanoplayer пакет уже существует, но нужны права владельца.
6. Проверьте коммит и версию. В Actions вручную запустите **Publish npm (manual)**, введя точную версию. Workflow проверяет совпадение версии, выполняет проверки и публикует с provenance.

npm использует OIDC; постоянный NPM_TOKEN для этого workflow не нужен. Не запускайте release workflow для непроверенной ветки. Автоматической публикации на push/PR нет.

## 13. GitHub Pages

В Settings → Pages выберите Source: GitHub Actions. Запустите **Deploy demo (manual)**. После успешного deployment используйте URL из результата Actions и только тогда добавьте Live Demo в README. Сборка использует относительный base и работает в подпапке /NanoPlayer/.
