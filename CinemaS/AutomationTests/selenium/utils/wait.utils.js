const { By, until } = require('selenium-webdriver');

const waitVisible = async (driver, locator, timeoutMs) => {
  await driver.wait(until.elementLocated(locator), timeoutMs);
  const element = await driver.findElement(locator);
  await driver.wait(until.elementIsVisible(element), timeoutMs);
  return element;
};

const typeText = async (driver, locator, text, timeoutMs) => {
  const element = await waitVisible(driver, locator, timeoutMs);
  await element.clear();
  if (String(text || '').length > 0) {
    await element.sendKeys(text);
  }
};

const clickElement = async (driver, locator, timeoutMs) => {
  const element = await waitVisible(driver, locator, timeoutMs);
  await element.click();
};

const readText = async (driver, locator, timeoutMs) => {
  const element = await waitVisible(driver, locator, timeoutMs);
  return element.getText();
};

module.exports = {
  By,
  until,
  waitVisible,
  typeText,
  clickElement,
  readText
};
