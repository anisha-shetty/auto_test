
import type {Page} from 'playwright';
import { expect } from 'playwright/test';

export class QaPractice{

   readonly page: Page;
   constructor(page: Page)
   {
        this.page = page; 
   }
   
    async gotoUrl(): Promise<void> {
        await this.page.goto("https://qa-practice.netlify.app/bugs-form");
        await this.page.waitForTimeout(5000);
    }

    async getHeading(): Promise<string|null> {
        return await this.page.locator('h2').textContent();
    }

    async getText(): Promise<string|null> {
        return await this.page.locator('#challengeHelp').textContent();
    }

    async getTitle(): Promise<string> {
        return await this.page.title();
    }

    async isLabelPresent(label: string): Promise<boolean>{
        return await this.page.getByLabel(label).isVisible();
    }

    async collapseSidePanel(): Promise<void> {
         await this.page.locator('#sidebarCollapse').click();
    }

    async expandSidePanel(): Promise<void> {
         await this.page.locator('#sidebarCollapse').click();
    }

    async isSidePanelDisplayed(): Promise<boolean>{
        return await this.page.locator('#sidebar').isVisible()
    }

    async getCheckboxText(): Promise<string|null> {
        return await this.page.locator('.form-check-label').textContent();
    }

    async checkCheckbox(): Promise<void> {
         await this.page.locator('#exampleCheck1').click();
    }

    async isCheckboxChecked(): Promise<boolean>{
        return await this.page.locator('#exampleCheck1').isChecked();
    }

     async clickLink(link: string) {
        await this.page.locator('text='+link).click();
    }

     async clickLoginLink() {
        await this.page.locator('a#login').click();
    }

    async isUserOnHomepage(): Promise<boolean>{
        const url = this.page.url();
        if(url.endsWith("netlify.app/"))
            return true;
        return false;
    }

    async isUserOnContactpage(): Promise<boolean>{
        const url = this.page.url();
        if(url.endsWith("contact-us"))
            return true;
        return false;
    }

     async isUserOnpage(url:string): Promise<boolean>{
        const pageUrl = this.page.url();
        if(pageUrl.endsWith(url))
            return true;
        return false;
    }

    async enterEmail(email:string): Promise<void> {
         await this.page.locator('#email').fill(email);
    }

     async enterPassword(password:string): Promise<void> {
         await this.page.locator('#password').fill(password);
    }

    async clickRecoverPasswordButton() {
        await this.page.locator('button#recover-password').click();
    }

    async getInstruction(): Promise<string|null> {
        return await this.page.locator("#message").textContent();
    }

     async clickSubmitButton() {
        await this.page.locator('#submitLoginBtn').click();
    }
    
    async getLoginError(): Promise<string|null> {
        return await this.page.locator("div[role='alert']").textContent();
    }

    async isProceedToCheckoutButtonDisabled(): Promise<boolean>{
        return await this.page.locator("text='PROCEED TO CHECKOUT'").isDisabled();
    }

    async addToCart(product:string): Promise<void> {
        const button = await this.page.locator("//span[text()='"+product+"']/parent::div/div/button");
        await expect(button).toBeVisible();
        button.click({force:true});
    }

    async getCartItemName(): Promise<string|null> {
        return await this.page.locator('.cart-item-title').textContent();
    }

    async getCartItemPrice(): Promise<string|null> {
        return await this.page.locator("span[class='cart-price cart-column']").textContent();
    }

    async getCartItemQuantity(): Promise<string|null> {
        return await this.page.locator(".cart-quantity-input").inputValue();
    }

    async getTotalPrice(): Promise<string|null> {
        return await this.page.locator(".cart-total-price").textContent();
    }

    async changeQuantityInCart(quantity:string): Promise<void> {
        await this.page.locator('.cart-quantity-input').fill(quantity);
        await this.page.keyboard.press('Tab')
    }

    async clickRemoveButton(): Promise<void>  {
        await this.page.locator('div.cart-quantity > button').click();
    }
    
     async clickProceedToCheckoutButton(): Promise<void>  {
        return await this.page.locator("text='PROCEED TO CHECKOUT'").click();
    }

    async enterPhoneNumber(number:string): Promise<void> {
         await this.page.locator('#phone').fill(number);
    }

    async enterStreet(street:string): Promise<void> {
         await this.page.locator("input[name='street']").fill(street);
    }

    async enterCity(city:string): Promise<void> {
         await this.page.locator("input[name='city']").fill(city);
    }

    async selectCountry(country:string): Promise<void> {
         await this.page.locator('#countries_dropdown_menu').selectOption(country);
    }

    async clickSubmitOrderButton(): Promise<void>  {
        return await this.page.locator('#submitOrderBtn').click();
    }

    async getConfirmationMessage(): Promise<string|null> {
        return await this.page.locator("#message").textContent();
    }

     async getPhoneNumber(): Promise<string|null> {
        return await this.page.locator("#phone").inputValue();
    }
    
     async isLogoutButtonDisplayed(): Promise<boolean>{
        return await this.page.locator('#logout').isDisabled();
    }

}