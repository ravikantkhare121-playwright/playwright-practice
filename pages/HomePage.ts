import { Page } from '@playwright/test';

export class HomePage {

    page: Page;

    constructor(page: Page) {

        this.page = page;

    }

    // LOCATORS

    logo = () =>
        this.page.locator("a[class='navbar-brand'] img[class='main-logo']");

    homeMenu = () =>
        this.page.getByText('Home');

    courseMenu = ()=>
         this.page.getByRole('link', {
        name: 'Course'
    });
    softwareTestingOption = () =>
    this.page.locator(
        '#navbarSupportedContent'
    ).getByRole('link', {
        name: 'Software Testing'
    });
    softwareTestingHeading = () =>
    this.page.locator('h1', {
        hasText: 'Software Testing'
    });

   contactUsMenu = () =>
    this.page.locator(
        '#navbarSupportedContent'
    ).getByRole('link', {
        name: 'Contact Us'
    });

    // ACTIONS
    async hoverOnCourseMenu() {

    await this.courseMenu().hover();

    await this.softwareTestingOption().waitFor({
        state: 'visible'
    });

}
    async clickSoftwareTesting() {

    await this.softwareTestingOption().click();

}    
    async openWebsite() {

        await this.page.goto(
            'https://www.testingbaba.com/index.php',
            {
                waitUntil: 'domcontentloaded',
                timeout: 60000
            }
        );

    }

    async clickContactUs() {

        await this.contactUsMenu().click();

    }

}