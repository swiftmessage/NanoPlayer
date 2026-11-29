# Contributing

Use Node 22.12+ and npm. Install with `npm ci`, run `npm run dev` and make changes in a feature branch. Preserve the lightweight core and existing public API where possible.

Before opening a PR: `npm run build`, `npm test`, `npm run test:types`, `npm run test:package`, `npm run build:demo` and `npm pack --dry-run`. Install Chromium with `npx playwright install chromium` and run `npm run test:e2e` for interface changes. Check desktop/mobile layout, focus, reduced motion and keyboard behavior. Tests stub media only in jsdom; browser playback coverage must use real media.

Include a reproduction for defects, browser/OS and source format. Update types and documentation with API changes. Do not commit credentials, node_modules or test-results. Return cleanup from plugins. Keep all user text out of innerHTML. Never change LICENSE or publish without maintainer approval.
