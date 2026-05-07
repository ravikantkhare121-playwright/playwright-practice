import { Page } from '@playwright/test';

export class HomePage {

    page: Page;

    constructor(page: Page) {
        this.page = page;
    }
     // locator 

     logo = ()=> this.page.locator("a[class='navbar-brand'] img[class='main-logo']")

      homeMenu = () => this.page.getByText('Home');

      contactUsMenu = () => this.page.getByText('Contact Us');

    // Actions

    

    async openWebsite() {
        await this.page.goto('https://www.testingbaba.com/index.php');


    }

    async clickContactUs() {

        await this.contactUsMenu().click();

    }


}