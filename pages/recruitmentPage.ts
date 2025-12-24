import { Page,Locator } from "@playwright/test";

export class recruitmentPage{
    page:Page;
    recruitment_button:Locator;

    constructor(page:Page){
        this.page=page;
        this.recruitment_button=page.getByRole('link', { name: 'Recruitment' });

    }
    async goToRecruitment(){
        await this.recruitment_button.click();
    }
}