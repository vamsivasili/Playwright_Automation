
const {test, expect} = require ('@playwright/test')

let webContext;

test.beforeAll(async({browser})=>{
   const context = await browser.newContext();
   const page = await context.newPage();
 //1.Happy path of Login page
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill("vamsivasili@gmail.com");
    await page.locator("#userPassword").fill("Jan!2309");
    await page.locator("#login").click();
    await page.locator(".card-body b").first().waitFor();  
    await context.storageState({path: 'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});

})

test ('Verify page titles', async({}) => {

    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    const products = page.locator(".card-body");
    const productName = 'ADIDAS ORIGINAL';
   // Displaying all the product items
    const pageTitles = await page.locator(".card-body b").allTextContents();
    console.log(pageTitles);

})

test('Login page practice playwright test', async({}) => {

    const page = await webContext.newPage();

    await page.goto("https://rahulshettyacademy.com/client/");

    const products = page.locator(".card-body");
    const productName = 'ADIDAS ORIGINAL';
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

   await page.locator("text=Checkout").click();
   await page.locator("input[placeholder = 'Select Country']").pressSequentially("ind");

   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const totalCount = await dropdown.locator("button").count();
   console.log(totalCount);

   for (let i=0; i<totalCount; i++){
     const countryName = await dropdown.locator("button").nth(i).textContent();
     console.log(countryName);
     if (countryName === ' India'){
      await dropdown.locator("button").nth(i).click();
      break;
     }//end if
   }//end for

   await page.locator("input[type = 'text']").nth(1).fill("123");
   await page.locator("input[type = 'text']").nth(2).fill("Vamsi Krishna Vasili");
   await page.locator("input[type = 'text']").nth(3).fill("test");
   expect (page.locator(".user__name [type = 'text']").first()).toHaveText("vamsivasili@gmail.com");
   await page.locator(".action__submit").click();
   expect (page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const pageId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(pageId);
   await page.locator("button[routerlink*='myorders']").click();
   //You are using waitFor here because "count()" doesn't have auto wait mechanism in playwright
   await page.locator("tbody").waitFor();
   const total =  await page.locator("tbody tr").count();
   for (let i=0; i<total; i++){
    const pageIdFromTable =  await page.locator("tbody tr").nth(i).locator("th").textContent();
    if(pageId.includes(pageIdFromTable)){
      console.log("Page Id found in order History");
      await page.locator("tbody tr").nth(i).locator(".btn").first().click();
      break;
    }//End If

   }//End For

  const orderSummaryDetails = await page.locator(".col-text.-main").textContent();
  expect(pageId.includes(orderSummaryDetails)).toBeTruthy();

})