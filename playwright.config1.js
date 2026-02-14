// @ts-check
const { defineConfig, devices } = require('@playwright/test');


const config = ({

  //Runs all tests that are in "tests" folder
  testDir: './tests',
  
  //Retrying the flaky or failed tests can be due to sync issues or network related issues
  retries: 1,

  //Running tests in parallel
  workers: 3, //By default it runs on 5 workers

  //Default timeout is 30 seconds for all playwright actions except assertions, If we need to give more time we have use below command
  //During debugging of script, you can increase the timeout for long
  timeout : 10 * 3000,
 
  //For handling timeout in playwright assertions
  expect : {
 
    timeout : 8000

  },

 reporter : 'html',
 projects : [
 {
   name : 'chrome',
    use : {
      browserName : 'chromium',
      headless : false,
      screenshot : 'off',
      video : 'retain-on-failure', 
      trace : 'retain-on-failure',
      ignoreHttpsErrors: true, //For handling SSL certification errors
      permissions:['geolocation'], //To allow the popup "Google want's to allow you to know your location"
      
      //viewport : {width:720, height:720}, //For mobile friendly web responsive
      
     //...devices['Moto G4'], //For selecting device mode


    }
  }, 
  {
    name : 'safari',
    use : {
      browserName : 'webkit',
      headless : false,
      screenshot : 'off',
    //To keep logs of failed cases
      trace : 'retain-on-failure',
      ...devices['iphone 11'],
    }

  }

 ]
  

 
  
});//End config

module.exports = config