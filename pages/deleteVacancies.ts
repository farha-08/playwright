import { Page,Locator } from "@playwright/test";

export class deleteVacancies{
    page: Page;
    search_button:Locator;
    search_job_title:Locator;
    search_hiring_manager:Locator;
    delete_button:Locator;
    confirm_delete_button:Locator;

    constructor(page: Page){
        this.page= page;
        this.search_button=page.getByRole('button', { name: 'Search' });
        this.search_job_title=page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2);
        this.search_hiring_manager=page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text');
        this.delete_button=page.getByRole('button').filter({ hasText: /^$/ }).nth(3);
        this.confirm_delete_button=page.getByRole('button', { name: ' Yes, Delete' });
    
    }
    async searchVacancy(jobTitle:string,vacancyName:string,manager:string){
        await this.page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2).click();
        await this.page.getByRole('option', { name: jobTitle}).click();
        await this.page.locator('div:nth-child(2) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click();
        await this.page.getByRole('option', { name: vacancyName, exact: true }).click();
        await this.page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click();
        await this.page.getByRole('option', { name: manager }).click();
        await this.search_button.click();        
    }
    async searchJobTitle(title:string){
        await this.search_job_title.click();//should add when clicked dropdown but no data exists rn
    }
    async searchHiringManager(manager:string){
        await this.search_hiring_manager.click();
    }
    async deleteVacancy(){
        await this.delete_button.click();
    }
    async confirmDelete(){
       await this.confirm_delete_button.click();
    }
    async searchAfterDelete(){
        await this.search_button.click();
        await this.page.getByText('No Records Found').isVisible();
    }

}