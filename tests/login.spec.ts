// import { test } from '@playwright/test';
// import { LoginPage } from '../pages/LoginPage';

// test('Valid login using POM', async ({ page }) => {
//   const loginPage = new LoginPage(page);

//   await loginPage.navigation('https://rahulshettyacademy.com/loginpagePractise/')
//   await loginPage.login('admin', 'admin123');

//   // Assertion will be added later
// });

import { test, expect } from '../fixtures/testFixtures';
import users from '../testdata/users.json';

test('Valid login using fixture + test data', async ({ loginPage }) => {
  await loginPage.navigation("/loginpagePractise/");

  await loginPage.login(
    users.validUser.username,
    users.validUser.password
  );

  // assertion will be added later
});

