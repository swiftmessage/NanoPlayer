import { test, expect } from '@playwright/test';

test('host selects Russian player interface and can switch to English', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => !!window.demoPlayer);
  await page.evaluate(() => window.demoPlayer.setLanguage('ru'));
  const player = page.locator('.nano-player');
  await expect(player).toHaveAttribute('lang', 'ru');
  await expect(player.getByRole('button', { name: 'Настройки' })).toBeVisible();
  await player.getByRole('button', { name: 'Настройки' }).click();
  await expect(player.getByLabel('Скорость воспроизведения')).toBeVisible();
  await page.evaluate(() => window.demoPlayer.updateOptions({ language: 'en' }));
  await expect(player.getByRole('button', { name: 'Settings' })).toBeVisible();
});
