import { test, expect} from '@playwright/test';

test ( 'open google and search for playwright' , async ( { page } ) => {

    await page.goto ( 'https://www.google.com/' );

    const searchBox = page.locator('textarea[name="q"]');

    await searchBox.fill('playwright');
    await searchBox.press('Enter');

     await page.waitForLoadState('networkidle');

    await expect(page).toHaveTitle(/Playwright/i);

})