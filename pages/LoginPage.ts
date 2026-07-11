import WebCommons from '../utils/WebCommons';
import locatorsJson from './locators.json';
import cfg from '../config.json';

const locators = locatorsJson.login;

export default class LoginPage {
    web: WebCommons;
    constructor(web: WebCommons) {
        this.web = web;
    }

    async navigate() {
        const loginUrl = `${cfg.url.replace(/\/$/, '')}/login`;
        await this.web.goto(loginUrl);
    }

    async login(email: string, password: string) {
        await this.web.waitForElement(locators.emailInput);
        await this.web.fillText(locators.emailInput, email);
        await this.web.fillText(locators.passwordInput, password);
        await this.web.clickElement(locators.loginButton);
    }

    async getLoggedInLabel() {
        return await this.web.getText(locators.loggedInLabel);
    }

    async isEmailInputVisible() {
        return await this.web.isVisible(locators.emailInput);
    }
}
