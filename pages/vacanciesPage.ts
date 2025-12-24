import { Page ,Locator} from "@playwright/test";

export class vacanciesPage{
    page: Page;
    vacancies_button:Locator;

    constructor(page:Page){
        this.page=page;
        this.vacancies_button=page.getByRole('listitem').filter({ hasText: 'Vacancies' });
    }

    async goToVacancies(){
        await this.vacancies_button.click();
    }
}