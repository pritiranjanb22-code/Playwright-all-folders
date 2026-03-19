import { expect } from '@playwright/test';

export class Login{
    constructor(page){
        this.page = page
        this.Appointmentbtn = page.getByRole('link', { name: 'Make Appointment' })
        this.Username = page.getByLabel('Username')
        this.Password = page.getByLabel('Password')
        this.button_Login = page.getByRole('button', { name: 'Login' })
    }
    async navigate(){
        await this.page.goto('https://katalon-demo-cura.herokuapp.com/');
        await this.Appointmentbtn.click()
    }
    async filling_username$password(Username,Password){
        await this.Username.fill(Username);
        await this.Password.fill(Password);

    }
    async submit(){
        await this.button_Login.click()
    }

        

    
}


// test('test', async ({ page }) => {
//   await page.getByRole('checkbox', { name: 'Apply for hospital readmission' }).check();
//   await page.locator('span').click();
//   await page.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
//   await page.getByRole('textbox', { name: 'Visit Date (Required)' }).fill('24/04/2026');
//   await page.getByRole('textbox', { name: 'Comment' }).click();
//   await page.getByRole('textbox', { name: 'Comment' }).fill('just book it');
//   await page.getByRole('button', { name: 'Book Appointment' }).click();
// })