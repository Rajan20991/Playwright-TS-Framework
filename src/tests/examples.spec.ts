import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';
import { getTestData, getJsonArray, getJsonObject } from '../utils/testdatareader';
import { customLogger } from '../logger/customLogger';
import { TestDataGenerator}  from '../utils/TestDataGenerator';
import { setDevice } from '../utils/DeviceUtils';
import { VisualUtil } from '../utils/VisualUtils';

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

test('generate random test data', () => {
  // Random string
  const randomString = TestDataGenerator.generateRandomString(10);
  console.log('Random String:', randomString);

  // Random alphanumeric string
  const randomAlphanumeric = TestDataGenerator.generateRandomAlphanumeric(12);
  console.log('Random Alphanumeric:', randomAlphanumeric);

  // Random integer between 1 and 100
  const randomInt = TestDataGenerator.generateRandomInteger(1, 100);
  console.log('Random Integer:', randomInt);

  // Random email
  const randomEmail = TestDataGenerator.generateRandomEmail();
  console.log('Random Email:', randomEmail);

  // Random phone number
  const randomPhone = TestDataGenerator.generateRandomPhone();
  console.log('Random Phone:', randomPhone);

  // Random date between Jan 1, 2020 and Dec 31, 2025
  const randomDate = TestDataGenerator.generateRandomDate(new Date('2020-01-01'), new Date('2025-12-31'));
  console.log('Random Date:', randomDate);
});

test('homepage visual test', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Compare the screenshot with baseline
  expect(await page.screenshot()).toMatchSnapshot('homepage.png');
});

test('time and date specific element test', async ({ page }) => {
  // Navigate with relaxed wait condition
  await page.goto('https://www.timeanddate.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  const mainContentSection = page.locator("(//body//section[@data-ssg='explore-box']//div[@class='tad-box__content'])[1]");
  const liveClockElement = page.locator('//*[@id="clk_box"]');

  // Hide dynamic clock
  await liveClockElement.evaluate(el => el.style.visibility = 'hidden');

  // Wait for content to appear
  await mainContentSection.waitFor({ state: 'visible', timeout: 10000 });

  // Take screenshot for visual test
  expect(await mainContentSection.screenshot()).toMatchSnapshot('main-content.png');
});

test('mobile view snapshot', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 }); // iPhone X
  await page.goto('https://playwright.dev/');
  expect(await page.screenshot()).toMatchSnapshot('mobile-homepage.png');
});

test('Open Amazon on iPhoneX viewport', async ({ page }) => {
  await setDevice(page, "iPhoneX"); // just one call
  await page.goto("https://www.amazon.com");
  await page.screenshot({ path: "amazon-iPhoneX.png" });
  expect(await page.screenshot()).toMatchSnapshot( "amazon-iPhoneX.png",{threshold : 0.9});
});

test('dummy visual test', async ({ page }, testInfo) => {
  await page.goto('https://example.com');
  expect(await page.screenshot()).toMatchSnapshot(`${testInfo.title}.png`);
  console.log(testInfo.snapshotDir, testInfo.outputDir , testInfo.annotations);
});


test('Homepage full-page visual test', async ({ page }, testInfo) => {
  await page.goto('https://playwright.dev/');
  await VisualUtil.compareFullPage(page, testInfo.title);
});

test('Docs link visual test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  const docsLink = page.locator('//a[text() ="Get started"]');
  await VisualUtil.compareElement(docsLink, 'docs-link');
});

test('Mobile layout test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await VisualUtil.compareResponsive(page, 'homepage-mobile', 375, 812);
});




