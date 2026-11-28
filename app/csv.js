// CSV import / export and JSON backup for the ledger. Everything runs in
// the browser: export downloads a real file, import reads a file the user
// picks, nothing is sent anywhere.

import { CATEGORIES } from './data.js';

export function toCSV(transactions) {
  const head = 'date,category,who,note,amount';
  const cell = (v) => {
    const s = String(v ?? '');
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = transactions.map((t) =>
    [t.date, t.category, t.who || 'Joint', t.note, t.amount].map(cell).join(','),
  );
  return [head, ...lines].join('\n');
}

export function downloadFile(filename, text, type = 'text/plain') {
  const blob = new Blob([text], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Parses one CSV line, honouring quoted fields ("a, b" stays one field).
function splitLine(line) {
  const out = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const c = line[i];
    if (quoted) {
      if (c === '"') {
        if (line[i + 1] === '"') { cur += '"'; i += 1; } else quoted = false;
      } else cur += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { out.push(cur); cur = ''; }
    else cur += c;
  }
  out.push(cur);
  return out.map((s) => s.trim());
}

// Accepts our own export format (date,category,who,note,amount) and the
// common bank shape (date,note,amount). Returns { imported, skipped }.
export function parseCSV(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim());
  if (!lines.length) return { imported: [], skipped: 0 };
  const head = splitLine(lines[0]).map((h) => h.toLowerCase());
  const hasHead = head.includes('date') && head.includes('amount');
  const rows = hasHead ? lines.slice(1) : lines;
  const validCats = new Set(CATEGORIES.map((c) => c.id));
  const imported = [];
  let skipped = 0;
  for (const line of rows) {
    const f = splitLine(line);
    try {
      let date; let category = 'shopping'; let who = 'Joint'; let note; let amount;
      if (f.length >= 5 && validCats.has(f[1])) {
        [date, category, who, note, amount] = f;
      } else if (f.length >= 3) {
        [date, note, amount] = f;
      } else { skipped += 1; continue; }
      amount = Number(String(amount).replace(/[¥,\s]/g, ''));
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !note || !Number.isFinite(amount) || amount <= 0) { skipped += 1; continue; }
      if (!validCats.has(category)) category = 'shopping';
      if (!['Mei', 'Alex', 'Joint'].includes(who)) who = 'Joint';
      imported.push({ id: `csv${Date.now()}${imported.length}`, date, category, who, note, amount });
    } catch (e) { skipped += 1; }
  }
  return { imported, skipped };
}

export function backupJSON(store) {
  return JSON.stringify(store, null, 2);
}
