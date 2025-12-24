import { Locator, Page } from "@playwright/test";

export class AddEmployee{
    page:Page;
    add_button:Locator;
    firstName_textbox:Locator;
    middleName_textbox:Locator;
    lastName_textbox:Locator;
    save_button:Locator;
    empList_button:Locator;
    success:Locator;


    constructor(page:Page){
        this.page=page;
        this.add_button=page.getByRole("button",{name:'Add'})
        this.firstName_textbox=page.getByPlaceholder("First Name")
        this.middleName_textbox=page.getByPlaceholder("Middle Name")
        this.lastName_textbox=page.getByPlaceholder("Last Name")
        this.save_button=page.getByRole("button",{name:'Save'})
        this.empList_button=page.getByRole('link', { name: 'Employee List' })
        this.success=page.getByText('SuccessSuccessfully Saved×');
    }

  
    async goToAddEmployeePage(){
        await this.add_button.click();
    }
    async addEmployee(fName:string,mName:string,lName:string){
        await this.firstName_textbox.fill(fName);
        await this.middleName_textbox.fill(mName);
        await this.lastName_textbox.fill(lName);
    }
    async saveEmployee(){
        await this.save_button.click();
    }
    async successMessage(){
         await this.page.getByText('SuccessSuccessfully Saved×').isVisible();
    }
    async viewEmployeeList(){
        await this.empList_button.click();

    }

}