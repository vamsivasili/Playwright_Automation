const { expect } = require('@playwright/test');
class CheckoutPage {

    constructor(page) {
        this.page = page;
        this.checkout = page.locator("text=Checkout");
        this.submitOrder = page.locator(".action__submit");

    }

    async navigateToCheckout() {
        await this.checkout.click();
    }

    async completeCheckoutProcess(userName) {

        await this.page.locator("input[placeholder = 'Select Country']").pressSequentially("ind");
        const dropdown = this.page.locator(".ta-results");
        await dropdown.waitFor();
        const totalCount = await dropdown.locator("button").count();
        console.log(totalCount);
        for (let i = 0; i < totalCount; i++) {
            const countryName = await dropdown.locator("button").nth(i).textContent();
            console.log(countryName);
            if (countryName === ' India') {
                await dropdown.locator("button").nth(i).click();
                break;
            }//end if
        }//end for
        await this.page.locator("input[type = 'text']").nth(1).fill("123");
        await this.page.locator("input[type = 'text']").nth(2).fill("Vamsi Krishna Vasili");
        await this.page.locator("input[type = 'text']").nth(3).fill("test");
        expect(this.page.locator(".user__name [type = 'text']").first()).toHaveText(userName);
        await this.submitOrder.click();
        expect(this.page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        const orderId = await this.page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        return orderId;
    }

}//End class

module.exports = { CheckoutPage };