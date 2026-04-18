const { By, until, typeText, clickElement, readText } = require('../utils/wait.utils');

const loginPage = {
  selectors: {
    emailInput: By.id('Input_Email'),
    passwordInput: By.id('Input_Password'),
    submitButton: By.id('login-submit'),
    inlineError: By.id('login-error')
  },

  async open(driver, config) {
    await driver.get(config.loginUrl);
  },

  async login(driver, config, email, password) {
    await typeText(driver, this.selectors.emailInput, email, config.timeoutMs);
    await typeText(driver, this.selectors.passwordInput, password, config.timeoutMs);
    await clickElement(driver, this.selectors.submitButton, config.timeoutMs);
  },

  async waitRedirectToAny(driver, config, fragments) {
    const normalizedFragments = fragments.map((item) => String(item || '').toLowerCase());
    await driver.wait(async () => {
      const currentUrl = await driver.getCurrentUrl();
      const loginPath = config.loginPath.toLowerCase();
      const normalizedUrl = currentUrl.toLowerCase();
      const leftLoginPath = !normalizedUrl.includes(loginPath);
      const movedToKnownArea = normalizedFragments.some((fragment) => normalizedUrl.includes(fragment));
      return leftLoginPath && movedToKnownArea;
    }, config.timeoutMs);
  },

  async readInlineError(driver, config) {
    const text = await readText(driver, this.selectors.inlineError, config.timeoutMs);
    return String(text || '').trim();
  },

  async waitStayAtLogin(driver, config) {
    await driver.wait(until.urlContains(config.loginPath), config.timeoutMs);
  }
};

module.exports = {
  loginPage
};
