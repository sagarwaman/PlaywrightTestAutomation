import { defineConfig } from '@playwright/test';
import cfg from './config.json';

export default defineConfig({
    testDir: './tests',
    timeout: 30000,
    reporter: [['list'], ['allure-playwright', { outputFolder: 'allure-results' }]],
    use: {
        baseURL: cfg.url || 'https://automationexercise.com',
        headless: true,
        viewport: { width: 1280, height: 720 },
        screenshot: 'only-on-failure'
    }
});