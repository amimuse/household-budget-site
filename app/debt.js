// Debt & net worth page. Loaded on demand when the user opens #/debt, so
// it never costs first-load bytes. The payoff math is a plain simulation:
// each month interest accrues, minimums are paid on every debt, and the
// extra payment goes to one target — the highest rate first (avalanche)
// or the smallest balance first (snowball).

import { money, payoffCurve } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function payoffPlan(debts, extra) {
  const simulate = (order) => {
    const list = order.map((d) => ({ ...d }));
    let months = 0;
    let interest = 0;
    const series = [list.reduce((s, d) => s + d.balance, 0)];
    while (list.some((d) => d.balance > 0.01) && months < 120) {
      months += 1;
      for (const d of list) {
        const i = (d.balance * d.apr) / 100 / 12;
        d.balance += i;
        interest += i;
      }
      let spare = extra;
      for (const d of list) {
        if (d.balance <= 0) continue;
        // First debt in the order gets the extra payment on top of its
        // minimum; every other debt gets its minimum. If a debt clears
        // with money to spare, the leftover rolls to the next debt.
        const pay = Math.min(d.balance, d.minPayment + spare);
        d.balance -= pay;
        spare = Math.max(0, spare - (pay - d.minPayment));
      }
      series.push(Math.round(list.reduce((s, d) => s + Math.max(d.balance, 0), 0)));
    }
    return { months, interest: Math.round(interest), series };
  };
  const byRate = [...debts].sort((a, b) => b.apr - a.apr);
  const byBalance = [...debts].sort((a, b) => a.balance - b.balance);
  return { avalanche: simulate(byRate), snowball: simulate(byBalance) };
}

export function debtPage(state, extra) {
  const { debts, assets } = state;
  const totalDebt = debts.reduce((s, d) => s + d.balance, 0);
  const totalAssets = assets.reduce((s, a) => s + a.amount, 0);
  const netWorth = totalAssets - totalDebt;
  const plan = payoffPlan(debts, extra);
  const saved = plan.snowball.interest - plan.avalanche.interest;
  const compare = saved > 0
    ? `Avalanche (highest rate first) saves <strong>${money(saved)}</strong> of interest versus snowball here.`
    : 'Avalanche and snowball pick the same first target here — the card is both the priciest and the smallest balance — so both plans finish together.';
  const rows = debts
    .map(
      (d) => `<tr><td>${esc(d.name)}</td><td>${money(d.balance)}</td><td>${d.apr}%</td><td>${money(d.minPayment)}/mo</td><td>${esc(d.note)}</td></tr>`,
    )
    .join('');
  const assetRows = assets
    .map((a) => `<tr><td>${esc(a.name)}</td><td>${money(a.amount)}</td><td>${esc(a.note)}</td></tr>`)
    .join('');
  return `<h1>Debt &amp; net worth</h1>
  <p class="lede">What the household owes, what it owns, and the fastest honest way out of debt. Balances are as of 26 Nov 2026; the payoff math below is a simulation, not a bank quote.</p>
  <section class="cards">
    <div class="card"><span>Net worth</span><strong class="ink">${money(netWorth)}</strong><small>Assets ${money(totalAssets)} minus debts ${money(totalDebt)}</small></div>
    <div class="card"><span>Total debt</span><strong class="red">${money(totalDebt)}</strong><small>2 debts · highest rate ${Math.max(...debts.map((d) => d.apr))}% APR</small></div>
    <div class="card"><span>Debt-free, avalanche</span><strong>${plan.avalanche.months} months</strong><small>${money(plan.avalanche.interest)} interest in total</small></div>
    <div class="card"><span>Debt-free, snowball</span><strong>${plan.snowball.months} months</strong><small>${money(plan.snowball.interest)} interest in total</small></div>
  </section>
  <div class="two-col">
    <section class="panel"><h2>Debts</h2>
      <table class="report-table"><thead><tr><th>Debt</th><th>Balance</th><th>APR</th><th>Minimum</th><th>Note</th></tr></thead><tbody>${rows}</tbody></table>
      <p>${compare}</p></section>
    <section class="panel"><h2>Assets</h2>
      <table class="report-table"><thead><tr><th>Asset</th><th>Amount</th><th>Note</th></tr></thead><tbody>${assetRows}</tbody></table>
      <p>The emergency fund and the two smaller goals are the same money the Goals page shows — net worth counts each yen once.</p></section>
  </div>
  <section class="panel"><h2>Payoff simulator — try an extra payment</h2>
    <label class="sim-label">Extra payment per month ¥ <input id="extra-pay" type="number" min="0" step="100" value="${extra}"> <span class="muted">on top of the minimums</span></label>
    <div id="payoff-result">
      <p class="big-line">Avalanche: debt-free in <strong id="debt-av-months">${plan.avalanche.months} months</strong>, paying <strong id="debt-av-interest">${money(plan.avalanche.interest)}</strong> interest. Snowball: <strong id="debt-sn-months">${plan.snowball.months} months</strong>, <strong id="debt-sn-interest">${money(plan.snowball.interest)}</strong> interest.</p>
      <div id="payoff-curve">${payoffCurve(plan.avalanche.series, plan.snowball.series, 'Avalanche', 'Snowball')}</div>
    </div>
    <p class="muted">Change the number and press Enter — the curve and the totals update. The simulation assumes rates stay fixed and no new borrowing.</p></section>`;
}
