import {test} from "@playwright/test";
import { LoginPage }from "../pages/login"; 
import loginData from "../test_data/loginData.json";
import { log } from "console";

test("Verify login",async({page})=>{
    const login = new LoginPage(page);
    await login.goToLoginPage();
    await login.login(loginData.username,loginData.password);
});