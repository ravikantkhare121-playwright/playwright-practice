import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    constructor(page: Page) {

        super(page);

    }

    // locator

    logo = () => this.page.locator("a[class='navbar-brand'] img[class='main-logo']");

    homeMenu = () => this.page.getByText('Home');

    contactUsMenu = () => this.page.getByRole('link', {name: 'Contact Us',exact: true    });

    // Actions

    async openWebsite() {

        await this.navigate('https://www.testingbaba.com/index.php');

    }

    async clickContactUs() {

    await this.clickElement(this.contactUsMenu());

}

}