const { test, expect, request } = require('@playwright/test');
const { APIUtils } = require('../utils/APIUtils.js');
const loginPayload = { userEmail: "vamsivasili@gmail.com", userPassword: "Jan!2309" };
const orderPayload = { orders: [{ country: "India", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
const fakePayloadOrders = { data: [], message: "No Orders" };
let response;
let apiContext;
let apiUtils
/**
 * This function will be the first call before any other test function call
 */
test.beforeAll(async () => {
  //creating a new context
  apiContext = await request.newContext();

  //calling the construction function with context and login
  apiUtils = new APIUtils(apiContext, loginPayload);

  //calling the function by adding an item and creating an order
  response = await apiUtils.createOrder(orderPayload);
});//End test

/**
 * Place the order after logging & and adding item through API Call
 */
test('Place the order test', async ({ page }) => {
  await page.addInitScript(value => {
    window.localStorage.setItem('token', value);
  }, response.token);

  await page.goto("https://rahulshettyacademy.com/client/");
  await page.locator(".card-body b").first().waitFor();
  await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route => {
      //Intercepting response -> API Response -> {playwright fake response} -> browser
      const response = await page.request.fetch(route.request()); //Grabbing the response through api call

      let body = JSON.stringify(fakePayloadOrders);
      route.fulfill({
        response,
        body,
      }
      )
    }
  );


  // await page.pause();

  //Clicking on the order page
  await page.locator("button[routerlink*='myorders']").click();

  await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
  console.log(await page.locator(".mt-4").textContent());


});