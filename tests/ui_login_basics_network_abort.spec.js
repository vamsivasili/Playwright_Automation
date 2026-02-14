const { test, expect } = require('@playwright/test');
const console = require('node:console');




test('Browser context playwright test', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    //Here you are routing the traffic to abort (blocking images) before the browser load , 
    // other use cases can be blocking the url page to get 500 server error message
   // page.route("**/*.{jpg,png,jpeg}", route=> route.abort())

    //To check the trace logs
   // page.on('request', request=> console.log(request.url()));
   // page.on('response',response=>console.log(response.url(), response.status()));


    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    const userName = page.locator("#username");
    const signIn = page.locator('#signInBtn');
    const cartTitles = page.locator(".card-body a");

    //Home Page Verification
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

    //1. Negative Testing scenario

    await userName.fill("rahulshettyacadem");
    await page.locator("#password").fill("Learning@830$3mK2");
    await signIn.click();
    console.log(await page.locator("[style *= 'block']").textContent());
    await expect(page.locator("[style *= 'block']")).toContainText('Incorrect');

    //2. Positive Testing scenario
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signIn.click();

    //pulling the first cart title and comparing it with expected result

    console.log(await cartTitles.nth(0).textContent());

    //await expect(cartTitles.nth(0).textContent()).toContainText('iphone X');

    //Note: Playwright documentation says it doesn't have the knowledge of waiting for elements to present for allTextContents()
    const text = await cartTitles.allTextContents();

    console.log(text);

});


test('Page playwright test', async ({ page }) => {

    await page.goto("https://www.google.com");

    console.log(await page.title());

    await expect(page).toHaveTitle("Google");

})

test.only('Playwright UI controls test', async ({ page }) => {

    const userName = page.locator("#username");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    await userName.fill("rahulshettyacademy");
    await page.locator("#password").fill("learning");

    //Selecting a dropdown item
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");

    //Selecting a radio button
    await page.locator(".radiotextsty").nth(1).click();
    await page.locator("#okayBtn").click();

    //Assertion to confirm that radio button is correctly selected (Test pass/fail -> control stops if test fails)
    await expect(page.locator(".radiotextsty").nth(1)).toBeChecked();

    //Gives true or false in the logs
    console.log(await page.locator(".radiotextsty").nth(1).isChecked());

    //selecting a 'checkbox'
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();

    //unchecking a 'checkbox'
    await page.locator("#terms").uncheck();

    expect(await page.locator("#terms").isChecked()).toBeFalsy();

    //await page.pause();

    const documentLink = page.locator("[href*='documents-req']");

    await expect(documentLink).toHaveAttribute("class", "blinkingText");

    //Note: await 

    //"expect" can be outside and "await" can be inside only when control is checked inside, otherwise await should be always outside
    //expect (await page.locator("#terms").isChecked()).toBeFalsy();

})

test('Multiple window Handles test', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    const documentLink = page.locator("[href *= 'documents-request']");

    const [newPage] = await Promise.all([

        context.waitForEvent('page'),
        documentLink.click(),

    ])

    const readText = await newPage.locator(".red").textContent();
    console.log(readText);
    const splitData = readText.split("@");
    const domain = splitData[1].split(" ")[0];
    await page.locator("#username").fill(domain);
    // await page.pause();
    console.log(await page.locator("#username").inputValue());
})