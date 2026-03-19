import { test, expect } from '@playwright/test'
import { Login } from '../Pages/login'
import data from '../testData/loginData.json'

test('Valid login test', async ({ page }) => {
    const login = new Login(page);
    await login.navigate()
    await login.filling_username$password(data[0].username, data[0].password)
    await login.submit()
    
    // Add assertions to verify successful login
    await expect(page).toHaveURL(/dashboard|home|welcome/i) // adjust based on your app
})
