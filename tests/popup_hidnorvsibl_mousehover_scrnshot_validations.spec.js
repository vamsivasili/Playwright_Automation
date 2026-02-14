import { test, expect } from '@playwright/test';

//test.describe.configure({mode:'parallel'})
test.only("@Web Additional popup validations", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    
    
    //await page.goto("https://google.com");
    //await page.goBack();
    //await page.goForward();

    //No matter where ever the popup button click step is placed in the test
    //it always looks for the  'page.on' dialog event through out the test if it is present it will accept
    await page.locator("#confirmbtn").click();

    //Text box hide/visible check
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("[id=displayed-text]")).toBeHidden();

    //Selecting a popup dialog box (clicking a button that alerts popup dialog box)
    await page.locator("#confirmbtn").click();
    page.on('dialog', dialog => dialog.accept());

    //await page.pause();
    //Mouse hover over
    await page.locator("#mousehover").hover();
    await page.locator(".mouse-hover-content a").last().click();


    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href ='lifetime-access']:visible").click();
    const textCheck = await framePage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);

}

);

test("Screenshot and visual comparison testing", async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.locator("#confirmbtn").click();
    //Text box hide/visible check
    await expect(page.locator("#displayed-text")).toBeVisible();
   //capturing screenshot at locator level
    await page.locator("#displayed-text").screenshot({path:'screenshot1.jpg'});
    await page.locator("#hide-textbox").click();
    //capturing the screenshot at page level syntax
    await page.screenshot({path:'screenshot.jpg'});
    await expect(page.locator("[id=displayed-text]")).toBeHidden();

});

test.skip("Visual testing",async({page})=>{

    await page.goto("https://google.com");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})