import { Locator, Page } from "@playwright/test";

export class negateLogin{
    page:Page;
    username_textbox:Locator;
    password_textbox:Locator;
    login_button:Locator;
    required_field:Locator;
    invalid_credential:Locator;

    constructor(page:Page){
        this.page=page;
        this.username_textbox=page.getByPlaceholder("Username");
        this.password_textbox=page.getByPlaceholder("Password");
        this.login_button=page.getByRole("button",{name:"Login"});
        this.required_field=page.getByText('Required').first();
        this.invalid_credential=page.getByRole('alert').locator('div').filter({ hasText: /^Invalid credentials$/ });
    }
    async goToLoginPage(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    }
    async noDataLogin(){
       await this.username_textbox.fill("");
       await this.password_textbox.fill("");
       await this.login_button.click();
       if (await this.required_field.isVisible()){
        console.log("Login failed- remain on login page");
        }
    }
    async wrongUsernameLogin(password:string){
       await this.username_textbox.fill("name");
       await this.password_textbox.fill(password);
       await this.login_button.click();
       if (await this.invalid_credential.isVisible()){
        console.log("login failed:invalid username or password");
       }
    }
    async wrongPasswordLogin(username:string){
        await this.username_textbox.fill(username);
        await this.password_textbox.fill("123");
        await this.login_button.click();
        if (await this.invalid_credential.isVisible()){
        console.log("login failed:invalid username or password");
       }
    }
   
}