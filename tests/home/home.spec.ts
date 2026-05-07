import { test, expect } from '../../fixtures/baseFixture';


// HOOK
test.beforeEach(async ({ homePage }) => {

    await homePage.openWebsite();

});



test('verify Home Page', async ({ homePage, page }) => {

    await expect(page).toHaveTitle(/Testing Baba/);

    // ASSERTION
    await expect(homePage.logo()).toBeVisible();

    // Hover on Course menu
    await homePage.hoverOnCourseMenu();

    // Dropdown validation
    await expect(
        homePage.softwareTestingOption()
    ).toBeVisible();

    // Click Software Testing
    await homePage.clickSoftwareTesting();

    // URL validation
    await expect(page).toHaveURL(/software-testing/);

    // Heading validation
    await expect(
        homePage.softwareTestingHeading()
    ).toBeVisible();

    // Contact Us
    await homePage.clickContactUs();

});