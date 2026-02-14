const { test, expect } = require('@playwright/test');
class OrderPage {
    constructor(page) {
        this.page = page;
        this.myOrder = page.locator("button[routerlink*='myorders']");
        this.orderTableBody = page.locator("tbody");
        this.orderTableRow = page.locator("tbody tr");
    }

    async verifyOrder(orderId) {

        await this.myOrder.click();
        //You are using waitFor here because "count()" doesn't have auto wait mechanism in playwright
        await this.orderTableBody.waitFor();
        const total = await this.orderTableRow.count();
        for (let i = 0; i < total; i++) {
            const pageIdFromTable = await this.orderTableRow.nth(i).locator("th").textContent();
            if (orderId.includes(pageIdFromTable)) {
                console.log("Order Id found in order History");
                await this.orderTableRow.nth(i).locator(".btn").first().click();
                break;
            }//End If

        }//End For
        const orderSummaryDetails = await this.page.locator(".col-text.-main").textContent();
        expect(orderId.includes(orderSummaryDetails)).toBeTruthy();
    }

}//End class

module.exports = { OrderPage };