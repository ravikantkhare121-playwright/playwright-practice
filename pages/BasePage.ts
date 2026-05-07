import { Page, Locator } from '@playwright/test';

export class BasePage {

    page: Page;

    constructor(page: Page) {

        this.page = page;

    }

    async navigate(url: string) {

        await this.page.goto(url);

    }

    async clickElement(locator: Locator) {
         console.log("Clicking element");

        await locator.click();

    }

}