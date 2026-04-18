const fs = require('node:fs');

const createCsvLine = (columns) => {
  const escaped = columns.map((value) => {
    const raw = String(value);
    const shouldQuote = raw.includes(',') || raw.includes('"') || raw.includes('\n');
    const normalized = raw.replaceAll('"', '""');
    if (shouldQuote) {
      return `"${normalized}"`;
    }
    return normalized;
  });
  return escaped.join(',');
};

const parseBasicCsv = (content) => {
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

const upsertReportRows = (reportPath, seleniumResults) => {
  if (!fs.existsSync(reportPath)) {
    throw new Error(`Report file not found: ${reportPath}`);
  }

  const rawContent = fs.readFileSync(reportPath, 'utf8');
  const parsed = parseBasicCsv(rawContent);
  const rowMap = new Map();

  parsed.rows.forEach((row) => {
    if (row.length > 0) {
      rowMap.set(row[0], row);
    }
  });

  seleniumResults.forEach((item) => {
    const existing = rowMap.get(item.id);
    const nextRow = [
      item.id,
      item.feature || 'Đăng nhập',
      item.description,
      item.inputText,
      item.expectedText,
      item.actualText,
      item.status
    ];

    if (existing) {
      rowMap.set(item.id, nextRow);
      return;
    }

    rowMap.set(item.id, nextRow);
  });

  const finalRows = [...rowMap.values()].sort((left, right) => left[0].localeCompare(right[0]));
  const lines = [parsed.header];
  finalRows.forEach((row) => lines.push(createCsvLine(row)));
  fs.writeFileSync(reportPath, `${lines.join('\n')}\n`, 'utf8');
};

module.exports = {
  upsertReportRows
};
