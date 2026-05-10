// spec: tests/awesome-pizza.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Page Load and Menu Display', () => {
  test('Daily menu is loaded from the API', async ({ page }) => {
    // 1. Navigate to http://localhost:3000/ and intercept network requests
    //    - expect: A GET request is made to /api/daily-menu
    //    - expect: The response status is 200 OK
    const dailyMenuResponsePromise = page.waitForResponse(
      response => response.url().includes('/api/daily-menu') && response.request().method() === 'GET'
    );

    await page.goto('http://localhost:3000/');

    const dailyMenuResponse = await dailyMenuResponsePromise;
    expect(dailyMenuResponse.status()).toBe(200);

    // 2. Verify all menu items are rendered from API data
    //    - expect: All 5 pizza names and descriptions match the data returned by the /api/daily-menu endpoint
    const menuData = await dailyMenuResponse.json();
    const pizzaItems: Array<{ name: string; description: string }> = menuData.data;

    for (const pizza of pizzaItems) {
      await expect(page.getByRole('heading', { name: pizza.name })).toBeVisible();
      await expect(page.getByText(pizza.description)).toBeVisible();
    }

    //    - expect: Each pizza card has an image that loads without error
    for (const pizza of pizzaItems) {
      const img = page.getByRole('img', { name: pizza.name });
      await expect(img).toBeVisible();
      const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
      expect(naturalWidth).toBeGreaterThan(0);
    }
  });
});
