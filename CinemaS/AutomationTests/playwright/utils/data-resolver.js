const fs = require('node:fs');
const path = require('node:path');

const getEnv = () => {
  return {
    PW_BASE_URL: process.env.PW_BASE_URL || 'https://localhost:7224',
    PW_TIMEOUT_MS: process.env.PW_TIMEOUT_MS || '30000',
    PW_AUTH_EMAIL: process.env.PW_AUTH_EMAIL || '',
    PW_AUTH_PASSWORD: process.env.PW_AUTH_PASSWORD || '',
    PW_VALID_SHOWTIME_ID: process.env.PW_VALID_SHOWTIME_ID || '',
    PW_VALID_SEAT_ID: process.env.PW_VALID_SEAT_ID || '',
    PW_VALID_SNACK_ID: process.env.PW_VALID_SNACK_ID || '',
    PW_VNP_HASH_SECRET: process.env.PW_VNP_HASH_SECRET || ''
  };
};

const resolveTemplateValue = (input, envMap) => {
  if (Array.isArray(input)) {
    return input.map((item) => resolveTemplateValue(item, envMap));
  }

  if (input && typeof input === 'object') {
    return Object.keys(input).reduce((acc, key) => {
      acc[key] = resolveTemplateValue(input[key], envMap);
      return acc;
    }, {});
  }

  if (typeof input === 'string') {
    return input.replace(/\$\{([A-Z0-9_]+)\}/g, (_, token) => envMap[token] ?? '');
  }

  return input;
};

const readPlaywrightData = () => {
  const dataPath = path.resolve(__dirname, '..', 'data', 'testdata.playwright.json');
  if (!fs.existsSync(dataPath)) {
    throw new Error(`Cannot find Playwright test data file: ${dataPath}`);
  }

  const raw = fs.readFileSync(dataPath, 'utf8');
  const parsed = JSON.parse(raw);
  const env = getEnv();

  return resolveTemplateValue(parsed, env);
};

module.exports = {
  getEnv,
  readPlaywrightData
};
