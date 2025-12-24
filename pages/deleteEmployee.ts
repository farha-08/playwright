import {Page,Locator} from "@playwright/test";
export class deleteEmployee{
    page:Page;
    empName_textbox:Locator;
    search_button:Locator;
    delete_button:Locator;
    confirmation_button:Locator;


    constructor(page:Page){
            this.page=page;
            this.empName_textbox=page.getByRole('textbox', { name: 'Type for hints...' }).first();
            this.search_button=page.getByRole('button', { name: 'Search' });
            this.delete_button=page.getByRole('button').filter({ hasText: /^$/ }).nth(4);
            this.confirmation_button=page.getByRole('button', { name: ' Yes, Delete' });

    }
    async empToSearch(empName:string){
        await this.empName_textbox.fill(empName);
    }
    async searchEmp(){
        await this.search_button.click();
    }
    async deleteEmpButon(){
        await this.delete_button.click();
    }
    async confirmDeletion(){
        await this.confirmation_button.click();
    }
}