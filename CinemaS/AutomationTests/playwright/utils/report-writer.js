const fs = require('node:fs');
const path = require('node:path');

const reportPath = path.resolve(__dirname, '..', '..', 'report.csv');
const ansiPattern = /\u001b\[[0-9;]*m/g;

const normalizeCellText = (value) => {
  return String(value ?? '')
    .replace(ansiPattern, '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const createCsvLine = (columns) => {
  return columns.map((value) => {
    const text = normalizeCellText(value);
    const escaped = text.replaceAll('"', '""');
    const shouldQuote = escaped.includes(',') || escaped.includes('\n');
    return shouldQuote ? `"${escaped}"` : escaped;
  }).join(',');
};

const parseCsv = (content) => {
  const lines = content.split(/\r?\n/).filter((line) => line.trim().length > 0);
  const header = lines[0] || '';
  const rows = lines.slice(1).map((line) => {
    const values = [];
    let buffer = '';
    let inQuotes = false;

    for (let index = 0; index < line.length; index += 1) {
      const char = line[index];
      const next = line[index + 1];

      if (char === '"' && inQuotes && next === '"') {
        buffer += '"';
        index += 1;
        continue;
      }

      if (char === '"') {
        inQuotes = !inQuotes;
        continue;
      }

      if (char === ',' && !inQuotes) {
        values.push(buffer);
        buffer = '';
        continue;
      }

      buffer += char;
    }

    values.push(buffer);
    return values;
  });

  return { header, rows };
};

const upsertReportRows = (rowsToUpsert) => {
  if (!fs.existsSync(reportPath)) {
    throw new Error(`Cannot find report file: ${reportPath}`);
  }

  const current = parseCsv(fs.readFileSync(reportPath, 'utf8'));
  const rowMap = new Map();
  current.rows.forEach((row) => rowMap.set(row[0], row));

  rowsToUpsert.forEach((row) => {
    rowMap.set(row.id, [
      normalizeCellText(row.id),
      normalizeCellText(row.feature),
      normalizeCellText(row.description),
      normalizeCellText(row.inputText),
      normalizeCellText(row.expectedText),
      normalizeCellText(row.actualText),
      normalizeCellText(row.status)
    ]);
  });

  const sortedRows = [...rowMap.values()].sort((a, b) => a[0].localeCompare(b[0], 'en'));
  const lines = [current.header, ...sortedRows.map((row) => createCsvLine(row))];
  fs.writeFileSync(reportPath, `${lines.join('\n')}\n`, 'utf8');
};

module.exports = {
  upsertReportRows
};
