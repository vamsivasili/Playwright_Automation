const {test, expect, request} = require ('@playwright/test');

const {APIUtils} = require ('../utils/APIUtils.js');

const loginPayload = {userEmail: "vamsivasili@gmail.com", userPassword: "Jan!2309"};

const orderPayload = {orders: [{country: "India", productOrderedId: "6960eae1c941646b7a8b3ed3"}]};

//let token;
//let orderId;

let response;

//This function will be the first call before any other test function call
test.beforeAll( async()=>
{

  //1.Login post call
 const apiContext = await request.newContext();

const apiUtils = new APIUtils(apiContext,loginPayload);
     // token = apiUtils.createToken();
      response = await apiUtils.createOrder(orderPayload);

 /*const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
{
    data: loginPayload
}
)//End post function

console.log(loginResponse.status());
expect( loginResponse.ok()).toBeTruthy();
const loginResponseJSON = await loginResponse.json();
token = loginResponseJSON.token;
console.log(token); */

//2. Order Post call

/*
const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {

data : orderPayload,
headers:{
 'Authorization' : token,
 'Content-Type' : 'application/json'

},//End header
})//orderResponse

const orderResponseJson = await orderResponse.json();
console.log(orderResponseJson);
orderId = orderResponseJson.orders[0]; */


});//End test



//This function will be called before the test function
test.beforeEach(()=>{})

test.skip('Place the order test', async({page}) => {
//const apiUtils = new APIUtils(apiContext,loginPayload);
//const token = apiUtils.createToken();
//const orderId = apiUtils.createOrder(orderPayload);

   await page.addInitScript( value=> {
    window.localStorage.setItem('token', value);
   }, response.token);


    const products = page.locator(".card-body");
    //const productName = 'iphone 13 pro';  
    const productName = 'ADIDAS ORIGINAL';
    await page.goto("https://rahulshettyacademy.com/client/");
    
    await page.locator(".card-body b").first().waitFor();  
   // Displaying all the product items
    const pageTitles = await page.locator(".card-body b").allTextContents();
    console.log(pageTitles);

    const totalProducts = await products.count();
    for(let i=0; i<totalProducts; i++){
      if (await products.nth(i).locator("b").textContent() === productName){
        await products.nth(i).locator("text = Add To Cart").click();
        break;
      }//End if
    } //End for

   await page.locator("[routerlink *= 'cart']").click();
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible(); //pseudo class example
   expect(bool).toBeTruthy();

   
   await page.locator("button[routerlink*='myorders']").click();

   //You are using waitFor here because "count()" doesn't have auto wait mechanism in playwright
   await page.locator("tbody").waitFor();
  
   const total =  await page.locator("tbody tr").count();
   for (let i=0; i<total; i++){
    const pageIdFromTable =  await page.locator("tbody tr").nth(i).locator("th").textContent();
    if(response.orderId.includes(pageIdFromTable)){
      console.log("Page Id found in order History");
      await page.locator("tbody tr").nth(i).locator(".btn").first().click();
      break;
    }//End If

   }//End For

  const orderSummaryDetails = await page.locator(".col-text.-main").textContent();
  expect(response.orderId.includes(orderSummaryDetails)).toBeTruthy();


});