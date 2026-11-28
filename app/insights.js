// Insights: every conclusion on the site is computed here from the live
// store, never written as a fixed sentence. If the household adds a
// transaction, the actions, the KPI sub-lines and the narrative all move.

import { NEEDS, WANTS, categoryById } from './data.js';
import { money } from './charts.js';

const DAYS_IN_MONTH = { '2026-06': 30, '2026-07': 31, '2026-08': 31, '2026-09': 30, '2026-10': 31, '2026-11': 30 };
// The sample household's "today" is 26 Nov 2026, so November has 4 days left.
const TODAY = { month: '2026-11', day: 26 };

export function spentByCategory(transactions) {
  const out = {};
  for (const t of transactions) out[t.category] = (out[t.category] || 0) + t.amount;
  return out;
}

export function monthStats(state) {
  const { transactions, income, budgets } = state;
  const totalIncome = income.reduce((s, x) => s + x.amount, 0);
  const totalSpent = transactions.reduce((s, x) => s + x.amount, 0);
  const balance = totalIncome - totalSpent;
  const spent = spentByCategory(transactions);
  const totalBudget = Object.values(budgets).reduce((s, x) => s + x, 0);
  const savingsRate = totalIncome > 0 ? Math.round((balance / totalIncome) * 100) : 0;
  const over = Object.entries(budgets)
    .map(([id, b]) => ({ cat: categoryById(id), spent: spent[id] || 0, budget: b, overBy: (spent[id] || 0) - b }))
    .filter((x) => x.overBy > 0)
    .sort((a, b) => b.overBy - a.overBy);
  const cushion = Object.entries(budgets)
    .map(([id, b]) => ({ cat: categoryById(id), left: b - (spent[id] || 0) }))
    .filter((x) => x.left > 0)
    .sort((a, b) => b.left - a.left)[0];
  const byPerson = { Mei: 0, Alex: 0, Joint: 0 };
  for (const t of transactions) if (byPerson[t.who] !== undefined) byPerson[t.who] += t.amount;
  const biggest = [...transactions].sort((a, b) => b.amount - a.amount)[0];
  const needs = NEEDS.reduce((s, id) => s + (spent[id] || 0), 0);
  const wants = WANTS.reduce((s, id) => s + (spent[id] || 0), 0);
  const daysLeft = state.month === TODAY.month ? DAYS_IN_MONTH[state.month] - TODAY.day : 0;
  const safePerDay = daysLeft > 0 ? Math.floor(balance / daysLeft) : 0;
  const prev = state.history[state.history.findIndex((h) => h.month === state.monthShort) - 1];
  const spentVsPrev = prev ? totalSpent - prev.spent : null;
  return {
    totalIncome, totalSpent, balance, spent, totalBudget, savingsRate,
    over, cushion, byPerson, biggest, needs, wants, daysLeft, safePerDay,
    spentVsPrev,
    needsPct: totalIncome ? Math.round((needs / totalIncome) * 100) : 0,
    wantsPct: totalIncome ? Math.round((wants / totalIncome) * 100) : 0,
  };
}

// Three action lines for the dashboard: what to do this week, in plain words.
export function weekActions(state, stats) {
  const out = [];
  if (stats.over.length) {
    const o = stats.over[0];
    const cover = stats.cushion;
    out.push({
      tone: 'alert',
      text: `${o.cat.label} is over budget by ${money(o.overBy)} — move ${money(o.overBy)} from ${cover ? cover.cat.label : 'savings'} to balance it.`,
    });
  } else {
    out.push({ tone: 'good', text: `No category is over budget — the tightest is ${stats.cushion ? `${stats.cushion.cat.label} with ${money(stats.cushion.left)} left` : 'everything'}.` });
  }
  const unpaid = state.bills.filter((b) => !b.paid).sort((a, b) => (a.due < b.due ? -1 : 1));
  if (unpaid.length) {
    const next = unpaid[0];
    out.push({ tone: 'bill', text: `${next.name} — ${money(next.amount)} — is due ${next.due}. ${unpaid.length - 1} more bill${unpaid.length - 1 === 1 ? '' : 's'} still to pay this month.` });
  } else {
    out.push({ tone: 'good', text: 'All bills for this month are paid. Nothing due.' });
  }
  const goal = [...state.goals].sort((a, b) => (a.saved / a.target) - (b.saved / b.target))[0];
  if (goal) {
    const remaining = goal.target - goal.saved;
    const months = Math.max(1, Math.ceil(remaining / 1500));
    out.push({ tone: 'goal', text: `${goal.name} still needs ${money(remaining)} — at ${money(1500)} a month it takes about ${months} month${months === 1 ? '' : 's'}.` });
  }
  return out;
}

// Two lines of narrative for the dashboard header, generated per month.
export function monthNarrative(state, stats) {
  const { history } = state;
  const rows = history.map((h) => ({ ...h, saved: h.income - h.spent }));
  const pricey = rows.reduce((a, b) => (b.spent > a.spent ? b : a));
  const thrifty = rows.reduce((a, b) => (b.spent < a.spent ? b : a));
  const line1 = `${pricey.month} is the most expensive month so far at ${money(pricey.spent)}; ${thrifty.month} was the cheapest at ${money(thrifty.spent)}.`;
  const line2 = stats.biggest
    ? `Biggest single spend this month: ${stats.biggest.note} — ${money(stats.biggest.amount)} (${stats.biggest.who}).`
    : '';
  return [line1, line2].filter(Boolean).join(' ');
}
