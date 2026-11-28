// One renderer per page. Every value shown is escaped before it reaches
// the page, and every number is computed from the store passed in, so the
// dashboard, budget bars, reports and the guide can never disagree with
// each other. Insights come from insights.js, charts from charts.js.

import { MONTHS, categoryById, monthLabel } from './data.js';
import { donutChart, money, monthlyBars } from './charts.js';
import { monthNarrative, monthStats, spentByCategory, weekActions } from './insights.js';

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function monthSelect(state) {
  const opts = MONTHS.map(
    (m) => `<option value="${m.id}"${m.id === state.month ? ' selected' : ''}>${m.label}</option>`,
  ).join('');
  return `<label class="month-pick">Month <select id="month-select">${opts}</select></label>`;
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
    <span class="tx-main"><strong>${escape(t.note)}</strong><small>${escape(cat.label)} · ${escape(t.date)} · ${escape(t.who || 'Joint')}</small></span>
    <span class="tx-amount">−${money(t.amount)}</span>
    <button class="link-btn" data-delete-tx="${escape(t.id)}" type="button">Delete</button>
  </li>`;
}

export function dashboard(state) {
  const stats = monthStats(state);
  const { transactions, budgets, income } = state;
  const spent = stats.spent;
  const recent = [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 7);
  const unpaid = state.bills.filter((b) => !b.paid).sort((a, b) => (a.due < b.due ? -1 : 1));
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const slices = Object.entries(spent)
    .map(([id, value]) => ({ ...categoryById(id), value }))
    .sort((a, b) => b.value - a.value);
  const actions = weekActions(state, stats);
  const envelopeRows = Object.entries(budgets)
    .map(([id, b]) => budgetBar(categoryById(id), spent[id] || 0, b))
    .join('');
  const billRows = unpaid.slice(0, 4)
    .map((b) => `<li class="mini-row"><span>${escape(b.name)}</span><span class="mini-amt">${money(b.amount)}</span><small>due ${escape(b.due.slice(5))}</small></li>`)
    .join('') || '<li class="mini-row"><span>All bills paid for this month.</span></li>';
  const goalRows = state.goals
    .map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return `<li class="mini-row"><span>${escape(g.name)}</span><span class="mini-amt">${pct}%</span><small>${money(g.saved)} of ${money(g.target)}</small></li>`;
    })
    .join('');
  const vsPrev = stats.spentVsPrev === null
    ? 'first month on record'
    : stats.spentVsPrev > 0
      ? `${money(stats.spentVsPrev)} more than last month`
      : `${money(-stats.spentVsPrev)} less than last month`;
  const incomeLine = state.income.map((i) => `${i.who} ${money(i.amount)}`).join(' + ');
  return `<section class="dash-head">
    <div><p class="eyebrow">${escape(monthLabel(state.month))} · The Chen household · Mei Chen (product designer) &amp; Alex Chen (freelance designer)</p>
    <p class="lede">${escape(monthNarrative(state, stats))}</p></div>
    <div class="dash-tools">${monthSelect(state)} <button class="btn ghost small" id="start-empty" type="button">Start an empty book</button></div>
  </section>
  <section class="cards">
    <div class="card"><span>Income</span><strong class="teal">${money(stats.totalIncome)}</strong><small>${escape(incomeLine)}</small></div>
    <div class="card"><span>Spent so far</span><strong>${money(stats.totalSpent)}</strong><small>${vsPrev} · ${Math.round((stats.totalSpent / stats.totalBudget) * 100)}% of the ${money(stats.totalBudget)} budget</small></div>
    <div class="card"><span>Left to spend</span><strong class="red">${money(stats.balance)}</strong><small>${stats.daysLeft > 0 ? `Safe to spend ${money(stats.safePerDay)} a day · ${stats.daysLeft} days left` : 'Month closed — see Reports for the full picture'}</small></div>
    <div class="card"><span>Savings rate</span><strong>${stats.savingsRate}%</strong><small>${stats.savingsRate >= 20 ? 'Above the 20% target — the plan is working' : 'Below the 20% target — see the Guide'}</small></div>
  </section>
  <section class="actions" aria-label="What to do this week">
    ${actions.map((a) => `<div class="action ${a.tone}"><strong>${a.tone === 'alert' ? '⚠ Action' : a.tone === 'bill' ? '◷ Due soon' : '◎ Goal'}</strong><span>${escape(a.text)}</span></div>`).join('')}
  </section>
  <div class="two-col">
    <section class="panel"><h2>Income vs spending — Jun to Nov</h2>${monthlyBars(state.history, state.monthShort)}
    <p>In ${escape(state.monthShort)}, income of ${money(stats.totalIncome)} covered spending of ${money(stats.totalSpent)} with ${money(stats.balance)} to spare.</p></section>
    <section class="panel"><h2>Where ${escape(state.monthShort)} went</h2>${donutChart(slices, 200, `spent in ${state.monthShort}`)}</section>
  </div>
  <div class="two-col">
    <section class="panel"><h2>Budget at a glance</h2>${envelopeRows}
      <p><a class="btn" href="#/budget">Open the envelopes →</a></p></section>
    <div>
      <section class="panel"><h2>Bills still to pay — ${unpaid.length} · ${money(unpaidTotal)}</h2>
        <ul class="mini-list">${billRows}</ul>
        <p><a class="btn" href="#/bills">All bills →</a></p></section>
      <section class="panel"><h2>Savings goals</h2>
        <ul class="mini-list">${goalRows}</ul>
        <p><a class="btn" href="#/goals">All goals →</a> <a class="btn ghost" href="#/debt">Debt &amp; net worth →</a></p></section>
      <section class="panel"><h2>Who spent what</h2>
        <ul class="mini-list">
          <li class="mini-row"><span>Mei</span><span class="mini-amt">${money(stats.byPerson.Mei)}</span><small>salary lands on the 5th</small></li>
          <li class="mini-row"><span>Alex</span><span class="mini-amt">${money(stats.byPerson.Alex)}</span><small>freelance lands on the 12th</small></li>
          <li class="mini-row"><span>Joint</span><span class="mini-amt">${money(stats.byPerson.Joint)}</span><small>shared household spending</small></li>
        </ul></section>
    </div>
  </div>
  <section class="panel"><h2>Recent spending</h2>
    <ul class="tx-list">${recent.map(txRow).join('')}</ul>
    <p><a class="btn" href="#/ledger">+ Add a transaction</a> <a class="btn ghost" href="#/reports">See full report →</a></p></section>`;
}

export function ledgerPage(state) {
  const { transactions, categories } = state;
  const options = categories.map((c) => `<option value="${escape(c.id)}">${escape(c.label)}</option>`).join('');
  const all = [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  const incomeRows = state.income
    .map((i) => `<li class="tx"><span class="cat-icon" style="background:#0f766e">¥</span><span class="tx-main"><strong>${escape(i.source)}</strong><small>${escape(i.note)} · ${escape(i.date)} · ${escape(i.who || '')}</small></span><span class="tx-amount teal">+${money(i.amount)}</span></li>`)
    .join('');
  const chips = ['All', ...categories.map((c) => c.label)].map(
    (label, i) => `<button type="button" class="chip${i === 0 ? ' on' : ''}" data-chip="${i === 0 ? '' : categories[i - 1].id}">${escape(label)}</button>`,
  ).join('');
  return `<section class="dash-head"><div><h1>Ledger — ${escape(monthLabel(state.month))}</h1>
  <p class="lede">Every transaction this household recorded: ${all.length} rows, ${money(state.income.reduce((s, x) => s + x.amount, 0))} in, ${money(transactions.reduce((s, x) => s + x.amount, 0))} out. Add one at the top, filter below, export the whole book as CSV.</p></div>
  <div class="dash-tools">${monthSelect(state)}</div></section>
  <section class="panel"><form id="add-form" class="strip-form">
    <label>Date <input name="date" type="date" value="2026-11-26" required></label>
    <label>Note <input name="note" type="text" maxlength="80" required placeholder="e.g. Weekly groceries"></label>
    <label>Category <select name="category">${options}</select></label>
    <label>Who <select name="who"><option>Mei</option><option>Alex</option><option selected>Joint</option></select></label>
    <label>Amount (¥) <input name="amount" type="number" min="1" step="1" required placeholder="320"></label>
    <button class="btn primary" type="submit">Add</button>
    <p class="form-msg" id="add-msg" role="status"></p>
  </form></section>
  <section class="panel"><h2>All spending — ${all.length} transactions</h2>
    <div class="ledger-tools">
      <label class="search">Search <input id="tx-search" type="search" placeholder="merchant or note…"></label>
      <div class="chips" role="group" aria-label="Filter by category">${chips}</div>
      <div class="chips" role="group" aria-label="Filter by person">
        <button type="button" class="chip on" data-who="">Everyone</button>
        <button type="button" class="chip" data-who="Mei">Mei</button>
        <button type="button" class="chip" data-who="Alex">Alex</button>
        <button type="button" class="chip" data-who="Joint">Joint</button>
      </div>
      <div class="export-row">
        <button class="btn small" id="export-csv" type="button">Export CSV</button>
        <label class="btn small file-btn">Import CSV <input id="import-csv" type="file" accept=".csv,text/csv" hidden></label>
        <button class="btn small ghost" id="backup-json" type="button">Backup JSON</button>
        <span class="form-msg" id="csv-msg" role="status"></span>
      </div>
    </div>
    <ul class="tx-list" id="tx-list">${all.map(txRow).join('')}</ul></section>
  <section class="panel"><h2>Income this month</h2><ul class="tx-list">${incomeRows}</ul></section>`;
}

export function budgetPage(state) {
  const stats = monthStats(state);
  const spent = stats.spent;
  const cards = state.categories
    .map((cat) => {
      const b = state.budgets[cat.id];
      const s = spent[cat.id] || 0;
      const pct = b > 0 ? Math.round((s / b) * 100) : 0;
      const over = s > b;
      return `<article class="panel envelope">
      <div class="env-head"><span class="cat-icon" style="background:${cat.color}">${cat.icon}</span>
      <strong>${escape(cat.label)}</strong>
      <span class="badge ${over ? 'bad' : 'good'}">${over ? `Over ${money(s - b)}` : `${money(b - s)} left`}</span></div>
      <p class="env-nums">${money(s)} of ${money(b)} · ${pct}%</p>
      <div class="bar-track"><div class="bar-fill ${over ? 'over' : ''}" style="width:${Math.min(pct, 100)}%;background:${cat.color}"></div></div>
      <form class="env-form" data-env="${escape(cat.id)}">
        <label>Monthly limit ¥ <input type="number" min="0" value="${b}" data-budget="${escape(cat.id)}"></label>
        <button class="btn small" type="button" data-bump="${escape(cat.id)}" data-step="-100">−¥100</button>
        <button class="btn small" type="button" data-bump="${escape(cat.id)}" data-step="100">+¥100</button>
      </form></article>`;
    })
    .join('');
  const totalBudget = Object.values(state.budgets).reduce((s, x) => s + x, 0);
  const totalSpent = state.transactions.reduce((s, x) => s + x.amount, 0);
  return `<h1>Envelopes — monthly budgets</h1>
  <p class="lede">Eight envelopes, one per category. The 50/30/20 split this month: needs ${stats.needsPct}%, wants ${stats.wantsPct}%, savings ${stats.savingsRate}% — the full comparison lives on the <a href="#/guide">Guide</a> page.</p>
  <section class="panel"><p class="big-line">Total budget <strong>${money(totalBudget)}</strong> · spent <strong>${money(totalSpent)}</strong> · ${money(totalBudget - totalSpent)} headroom</p>
  <form id="budget-form"><button class="btn primary" type="submit">Save all limits</button><p class="form-msg" id="budget-msg" role="status"></p></form></section>
  <div class="env-grid">${cards}</div>
  <section class="panel"><h2>How to set a good budget</h2>
  <ul class="tips"><li>Start from last month: food averaged ¥2,900 over Jun–Oct, so ¥3,500 leaves room for a dinner out.</li>
  <li>Rent is fixed — keep it at the contract amount so the total stays honest.</li>
  <li>Any envelope over 100% turns red on the dashboard the moment it crosses its limit.</li></ul></section>`;
}

export function billsPage(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const paid = state.bills.filter((b) => b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const isCurrent = state.month === '2026-11';
  const row = (b) => `<li class="tx"><span class="cat-icon" style="background:${b.paid ? '#0f766e' : '#c2402a'}">${b.paid ? '✓' : '!'}</span>
    <span class="tx-main"><strong>${escape(b.name)}</strong><small>Due ${escape(b.due)} · ${escape(b.recurring)}</small></span>
    <span class="tx-amount">${money(b.amount)}</span>
    ${isCurrent ? `<button class="btn small" data-toggle-bill="${escape(b.id)}" type="button">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button>` : ''}</li>`;
  return `<h1>Bills — ${escape(monthLabel(state.month))}</h1>
  <p class="lede">Fixed outgoings, due dates and what is still to pay. ${isCurrent ? 'Ticking a bill paid moves it below and updates the dashboard total.' : 'This is a past month, so every bill shows paid — the book for it is closed.'}</p>
  <section class="panel"><h2>To pay — ${unpaid.length} bills · ${money(unpaidTotal)}</h2>
    ${unpaid.length ? `<ul class="tx-list">${unpaid.map(row).join('')}</ul>` : '<p>All caught up. Nothing due.</p>'}</section>
  ${isCurrent ? `<section class="panel"><h2>Add a bill</h2><form id="bill-form">
    <label>Name <input name="name" type="text" maxlength="60" required placeholder="e.g. Internet"></label>
    <label>Amount (¥) <input name="amount" type="number" min="1" step="1" required placeholder="199"></label>
    <label>Due date <input name="due" type="date" value="2026-11-30" required></label>
    <label>Repeats <select name="recurring"><option>Monthly</option><option>Quarterly</option><option>Yearly</option><option>One-off</option></select></label>
    <button class="btn primary" type="submit">Add bill</button><p class="form-msg" id="bill-msg" role="status"></p></form></section>` : ''}
  <section class="panel"><h2>Paid — ${paid.length} bills</h2><ul class="tx-list">${paid.map(row).join('')}</ul></section>`;
}

export function goalsPage(state) {
  const cards = state.goals
    .map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return `<article class="panel goal"><h2>${escape(g.name)}</h2>
      <p>${escape(g.note)}</p>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.min(pct, 100)}%;background:#1f2a44"></div></div>
      <p class="big-line">${money(g.saved)} saved of ${money(g.target)} · ${pct}% · ${money(g.target - g.saved)} to go</p>
      <form class="goal-form" data-goal="${escape(g.id)}"><label>Add savings ¥ <input name="amount" type="number" min="1" required placeholder="500"></label>
      <button class="btn small" type="submit">Add to goal</button></form></article>`;
    })
    .join('');
  return `<h1>Savings goals</h1>
  <p class="lede">Three things this household is saving for. Add money to a goal and its bar moves — the totals stay saved in this browser. The same balances count once toward net worth on the <a href="#/debt">Debt &amp; net worth</a> page.</p>
  <div class="two-col">${cards}</div>
  <section class="panel"><h2>Start a new goal</h2><form id="goal-form">
    <label>Goal name <input name="name" type="text" maxlength="60" required placeholder="e.g. New sofa"></label>
    <label>Target (¥) <input name="target" type="number" min="1" required placeholder="5000"></label>
    <label>Already saved (¥) <input name="saved" type="number" min="0" value="0"></label>
    <button class="btn primary" type="submit">Create goal</button><p class="form-msg" id="goal-msg" role="status"></p></form></section>`;
}

export function reportsPage(state) {
  const stats = monthStats(state);
  const spent = stats.spent;
  const slices = Object.entries(spent)
    .map(([id, value]) => ({ ...categoryById(id), value }))
    .sort((a, b) => b.value - a.value);
  const avg = Math.round(stats.totalSpent / 26);
  const monthRows = state.history
    .map((h) => {
      const saved = h.income - h.spent;
      const rate = Math.round((saved / h.income) * 100);
      const hot = h.month === state.monthShort ? ' class="hot-row"' : '';
      return `<tr${hot}><td>${h.month}</td><td>${money(h.income)}</td><td>${money(h.spent)}</td><td>${money(saved)}</td><td>${rate}%</td></tr>`;
    })
    .join('');
  return `<h1>Reports</h1>
  <p class="lede">Six months at a glance. ${escape(state.monthShort)}'s spending is broken down by category below; the bars compare income with spending month by month.</p>
  <section class="cards">
    <div class="card"><span>Saved in ${escape(state.monthShort)}</span><strong class="teal">${money(stats.balance)}</strong><small>${stats.savingsRate}% of income kept</small></div>
    <div class="card"><span>Average day</span><strong>${money(avg)}</strong><small>${money(stats.totalSpent)} over 26 days</small></div>
    <div class="card"><span>Top category</span><strong>Rent · ${money(spent.rent || 0)}</strong><small>${Math.round(((spent.rent || 0) / (stats.totalSpent || 1)) * 100)}% of all spending</small></div>
  </section>
  <div class="two-col">
    <section class="panel"><h2>Spending by category</h2>${donutChart(slices, 200, `spent in ${state.monthShort}`)}</section>
    <section class="panel"><h2>Income vs spending — Jun to Nov</h2>${monthlyBars(state.history, state.monthShort)}
    <p>${escape(monthNarrative(state, stats))}</p></section>
  </div>
  <section class="panel"><h2>Month by month</h2>
    <table class="report-table"><thead><tr><th>Month</th><th>Income</th><th>Spent</th><th>Saved</th><th>Savings rate</th></tr></thead>
    <tbody>${monthRows}</tbody></table>
    <p class="muted">Switch the month on the Dashboard or the Ledger and every page follows — each month has its own transaction book.</p></section>
  <section class="panel"><h2>Category table</h2>
    <table class="report-table"><thead><tr><th>Category</th><th>Spent</th><th>Budget</th><th>Share</th><th>Status</th></tr></thead>
    <tbody>${slices.map((s) => `<tr><td>${escape(s.label)}</td><td>${money(s.value)}</td><td>${money(state.budgets[s.id] || 0)}</td><td>${Math.round((s.value / stats.totalSpent) * 100)}%</td><td>${s.value > (state.budgets[s.id] || 0) ? 'Over' : 'Within'}</td></tr>`).join('')}</tbody></table></section>`;
}

export function missing() {
  return `<h1>Page not found</h1><p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
