import{test,expect}from'@playwright/test';
import { LoginPage } from '../pages/login';
import { vacanciesPage } from '../pages/vacanciesPage';
import { addVacancy } from '../pages/addVacancy';
import loginData from '../test_data/loginData.json';
import vacancyDetails from '../test_data/vacancyDetails.json';
import { recruitmentPage } from '../pages/recruitmentPage';

test('add vacancy',async({page})=>{
    const login = new LoginPage(page);
    await login.goToLoginPage();
    await login.login(loginData.username,loginData.password);

    const recruitment=new recruitmentPage(page);
    await recruitment.goToRecruitment();
    await expect(page.getByRole('heading', { name: 'Recruitment' })).toBeVisible();

    const vacancyPage= new vacanciesPage(page);
    await vacancyPage.goToVacancies();
    await expect(page.getByRole('heading', { name: 'Vacancies' })).toBeVisible();

    
    for(const vac of vacancyDetails){
        const vacancy = new addVacancy(page);
        await vacancy.addVacancy();
        await vacancy.addVacancyDetails(vac.vacancyName);
        await vacancy.addJobTitle(vac.jobTitle);
        await vacancy.addManager(vac.hiringManager);
        await vacancy.saveVacancy();
        // await expect (page.getByText('SuccessSuccessfully Saved×')).toBeVisible();
        await vacancy.viewList();
    }
});
