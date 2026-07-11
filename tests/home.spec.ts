import { test, expect } from '@playwright/test';
import WebCommons from '../utils/WebCommons';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import config from '../config.json';

test('Home page shows signup/login link', async ({ page }) => {
    const web = new WebCommons(page);
    const home = new HomePage(web);
    const login = new LoginPage(web);
    await home.navigate();
    await home.goToLogin();
    const visible = await login.isEmailInputVisible();
    expect(visible).toBeTruthy();
});
