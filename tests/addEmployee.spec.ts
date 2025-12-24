import {test,expect} from "@playwright/test";
import { LoginPage } from "../pages/login";
import { PimPage } from "../pages/pimPage";
import { AddEmployee } from "../pages/addEmployee";
import loginData from "../test_data/loginData.json";
import employeeData from "../test_data/employeeData.json";

test("Verify AddEmployee",async({page})=>{
    
    const login = new LoginPage(page);
    await login.goToLoginPage();
    await login.login(loginData.username,loginData.password);

    const pimPage= new PimPage(page);
    await pimPage.goToPIMPage();
    await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();

    for(const emp of employeeData){


    const addEmployee= new AddEmployee(page);
        await addEmployee.goToAddEmployeePage();
        await addEmployee.addEmployee(emp.firstName,emp.middleName,emp.lastName);
        await addEmployee.saveEmployee();
        await addEmployee.successMessage();
        await expect(page.getByText('SuccessSuccessfully Saved×')).toBeVisible();
        await addEmployee.viewEmployeeList();
    }
    
});