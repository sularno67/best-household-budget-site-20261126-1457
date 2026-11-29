# Dompet Keluarga — Anggaran Rumah Tangga
[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/sularno67/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/sularno67/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A working household budget site for a fictional Indonesian family — Keluarga Santoso in Bandung, November 2026 — as plain static files under `app/`, with no build step and no network requests.

## What it does

- **Dasbor** (`#/`) — monthly income, expenses, remaining money and savings rate; a donut chart of spending per category; the six latest transactions; running savings goals.
- **Transaksi** (`#/transaksi`) — every expense of the month, with working search and category filter, a form to add a transaction, delete buttons, and a reset to the original data. Additions persist in the browser's localStorage and keep working even when storage is unavailable.
- **Anggaran** (`#/anggaran`) — budget vs. actual per category, drawn as a bar chart and as progress bars, with an inline form to change any category's budget.
- **Target** (`#/target`) — four savings goals with progress, a form to add money to a goal, and a form to create a new goal.
- **Wawasan** (`#/wawasan`) — savings rate, biggest spending category, daily average, the month's income breakdown, and practical saving tips written for this household.

Every figure is computed from one set of seed transactions in `app/data.js`, so the dashboard, budgets, transactions and insights always agree.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library. Running it twice writes identical bytes.

## Files

- `app/index.html` — page shell, navigation, footer
- `app/style.css` — original green-and-cream design, responsive down to phone size
- `app/data.js` — seed household, income, budgets, transactions, goals, tips
- `app/format.js` — rupiah, date and percentage formatting
- `app/store.js` — state, totals, and localStorage persistence
- `app/charts.js` — canvas donut and bar charts drawn from real figures
- `app/views.js` — one render function per page
- `app/main.js` — hash router and form wiring
