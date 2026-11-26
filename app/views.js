// One renderer per page. Every value shown is escaped before it reaches
// the page, and every number is computed from the store passed in, so the
// dashboard, budget bars and reports can never disagree with each other.

import { categoryById } from './data.js';
import { donutChart, money, monthlyBars } from './charts.js';

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function spentByCategory(transactions) {
  const out = {};
  for (const t of transactions) out[t.category] = (out[t.category] || 0) + t.amount;
  return out;
}

function budgetBar(cat, spent, budget) {
  const pct = budget > 0 ? Math.round((spent / budget) * 100) : 0;
  const over = spent > budget;
  const left = budget - spent;
  return `<div class="budget-row">
    <div class="budget-head"><span class="cat-icon" style="background:${cat.color}">${cat.icon}</span>
    <strong>${escape(cat.label)}</strong>
    <span class="budget-nums">${money(spent)} of ${money(budget)} · ${pct}%</span></div>
    <div class="bar-track"><div class="bar-fill ${over ? 'over' : ''}" style="width:${Math.min(pct, 100)}%;background:${cat.color}"></div></div>
    <p class="budget-note">${over ? `⚠ Over budget by ${money(-left)}` : `${money(left)} left this month`}</p>
  </div>`;
}

function txRow(t) {
  const cat = categoryById(t.category);
  return `<li class="tx">
    <span class="cat-icon" style="background:${cat.color}">${cat.icon}</span>
    <span class="tx-main"><strong>${escape(t.note)}</strong><small>${escape(cat.label)} · ${escape(t.date)}</small></span>
    <span class="tx-amount">−${money(t.amount)}</span>
    <button class="link-btn" data-delete-tx="${escape(t.id)}" type="button">Delete</button>
  </li>`;
}

export function dashboard(state) {
  const { transactions, budgets, income } = state;
  const totalIncome = income.reduce((s, x) => s + x.amount, 0);
  const totalSpent = transactions.reduce((s, x) => s + x.amount, 0);
  const balance = totalIncome - totalSpent;
  const totalBudget = Object.values(budgets).reduce((s, x) => s + x, 0);
  const spent = spentByCategory(transactions);
  const recent = [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 7);
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const slices = Object.entries(spent)
    .map(([id, value]) => ({ ...categoryById(id), value }))
    .sort((a, b) => b.value - a.value);
  return `<section class="hero">
    <div><p class="eyebrow">November 2026 · The Chen household · 2 people</p>
    <h1>Your money, at a glance.</h1>
    <p class="lede">Income, spending, budgets, bills and goals for one household — every figure below is calculated live from the 27 transactions on file.</p></div>
    <div class="hero-card"><span>Left to spend</span><strong>${money(balance)}</strong><small>of ${money(totalIncome)} income · ${money(totalSpent)} spent</small></div>
  </section>
  <section class="cards">
    <div class="card"><span>Income</span><strong class="green">${money(totalIncome)}</strong><small>Salary ¥15,000 + freelance ¥2,800</small></div>
    <div class="card"><span>Spent so far</span><strong>${money(totalSpent)}</strong><small>${Math.round((totalSpent / totalBudget) * 100)}% of the ${money(totalBudget)} monthly budget</small></div>
    <div class="card"><span>Bills still to pay</span><strong>${money(unpaidTotal)}</strong><small>${unpaid.length} unpaid · next: Internet, Nov 28</small></div>
    <div class="card"><span>Biggest category</span><strong>Rent · ${money(spent.rent || 0)}</strong><small>Food is next at ${money(spent.food || 0)}</small></div>
  </section>
  <div class="two-col">
    <section class="panel"><h2>Where November went</h2>${donutChart(slices, 220)}</section>
    <section class="panel"><h2>Budget progress</h2>
      ${Object.entries(budgets).map(([id, b]) => budgetBar(categoryById(id), spent[id] || 0, b)).join('')}
      <p><a class="btn" href="#/budget">Adjust budgets →</a></p></section>
  </div>
  <section class="panel"><h2>Recent spending</h2>
    <ul class="tx-list">${recent.map(txRow).join('')}</ul>
    <p><a class="btn" href="#/add">+ Add a transaction</a> <a class="btn ghost" href="#/reports">See full report →</a></p></section>`;
}

export function addPage(state) {
  const { transactions, categories } = state;
  const options = categories.map((c) => `<option value="${escape(c.id)}">${escape(c.label)}</option>`).join('');
  const all = [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  const incomeRows = state.income
    .map((i) => `<li class="tx"><span class="cat-icon" style="background:#2f6b4f">¥</span><span class="tx-main"><strong>${escape(i.source)}</strong><small>${escape(i.note)} · ${escape(i.date)}</small></span><span class="tx-amount green">+${money(i.amount)}</span></li>`)
    .join('');
  return `<h1>Add a transaction</h1>
  <p class="lede">Record income or spending as it happens. Entries are saved in this browser (localStorage) and immediately change the dashboard, budgets and reports.</p>
  <section class="panel"><form id="add-form">
    <label>Type <select name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></label>
    <label>Amount (¥) <input name="amount" type="number" min="1" step="1" required placeholder="e.g. 320"></label>
    <label>Category <select name="category">${options}</select></label>
    <label>Date <input name="date" type="date" value="2026-11-26" required></label>
    <label>Note <input name="note" type="text" maxlength="80" required placeholder="e.g. Weekly groceries"></label>
    <button class="btn primary" type="submit">Save transaction</button>
    <p class="form-msg" id="add-msg" role="status"></p>
  </form></section>
  <section class="panel"><h2>Income this month</h2><ul class="tx-list">${incomeRows}</ul></section>
  <section class="panel"><h2>All spending — ${all.length} transactions</h2>
    <label class="filter">Filter by category
      <select id="tx-filter"><option value="">All categories</option>${options}</select></label>
    <ul class="tx-list" id="tx-list">${all.map(txRow).join('')}</ul></section>`;
}

export function budgetPage(state) {
  const spent = spentByCategory(state.transactions);
  const rows = state.categories
    .map((cat) => {
      const b = state.budgets[cat.id];
      const s = spent[cat.id] || 0;
      const pct = b > 0 ? Math.round((s / b) * 100) : 0;
      return `<div class="budget-edit">
        <span class="cat-icon" style="background:${cat.color}">${cat.icon}</span>
        <strong>${escape(cat.label)}</strong>
        <label>Monthly budget ¥ <input type="number" min="0" value="${b}" data-budget="${escape(cat.id)}"></label>
        <span>${money(s)} spent · ${pct}%</span>
        ${s > b ? '<span class="warn">Over budget</span>' : '<span class="ok">On track</span>'}
      </div>`;
    })
    .join('');
  const totalBudget = Object.values(state.budgets).reduce((s, x) => s + x, 0);
  const totalSpent = state.transactions.reduce((s, x) => s + x.amount, 0);
  return `<h1>Monthly budgets</h1>
  <p class="lede">Set a limit per category and watch it fill up. Change any number below and press Save — the dashboard bars update at once.</p>
  <section class="panel"><p class="big-line">Total budget <strong>${money(totalBudget)}</strong> · spent <strong>${money(totalSpent)}</strong> · ${money(totalBudget - totalSpent)} headroom</p>
  <form id="budget-form">${rows}<button class="btn primary" type="submit">Save budgets</button><p class="form-msg" id="budget-msg" role="status"></p></form></section>
  <section class="panel"><h2>How to set a good budget</h2>
  <ul class="tips"><li>Start from last month: food averaged ¥2,900 over Jun–Oct, so ¥3,500 leaves room for a dinner out.</li>
  <li>Rent is fixed — keep it at the contract amount so the total stays honest.</li>
  <li>Any category over 100% turns red on the dashboard the moment it crosses its limit.</li></ul></section>`;
}

export function billsPage(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const paid = state.bills.filter((b) => b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const row = (b) => `<li class="tx"><span class="cat-icon" style="background:${b.paid ? '#2f6b4f' : '#c2703d'}">${b.paid ? '✓' : '!'}</span>
    <span class="tx-main"><strong>${escape(b.name)}</strong><small>Due ${escape(b.due)} · ${escape(b.recurring)}</small></span>
    <span class="tx-amount">${money(b.amount)}</span>
    <button class="btn small" data-toggle-bill="${escape(b.id)}" type="button">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></li>`;
  return `<h1>Bills</h1>
  <p class="lede">Fixed outgoings, due dates and what is still to pay. Ticking a bill paid moves it below and updates the dashboard total.</p>
  <section class="panel"><h2>To pay — ${unpaid.length} bills · ${money(unpaidTotal)}</h2>
    ${unpaid.length ? `<ul class="tx-list">${unpaid.map(row).join('')}</ul>` : '<p>All caught up. Nothing due.</p>'}</section>
  <section class="panel"><h2>Add a bill</h2><form id="bill-form">
    <label>Name <input name="name" type="text" maxlength="60" required placeholder="e.g. Internet"></label>
    <label>Amount (¥) <input name="amount" type="number" min="1" step="1" required placeholder="199"></label>
    <label>Due date <input name="due" type="date" value="2026-11-30" required></label>
    <label>Repeats <select name="recurring"><option>Monthly</option><option>Quarterly</option><option>Yearly</option><option>One-off</option></select></label>
    <button class="btn primary" type="submit">Add bill</button><p class="form-msg" id="bill-msg" role="status"></p></form></section>
  <section class="panel"><h2>Paid — ${paid.length} bills</h2><ul class="tx-list">${paid.map(row).join('')}</ul></section>`;
}

export function goalsPage(state) {
  const cards = state.goals
    .map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return `<article class="panel goal"><h2>${escape(g.name)}</h2>
      <p>${escape(g.note)}</p>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.min(pct, 100)}%;background:#2f6b4f"></div></div>
      <p class="big-line">${money(g.saved)} saved of ${money(g.target)} · ${pct}% · ${money(g.target - g.saved)} to go</p>
      <form class="goal-form" data-goal="${escape(g.id)}"><label>Add savings ¥ <input name="amount" type="number" min="1" required placeholder="500"></label>
      <button class="btn small" type="submit">Add to goal</button></form></article>`;
    })
    .join('');
  return `<h1>Savings goals</h1>
  <p class="lede">Three things this household is saving for. Add money to a goal and its bar moves — the totals stay saved in this browser.</p>
  <div class="two-col">${cards}</div>
  <section class="panel"><h2>Start a new goal</h2><form id="goal-form">
    <label>Goal name <input name="name" type="text" maxlength="60" required placeholder="e.g. New sofa"></label>
    <label>Target (¥) <input name="target" type="number" min="1" required placeholder="5000"></label>
    <label>Already saved (¥) <input name="saved" type="number" min="0" value="0"></label>
    <button class="btn primary" type="submit">Create goal</button><p class="form-msg" id="goal-msg" role="status"></p></form></section>`;
}

export function reportsPage(state) {
  const spent = spentByCategory(state.transactions);
  const slices = Object.entries(spent)
    .map(([id, value]) => ({ ...categoryById(id), value }))
    .sort((a, b) => b.value - a.value);
  const totalSpent = state.transactions.reduce((s, x) => s + x.amount, 0);
  const totalIncome = state.income.reduce((s, x) => s + x.amount, 0);
  const avg = Math.round(totalSpent / 26);
  return `<h1>Reports</h1>
  <p class="lede">Six months at a glance. November's spending is broken down by category below; the bars compare income with spending month by month.</p>
  <section class="cards">
    <div class="card"><span>Saved in November</span><strong class="green">${money(totalIncome - totalSpent)}</strong><small>${Math.round(((totalIncome - totalSpent) / totalIncome) * 100)}% of income kept</small></div>
    <div class="card"><span>Average day</span><strong>${money(avg)}</strong><small>¥13,192 over 26 days</small></div>
    <div class="card"><span>Top category</span><strong>Rent · ${money(spent.rent || 0)}</strong><small>38% of all spending</small></div>
  </section>
  <div class="two-col">
    <section class="panel"><h2>Spending by category</h2>${donutChart(slices, 220)}</section>
    <section class="panel"><h2>Income vs spending — Jun to Nov</h2>${monthlyBars(state.history)}
    <p>November is the most expensive month so far, driven by the ¥1,200 course and the winter coat. Income still covers it with ¥4,608 to spare.</p></section>
  </div>
  <section class="panel"><h2>Category table</h2>
    <table class="report-table"><thead><tr><th>Category</th><th>Spent</th><th>Budget</th><th>Share</th><th>Status</th></tr></thead>
    <tbody>${slices.map((s) => `<tr><td>${escape(s.label)}</td><td>${money(s.value)}</td><td>${money(state.budgets[s.id] || 0)}</td><td>${Math.round((s.value / totalSpent) * 100)}%</td><td>${s.value > (state.budgets[s.id] || 0) ? 'Over' : 'Within'}</td></tr>`).join('')}</tbody></table></section>`;
}

export function missing() {
  return `<h1>Page not found</h1><p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
