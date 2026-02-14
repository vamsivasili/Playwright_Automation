// @ts-check
const { defineConfig, devices } = require('@playwright/test');


const config = ({

  //Runs all tests that are in "tests" folder
  testDir: './tests',

  //Default timeout is 30 seconds for all playwright actions except assertions, If we need to give more time we have use below command
  //During debugging of script, you can increase the timeout for long
  timeout : 10 * 2000,
 
  //For handling timeout in playwright assertions
  expect : {
 
    timeout : 8000

  },

 reporter : 'html',
  use : {

    browserName : 'chromium', // For firefox -> 'firefox' and for Safari -> 'webkit'
    headless : false,
  //  screenshot : 'on', --To keep all the logs, 
  //  screenshot : 'off' -- To turn off all the logs
  //  screenshot : 'only-on-failure' --capture screenshot after test failure
    screenshot : 'off',
  
 
  //To keep logs of failed cases
    trace : 'retain-on-failure', 
  }
  
});//End config

module.exports = config