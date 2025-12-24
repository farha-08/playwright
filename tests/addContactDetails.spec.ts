import {test,expect} from "@playwright/test";
import { LoginPage } from "../pages/login";
import { PimPage } from "../pages/pimPage";
import { addContactDetails } from "../pages/addContactDetails";
import loginData from "../test_data/loginData.json";
import contactDetails from "../test_data/contactDetails.json";

test("verify add contact details",async({page})=>{
    const login = new LoginPage(page);
    await login.goToLoginPage();
    await login.login(loginData.username,loginData.password);

    const pimPage= new PimPage(page);
    await pimPage.goToPIMPage();
    await expect(page.getByRole('heading', { name: 'PIM' })).toBeVisible();

    for(const contactDets of contactDetails){
        const contactDetails= new addContactDetails(page);
        await contactDetails.empToSearch(contactDets.name);
        await contactDetails.searchEmp();
        await contactDetails.editEmpDetails();
        await contactDetails.goToContactDetails();
        await expect(page.getByRole('heading', { name: 'Contact Details' })).toBeVisible();
        await contactDetails.addAdress(contactDets.street1,contactDets.street2,contactDets.city,contactDets.country,contactDets.postalCode);
        await contactDetails.country_checkbox(contactDets.country);
        await contactDetails.telephoneDetails(contactDets.home,contactDets.mobile,contactDets.work);
        await contactDetails.email_details(contactDets.workMail,contactDets.other);
        await contactDetails.save_contactDetails();
        await expect(page.getByText('SuccessSuccessfully Updated×')).toBeVisible();
        await contactDetails.add_attachment();
        await contactDetails.select_file();
        await contactDetails.upload_file(contactDets.filePath);
        await contactDetails.save_attachment();
        // await expect(page.getByText('SuccessSuccessfully Updated×')).toBeVisible();
    }
}

)