import { Page , Locator } from "@playwright/test";

export class LoginPage{
    private readonly page:Page;
    //Locators
    private readonly txtEmailAddress: Locator;
    private readonly txtPassword:Locator;
    private readonly btnLogin:Locator;
    private readonly txtErrorMessage:Locator;

    constructor(page:Page){
        this.page=page;
        this.txtEmailAddress=page.locator('#input-email');
        this.txtPassword=page.locator('#input-password');
        this.btnLogin=page.locator('input[value="Login"]');
        this.txtErrorMessage=page.locator('.alert-danger.alert-dismissible');
    }

    async setEmail(email:string){
        await this.txtEmailAddress.fill(email);
    }
    async setPassword(pwd:string){
        await this.txtEmailAddress.fill(pwd);
    }
    async clickLogin(){
        await this.btnLogin.click();
    }

}