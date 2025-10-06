import { expect, Page } from '@playwright/test';
import { getTestData, getJsonArray, getJsonObject } from '../utils/testdatareader';
import { customLogger } from '../logger/customLogger';

export class LoginPage {

    readonly page : Page;
    readonly usernameInput;
    readonly passwordInput;
    readonly loginButton;
    readonly welcomeMessage;
    readonly productsTitle;

  constructor(page:Page) {
    this.page = page;
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.welcomeMessage = page.locator('h1');
    this.productsTitle = page.locator('.product_label'); // appears after login


  }

//const logger = new customLogger();
//const loginData = getJsonArray("loginData"); // loads from JSON file

async goto() {
    //logger.info('Navigating to login page');
    await this.page.goto('https://www.saucedemo.com');
  }

  async login(username : string, password : string) {
    //logger.info('Filling username and password');
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);

    //logger.info('Clicking login button');
    await this.loginButton.click();
  }

  async verifyLoginSuccess() {
    await expect(this.productsTitle).toBeVisible;
   // logger.info('Login successful, Products page is visible');
  }
}
