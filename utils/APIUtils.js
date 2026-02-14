class APIUtils{
    constructor(apiContext, loginPayload){
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

/**
 * #1 Create a new API token for login
 * @returns token
 */
async createToken(){
    //1.Login post call
    const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: this.loginPayload
        }
    )//End post function
    const loginResponseJSON = await loginResponse.json();
    const token = loginResponseJSON.token;
 return token;
}//End function createToken()

/**
 * #2 Create a new Order
 * returns response object with token and orderId;
 */
async createOrder(orderPayload){
  let response = {};
  response.token = await this.createToken();//calling function from this class
  const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
    data : orderPayload,
        headers:{
        'Authorization' : response.token,
        'Content-Type' : 'application/json'
        },//End header
    })//orderResponse

const orderResponseJson = await orderResponse.json();
let orderId = orderResponseJson.orders[0];
response.orderId = orderId;
return response;
}//End function createOrder()

}//End class APIUtils

//Exporting the class so that other spec files can access functions from this class
module.exports = {APIUtils};