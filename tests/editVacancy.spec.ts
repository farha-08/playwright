import{test,expect}from'@playwright/test';
import { LoginPage } from '../pages/login';
import { vacanciesPage } from '../pages/vacanciesPage';
import { vacancies } from '../pages/vacancies';
import loginData from '../test_data/loginData.json';
import { recruitmentPage } from '../pages/recruitmentPage';
import updatedVacancyDetails from '../test_data/updatedVacancyDetails.json';

test('edit vacancy',async({page})=>{
    const login = new LoginPage(page);
    await login.goToLoginPage();
    await login.login(loginData.username,loginData.password);

    const recruitment=new recruitmentPage(page);
    await recruitment.goToRecruitment();
    await expect(page.getByRole('heading', { name: 'Recruitment' })).toBeVisible();


    const vacancyPage= new vacanciesPage(page);
    await vacancyPage.goToVacancies();
    await expect(page.getByRole('heading', { name: 'Vacancies' })).toBeVisible();


    for (const updatedVac of updatedVacancyDetails){
        const updated= new vacancies(page);
        await updated.searchVacancy(updatedVac.searchVacancy,updatedVac.searchTitle);
        await updated.editVacancyDetails();
        await updated.updateVacancyName(updatedVac.vacancyName);
        await updated.updateJobTitle(updatedVac.searchTitle,updatedVac.jobTitle);
        await updated.updateManager(updatedVac.hiringManager);
        await updated.saveVacancy();
        await updated.viewList();

    }
})