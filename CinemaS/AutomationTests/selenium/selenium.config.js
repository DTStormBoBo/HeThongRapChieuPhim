const path = require('node:path');
const fs = require('node:fs');
const dotenv = require('dotenv');

dotenv.config({
  path: path.resolve(__dirname, '.env')
});

const toPositiveInt = (value, fallbackValue) => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return fallbackValue;
  }
  return Math.floor(parsed);
};

const readSharedTestData = () => {
  const sharedTestDataPath = path.resolve(__dirname, 'testdata.selenium.json');
  if (!fs.existsSync(sharedTestDataPath)) {
    throw new Error(`Cannot find selenium test data file: ${sharedTestDataPath}`);
  }

  const parsed = JSON.parse(fs.readFileSync(sharedTestDataPath, 'utf8'));
  if (!parsed) {
    throw new Error("Invalid JSON in AutomationTests\\selenium\\testdata.selenium.json");
  }

  return parsed;
};

const seleniumData = readSharedTestData();
const baseUrl = process.env.SE_BASE_URL || 'https://localhost:7224';
const loginPath = process.env.SE_LOGIN_PATH || seleniumData.loginPath || '/Identity/Account/Login';
const defaultCredentials = seleniumData.credentials || {};

module.exports = {
  seleniumData,
  baseUrl,
  loginPath,
  loginUrl: `${baseUrl}${loginPath}`,
  browser: process.env.SE_BROWSER || 'chrome',
  headless: String(process.env.SE_HEADLESS || 'true').toLowerCase() === 'true',
  timeoutMs: toPositiveInt(process.env.SE_TIMEOUT_MS, 15000),
  reportPath: path.resolve(__dirname, '..', 'report.csv'),
  credentials: {
    validEmail: process.env.SE_VALID_EMAIL || defaultCredentials.validEmail || 'user@test.com',
    validPassword: process.env.SE_VALID_PASSWORD || defaultCredentials.validPassword || 'Abc@1234',
    nonExistentEmail: process.env.SE_NON_EXISTENT_EMAIL || defaultCredentials.nonExistentEmail || 'notexist@x.com',
    wrongPassword: process.env.SE_WRONG_PASSWORD || defaultCredentials.wrongPassword || 'SaiMK123'
  }
};
