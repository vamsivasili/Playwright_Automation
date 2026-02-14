class LoginPage{

 constructor(page){
    this.page = page;
    this.userName = page.locator("#userEmail");
    this.password = page.locator("#userPassword");
    this.signInButton = page.locator("#login");
 }

async navigateUrl(){
  
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");

 }

async validateLogin(userName, password){
    await this.userName.fill(userName);
    await this.password.fill(password);
    await this.signInButton.click();
    await this.page.waitForLoadState("networkidle");
}

}//End class

module.exports = {LoginPage};