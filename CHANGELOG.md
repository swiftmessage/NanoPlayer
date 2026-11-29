# Changelog

## 2.0.0 — Unreleased

- Replace the legacy UI with six scoped themes, SVG controls, responsive layout and reduced-motion support.
- Add public playback/source/quality/subtitle APIs, events, plugins and deterministic teardown.
- Add chapters, buffered timeline, optional VTT/image previews, playlist, repeat and keyboard/touch shortcuts.
- Add feature-detected fullscreen/PiP, theater mode and optional native/hls.js playback.
- Add React 18+ adapter, TypeScript declarations, ESM/UMD/CJS exports and CSS export.
- Add interactive product demo, CI, package/browser tests and publication documentation.
- Correct package license metadata to Apache-2.0, matching the unchanged LICENSE.
- Migration: legacy construction options remain supported; internal DOM/CSS is redesigned. No automatic global side effect from ESM; use UMD for window.NanoPlayer. Auto-frame poster seeking is removed to avoid interrupting playback; supply a poster.

## 0.1.7

Original published baseline: basic HTML5 player, speed menu, volume, fullscreen and Vite ESM/UMD bundles.
