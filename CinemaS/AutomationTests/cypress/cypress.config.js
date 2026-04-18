const { defineConfig } = require('cypress');
const fs = require('node:fs');
const path = require('node:path');

const resolveBaseUrl = () => {
  const runtimeBaseUrl = process.env.CYPRESS_baseUrl || process.env.BASE_URL;
  if (runtimeBaseUrl) {
    return runtimeBaseUrl;
  }

  const envFilePath = path.resolve(__dirname, 'cypress.env.json');
  if (fs.existsSync(envFilePath)) {
    const parsed = JSON.parse(fs.readFileSync(envFilePath, 'utf8'));
    if (parsed && typeof parsed.baseUrl === 'string' && parsed.baseUrl.trim().length > 0) {
      return parsed.baseUrl.trim();
    }
  }

  throw new Error(
    "Missing Cypress baseUrl. Set CYPRESS_baseUrl or configure 'baseUrl' in AutomationTests\\cypress\\cypress.env.json."
  );
};

const createCsvLine = (columns) => {
  const escaped = columns.map((value) => {
    const raw = String(value);
    const quoted = raw.includes(',') || raw.includes('"') || raw.includes('\n');
    const normalized = raw.replaceAll('"', '""');
    if (quoted) {
      return `"${normalized}"`;
    }
    return normalized;
  });
  return escaped.join(',');
};

const parseCsv = (content) => {
  const lines = content.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length === 0) {
    return { header: '', rows: [] };
  }

  const header = lines[0];
  const rows = lines.slice(1).map((line) => {
    const values = [];
    let current = '';
    let inQuotes = false;

    for (let index = 0; index < line.length; index += 1) {
      const ch = line[index];
      const next = line[index + 1];

      if (ch === '"' && inQuotes && next === '"') {
        current += '"';
        index += 1;
        continue;
      }

      if (ch === '"') {
        inQuotes = !inQuotes;
        continue;
      }

      if (ch === ',' && !inQuotes) {
        values.push(current);
        current = '';
        continue;
      }

      current += ch;
    }

    values.push(current);
    return values;
  });

  return { header, rows };
};

const updateReportCsv = (results) => {
  const reportPath = path.resolve(__dirname, '..', 'report.csv');
  const testDataPath = path.resolve(__dirname, 'fixtures', 'blackbox.data.json');

  if (!fs.existsSync(reportPath)) {
    return;
  }

  const caseMap = new Map();

  if (fs.existsSync(testDataPath)) {
    const cypressData = JSON.parse(fs.readFileSync(testDataPath, 'utf8'));
    cypressData.loginCases.forEach((item) => {
      caseMap.set(item.id, {
        feature: item.feature,
        description: item.description,
        input: JSON.stringify(item.input),
        expected: item.expectedTextCandidates.join(' OR ')
      });
    });
  }

  const rawReport = fs.readFileSync(reportPath, 'utf8');
  const parsedReport = parseCsv(rawReport);
  const rowMap = new Map();

  parsedReport.rows.forEach((row) => {
    if (row.length > 0 && row[0]) {
      rowMap.set(row[0], row);
    }
  });

  const executed = new Map();

  results.runs.forEach((run) => {
    run.tests.forEach((test) => {
      const titleText = test.title.join(' ');
      const matched = titleText.match(/BB-[A-Z]+-\d+/);
      if (!matched) {
        return;
      }

      const caseId = matched[0];
      const state = test.state === 'passed' ? 'Pass' : 'Fail';
      const actual = test.state === 'passed' ? 'Đúng như mong đợi' : (test.displayError || 'Có lỗi, xem logs');
      const titleTextSafe = titleText.trim().length > 0 ? titleText : caseId;

      executed.set(caseId, { state, actual, titleText: titleTextSafe });
    });
  });

  executed.forEach((result, caseId) => {
    const existing = rowMap.get(caseId);
    const caseData = caseMap.get(caseId);

    const nextRow = [
      caseId,
      (existing && existing[1]) || (caseData && caseData.feature) || 'Cypress',
      (existing && existing[2]) || (caseData && caseData.description) || result.titleText,
      (existing && existing[3]) || (caseData && caseData.input) || 'N/A',
      (existing && existing[4]) || (caseData && caseData.expected) || 'N/A',
      result.actual,
      result.state
    ];

    rowMap.set(caseId, nextRow);
  });

  const header = parsedReport.header || 'Test Case ID,Chức năng,Mô tả,Dữ liệu vào,KQ mong đợi,KQ thực tế,Trạng thái';
  const sortedRows = [...rowMap.values()].sort((left, right) => left[0].localeCompare(right[0], 'en'));
  const lines = [header, ...sortedRows.map((row) => createCsvLine(row))];

  fs.writeFileSync(reportPath, `${lines.join('\n')}\n`, 'utf8');
};

module.exports = defineConfig({
  video: true,
  screenshotOnRunFailure: true,
  viewportWidth: 1920,
  viewportHeight: 1200,
  fixturesFolder: 'fixtures',
  e2e: {
    baseUrl: resolveBaseUrl(),
    specPattern: 'e2e/**/*.cy.js',
    supportFile: 'support/e2e.js',
    setupNodeEvents(on) {
      on('task', {
        log(message) {
          console.log(message);
          return null;
        }
      });

      on('after:run', (results) => {
        updateReportCsv(results);
      });
    }
  }
});
