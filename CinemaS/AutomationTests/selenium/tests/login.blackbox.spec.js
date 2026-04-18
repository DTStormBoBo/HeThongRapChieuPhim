const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert');
const config = require('../selenium.config');
const { createDriver } = require('../utils/driver.factory');
const { upsertReportRows } = require('../utils/report.writer');
const { loginPage } = require('../pages/login.page');

const buildCaseInput = (testCase, credentials) => {
  const emailKey = testCase.input?.emailCredentialKey;
  const passwordKey = testCase.input?.passwordCredentialKey;

  const email = credentials[emailKey];
  const password = credentials[passwordKey];

  if (!emailKey || !passwordKey || typeof email !== 'string' || typeof password !== 'string') {
    throw new Error(`Invalid input mapping for ${testCase.id}. Check AutomationTests\\selenium\\testdata.selenium.json`);
  }

  return { email, password };
};

const createResultRow = (testCase, status, actualText) => {
  return {
    id: testCase.id,
    feature: testCase.feature,
    description: testCase.description,
    inputText: testCase.report.inputText,
    expectedText: testCase.report.expectedText,
    actualText,
    status
  };
};

const runCaseAssertion = async (driver, testCase, credentials) => {
  const { email, password } = buildCaseInput(testCase, credentials);
  const expected = testCase.expected || {};

  await loginPage.open(driver, config);
  await loginPage.login(driver, config, email, password);

  if (expected.type === 'redirect') {
    await loginPage.waitRedirectToAny(driver, config, expected.urlIncludesAny || ['/home', '/admin']);
    const currentUrl = await driver.getCurrentUrl();
    return `Đăng nhập thành công, điều hướng tới ${currentUrl}`;
  }

  if (expected.type === 'inline_error') {
    await loginPage.waitStayAtLogin(driver, config);
    const inlineError = await loginPage.readInlineError(driver, config);

    if (expected.rejectIfContains && inlineError.includes(expected.rejectIfContains)) {
      throw new Error(
        `Dữ liệu test không hợp lệ: nhận thông báo '${expected.rejectIfContains}'. ` +
        `Cần kiểm tra lại tài khoản hợp lệ trong AutomationTests\\selenium\\testdata.selenium.json hoặc biến SE_VALID_EMAIL.`
      );
    }

    assert.ok(
      inlineError.includes(expected.messageIncludes),
      `Unexpected inline message. Expected includes '${expected.messageIncludes}', actual '${inlineError}'`
    );
    return `Hiển thị đúng thông báo: ${inlineError}`;
  }

  throw new Error(`Unsupported expected.type for ${testCase.id}: ${expected.type}`);
};

describe('Selenium Black-box - Đăng nhập', function seleniumLoginSuite() {
  let driver;
  const runResults = [];
  const loginCases = config.seleniumData.loginCases || [];

  const ensureScreenshotsDir = () => {
    const screenshotDir = path.resolve(__dirname, '..', 'artifacts', 'screenshots');
    fs.mkdirSync(screenshotDir, { recursive: true });
    return screenshotDir;
  };

  const saveFailureScreenshot = async (caseId) => {
    const screenshotDir = ensureScreenshotsDir();
    const screenshotBase64 = await driver.takeScreenshot();
    const fullPath = path.resolve(screenshotDir, `${caseId}.png`);
    fs.writeFileSync(fullPath, screenshotBase64, 'base64');
    return fullPath;
  };

  before(async () => {
    if (!Array.isArray(loginCases) || loginCases.length === 0) {
      throw new Error('No loginCases found in AutomationTests\\selenium\\testdata.selenium.json');
    }
    driver = await createDriver(config);
  });

  beforeEach(async () => {
    await driver.manage().deleteAllCookies();
  });

  after(async () => {
    try {
      upsertReportRows(config.reportPath, runResults);
    } finally {
      if (driver) {
        await driver.quit();
      }
    }
  });

  loginCases.forEach((testCase) => {
    it(`[${testCase.id}] ${testCase.title}`, async () => {
      try {
        const actualText = await runCaseAssertion(driver, testCase, config.credentials);
        runResults.push(createResultRow(testCase, 'Pass', actualText));
      } catch (error) {
        const screenshotPath = await saveFailureScreenshot(testCase.id);
        const actualText = `Thực thi thất bại. Chi tiết: ${error.message}. Screenshot: ${screenshotPath}`;
        runResults.push(createResultRow(testCase, 'Fail', actualText));
        throw error;
      }
    });
  });
});
