// HomeLedger: hash router, localStorage store and all the controls.
// Routes: #/ dashboard, #/add, #/budget, #/bills, #/goals, #/reports.
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { BILLS, CATEGORIES, DEFAULT_BUDGETS, GOALS, HOUSEHOLD, INCOME, MONTHLY_HISTORY, TRANSACTIONS } from './data.js';
import { addPage, budgetPage, billsPage, dashboard, escape, goalsPage, missing, reportsPage } from './views.js';

const KEY = 'homeledger-v1';
const app = document.getElementById('app');

function loadStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && Array.isArray(saved.transactions)) return saved;
  } catch (e) { /* corrupted save: fall back to the sample data */ }
  return null;
}

function defaultStore() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    income: INCOME.map((i) => ({ ...i })),
    budgets: { ...DEFAULT_BUDGETS },
    bills: BILLS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
  };
}

let store = loadStore() || defaultStore();

function saveStore() {
  localStorage.setItem(KEY, JSON.stringify(store));
}

function state() {
  return { ...store, categories: CATEGORIES, history: MONTHLY_HISTORY, household: HOUSEHOLD };
}

const TITLES = {
  '/': 'Dashboard',
  '/add': 'Add a transaction',
  '/budget': 'Budgets',
  '/bills': 'Bills',
  '/goals': 'Savings goals',
  '/reports': 'Reports',
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return TITLES[hash] ? hash : '/missing';
}

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const pages = { '/': dashboard, '/add': addPage, '/budget': budgetPage, '/bills': billsPage, '/goals': goalsPage, '/reports': reportsPage, '/missing': missing };
  document.title = `${TITLES[route] || 'Page not found'} | HomeLedger`;
  app.innerHTML = pages[route](state());
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${route}`);
  });
  bindPage(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function bindPage(route) {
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
        note,
        amount,
      };
      if (form.get('kind') === 'income') {
        store.income.push({ id: entry.id, date: entry.date, source: note, amount, note: 'Added by hand' });
      } else {
        store.transactions.push(entry);
      }
      saveStore();
      document.getElementById('add-msg').textContent = `Saved: ${note} — ¥${amount.toLocaleString('en-US')}. The dashboard already includes it.`;
      addForm.reset();
      addForm.querySelector('[name="date"]').value = '2026-11-26';
    });
    const filter = document.getElementById('tx-filter');
    if (filter) {
      filter.addEventListener('change', () => {
        const cat = filter.value;
        const list = document.getElementById('tx-list');
        const all = [...store.transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
        const shown = cat ? all.filter((t) => t.category === cat) : all;
        list.innerHTML = shown.map((t) => {
          const c = CATEGORIES.find((x) => x.id === t.category) || { label: t.category, color: '#888' };
          return `<li class="tx"><span class="cat-icon" style="background:${c.color}">${c.icon || '•'}</span><span class="tx-main"><strong>${escape(t.note)}</strong><small>${escape(c.label)} · ${escape(t.date)}</small></span><span class="tx-amount">−¥${t.amount.toLocaleString('en-US')}</span><button class="link-btn" data-delete-tx="${escape(t.id)}" type="button">Delete</button></li>`;
        }).join('') || '<li>No transactions in this category yet.</li>';
      });
    }
  }

  const budgetForm = document.getElementById('budget-form');
  if (budgetForm) {
    budgetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      budgetForm.querySelectorAll('[data-budget]').forEach((input) => {
        const value = Number(input.value);
        if (Number.isFinite(value) && value >= 0) store.budgets[input.dataset.budget] = value;
      });
      saveStore();
      document.getElementById('budget-msg').textContent = 'Budgets saved. The dashboard bars already use the new limits.';
      render();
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

  app.querySelectorAll('[data-delete-tx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.transactions = store.transactions.filter((t) => t.id !== btn.dataset.deleteTx);
      saveStore();
      render();
    });
  });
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
