import { Locator, Page } from "@playwright/test";

export class PimPage{
    page:Page;
    PIM_button:Locator;

    constructor(page:Page){
        this.page=page;
        this.PIM_button=page.getByRole("link",{name:'PIM'})
    }

      async goToPIMPage(){
        await this.PIM_button.click();
    }

}
