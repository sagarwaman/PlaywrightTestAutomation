import { Page } from '@playwright/test';
import fs from 'fs';

export default class WebCommons {
    page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async clickElement(locator: string): Promise<void> {
        await this.page.click(locator);
    }

    async goto(url: string, options?: any): Promise<void> {
        await this.page.goto(url, options);
    }

    async fillText(locator: string, value: string): Promise<void> {
        await this.page.fill(locator, value);
    }

    async getText(locator: string): Promise<string> {
        const el = await this.page.locator(locator).first();
        const txt = await el.textContent();
        return txt ? txt.trim() : '';
    }

    async getAttribute(locator: string, attribute: string): Promise<string | null> {
        return await this.page.getAttribute(locator, attribute);
    }

    async hoverElement(locator: string): Promise<void> {
        await this.page.hover(locator);
    }

    async checkElement(locator: string): Promise<void> {
        await this.page.check(locator);
    }

    async uncheckElement(locator: string): Promise<void> {
        await this.page.uncheck(locator);
    }

    async selectDropdown(locator: string, option: string): Promise<void> {
        await this.page.selectOption(locator, option);
    }

    async waitForElement(locator: string, timeout = 15000, state: 'visible' | 'attached' | 'hidden' | 'detached' = 'visible'): Promise<void> {
        await this.page.waitForSelector(locator, { timeout, state });
    }

    async isVisible(locator: string): Promise<boolean> {
        return await this.page.locator(locator).first().isVisible().catch(() => false);
    }

    async takeScreenshot(name: string): Promise<void> {
        const dir = 'screenshots';
        if (!fs.existsSync(dir)) fs.mkdirSync(dir);
        await this.page.screenshot({ path: `${dir}/${name}.png` });
    }
    async uploadFile(locator: string, filePath: string): Promise<void> {
        await this.page.setInputFiles(locator, filePath);
    }

    handleAlert(action: 'accept' | 'dismiss' = 'accept'): void {
        // Use once so we don't accumulate listeners across multiple calls
        this.page.once('dialog', async dialog => {
            if (action === 'accept') await dialog.accept();
            else await dialog.dismiss();
        });
    }
}
