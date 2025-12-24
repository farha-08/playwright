import { Page,Locator } from "@playwright/test";

export class addContactDetails{
    page:Page;
    empName_textbox:Locator;
    search_button: Locator;
    edit_button:Locator;
    contactDetails_button:Locator;
    street1_textbox:Locator;
    street2_textbox:Locator;
    city_textbox:Locator;
    state_textbox:Locator;
    zip_textbox:Locator;
    country_dropdown:Locator;
    home_textbox:Locator;
    mobile_textbox:Locator;
    work_textbox:Locator;
    workEmail_textbox:Locator;
    otherEmail_textbox:Locator;
    save_button:Locator;
    add_button:Locator;
    select_file_button:Locator;
    save_attachment_button:Locator;

    constructor(page:Page){
        this.page=page;
        this.empName_textbox=page.getByRole('textbox', { name: 'Type for hints...' }).first();
        this.search_button=page.getByRole('button', { name: 'Search' });
        this.edit_button=page.getByRole('button').filter({ hasText: /^$/ }).nth(3);
        this.contactDetails_button=page.getByRole('link', { name: 'Contact Details' });
        this.street1_textbox=page.getByRole('textbox').nth(1);
        this.street2_textbox=page.getByRole('textbox').nth(2);
        this.city_textbox=page.getByRole('textbox').nth(3);
        this.state_textbox=page.getByRole('textbox').nth(4);
        this.zip_textbox=page.getByRole('textbox').nth(5);
        this.country_dropdown=page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2);
        this.home_textbox=page.locator('div:nth-child(6) > .oxd-grid-3 > div > .oxd-input-group > div:nth-child(2) > .oxd-input').first();
        this.mobile_textbox=page.locator('div:nth-child(6) > .oxd-grid-3 > div:nth-child(2) > .oxd-input-group > div:nth-child(2) > .oxd-input');
        this.work_textbox=page.locator('div:nth-child(6) > .oxd-grid-3 > div:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-input');
        this.workEmail_textbox=page.locator('div:nth-child(9) > .oxd-grid-3 > div > .oxd-input-group > div:nth-child(2) > .oxd-input').first();
        this.otherEmail_textbox=page.locator('div:nth-child(9) > .oxd-grid-3 > div:nth-child(2) > .oxd-input-group > div:nth-child(2) > .oxd-input');
        this.save_button=page.getByRole('button', { name: 'Save' });
        this.add_button=page.getByRole('button', { name: ' Add' });
        this.select_file_button=page.getByText('BrowseNo file selected');
        this.save_attachment_button=page.getByRole('button', { name: 'Save' }).nth(1);

    }
    async empToSearch(empName:string){
        await this.empName_textbox.fill(empName);
    }
    async searchEmp(){
        await this.search_button.click();
    }
    async editEmpDetails(){
        await this.edit_button.click();
    }
    async goToContactDetails(){
        await this.contactDetails_button.click();
    }
    async addAdress(street1:string,street2:string,city:string,state:string,zip:string){
        await this.street1_textbox.fill(street1);
        await this.street2_textbox.fill(street2);
        await this.city_textbox.fill(city);
        await this.state_textbox.fill(state);
        await this.zip_textbox.fill(zip);
    }
    async country_checkbox(country:string){
        await this.country_dropdown.click();
        await this.page.getByRole('option', { name: country }).click();
    }
    async telephoneDetails(home:string,mobile:string,work:string){
        await this.home_textbox.fill(home);
        await this.mobile_textbox.fill(mobile);
        await this.work_textbox.fill(work);
    }
    async email_details(workMail:string,otherMail:string){
        await this.workEmail_textbox.fill(workMail);
        await this.otherEmail_textbox.fill(otherMail);
    }
    async save_contactDetails(){
        await this.save_button.click();
    }
    async add_attachment(){
        await this.add_button.click();
    }
    async select_file(){
        await this.select_file_button.click();
    }
    async upload_file(filePath:string){
        await this.page.setInputFiles('input[type="file"]',filePath);
    }
    async save_attachment(){
        await this.save_attachment_button.click();
    }
}