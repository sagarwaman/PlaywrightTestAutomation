import { test as base } from '@playwright/test';
import WebCommons from '../utils/WebCommons';

type Fixtures = {
    web: WebCommons;
};

export const test = base.extend<Fixtures>({
    web: async ({ page }, use) => {
        const web = new WebCommons(page);
        await use(web);
    }
});

export const expect = test.expect;
