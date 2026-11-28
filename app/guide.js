// Guide page: the 50/30/20 rule against this household's real numbers,
// three zero-based budgeting rules, and a four-step weekly routine.
// Loaded on demand when the user opens #/guide.

import { money, ruleBars } from './charts.js';
import { monthStats } from './insights.js';

export function guidePage(state) {
  const stats = monthStats(state);
  const bars = ruleBars([
    {
      label: 'Needs — rent, food, transport, utilities, health',
      actualPct: stats.needsPct, targetPct: 50, color: '#1f2a44',
      note: `This month needs take ${money(stats.needs)} of ${money(stats.totalIncome)} income (${stats.needsPct}%). ${stats.needsPct > 50 ? 'Above the 50% line — mostly the rent, which is fixed.' : 'Inside the 50% line.'}`,
    },
    {
      label: 'Wants — fun, shopping, learning',
      actualPct: stats.wantsPct, targetPct: 30, color: '#c2402a',
      note: `Wants take ${money(stats.wants)} (${stats.wantsPct}%). ${stats.wantsPct > 30 ? 'Over the 30% line — the winter coat and the course did it this month.' : 'Inside the 30% line.'}`,
    },
    {
      label: 'Savings — what is left',
      actualPct: stats.savingsRate, targetPct: 20, color: '#0f766e',
      note: `Savings are ${money(stats.balance)} (${stats.savingsRate}% of income). ${stats.savingsRate >= 20 ? 'Above the 20% target — the plan is working.' : 'Below the 20% target — see the debt page for the fastest fix.'}`,
    },
  ]);
  return `<h1>Budget guide — the 50/30/20 rule</h1>
  <p class="lede">A household budget is three buckets. The bars below are not an example: they are this household's real November numbers next to the rule's targets. Change a transaction and they move.</p>
  <section class="panel"><h2>November against the rule</h2>${bars}</section>
  <div class="two-col">
    <section class="panel"><h2>Three rules that make it stick</h2>
      <ol class="rules">
        <li><strong>Every yen has a job.</strong> Income minus planned spending is zero on paper — unassigned money drifts into wants.</li>
        <li><strong>An empty envelope stops spending.</strong> When a category hits its limit, the month's money for it is done; move money between envelopes deliberately, never silently.</li>
        <li><strong>Save first, spend second.</strong> Move the savings share on payday, the 5th, before the month's spending starts.</li>
      </ol></section>
    <section class="panel"><h2>A four-step weekly routine</h2>
      <ol class="rules">
        <li><strong>Sunday, 10 minutes:</strong> open the Ledger, add the week's spending, check the envelopes.</li>
        <li><strong>Move money once:</strong> if a category is over, move the exact shortfall from the biggest cushion.</li>
        <li><strong>Pay the next bill:</strong> the dashboard always names the next one and its due date.</li>
        <li><strong>Month-end:</strong> export the CSV, read the Reports page, set next month's budgets from this month's real averages.</li>
      </ol></section>
  </div>
  <section class="panel"><h2>About the numbers on this site</h2>
    <p>The Chen household is fictional, but every figure is computed from the same 151 transactions across June–November 2026 — the dashboard, the envelopes, the reports and this page can never disagree. Use the Ledger page to export the data as CSV, or to start an empty book of your own: add your first transaction and the whole site becomes yours.</p></section>`;
}
