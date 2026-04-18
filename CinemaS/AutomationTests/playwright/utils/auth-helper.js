const { expect } = require('@playwright/test');

const loginByUi = async (page, env) => {
  if (!env.PW_AUTH_EMAIL || !env.PW_AUTH_PASSWORD) {
    throw new Error('Missing PW_AUTH_EMAIL or PW_AUTH_PASSWORD in Playwright .env');
  }

  await page.goto('/Identity/Account/Login');
  await page.locator('#Input_Email').fill(env.PW_AUTH_EMAIL);
  await page.locator('#Input_Password').fill(env.PW_AUTH_PASSWORD);
  await page.locator('#login-submit').click();

  await expect(page).not.toHaveURL(/\/Identity\/Account\/Login/i);
};

module.exports = {
  loginByUi
};
