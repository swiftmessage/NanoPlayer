
## Validation performed (2026-11-29)

- 19 Vitest tests passed: core playback API, events, multiple instances, keyboard isolation, source switching, cleanup, plugins, HLS adapter lifecycle, thumbnail abort, React StrictMode, prop removal and ref changes.
- 6 Playwright tests passed in Chromium desktop and mobile emulation: interactive demo, responsive overflow, UMD loading, real local MP4 playback/pause/seek, captions, source replacement and teardown.
- TypeScript strict consumer compilation passed.
- ESM/CJS/React SSR imports, browser UMD global, CSS export and React-free core verified.
- Library and GitHub Pages demo production builds passed.
- npm pack inspected: 14 files; no tests, fixtures, demo assets or runtime dependencies in package.
- Installed local tarball in an isolated consumer: ESM/CJS/CSS resolution and Vite production build passed.
- npm audit after dependency updates reported 0 vulnerabilities.
- Published 0.1.7 CSS/ESM/UMD jsDelivr URLs each returned HTTP 200.

These results do not certify Safari/iOS hardware, Firefox, live HLS streams or real PiP/fullscreen across browsers. Mobile checks use Chromium device emulation. jsdom media operations are mocked; the separate Playwright media test uses an actual MP4 served locally. Optional HLS lifecycle is tested with a fake engine, not a real network stream.
