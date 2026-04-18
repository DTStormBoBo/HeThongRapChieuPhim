const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const chromedriver = require('chromedriver');

const createDriver = (config) => {
  if (config.browser !== 'chrome') {
    throw new Error(`Unsupported browser: ${config.browser}. Current implementation supports chrome only.`);
  }

  const chromeOptions = new chrome.Options();
  chromeOptions.addArguments('--window-size=1440,900');
  chromeOptions.addArguments('--ignore-certificate-errors');
  chromeOptions.addArguments('--allow-insecure-localhost');

  if (config.headless) {
    chromeOptions.addArguments('--headless=new');
  }

  const chromeService = new chrome.ServiceBuilder(chromedriver.path);

  return new Builder()
    .forBrowser('chrome')
    .setChromeOptions(chromeOptions)
    .setChromeService(chromeService)
    .build();
};

module.exports = {
  createDriver
};
