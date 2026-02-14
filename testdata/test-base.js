const base  = require("@playwright/test");

 
 exports.customtest = base.test.extend(
    {
     testDataForOrder: {
            productName: "ADIDAS ORIGINAL",
            userName: "vamsivasili@gmail.com",
            password: "Jan!2309"
        }
    }
) 