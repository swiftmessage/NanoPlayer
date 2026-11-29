import { test, expect } from '@playwright/test';

test('built React package keeps control icons visible with global host button padding', async ({
  page,
}, info) => {
  await page.goto('/.tmp/react-consumer-dist/index.html');
  await expect(page.locator('.nano-player')).toBeVisible();
  const play = page.locator('.nano-left .nano-icon').first();
  // A visible SVG element alone is insufficient: flexbox can shrink its painted area to zero.
  await expect(play.locator('svg')).toHaveCSS('width', '21px');
  await expect(play.locator('svg')).toHaveCSS('flex-shrink', '0');
  await expect(play).toHaveCSS('padding-left', '0px');
  await expect(page.locator('#host-button')).toHaveCSS('padding-left', '20px');
  for (const button of await page.locator('.nano-row .nano-icon:visible').all()) {
    const dimensions = await button.locator('svg').evaluate((svg) => {
      const rect = svg.getBoundingClientRect();
      const path = svg.querySelector('path').getBBox();
      return { width: rect.width, height: rect.height, pathWidth: path.width };
    });
    expect(dimensions.width).toBe(21);
    expect(dimensions.height).toBe(21);
    expect(dimensions.pathWidth).toBeGreaterThan(0);
  }
  await page.getByRole('button', { name: 'Play video', exact: true }).click();
  await expect(play).toHaveAttribute('aria-label', 'Pause');
  await expect(play.locator('svg')).toHaveCSS('width', '21px');
  await play.click();
  await expect(play).toHaveAttribute('aria-label', 'Play');
  await page.getByRole('button', { name: 'Settings', exact: true }).click();
  await expect(page.getByLabel('Playback speed')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.screenshot({
    path: `.tmp/react-icons-${info.project.name}.png`,
    fullPage: true,
    scale: 'css',
  });
});
