// Test: mobile card tap triggers autoplay (no second tap needed)
const { test, expect } = require('@playwright/test');

test.use({
  viewport: { width: 390, height: 844 },
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1',
  isMobile: true,
  hasTouch: true,
  browserName: 'chromium',
});

test('tapping a card loads SC widget and triggers play', async ({ page }) => {
  await page.goto('http://localhost:8000');
  await page.getByRole('button', { name: 'Shuffle' }).click();
  await page.waitForTimeout(4000);

  const scIframe = page.locator('#sc-widget');
  await expect(scIframe).toBeAttached();

  const cards = page.locator('.mobile-carousel-card');
  const cardCount = await cards.count();
  expect(cardCount).toBeGreaterThan(1);

  // Click the second card to trigger selectMobileTrack
  const secondCard = cards.nth(1);
  await secondCard.scrollIntoViewIfNeeded();
  await secondCard.click();

  // Card should become selected
  await expect(secondCard).toHaveClass(/selected/, { timeout: 5000 });

  // SC widget should load the track
  await page.waitForTimeout(2000);
  const iframeSrc = await scIframe.getAttribute('src');
  expect(iframeSrc).toContain('soundcloud.com');

  // Auto-play should fire: loading removed, playing added
  await expect(secondCard).not.toHaveClass(/loading/, { timeout: 15000 });
  await expect(secondCard).toHaveClass(/playing/, { timeout: 15000 });
});

test('second tap on selected card calls play', async ({ page }) => {
  await page.goto('http://localhost:8000');
  await page.getByRole('button', { name: 'Shuffle' }).click();
  await page.waitForTimeout(4000);

  const cards = page.locator('.mobile-carousel-card');
  const secondCard = cards.nth(1);
  await secondCard.scrollIntoViewIfNeeded();

  // First tap: select + load
  await secondCard.click();
  await expect(secondCard).toHaveClass(/selected/, { timeout: 5000 });
  await expect(secondCard).not.toHaveClass(/loading/, { timeout: 15000 });

  // Second tap on same card should not error and card should end up playing
  await secondCard.click();
  await expect(secondCard).toHaveClass(/playing/, { timeout: 15000 });

  // Play overlay should be hidden when playing
  const overlay = secondCard.locator('.mc-play-overlay');
  await expect(overlay).not.toBeVisible();
});

test('root card is selected and SC widget loaded on shuffle', async ({ page }) => {
  await page.goto('http://localhost:8000');
  await page.getByRole('button', { name: 'Shuffle' }).click();
  await page.waitForTimeout(4000);

  const rootCard = page.locator('.mobile-carousel-card').first();
  await expect(rootCard).toHaveClass(/selected/, { timeout: 5000 });

  const scIframe = page.locator('#sc-widget');
  const iframeSrc = await scIframe.getAttribute('src');
  expect(iframeSrc).toContain('soundcloud.com');
});
