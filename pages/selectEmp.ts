import { Page,Locator } from "@playwright/test";
export class empTimePage{
    page:Page;
    empName_textbox:Locator;
    view_button:Locator;


    constructor(page:Page){
        this.page=page;
        this.empName_textbox=page.getByRole('textbox', { name: 'Type for hints...' });
        this.view_button=page.locator('form').getByRole('button', { name: 'View' });

    }
    async empToSearch(empName:string){
        await this.empName_textbox.fill(empName);
        await this.page.getByRole('option', { name: empName }).click();
        await this.view_button.click();
    }

}