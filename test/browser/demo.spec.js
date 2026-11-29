import { test, expect } from '@playwright/test';
test('demo controls, themes, responsive layout and screenshot', async ({ page }, info) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.demoPlayer, null, { polling: 100, timeout: 5000 });
  await expect(page.locator('.nano-player')).toBeVisible();
  await page.locator('#themes button[data-theme="gold"]').click();
  await expect(page.locator('.nano-player')).toHaveAttribute('data-theme', 'gold');
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await expect(page.getByLabel('Playback speed')).toBeVisible();
  await page.getByLabel('Playback speed').selectOption('2');
  expect(await page.locator('video').evaluate((v) => v.playbackRate)).toBe(2);
  await page.keyboard.press('Escape');
  await expect(page.locator('.nano-settings')).toBeHidden();
  await page.getByRole('tab', { name: 'React', exact: true }).click();
  await expect(page.locator('#code')).toContainText('nanoplayer/react');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({
    path: `docs/demo-${info.project.name}.png`,
    fullPage: true,
    scale: 'css',
  });
});
test('UMD loads in browser and destroys cleanly', async ({ page }) => {
  await page.goto('/test/demo.html');
  expect(await page.evaluate(() => typeof window.NanoPlayer)).toBe('function');
  await expect(page.locator('video')).toHaveCount(1);
  await page.evaluate(() => window.player.destroy());
  await expect(page.locator('video')).toHaveCount(0);
});

// Local CC0 fixture exercises the real HTMLMediaElement, not a mock.
test('real video play, pause, seek, captions, source switch and teardown', async ({ page }) => {
  await page.route('**/media/cc0-videos/flower.mp4', (route) => route.abort());
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.demoPlayer, null, { polling: 100, timeout: 5000 });
  await page.evaluate(() => window.demoPlayer.setSource('/test/fixtures/flower.mp4'));

  await page.getByRole('button', { name: 'Play video', exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => window.demoPlayer.video.currentTime))
    .toBeGreaterThan(0.1);
  await page.evaluate(() => window.demoPlayer.pause());
  expect(await page.evaluate(() => window.demoPlayer.video.paused)).toBe(true);
  await page.evaluate(() => {
    window.demoPlayer.seek(2);
    window.demoPlayer.setVolume(0.4);
  });
  await expect
    .poll(() => page.evaluate(() => window.demoPlayer.video.currentTime))
    .toBeCloseTo(2, 1);
  await page.getByLabel('Show demo captions').check();
  expect(await page.evaluate(() => window.demoPlayer.video.textTracks[0].mode)).toBe('showing');
  await page.evaluate(() => {
    window.demoPlayer.setPlaybackRate(1.5);
    window.demoPlayer.setSource('/test/fixtures/flower.mp4', { preserveTime: true });
  });

  await expect
    .poll(() => page.evaluate(() => window.demoPlayer.video.currentTime))
    .toBeCloseTo(2, 1);
  expect(await page.evaluate(() => window.demoPlayer.video.playbackRate)).toBe(1.5);
  await page.evaluate(() => window.demoPlayer.destroy());
  await expect(page.locator('video')).toHaveCount(0);
});

// The demo's language switch must translate both the page and the embedded player.
test('demo language switch synchronizes the player and persists the selection', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.demoPlayer);
  await page.locator('[data-lang="ru"]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('.nano-player')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('.nano-player').getByRole('button', { name: 'Настройки' })).toBeVisible();
  await page.reload();
  await page.waitForFunction(() => !!window.demoPlayer);
  await expect(page.locator('.nano-player')).toHaveAttribute('lang', 'ru');
  await page.locator('[data-lang="en"]').click();
  await expect(page.locator('.nano-player').getByRole('button', { name: 'Settings' })).toBeVisible();
});
