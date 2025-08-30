import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';
import { getTestData, getJsonArray, getJsonObject } from '../utils/testdatareader';
import { customLogger } from '../logger/customLogger';

const logger = new customLogger();
test('has title', async ({ page }) => {

const user = getJsonObject("user");
console.log(user);
console.log(user.role); 
const ids = getJsonArray("ids");
console.log(ids[0]); // 101
    const url = getTestData("base_url")
    console.log("base url is " + url)
  await page.goto(url,{timeout : 60000});

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

// const loginData = [  
//  { username: 'standard_user', password: 'secret_sauce' },   // valid creds
//  { username: 'locked_out_user', password: 'secret_sauce' }, // locked user
//  { username: 'invalid_user', password: 'wrong_pass' }       // invalid creds    
// ]

// test.describe('Login Tests with Data Provider', () => {
//     for (const data of loginData){
//     test(`Login test with username: ${data.username}`, async ({ page }) => {
//      await page.goto('https://www.saucedemo.com/v1/');
//      await page.fill('#user-name', data.username);
//      await page.fill('#password', data.password);
//      await page.click('#login-button');
//      if (data.username === 'standard_user' && data.password === 'secret_sauce') {
//        // successful login
//        await expect(page).toHaveURL(/inventory.html/);
//      } else {
//        // failed login
//        await expect(page.locator('[data-test="error"]')).toBeVisible();
//      }
//    }

// );
//     }
// })

const loginData = getJsonArray("loginData"); // loads from JSON file


test.describe("Login Tests with Data Provider", () => {
  for (const data of loginData) {
    test(`Login test with username: ${data.username}`, async ({ page }) => {
      await page.goto("https://www.saucedemo.com/v1/");


      await page.fill("#user-name", data.username);
      await page.fill("#password", data.password);
      await page.click("#login-button");


      if (data.username === "standard_user" && data.password === "secret_sauce") {
        // successful login
        await expect(page).toHaveURL(/inventory.html/);
      } else {
        // failed login
        await expect(page.locator('[data-test="error"]')).toBeVisible();
      }
    });
  }
});

test('Login test with logger', async ({ page }) => {
 logger.info('Navigating to login page');
 await page.goto('https://www.saucedemo.com/v1/');


 logger.info('Filling username and password');
 await page.fill('#user-name', 'standard_user');
 await page.fill('#password', 'secret_sauce');


 logger.info('Clicking login button');
 await page.click('#login-button');


 logger.info('Checking for inventory page load');
 try{
    await expect(page.locator('.product_label')).toHaveText('Products');
 logger.info('✅ Login successful');
  logger.warn('please logout if work is done');
 }catch(error){
    logger.error("Login failed,unable to redirect to homepage")
    throw error;
 }

});







