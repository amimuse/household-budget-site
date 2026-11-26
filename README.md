# HomeLedger — Household Budget Site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/amimuse/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/amimuse/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

HomeLedger （家计本） is a household budget site for one fictional two-adult household, built for the [make.fun Best Household Budget Site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457). It is a plain static site — no build step, no network requests, no account, no tracking. Everything is calculated live from the household's real-feeling data, and anything you add is saved in your browser (localStorage).

## What it does

- **Dashboard** — November 2026 at a glance: income ¥17,800, spending ¥13,192, ¥4,608 left to spend, a spending-by-category donut and budget progress bars.
- **Add a transaction** — record income or spending (amount, category, date, note); the dashboard, budgets and reports update at once. Filter the full list of 27 transactions by category, or delete one.
- **Budgets** — a monthly limit per category (rent ¥5,000, food ¥3,500, transport ¥1,200, and more). Edit any limit and save; over-budget categories turn red.
- **Bills** — fixed outgoings with due dates: 3 still to pay (¥527 — Internet due Nov 28 first), 4 paid. Mark bills paid/unpaid, or add a new bill.
- **Savings goals** — emergency fund (¥18,400 of ¥30,000), a Japan trip (¥7,600 of ¥12,000) and a new laptop (¥5,200 of ¥8,000). Add savings to any goal, or create your own.
- **Reports** — spending by category, income vs spending for June–November, and a category table with budget status.

On a phone (390px) the navigation becomes a bottom bar and the charts stay readable.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser. To reset the sample household, use the "Reset to the sample household" link in the footer.

## Layout

- `app/index.html` — shell, navigation and footer
- `app/style.css` — the whole look (system fonts, no webfonts)
- `app/main.js` — hash router, localStorage store, all the controls
- `app/data.js` — the household's income, transactions, bills, goals and history
- `app/views.js` — one renderer per page
- `app/charts.js` — hand-drawn SVG donut and bar charts
- `main.ts` — the make.fun entrypoint: copies `app/` and `screenshots/` and writes `dossier.json`
- `screenshots/` — real renders of the site (desktop dashboard, add page, reports, phone dashboard)

## Referral

Made with make.fun — try it with referral code `6aqcqv8v`: https://make.fun/r/6aqcqv8v
