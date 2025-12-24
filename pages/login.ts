import { Locator, Page ,expect} from "@playwright/test";

export class LoginPage{
    page:Page;
    login_button:Locator;

    constructor(page:Page){
        this.page=page;
        this.login_button=page.getByRole("button",{name:"Login"})
    }
    async goToLoginPage(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    }
    async login(username:string,password:string){
    //    await this.username_textbox.fill(username);
    //    await this.password_textbox.fill(password);
       const userName:Locator = this.page.locator("//input[@placeholder='Username']");
       await expect(userName).toBeVisible;
       await  userName.fill(username);
       const passWord:Locator = this.page.locator("//input[@placeholder='Password']");
       await expect(passWord).toBeVisible;
       await  passWord.fill(password);
       await  this.login_button.click();
    }
   
}