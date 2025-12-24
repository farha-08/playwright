import {test,expect} from "@playwright/test";
import { PimPage } from "../pages/pimPage";
import { LoginPage } from "../pages/login";
import { deleteEmployee } from "../pages/deleteEmployee";
import loginData from "../test_data/loginData.json";

test("delete an employee",async({page})=>{
    const login = new LoginPage(page);
    await login.goToLoginPage();
    await login.login(loginData.username,loginData.password);

    const pimPage= new PimPage(page);
    await pimPage.goToPIMPage();
    await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();

    const deleteEmp= new deleteEmployee(page);  
    await deleteEmp.empToSearch("Lionel Messi");
    await deleteEmp.searchEmp();
    await deleteEmp.deleteEmpButon();
    await deleteEmp.confirmDeletion();
    await expect(page.getByText('SuccessSuccessfully Deleted×')).toBeVisible();
})