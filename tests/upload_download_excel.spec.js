import { test, expect } from '@playwright/test';

import * as path from 'path';
//Importing the library
const ExcelJS = require('exceljs');

//Creating the object
const workbook = new ExcelJS.Workbook();
let output = { row: -1, column: -1 };
let workSheetPath = '/Users/xvxv021/Downloads/download.xlsx';
let downloadPath = '/Users/xvxv021/Downloads/';
let searchText = "Papaya";
let replaceText = "350";

//Approach 2 by creating a function
async function writeExcelTest(searchText, replaceText, workSheetPath) {
    //creating and object in java to have dynamic data    
    await workbook.xlsx.readFile(workSheetPath);
    const worksheet = workbook.getWorksheet('Sheet1');
    //const searchText = 'Grapes';
    await read_excel(worksheet, searchText);
    const cell = worksheet.getCell(output.row, output.column + 2);
    console.log(cell.row + " " + cell.col);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(workSheetPath);
    console.log("New data " + replaceText + " is updated in excel sheet");
}



async function read_excel(worksheet, searchText) {
    //Iterating through each row of excel sheet
    worksheet.eachRow((row, rowNumber) => {
        //Iterating through each row values in each columns
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                output.row = rowNumber;
                output.column = colNumber;
                console.log(`Value found in Row Number->` + output.row + " " + `Column Number->` + output.col);
            }

        })//End each cell
    }//End each row
    )//End method

}


test('page upload and download', async ({ page }) => {

    //const downloadDir = path.resolve(__dirname, 'Downloads');
    //console.log(downloadDir);
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");

    const downloadPromise = page.waitForEvent("download")
    //await page.getByRole('button', { name: 'Download' }).click();
    await page.locator("#downloadButton").click();
    const download = await downloadPromise;

    // Use the suggested filename to create the final path
    //const suggestedFileName = download.suggestedFilename();
    // const savePath = path.join(downloadDir, suggestedFileName);

    // Wait for the download process to complete and save the downloaded file somewhere.
    await download.saveAs(downloadPath + download.suggestedFilename());

    //Function call
    writeExcelTest(searchText, replaceText, workSheetPath);
    //Uploading the updated file to the excel sheet 
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles(workSheetPath);

    const textLocator = page.getByText(searchText);
    const desiredRow =  await page.getByRole('row').filter({has :textLocator});
    await expect(desiredRow.locator("#cell-4-undefined")).toContainText(replaceText);

})