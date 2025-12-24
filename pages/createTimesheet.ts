import { Page ,Locator} from "@playwright/test";

export class timesheetPage{
    page:Page;
    calendar_button:Locator;
    edit_button:Locator;
    project_checkbox:Locator;
    activity:Locator;
    // time_locator:Locator;
    add_button:Locator;
    save_button:Locator;
    submit_button:Locator;
    create_button:Locator
    rows:Locator;
    

    constructor(page:Page){
        this.page=page;
        this.calendar_button=page.getByRole('textbox', { name: 'yyyy-dd-mm' });
        this.edit_button=page.getByRole('button', { name: 'Edit' });  
        this.project_checkbox=page.getByRole('textbox', { name: 'Type for hints...' });
        this.activity=page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(3);
        // this.time_locator=page.getByRole('textbox').nth(2);
        this.add_button=page.getByRole('cell', { name: ' Add Row' }).getByRole('button');
        this.save_button=page.getByRole('button', { name: 'Save' });
        this.submit_button=page.getByRole('button', { name: 'Submit' });
        this.create_button=page.getByRole('button', { name: 'Create Timesheet' });
        this.rows=page.locator('tr.orangehrm-timesheet-table-body-row');
        
    }
    
    async createTimesheet(){
        await this.create_button.click();
    }
    async editTimesheet(){
        await this.edit_button.click();
    }
    // async createTimesheet(date:string){
    //     await this.calendar_button.click();
    //     await this.page.getByText(date, { exact: true }).click();
    //     await this.edit_button.click();
        
    // }
    async addProject(rowIndex:number,projectName:string): Promise<void>{
        await this.project_checkbox.nth(rowIndex).click();
        await this.project_checkbox.nth(rowIndex).fill(projectName);
        await this.page.waitForTimeout(2000);
        // await this.page.getByText(projectName).click();
        await this.page.keyboard.down('ArrowDown');
        await this.page.keyboard.press('Enter');
    }
    // async addNew(projNum: number,projectName:string){ //???
    //     await this.page.getByRole('textbox', { name: 'Type for hints...' }).nth(projNum).fill(projectName);
    //     await this.page.waitForTimeout(2000);
    //     await this.page.getByText(projectName).click();
    // }
    async addActivity(activityName:string){
        await this.activity.click();
        await this.page.getByRole('option', { name: activityName }).click();
    }
    // async addTime(time:string){
    //     await this.row.fill(time);
    // }
    // async addTime(time:number,daytime:string){
    //     for (let i=1;i<time;i++){
    //         await this.page.locator('tr:nth-child(time) > td:nth-child(4) > .oxd-input-group > div:nth-child(2) > .oxd-input')
    //     }
    // }
    async addTime(rowIndex:number,hours:string[]):Promise<void>{
        const row= this.rows.nth(rowIndex);
        const inputs=row.locator('td.--duration-input input');

        for (let dayIndex=0;dayIndex < hours.length;dayIndex++){
            const input = inputs.nth(dayIndex);
            await input.scrollIntoViewIfNeeded();
            await input.click({force:true});
            await input.fill('');
            await input.type(hours[dayIndex]);
        }
    }
    async addNewRow(nextRowIndex:number): Promise<void>{
        await this.add_button.click();
        await this.rows.nth(nextRowIndex).waitFor({state:'visible'});

    }
    async deleteProject(num:number){
        await this.page.getByRole('button').filter({ hasText: /^$/ }).nth(num+2).click();
    }
    // async newTime(projnum:number){
    //     await this.page.locator('tr:nth-child() > td:nth-child(3) > .oxd-input-group > div:nth-child(2) > .oxd-input')
    // }
    async addMoreProjects(timesheetData:any[]):Promise<void>{
        for(let rowIndex=0; rowIndex < timesheetData.length;rowIndex++){
            const project = timesheetData[rowIndex];

            await this.addProject(rowIndex,project.projectName);
            
            await this.addActivity(project.activityName);
            
            await this.addTime(rowIndex,project.hours);

            if(rowIndex<timesheetData.length-1){
                await this.addNewRow(rowIndex+1);
            }
        }
        await this.save_button.click();
        

    }
    async save(){
        await this.save_button.click();
    }
    async submit(){
        await this.submit_button.click();
    }

}