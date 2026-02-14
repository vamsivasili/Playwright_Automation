const {test,expect,request} = require ('@playwright/test');
const {APIUtils} = require ('../utils/APIUtils.js');
const loginPayload = {userEmail: "vamsivasili@gmail.com", userPassword: "Jan!2309"};
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};
let response;
let apiContext;
let apiUtils
/**
 * This function will be the first call before any other test function call
 */
test.beforeAll( async()=>
{
  //creating a new context
  apiContext = await request.newContext();
  //calling the construction function with context and login
  apiUtils = new APIUtils(apiContext,loginPayload);
  //calling the function by adding an item and creating an order
  response = await apiUtils.createOrder(orderPayload);
});//End test

/**
 * Place the order after logging & and adding item through API Call
 */
test('@API Place the order test', async({page}) => {
   await page.addInitScript( value=> {
    window.localStorage.setItem('token', value);
    }, response.token);

    
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator(".card-body b").first().waitFor();  

   //Clicking on the order page
   await page.locator("button[routerlink*='myorders']").click();
   //You are using waitFor here because "count()" doesn't have auto wait mechanism in playwright
   await page.locator("tbody").waitFor();
   const total =  await page.locator("tbody tr").count();
   //Iterating to find out the orderId that is added to orders table
   for (let i=0; i<total; i++){
    const pageIdFromTable =  await page.locator("tbody tr").nth(i).locator("th").textContent();
    if(response.orderId.includes(pageIdFromTable)){
      await page.locator("tbody tr").nth(i).locator(".btn").first().click();
      break;
    }//End If
   }//End For
  const orderSummaryDetails = await page.locator(".col-text.-main").textContent();
  expect(response.orderId.includes(orderSummaryDetails)).toBeTruthy();
});