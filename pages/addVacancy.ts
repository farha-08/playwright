import { Page,Locator } from "@playwright/test";

export class addVacancy{
    page: Page;
    vacancies_button:Locator;
    add_button:Locator;
    vacancyName_textbox:Locator;
    job_title_checkbox:Locator;
    hiring_manager_textbox:Locator;
    save_button:Locator;
    search_button:Locator;


    constructor(page: Page){
        this.page= page;
        this.vacancies_button=page.getByRole('listitem').filter({ hasText: 'Vacancies' });
        this.add_button=page.getByRole('button', { name: ' Add' });
        this.vacancyName_textbox=page.getByRole('textbox').nth(1);
        this.job_title_checkbox=page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2);
        this.hiring_manager_textbox=page.getByRole('textbox', { name: 'Type for hints...' });
        this.save_button=page.getByRole('button', { name: 'Save' });
        this.search_button=page.getByRole('button', { name: 'Search' });

    }
    async addVacancy(){
        await this.add_button.click();
    }
    async addVacancyDetails(vacancyName:string){
        await this.vacancyName_textbox.fill(vacancyName);
        
    }
    async addJobTitle(title:string){
        await this.job_title_checkbox.click();
        await this.page.getByRole('option', { name: title }).click();
    }
    async addManager(manager:string){
        await this.hiring_manager_textbox.fill(manager);
        await this.page.getByRole('option', { name: manager }).click();
    }
    async saveVacancy(){
        await this.save_button.click();
        await this.page.waitForTimeout(3000);
    }
    async viewList(){
        await this.vacancies_button.click();
    }
    async searchVacancy(vacancyName:string,jobTitle?:string){
        await this.page.locator('div:nth-child(2) > .oxd-input-group > div:nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click();
        await this.page.getByRole('listbox').getByText(vacancyName).click();
        await this.search_button.click();        
    }
        

}