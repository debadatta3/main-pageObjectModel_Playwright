import {Locator, Page, expect} from '@playwright/test'

export class logIn
{
    private page: Page;
    private username: Locator;
    private password: Locator;
    private logIn: Locator;
    private error: Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.username=page.locator('#txtUsername');
        this.password=page.locator('#txtPassword')
        this.logIn=page.locator('#btnLogin')
        this.error=page.getByText('Invalid credentials')
    }

   async login(url:string, username: string, password: string){
        await this.page.goto(url);
        await this.username.fill(username);
        await this.password.fill(password);
        await this.logIn.click();
        await expect.soft(this.error).not.toBeVisible();
    }
}
