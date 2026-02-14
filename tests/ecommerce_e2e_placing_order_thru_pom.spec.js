
const { test, expect } = require('@playwright/test');
const { POManager } = require("../pageobjects/POManager");

const {customtest} = require('../testdata/test-base');

//JSON -> String -> JavaScript (Reading the tesdata)
const dataset = JSON.parse(JSON.stringify(require("../testdata/client_app_login_PO_test_data.json")));

for (const data of dataset) {
test(`@Web Client app login test for product ${data.productName}`, async ({ page }) => {
  const poManager = new POManager(page);
  //Login process 
  const loginPage = poManager.getLoginPage();
  await loginPage.navigateUrl();
  await loginPage.validateLogin(data.userName, data.password);
  //Dashboard process
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchProductsAddCart(data.productName);
  await dashboardPage.navigateToCartAndVerifyProduct(data.productName);
  //Checkout process
  const checkoutPage = poManager.getCheckoutPage();
  await checkoutPage.navigateToCheckout();
  const orderId = await checkoutPage.completeCheckoutProcess(data.userName);
  //Order verify process
  const orderPage = poManager.getOrderPage();
  await orderPage.verifyOrder(orderId);
})//End test
}//End for

customtest('Client App login', async ({page,testDataForOrder})=> {
  const poManager = new POManager(page);
  //Login process 
  const loginPage = poManager.getLoginPage();
  await loginPage.navigateUrl();
  await loginPage.validateLogin(testDataForOrder.userName, testDataForOrder.password);
  //Dashboard process
  const dashboardPage = poManager.getDashboardPage();
  await dashboardPage.searchProductsAddCart(testDataForOrder.productName);
  await dashboardPage.navigateToCartAndVerifyProduct(testDataForOrder.productName);

}) 