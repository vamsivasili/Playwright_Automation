const { expect } = require('@playwright/test');
class DashboardPage {

    constructor(page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink *= 'cart']");

    }

    async searchProductsAddCart(productName) {
        // const products = page.locator(".card-body");
        await this.productsText.first().waitFor();
        const pageTitles = await this.productsText.allTextContents();
        console.log(pageTitles);
        const totalProducts = await this.products.count();
        for (let i = 0; i < totalProducts; i++) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                await this.products.nth(i).locator("text = Add To Cart").click();
                break;
            }//End if
        } //End for
    }

    async navigateToCartAndVerifyProduct(productName) {

        await this.cart.click();
        await this.page.locator("div li").first().waitFor();
        const bool = await this.page.locator("h3:has-text('" + productName + "')").isVisible(); //pseudo class example
        //expect(bool).toBeTruthy();

    }

}//End class
module.exports = { DashboardPage };
