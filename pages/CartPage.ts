import WebCommons from '../utils/WebCommons';
import locatorsJson from './locators.json';

const locators = locatorsJson.cart;

export default class CartPage {
    web: WebCommons;
    constructor(web: WebCommons) {
        this.web = web;
    }

    async openCart() {
        await this.web.clickElement(locators.cartButton);
    }
}
