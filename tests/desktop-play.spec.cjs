// Test: desktop card play button still works after mobile changes
const { test, expect } = require('@playwright/test');

test.use({
  viewport: { width: 1280, height: 800 },
});

test('desktop: clicking play button on card triggers playback', async ({ page }) => {
  await page.goto('http://localhost:8000');
  await page.locator('#mode-tabs').getByRole('button', { name: 'Shuffle' }).click();
  await page.waitForTimeout(4000);

  // In desktop shuffle, cards have play buttons
  const playBtns = page.locator('.play-btn');
  const count = await playBtns.count();
  expect(count).toBeGreaterThan(0);

  // Click the first visible play button
  const firstBtn = playBtns.first();
  await firstBtn.click();

  // The SC widget should load and play
  await page.waitForTimeout(3000);
  const scIframe = page.locator('#sc-widget');
  const iframeSrc = await scIframe.getAttribute('src');
  expect(iframeSrc).toContain('soundcloud.com');
});
