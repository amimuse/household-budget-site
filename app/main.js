// HomeLedger 家計本: hash router, localStorage store and all the controls.
// Routes: #/ dashboard, #/ledger, #/budget, #/bills, #/goals, #/debt,
// #/guide, #/reports. Debt and Guide load on demand with import(), so
// they never cost first-load bytes. window.__shotReady is false while a
// page renders and true once it is on screen, so a screenshot script
// knows when to capture.

import {
  BILLS, BILL_TEMPLATES, CATEGORIES, DEBTS, ASSETS, DEFAULT_BUDGETS, GOALS,
  HOUSEHOLD, INCOME_BY_MONTH, MONTHLY_HISTORY, MONTHS, TRANSACTIONS_BY_MONTH,
} from './data.js';
import { budgetPage, billsPage, dashboard, escape, goalsPage, ledgerPage, missing, reportsPage } from './views.js';
import { downloadFile, parseCSV, toCSV, backupJSON } from './csv.js';
import { payoffCurve } from './charts.js';

const KEY = 'homeledger-v2';
const app = document.getElementById('app');

function deepCopy(o) { return JSON.parse(JSON.stringify(o)); }

function loadStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && saved.transactionsByMonth && saved.transactionsByMonth['2026-11']) return saved;
  } catch (e) { /* corrupted save: fall back to the sample data */ }
  return null;
}

function defaultStore() {
  return {
    transactionsByMonth: deepCopy(TRANSACTIONS_BY_MONTH),
    incomeByMonth: deepCopy(INCOME_BY_MONTH),
    budgets: { ...DEFAULT_BUDGETS },
    bills: deepCopy(BILLS),
    goals: deepCopy(GOALS),
    month: '2026-11',
    extraPay: 500,
  };
}

let store = loadStore() || defaultStore();

function saveStore() {
  localStorage.setItem(KEY, JSON.stringify(store));
}

function billsForMonth(month) {
  const quarterlyMonths = { b7: ['2026-08', '2026-11'], b9: ['2026-06', '2026-09'] };
  const isPast = month < '2026-11';
  return BILL_TEMPLATES.filter((t) => {
    if (t.recurring === 'Quarterly') return (quarterlyMonths[t.id] || []).includes(month);
    return true;
  }).map((t) => {
    // The gym bills on the 1st of the *next* month, like a real membership.
    let due;
    if (t.id === 'b6') {
      const [y, m] = month.split('-').map(Number);
      const next = m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`;
      due = `${next}-01`;
    } else {
      due = `${month}-${String(t.day).padStart(2, '0')}`;
    }
    const saved = store.bills.find((b) => b.id === t.id);
    return {
      id: t.id, name: t.name, amount: t.amount, due,
      recurring: t.recurring, paid: isPast ? true : (saved ? saved.paid : false),
    };
  });
}

function state() {
  const month = store.month;
  const short = (MONTHS.find((m) => m.id === month) || { short: 'Nov' }).short;
  return {
    month, monthShort: short,
    transactions: store.transactionsByMonth[month] || [],
    income: store.incomeByMonth[month] || [],
    budgets: store.budgets,
    bills: billsForMonth(month),
    goals: store.goals,
    categories: CATEGORIES,
    history: MONTHLY_HISTORY,
    household: HOUSEHOLD,
    debts: DEBTS,
    assets: ASSETS,
    allByMonth: store.transactionsByMonth,
    incomeByMonth: store.incomeByMonth,
    extraPay: store.extraPay,
  };
}

const TITLES = {
  '/': 'Dashboard',
  '/ledger': 'Ledger',
  '/budget': 'Envelopes',
  '/bills': 'Bills',
  '/goals': 'Savings goals',
  '/debt': 'Debt & net worth',
  '/guide': 'Budget guide',
  '/reports': 'Reports',
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  if (hash === '/add') return '/ledger';
  return TITLES[hash] ? hash : '/missing';
}

async function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const st = state();
  let html;
  if (route === '/debt') {
    const mod = await import('./debt.js');
    html = mod.debtPage(st, st.extraPay);
  } else if (route === '/guide') {
    const mod = await import('./guide.js');
    html = mod.guidePage(st);
  } else {
    const pages = { '/': dashboard, '/ledger': ledgerPage, '/budget': budgetPage, '/bills': billsPage, '/goals': goalsPage, '/reports': reportsPage, '/missing': missing };
    html = pages[route](st);
  }
  document.title = `${TITLES[route] || 'Page not found'} | HomeLedger 家計本`;
  app.innerHTML = html;
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${route}`);
  });
  await bindPage(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function txRowHtml(t) {
  const c = CATEGORIES.find((x) => x.id === t.category) || { label: t.category, color: '#888', icon: '•' };
  return `<li class="tx"><span class="cat-icon" style="background:${c.color}">${c.icon || '•'}</span><span class="tx-main"><strong>${escape(t.note)}</strong><small>${escape(c.label)} · ${escape(t.date)} · ${escape(t.who || 'Joint')}</small></span><span class="tx-amount">−¥${t.amount.toLocaleString('en-US')}</span><button class="link-btn" data-delete-tx="${escape(t.id)}" type="button">Delete</button></li>`;
}

function applyLedgerFilters() {
  const list = document.getElementById('tx-list');
  if (!list) return;
  const q = (document.getElementById('tx-search')?.value || '').trim().toLowerCase();
  const cat = document.querySelector('.chips [data-chip].on')?.dataset.chip || '';
  const who = document.querySelector('.chips [data-who].on')?.dataset.who || '';
  const all = [...(store.transactionsByMonth[store.month] || [])].sort((a, b) => (a.date < b.date ? 1 : -1));
  const shown = all.filter((t) =>
    (!cat || t.category === cat) &&
    (!who || (t.who || 'Joint') === who) &&
    (!q || t.note.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)),
  );
  list.innerHTML = shown.map(txRowHtml).join('') || '<li>No transactions match these filters yet.</li>';
  bindDeleteButtons();
}

function bindDeleteButtons() {
  app.querySelectorAll('[data-delete-tx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.transactionsByMonth[store.month] = store.transactionsByMonth[store.month].filter((t) => t.id !== btn.dataset.deleteTx);
      saveStore();
      render();
    });
  });
}

async function bindPage(route) {
  const monthSelect = document.getElementById('month-select');
  if (monthSelect) {
    monthSelect.addEventListener('change', () => {
      store.month = monthSelect.value;
      saveStore();
      render();
    });
  }

  const startEmpty = document.getElementById('start-empty');
  if (startEmpty) {
    startEmpty.addEventListener('click', () => {
      if (!window.confirm('Start an empty book? This clears every transaction, income entry, goal and bill in this browser. The sample household comes back with Reset in the footer.')) return;
      for (const m of MONTHS) {
        store.transactionsByMonth[m.id] = [];
        store.incomeByMonth[m.id] = [];
      }
      store.goals = [];
      store.bills = [];
      saveStore();
      render();
    });
  }

  const addForm = document.getElementById('add-form');
  if (addForm) {
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(addForm);
      const amount = Number(form.get('amount'));
      const note = String(form.get('note') || '').trim();
      if (!amount || amount <= 0 || !note) return;
      const entry = {
        id: `u${Date.now()}`,
        date: String(form.get('date')),
        category: String(form.get('category')),
        who: String(form.get('who') || 'Joint'),
        note,
        amount,
      };
      const month = entry.date.slice(0, 7);
      if (store.transactionsByMonth[month]) store.transactionsByMonth[month].push(entry);
      else store.transactionsByMonth[store.month].push(entry);
      saveStore();
      document.getElementById('add-msg').textContent = `Saved: ${note} — ¥${amount.toLocaleString('en-US')}. The dashboard already includes it.`;
      addForm.reset();
      addForm.querySelector('[name="date"]').value = '2026-11-26';
    });
    document.getElementById('tx-search')?.addEventListener('input', applyLedgerFilters);
    document.querySelectorAll('.chips [data-chip]').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.chips [data-chip]').forEach((c) => c.classList.remove('on'));
        chip.classList.add('on');
        applyLedgerFilters();
      });
    });
    document.querySelectorAll('.chips [data-who]').forEach((chip) => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('.chips [data-who]').forEach((c) => c.classList.remove('on'));
        chip.classList.add('on');
        applyLedgerFilters();
      });
    });
    document.getElementById('export-csv')?.addEventListener('click', () => {
      const tx = store.transactionsByMonth[store.month] || [];
      downloadFile(`homeledger-${store.month}.csv`, toCSV(tx), 'text/csv');
      document.getElementById('csv-msg').textContent = `Exported ${tx.length} rows.`;
    });
    document.getElementById('backup-json')?.addEventListener('click', () => {
      downloadFile('homeledger-backup.json', backupJSON(store), 'application/json');
      document.getElementById('csv-msg').textContent = 'Backup downloaded.';
    });
    document.getElementById('import-csv')?.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const text = await file.text();
      const { imported, skipped } = parseCSV(text);
      for (const row of imported) {
        const m = row.date.slice(0, 7);
        if (store.transactionsByMonth[m]) store.transactionsByMonth[m].push(row);
        else store.transactionsByMonth[store.month].push(row);
      }
      saveStore();
      document.getElementById('csv-msg').textContent = `Imported ${imported.length} rows${skipped ? `, skipped ${skipped}` : ''}.`;
      render();
    });
  }

  const budgetForm = document.getElementById('budget-form');
  if (budgetForm) {
    budgetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      document.querySelectorAll('[data-budget]').forEach((input) => {
        const value = Number(input.value);
        if (Number.isFinite(value) && value >= 0) store.budgets[input.dataset.budget] = value;
      });
      saveStore();
      document.getElementById('budget-msg').textContent = 'Budgets saved. The dashboard bars already use the new limits.';
      render();
    });
    document.querySelectorAll('[data-bump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.bump;
        store.budgets[id] = Math.max(0, (store.budgets[id] || 0) + Number(btn.dataset.step));
        saveStore();
        render();
      });
    });
  }

  const billForm = document.getElementById('bill-form');
  if (billForm) {
    billForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(billForm);
      store.bills.push({
        id: `b${Date.now()}`,
        name: String(form.get('name')).trim(),
        amount: Number(form.get('amount')),
        due: String(form.get('due')),
        paid: false,
        recurring: String(form.get('recurring')),
      });
      saveStore();
      document.getElementById('bill-msg').textContent = 'Bill added — it now shows under “To pay”.';
      render();
    });
  }

  const goalForm = document.getElementById('goal-form');
  if (goalForm) {
    goalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(goalForm);
      store.goals.push({
        id: `g${Date.now()}`,
        name: String(form.get('name')).trim(),
        target: Number(form.get('target')),
        saved: Number(form.get('saved')) || 0,
        note: 'Created on this device.',
      });
      saveStore();
      document.getElementById('goal-msg').textContent = 'Goal created.';
      render();
    });
  }

  document.querySelectorAll('.goal-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const goal = store.goals.find((g) => g.id === form.dataset.goal);
      const amount = Number(new FormData(form).get('amount'));
      if (goal && amount > 0) {
        goal.saved += amount;
        saveStore();
        render();
      }
    });
  });

  // Debt simulator: recompute on change, update the numbers and curve.
  const extraPay = document.getElementById('extra-pay');
  if (extraPay) {
    extraPay.addEventListener('change', async () => {
      const value = Math.max(0, Number(extraPay.value) || 0);
      store.extraPay = value;
      saveStore();
      const mod = await import('./debt.js');
      const plan = mod.payoffPlan(DEBTS, value);
      document.getElementById('debt-av-months').textContent = `${plan.avalanche.months} months`;
      document.getElementById('debt-av-interest').textContent = `¥${plan.avalanche.interest.toLocaleString('en-US')}`;
      document.getElementById('debt-sn-months').textContent = `${plan.snowball.months} months`;
      document.getElementById('debt-sn-interest').textContent = `¥${plan.snowball.interest.toLocaleString('en-US')}`;
      document.getElementById('payoff-curve').innerHTML = payoffCurve(plan.avalanche.series, plan.snowball.series, 'Avalanche', 'Snowball');
    });
  }

  bindDeleteButtons();
  app.querySelectorAll('[data-toggle-bill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const bill = store.bills.find((b) => b.id === btn.dataset.toggleBill);
      if (bill) {
        bill.paid = !bill.paid;
        saveStore();
        render();
      }
    });
  });
}

document.getElementById('reset-data')?.addEventListener('click', () => {
  localStorage.removeItem(KEY);
  store = defaultStore();
  render();
});

window.addEventListener('hashchange', render);
render();
