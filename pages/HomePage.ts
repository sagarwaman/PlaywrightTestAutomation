import WebCommons from '../utils/WebCommons';
import locatorsJson from './locators.json';

const locators = locatorsJson.home;
import cfg from '../config.json';

export default class HomePage {
    web: WebCommons;
    constructor(web: WebCommons) {
        this.web = web;
    }

    async navigate() {
        await this.web.goto(cfg.url);
    }

    async goToLogin() {
        await this.web.clickElement(locators.signupLogin);
    }

    async searchProduct(text: string) {
        await this.web.fillText(locators.searchInput, text);
        await this.web.clickElement(locators.searchButton);
    }
}
