import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test('verify Home Page', async ({ page }) => {

    const home = new HomePage(page);

    await home.openWebsite();


    await expect(page).toHaveTitle(/Testing Baba/);

    

   

    // ASSERTION
    // Verify logo visible hai
    await expect(home.logo()).toBeVisible();
     await home.clickContactUs();

});