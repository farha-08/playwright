import { Locator, Page } from "@playwright/test";

export class timePage{
    page:Page;
    time_button:Locator;


    constructor(page:Page){
        this.page=page;
        this.time_button=page.getByRole('link', { name: 'Time' });
    }
    async goToTimePage(){
        await this.time_button.click();
    }
}