import {test, expect} from '@playwright/test';

test('Select a calender from a web page test', async({page}) =>{

    const month = '5';
    const day = '14';
    const year = '2027';

    const expectedList = [month, day, year];
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();

    //Selecting a year
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.getByText(year).click();

    //Selecting a month
    await page.locator(".react-calendar__year-view__months__month").nth(Number(month)-1).click();

    //Selecting a date
    await page.locator("//abbr[text() ='"+day+"']").click();

    //Verifying if the date is selected correctly or not
    const inputs = page.locator("react-date-picker__inputGroup");
    for(let i=0; i<expectedList.length; i++){
       const value = await inputs.nth(i).inputValue();
       expect(value.equals(expectedList[i]));
    }

    /*for (let index = 0; index <inputs.length; index++)
        {
            const value =inputs[index].getAttribute("value");
            expect(value).toEqual(expectedList[index]);
        }    */
  }
)