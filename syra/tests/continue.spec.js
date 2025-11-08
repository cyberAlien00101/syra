const { test, expect } = require('@playwright/test');
const path = require('path');
const { pathToFileURL } = require('url');

const indexUrl = pathToFileURL(path.join(__dirname, '..', 'index.html')).toString();

test.describe('SYRA landing flow', () => {
  test('requires a selection and transitions to the brand page', async ({ page }) => {
    await page.goto(indexUrl);

    const initialUrl = page.url();
    await page.click('#continue-btn');
    await expect(page).toHaveURL(initialUrl);

    await page.selectOption('#location-selector', 'us');

    await Promise.all([
      page.waitForURL(/brand\.html/),
      page.click('#continue-btn')
    ]);

    await expect(page).toHaveURL(/brand\.html.*location=us/);
    await expect(page).toHaveURL(/label=United(?:%20|\+)States/);
    await expect(page.locator('#selected-location')).toHaveText('Curated for United States');
    await expect(page.locator('#page-transition')).not.toHaveClass(/active/);
  });
});
