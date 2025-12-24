import {test,expect} from '@playwright/test';
import { LoginPage } from '../pages/login';
import loginData from '../test_data/loginData.json';
import { timePage } from '../pages/timePage';
import { timesheetPage } from '../pages/createTimesheet';
import { empTimePage } from '../pages/selectEmp';
import timesheetData from '../test_data/timesheetData.json';

test('create timesheet',async({page})=>{
    const login = new LoginPage(page);
    await login.goToLoginPage();
    await login.login(loginData.username,loginData.password);

    const time= new timePage(page);
    await time.goToTimePage();
    await expect(page.locator('div').filter({ hasText: /^TimeTimesheets$/ })).toBeVisible();

    const emp=new empTimePage(page);
    await emp.empToSearch("Lionel Andrés Messi");
    // const pageTime= new timePage(page);
    // await page.pause();
    // await pageTime.goToTimePage();

    const timesheet=new timesheetPage(page);
    await timesheet.createTimesheet();
    await timesheet.editTimesheet();
    await timesheet.addMoreProjects(timesheetData);
    await timesheet.submit();
    await expect(page.getByText('Timesheet Submitted')).toBeVisible();

    // await timesheet.submit();
    // await timesheet.editTimesheet();

    // await timesheet.createTimesheet('11');
    // await timesheet.addProject(timesheetData[0].projectName);
    // await timesheet.addActivity(timesheetData[0].activityName);
    // await timesheet.addTime(timesheetData[0].time);
    // await timesheet.addMore()
    
    // await timesheet.deleteProject(timesheetData.length)//should be last length onstead of 1st
        
    
    // await timesheet.save();
    
});