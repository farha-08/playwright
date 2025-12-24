import{test} from "@playwright/test";
import { negateLogin } from "../pages/negateLogin";
import loginData from "../test_data/loginData.json";

test("verify login page",async({page})=>{
    const negLogin= new negateLogin(page);
    await negLogin.goToLoginPage();
    await negLogin.noDataLogin();
    await negLogin.wrongUsernameLogin(loginData.password);
    await negLogin.wrongPasswordLogin(loginData.username);
})