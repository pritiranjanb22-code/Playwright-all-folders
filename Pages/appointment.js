import { expect } from '@playwright/test';

export class Login{
    constructor(page){
    this.select_option = page.getByLabel('Facility')
    this.checkbox = page.getByRole('checkbox', { name: 'Apply for hospital readmission' })
    this.Healthcare_Program = page.locator('span')
    this.dateF = page.getByRole('textbox', { name: 'Visit Date (Required)' })
    this.comments = page.getByRole('textbox', { name: 'Comment' })
    this.book_Appointment = page.getByRole('button', { name: 'Book Appointment' })
    }
    async selectOption(){
        await this.select_option.selectOption('Tokyo CURA Healthcare Center')
    }
    async Apply_readmission(){
        await this.checkbox.check();
    }
    async Healthcare_Program(){
        await this.Healthcare_Program.click();
    }
    async dateF(){

        await this.dateF.fill('24/04/2026');
    }
    async comments(){

        await this.comments.fill('just book it');
    }
    async book_Appointment(){
        await this.book_Appointment.click();
    }   
}
