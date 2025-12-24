/*
LOCATOR - identifies the element on the web page to perform operations like click,type,get text etc
DOM-Document Object Model- structure of the web page in the form of tree

page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByText() to locate by text content.(non-interactive elements)
page.getByLabel() to locate a form control by associated label's text.
page.getByPlaceholder() to locate an input by placeholder.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
*/

import {test,expect,Locator} from "@playwright/test";
import { LoginPage }from "../pages/login"; 
import { AddEmployee } from "../pages/addEmployee";
import { PimPage } from "../pages/pimPage";
// test("Verify playwright locators",async({page})=>{
//     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//     const logo:Locator=page.getByAltText("OrangeHRM")
//     logo.click();
//     await expect(logo).toBeVisible();
// })

//getByText
//     const text:Locator=page.getByText("Time at Work")//can also use incomplete string/substring
//     await expect(text).toBeVisible();
 
//login operation
// test("Verify getByText",async({page})=>{
//     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//     await page.getByPlaceholder("Username").fill("Admin");
//     await page.getByPlaceholder("Password").fill("admin123");
//     await page.getByRole("button",{name:"Login"}).click();

// });


test("Verify getByText",async({page})=>{
    const login = new LoginPage(page);
    await login.goToLoginPage();
    await login.login("Admin","admin123");

    // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    // await page.getByPlaceholder("Username").fill("Admin");
    // await page.getByPlaceholder("Password").fill("admin123");
    // await page.getByRole("button",{name:"Login"}).click();

    // await page.getByRole("link",{name:'PIM'}).click();
    // //to verify PIM heading
    // await expect (page.getByRole("heading",{name:'PIM'})).toBeVisible();//can use getByText also
    // await page.getByRole("button",{name:'Add'}).click();
    // await page.getByPlaceholder("First Name").fill("Lionel");
    // await page.getByPlaceholder("Middle Name").fill("Andres");
    // await page.getByPlaceholder("Last Name").fill("Messi");
    // await page.getByRole("button",{name:'Save'}).click();//save button
    // await page.getByRole("link",{name:'Employee List'}).click();//to view full employee list
    const pimPage= new PimPage(page);
    await pimPage.goToPIMPage();

    const addEmployee= new AddEmployee(page);
    await addEmployee.goToAddEmployeePage();
    await addEmployee.addEmployee("Lionel","Andres","Messi");
    await addEmployee.saveEmployee();

    //to verify added employee in the list
    // await expect(page.getByText("Lionel Andres")).toBeVisible(); --has to check through whole list not only the page displayed-thru table

    
});