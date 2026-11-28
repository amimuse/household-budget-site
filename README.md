# HomeLedger 家計本 — Household Budget Site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/amimuse/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/amimuse/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

HomeLedger 家計本 is a household budget site for one fictional two-adult household, built for the [make.fun Best Household Budget Site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457). It is a plain static site — no build step, no network requests, no account, no tracking. Everything is calculated live from the household's real-feeling data (151 transactions across June–November 2026), and anything you add is saved in your browser (localStorage).

## What it does

- **Dashboard** — November 2026 at a glance, no hero: income ¥17,800, spending ¥13,192, ¥4,608 left, savings rate 26%, three action lines (over-budget move, next bill, goal pace), a six-month income-vs-spending chart, a spending donut with full legend, envelope progress, bills still to pay, goals, and who spent what (Mei / Alex / Joint). Switch months (Jun–Nov) and every page follows.
- **Ledger** — a compact add strip on top, then search, category and per-person filters, and the full transaction list. Export the month as CSV, import a CSV back in, or download a JSON backup.
- **Envelopes** — eight budget envelopes with status badges and ±¥100 quick adjustments; the 50/30/20 split for the month is shown at the top.
- **Bills** — fixed outgoings with due dates and real merchant names: 3 still to pay in November (¥527 — Internet due Nov 28 first), 5 paid; car insurance falls due quarterly (Jun/Sep). Mark bills paid/unpaid, or add a new bill.
- **Savings goals** — emergency fund (¥18,400 of ¥30,000), a Japan trip (¥7,600 of ¥12,000) and a new laptop (¥5,200 of ¥8,000). Add savings to any goal, or create your own.
- **Debt & net worth** — credit card ¥8,600 at 18.9% and a personal loan ¥12,000 at 7.2%; net worth ¥20,151 (assets ¥40,751 minus debts ¥20,600); an avalanche-vs-snowball payoff simulator with an extra-payment slider and a payoff curve.
- **Guide** — the 50/30/20 rule against this household's real November numbers, three zero-based budgeting rules, and a four-step weekly routine.
- **Reports** — spending by category, income vs spending for June–November, a month-by-month table with savings rates, and a category table with budget status.

On a phone (390px) the navigation becomes a bottom bar and the charts stay readable. To start your own book instead of the sample household, use "Start an empty book" on the dashboard; "Reset to the sample household" in the footer brings the Chens back.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser.

## Layout

- `app/index.html` — shell, navigation and footer
- `app/style.css` — the whole look: rice paper, ink, vermilion seal red, navy (system fonts, no webfonts)
- `app/main.js` — hash router, localStorage store, month state, all the controls
- `app/data.js` — the household's income, 151 transactions, bills, goals, debts, assets and history
- `app/views.js` — one renderer per core page (dashboard, ledger, envelopes, bills, goals, reports)
- `app/debt.js` — debt & net worth page, loaded on demand
- `app/guide.js` — 50/30/20 guide page, loaded on demand
- `app/insights.js` — every insight: action lines, KPI sub-lines and narrative, computed live
- `app/csv.js` — CSV export/import and JSON backup
- `app/charts.js` — hand-drawn SVG donut, monthly bars, 50/30/20 rule bars and payoff curve
- `main.ts` — the make.fun entrypoint: copies `app/` and `screenshots/` and writes `dossier.json`
- `screenshots/` — real renders of the site (desktop dashboard, ledger, debt page, phone dashboard)

## Referral

Made with make.fun — try it with referral code `6aqcqv8v`: https://make.fun/r/6aqcqv8v
