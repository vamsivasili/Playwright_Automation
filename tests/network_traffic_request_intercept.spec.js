const { test, expect, request } = require('@playwright/test');

test("Post network traffic request intercept", async ({ page }) => {

    const products = page.locator(".card-body");
    const productName = 'ADIDAS ORIGINAL';
    //1. Happy path of Login page
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("vamsivasili@gmail.com");
    await page.locator("#userPassword").fill("Jan!2309");
    await page.locator("#login").click();

    await page.locator("button[routerlink*='myorders']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        //You are passing an incorrect order number to check if you are getting correct error message
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=877708f8c941646b7ab8bc50" })
    );

    //Before you click the below view button intercept the order request traffic
    await page.locator("button:has-text('view')").first().click();
    //await page.pause();
    console.log(await page.locator(".blink_me").textContent());
    await expect (page.locator(".blink_me")).toHaveText("You are not authorize to view this order");

});