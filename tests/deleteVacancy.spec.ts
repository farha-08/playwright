import{test,expect}from'@playwright/test';
import { LoginPage } from '../pages/login';
import { vacanciesPage } from '../pages/vacanciesPage';
import { deleteVacancies } from '../pages/deleteVacancies';
import loginData from '../test_data/loginData.json';
import { recruitmentPage } from '../pages/recruitmentPage';
import deleteVacancy from '../test_data/deleteVacancy.json'
test('delete vacancy',async({page})=>{
    const login = new LoginPage(page);
    await login.goToLoginPage();
    await login.login(loginData.username,loginData.password);

    const recruitment=new recruitmentPage(page);
    await recruitment.goToRecruitment();
    await expect(page.getByRole('heading', { name: 'Recruitment' })).toBeVisible();


    const vacancyPage= new vacanciesPage(page);
    await vacancyPage.goToVacancies();
    await expect(page.getByRole('heading', { name: 'Vacancies' })).toBeVisible();


    for (const deleteVacay of deleteVacancy){
        const deleted= new deleteVacancies(page);
        await deleted.searchVacancy(deleteVacay.jobTitle,deleteVacay.vacancyToDelete,deleteVacay.hiringManager);
        await deleted.deleteVacancy();
        await deleted.confirmDelete();
        await deleted.searchAfterDelete();
        
    }
    
});