import type {Browser, Page} from 'playwright';
import {chromium} from 'playwright';
import {Given, When, Then} from '@cucumber/cucumber'
import {expect} from '@playwright/test';
import {QaPractice} from '../pages/qapractice.ts';

let browser: Browser;
let page: Page;
let qapractice: QaPractice;

Given('i open the homepage', async()=>{
    browser = await chromium.launch({headless:false});
    page = await browser.newPage();
    qapractice = new QaPractice(page);
    qapractice.gotoUrl();
})

Given('i validate pageheading {string}', async(heading:string)=>{
    const getHeading = await qapractice.getHeading();
    expect(getHeading).toBe(heading);
})

Given('i validate pagetext {string}', async(text:string)=>{
    const getText = await qapractice.getText();
    expect(getText).toBe(text);
})

Given('i validate pagetitle {string}', async(title:string)=>{
    const getTitle = await qapractice.getTitle();
    expect(getTitle).toBe(title);
})

Given('i validate {string} fieldlabel', async(label:string)=>{
    const check = await qapractice.isLabelPresent(label);
    expect(check).toBe(true);
})

When('i collapse the sidepanel', async()=>{
    qapractice.collapseSidePanel();
})

When('i expand the sidepanel', async()=>{
    qapractice.collapseSidePanel();
})

Then('i validate sideplanel not displayed', async()=>{
    const check = await qapractice.isSidePanelDisplayed();
    expect(check).toBe(false);
})

Then('i validate sideplanel displayed', async()=>{
    const check = await qapractice.isSidePanelDisplayed();
    expect(check).toBe(true);
})

Given('i validate checkbox text {string}', async(text:string)=>{
    const getText = await qapractice.getCheckboxText();
    expect(getText).toBe(text);
})

When('i check checkbox', async()=>{
    qapractice.checkCheckbox();
})

When('i validate checkbox is checked', async()=>{
    const check = await qapractice.isCheckboxChecked();
    expect(check).toBe(true);
})

When('i click {string} link', async(link:string)=>{
    await qapractice.clickLink(link);
})

When('i validate navigation to homepage', async()=>{
    const check = await qapractice.isUserOnHomepage();
    expect(check).toBe(true);
})

When('i validate navigation to contactpage', async()=>{
    const check = await qapractice.isUserOnContactpage();
    expect(check).toBe(true);
})

Then('i open recoverpassword page', async()=>{
    await qapractice.clickLink("Forms");
    await qapractice.clickLink("Recover password");
})

When('i click recoverpassword button', async()=>{
    await qapractice.clickRecoverPasswordButton();
})

Then('i see recoverpassword instruction {string}', async(instruction:string)=>{
      const check = await qapractice.getInstruction();
     expect(check).toBe(instruction);
})

Then('i donot see recoverpassword instruction {string}', async(instruction:string)=>{
      const check = await qapractice.getInstruction();
     expect(check).not.toBe(instruction);
})

Then('i open login page', async()=>{
    await qapractice.clickLink("Forms");
    await qapractice.clickLoginLink();
})

Then('i enter email {string}', async(email:string)=>{
    await qapractice.enterEmail(email);
})

Then('i enter password {string}', async(password:string)=>{
    await qapractice.enterPassword(password);
})

When('i click submit button', async()=>{
    await qapractice.clickSubmitButton();
})

Then('i validate error {string}', async(error:string)=>{
    const getError = await qapractice.getLoginError();
    expect(getError).toBe(error);
})

Then('i enter valid email and password', async()=>{
    await qapractice.enterEmail("admin@admin.com");
    await qapractice.enterPassword("admin123");
})

Then('i validate navigation to {string} page', async(url:string)=>{
     const check = await qapractice.isUserOnpage(url);
     expect(check).toBe(true);
})

Then('i successfully login', async()=>{
     browser = await chromium.launch({headless:false});
    page = await browser.newPage();
    qapractice = new QaPractice(page);
    qapractice.gotoUrl();
     await qapractice.clickLink("Forms");
    await qapractice.clickLoginLink();
    await qapractice.enterEmail("admin@admin.com");
    await qapractice.enterPassword("admin123");
    await qapractice.clickSubmitButton();

})

When('i validate proceedtocheckout button disabled', async()=>{
    const check = await qapractice.isProceedToCheckoutButtonDisabled();
     expect(check).toBe(true);
})

Then('i add product {string} to cart', async(product:string)=>{
     await qapractice.addToCart(product);
})

Then('i validate item name in cart {string}', async(name:string)=>{
      const check = await qapractice.getCartItemName();
     expect(check).toBe(name);
})

Then('i validate price in cart {string}', async(price:string)=>{
      const check = await qapractice.getCartItemPrice();
     expect(check).toBe(price);
})

Then('i validate quantity in cart {string}', async(quantity:string)=>{
      const check = await qapractice.getCartItemQuantity();
     expect(check).toBe(quantity);
})

Then('i validate totalprice {string}', async(totalprice:string)=>{
      const check = await qapractice.getTotalPrice();
     expect(check).toBe(totalprice);
})

Then('i change quantity to {string}', async(quantity:string)=>{
     await qapractice.changeQuantityInCart(quantity);
})

Then('i click remove button', async()=>{
    await qapractice.clickRemoveButton();
})

Then('i click proceedtocheckout button', async()=>{
    await qapractice.clickProceedToCheckoutButton();
})

Then('i enter phonenumber {string}', async(number:string)=>{
    await qapractice.enterPhoneNumber(number);
})

Then('i enter street {string}', async(street:string)=>{
    await qapractice.enterStreet(street);
})

Then('i enter city {string}', async(city:string)=>{
    await qapractice.enterCity(city);
})

Then('i enter country {string}', async(country:string)=>{
    await qapractice.selectCountry(country);
})

Then('i click submitorder button', async()=>{
    await qapractice.clickSubmitOrderButton();
})

Then('i see confirmation message {string}', async(name:string)=>{
      const check = await qapractice.getConfirmationMessage();
     expect(check).toBe(name);
})

Then('i donot see confirmation message {string}', async(name:string)=>{
      const check = await qapractice.getConfirmationMessage();
     expect(check).not.toBe(name);
})

Then('i see phonenumber empty', async()=>{
      const check = await qapractice.getPhoneNumber();
     expect(check).toBe('');
})

Then('i refresh page', async()=>{
     await page.reload();
})

Then('i see logout button displayed', async()=>{
      const check = await qapractice.isLogoutButtonDisplayed();
     expect(check).toBe(true);
})

Then('i close browser', async()=>{
     await page.close();
})



