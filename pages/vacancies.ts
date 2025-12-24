import { Page,Locator } from "@playwright/test";

export class vacancies{
    page: Page;
    vacancies_button:Locator;
    vacancyName_textbox:Locator;
    job_title_checkbox:Locator;
    hiring_manager_textbox:Locator;
    save_button:Locator;
    search_vacancy:Locator;
    search_button:Locator;
    edit_button:Locator;
    search_job_title:Locator;
    search_hiring_manager:Locator;
    
    

    constructor(page: Page){
        this.page= page;
        this.vacancies_button=page.getByRole('listitem').filter({ hasText: 'Vacancies' });
        this.vacancyName_textbox=page.getByRole('textbox').nth(1);
        this.job_title_checkbox=page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2);
        this.hiring_manager_textbox=page.getByRole('textbox', { name: 'Type for hints...' });
        this.save_button=page.getByRole('button', { name: 'Save' });
        this.edit_button=page.getByRole('button').filter({ hasText: /^$/ }).nth(4);
        this.search_vacancy=page.locator('div:nth-child(2) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text');
        this.search_button=page.getByRole('button', { name: 'Search' });
        this.search_job_title=page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2);
        this.search_hiring_manager=page.locator('div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text');
    }
    async saveVacancy(){
        await this.save_button.click();
        await this.page.waitForTimeout(500);
    }
    async viewList(){
        await this.vacancies_button.click();
    }
    async searchVacancy(vacancyName:string,jobTitle?:string){
        await this.page.locator('div:nth-child(2) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click();
        await this.page.getByRole('listbox').getByText(vacancyName, { exact: true }).click();
        await this.search_button.click();        
    }
    async editVacancyDetails(){
        await this.edit_button.click();
    }
    async updateVacancyName(vacancyName:string){
        await this.vacancyName_textbox.fill(vacancyName);
        
    }
    async updateJobTitle(title:string,newTitle:string){
        await this.page.getByText(title).click();  
        await this.page.getByRole('option', { name: newTitle }).click();
    }
    async updateManager(manager:string){
        await this.hiring_manager_textbox.fill(manager);
        await this.page.getByRole('option', { name: manager }).click();
    }
    async searchJobTitle(title:string){
        await this.search_job_title.click();//should add when clicked dropdown but no data exists rn
    }
    async searchHiringManager(manager:string){
        await this.search_hiring_manager.click();
    }

}