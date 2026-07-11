import { test, expect } from '@playwright/test';
import WebCommons from '../utils/WebCommons';
import LoginPage from '../pages/LoginPage';
import config from '../config.json';

test('Login page shows email input', async ({ page }) => {
    const web = new WebCommons(page);
    const login = new LoginPage(web);
    await login.navigate();
    const visible = await login.isEmailInputVisible();
    expect(visible).toBeTruthy();
});
