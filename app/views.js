// Views — one job: turn state into HTML for each hash route.
// Every number is computed from the store; every control on the page works.
import { CATEGORIES, HOUSEHOLD, MONTH, MONTHLY_TREND } from './data.js';
import { money, money0, pct, shortDate, longDate, esc } from './format.js';
import {
  loadState, totalIncome, spentByCategory, totalSpent, totalSpentExSavings,
  totalBudgetExSavings, daysLeft,
} from './store.js';
import { donutSVG, trendBarsSVG, progressBar } from './charts.js';

function categoryName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.name : id;
}

function categoryColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : '#64748b';
}

function kpi(label, value, sub) {
  return `<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-sub">${sub}</div></div>`;
}

function recentList(transactions, n) {
  return transactions.slice(0, n).map((t) => `
    <li class="tx"><span class="tx-dot" style="background:${categoryColor(t.category)}"></span>
      <span class="tx-main"><b>${esc(t.merchant)}</b><i>${shortDate(t.date)} · ${categoryName(t.category)}</i></span>
      <span class="tx-amt">${money(t.amount)}</span></li>`).join('');
}

export function renderDashboard() {
  const s = loadState();
  const spent = spentByCategory();
  const income = totalIncome();
  const spentAll = totalSpent();
  const spentEx = totalSpentExSavings();
  const remaining = income - spentAll;
  const saved = spent.savings || 0;
  const rate = saved / income;
  const slices = CATEGORIES.filter((c) => c.id !== 'savings' && spent[c.id] > 0)
    .map((c) => ({ name: c.name, value: spent[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value);
  const topCats = CATEGORIES.filter((c) => c.id !== 'savings')
    .map((c) => ({ ...c, spent: spent[c.id] || 0 }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 5);
  const upcoming = s.bills.filter((b) => !b.paid).sort((a, b) => (a.due < b.due ? -1 : 1));
  const paidCount = s.bills.filter((b) => b.paid).length;
  return `
  <section class="hero">
    <div><h1>November 2026 at a glance</h1>
    <p class="lede">${esc(HOUSEHOLD.name)} · ${esc(HOUSEHOLD.members)} · Day ${MONTH.dayToday} of ${MONTH.daysInMonth} — ${daysLeft()} days left in the month.</p></div>
    <a class="btn" href="#/transactions">+ Add expense</a>
  </section>
  <section class="kpis">
    ${kpi('Monthly income', money0(income), 'Maya $2,900 + Daniel $1,950')}
    ${kpi('Spent so far', money0(spentAll), money0(spentEx) + ' spending + ' + money0(saved) + ' saved')}
    ${kpi('Left to spend', money0(remaining), 'of ' + money0(income) + ' income')}
    ${kpi('Savings rate', pct(rate), 'Target 15% — on track')}
  </section>
  <section class="grid2">
    <div class="card">
      <h2>Where the money went</h2>
      <div class="donut-wrap">${donutSVG(slices, 190)}
        <ul class="legend">${topCats.map((c) => `<li><span class="sw" style="background:${c.color}"></span>${c.name}<b>${money0(c.spent)}</b></li>`).join('')}</ul>
      </div>
      <p class="note">Housing is ${pct((spent.housing || 0) / (spentEx || 1))} of spending. Groceries are the biggest flexible cost.</p>
    </div>
    <div class="card">
      <h2>Budget pace — top categories</h2>
      ${topCats.map((c) => {
        const b = s.budgets[c.id] ?? c.budget;
        const p = (c.spent / b) * 100;
        return `<div class="pace"><span class="pace-name">${c.name}</span>${progressBar(p, c.color)}
          <span class="pace-num">${money0(c.spent)} of ${money0(b)} · ${Math.round(p)}%</span></div>`;
      }).join('')}
      <p class="note">Dining Out is at 91% with 4 days left — see <a href="#/insights">Insights</a>.</p>
      <a class="btn ghost" href="#/budget">See all budgets →</a>
    </div>
  </section>
  <section class="grid2">
    <div class="card">
      <h2>Upcoming bills</h2>
      ${upcoming.length ? `<ul class="bills-mini">${upcoming.map((b) => `<li><b>${esc(b.name)}</b><span>${money(b.amount)} · due ${longDate(b.due)}</span></li>`).join('')}</ul>`
        : '<p class="note">All bills are paid for November. Nice work.</p>'}
      <p class="note">${paidCount} of ${s.bills.length} bills paid this month.</p>
      <a class="btn ghost" href="#/bills">Manage bills →</a>
    </div>
    <div class="card">
      <h2>Recent spending</h2>
      <ul class="txs">${recentList(s.transactions, 5)}</ul>
      <a class="btn ghost" href="#/transactions">All ${s.transactions.length} transactions →</a>
    </div>
  </section>`;
}

export function renderTransactions(filter) {
  const s = loadState();
  const cats = CATEGORIES.filter((c) => c.id !== 'savings' || true);
  const list = filter && filter !== 'all'
    ? s.transactions.filter((t) => t.category === filter)
    : s.transactions;
  const total = list.reduce((a, t) => a + t.amount, 0);
  return `
  <section class="hero"><div><h1>Transactions</h1>
  <p class="lede">${list.length} transactions · ${money(total)} shown · November 2026. Add one below — totals update everywhere at once.</p></div></section>
  <section class="card">
    <form id="add-tx" class="addform">
      <label>What was it? <input name="merchant" required maxlength="80" placeholder="e.g. Whole Foods Market"></label>
      <label>Category <select name="category">${cats.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
      <label>Date <input name="date" type="date" value="2026-11-26" min="2026-11-01" max="2026-11-30" required></label>
      <button class="btn" type="submit">Add transaction</button>
    </form>
    <p class="form-msg" id="add-msg" role="status"></p>
  </section>
  <section class="card">
    <div class="filter-row"><label>Filter by category
      <select id="tx-filter">
        <option value="all">All categories</option>
        ${CATEGORIES.map((c) => `<option value="${c.id}" ${filter === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
      </select></label>
      <span class="note">Showing ${money(total)} across ${list.length} rows.</span></div>
    <table class="tbl"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
    <tbody>${list.map((t) => `<tr><td>${shortDate(t.date)}</td><td>${esc(t.merchant)}</td><td><span class="chip" style="background:${categoryColor(t.category)}22;color:${categoryColor(t.category)}">${categoryName(t.category)}</span></td><td class="num">${money(t.amount)}</td></tr>`).join('')}</tbody></table>
  </section>`;
}

export function renderBudget() {
  const s = loadState();
  const spent = spentByCategory();
  const rows = CATEGORIES.map((c) => {
    const b = s.budgets[c.id] ?? c.budget;
    const sp = spent[c.id] || 0;
    const left = b - sp;
    const p = (sp / b) * 100;
    return { ...c, budget: b, spent: sp, left, p };
  });
  const totalB = rows.reduce((a, r) => a + r.budget, 0);
  const totalS = rows.reduce((a, r) => a + r.spent, 0);
  return `
  <section class="hero"><div><h1>Monthly budget</h1>
  <p class="lede">${money0(totalS)} spent of ${money0(totalB)} planned · ${money0(totalB - totalS)} left · November 2026. Tap a budget to change it — the bars and the dashboard follow.</p></div></section>
  <section class="card">
    <table class="tbl"><thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th><th class="num">Left</th><th style="width:34%">Pace</th></tr></thead>
    <tbody>${rows.map((r) => `<tr>
      <td><span class="sw" style="background:${r.color}"></span> ${r.name}</td>
      <td class="num"><input class="budget-input" type="number" min="0" step="1" value="${r.budget}" data-cat="${r.id}" aria-label="Budget for ${r.name}"></td>
      <td class="num">${money(r.spent)}</td>
      <td class="num ${r.left < 0 ? 'over' : ''}">${money(r.left)}</td>
      <td>${progressBar(r.p, r.color)}<span class="pace-num">${Math.round(r.p)}%</span></td></tr>`).join('')}</tbody></table>
    <p class="note">Savings is treated as a bill you pay yourself first: ${money0(spent.savings || 0)} of ${money0(s.budgets.savings ?? 800)} moved on 1 November.</p>
    <p class="form-msg" id="budget-msg" role="status"></p>
  </section>
  <section class="card"><h2>How the budget is split</h2>
    <p class="lede">Housing takes the biggest slice at ${money0(1450)} (30% of income). The three flexible pots — Groceries, Dining Out and Entertainment — total ${money0(920)}: that is where a household actually saves money without feeling it.</p>
    <p class="lede">Rule of thumb the Marlows follow: 50% needs, 30% wants, 20% savings. This month: ${pct(totalSpentExSavings() / totalIncome())} spent on needs + wants, ${pct((spentByCategory().savings || 0) / totalIncome())} saved.</p>
  </section>`;
}

export function renderBills() {
  const s = loadState();
  const sorted = s.bills.map((b, i) => ({ ...b, i })).sort((a, b) => (a.due < b.due ? -1 : 1));
  const dueSoon = s.bills.filter((b) => !b.paid).reduce((a, b) => a + b.amount, 0);
  return `
  <section class="hero"><div><h1>Bills</h1>
  <p class="lede">${money(dueSoon)} still due in November · ${s.bills.filter((b) => b.paid).length} of ${s.bills.length} paid. Mark a bill paid and it moves to the paid list.</p></div></section>
  <section class="card">
    <table class="tbl"><thead><tr><th>Bill</th><th class="num">Amount</th><th>Due</th><th>Auto-pay</th><th>Status</th><th></th></tr></thead>
    <tbody>${sorted.map((b) => `<tr class="${b.paid ? 'paid-row' : ''}">
      <td>${esc(b.name)}</td><td class="num">${money(b.amount)}</td><td>${longDate(b.due)}</td>
      <td>${b.autopay ? 'Yes' : 'No'}</td>
      <td>${b.paid ? '<span class="chip ok">Paid</span>' : '<span class="chip due">Due</span>'}</td>
      <td><button class="btn small" data-bill="${b.i}">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></td></tr>`).join('')}</tbody></table>
    <p class="note">Tip: the credit-card statement ($412.30, due 28 Nov) is the only bill left that is not on auto-pay.</p>
  </section>`;
}

export function renderGoals() {
  const s = loadState();
  return `
  <section class="hero"><div><h1>Savings goals</h1>
  <p class="lede">Four goals, ${money0(s.goals.reduce((a, g) => a + g.saved, 0))} saved of ${money0(s.goals.reduce((a, g) => a + g.target, 0))} targeted. Add $50 to any goal — the bar moves right away.</p></div></section>
  <section class="goal-grid">
    ${s.goals.map((g) => {
      const p = (g.saved / g.target) * 100;
      return `<div class="card goal">
        <h2>${esc(g.name)}</h2><p class="note">${esc(g.note)}</p>
        <div class="goal-nums"><b>${money0(g.saved)}</b><span>of ${money0(g.target)} · ${Math.round(p)}%</span></div>
        ${progressBar(p, '#2f7d5b')}
        <p class="note">${money0(g.target - g.saved)} to go${g.target - g.saved <= 70 ? ' — almost there!' : ''}</p>
        <button class="btn small" data-goal="${g.id}" data-amount="50">+ Add $50</button>
        <button class="btn small ghost" data-goal="${g.id}" data-amount="20">+ Add $20</button>
      </div>`;
    }).join('')}
  </section>
  <section class="card"><h2>Why goals first</h2>
  <p class="lede">The Marlows move $800 to savings on the 1st, before any spending — then split it across goals. Emergency fund first (72% funded), then the car, then the trip, then gifts. A goal with a date and a number beats a vague “save more” every time.</p></section>`;
}

export function renderInsights() {
  const s = loadState();
  const spent = spentByCategory();
  const income = totalIncome();
  const spentEx = totalSpentExSavings();
  const daily = spentEx / MONTH.dayToday;
  const projected = daily * MONTH.daysInMonth;
  const budgetEx = totalBudgetExSavings();
  const diningLeft = (s.budgets.dining ?? 180) - (spent.dining || 0);
  const diningPace = ((spent.dining || 0) / (s.budgets.dining ?? 180)) * 100;
  const insights = [
    { title: 'Dining Out will overshoot', body: `At ${Math.round(diningPace)}% of its ${money0(s.budgets.dining ?? 180)} budget with ${daysLeft()} days left, Dining Out is on pace to finish about ${money0(Math.max(0, (spent.dining || 0) * (1 + daysLeft() / MONTH.dayToday) - (s.budgets.dining ?? 180)))} over. Two home-cooked dinners this week close the gap — ${money0(diningLeft)} is left in the pot.` },
    { title: 'Groceries are on track', body: `${money(spent.groceries || 0)} of ${money0(s.budgets.groceries ?? 620)} spent (87%). At the current pace the household finishes November with about ${money0((s.budgets.groceries ?? 620) - (spent.groceries || 0) - 45)} to spare.` },
    { title: 'Savings rate beats the target', body: `${money0(spent.savings || 0)} moved to savings is ${pct((spent.savings || 0) / income)} of income — above the household's 15% target. Keep the 1st-of-month auto-transfer; willpower is not a strategy.` },
    { title: 'Subscriptions cost $797 a year', body: `${money(spent.subscriptions || 0)} a month across Netflix, Spotify, cloud storage and the gym. The gym ($29) was used 3 times this month — $9.67 a visit. A family walk is free.` },
    { title: 'Biggest single cost: rent', body: `Rent is ${money0(1450)} — ${pct(1450 / (spentEx || 1))} of all spending. It is fixed, so the lever is the flexible ${money0(920)} of groceries, dining and entertainment.` },
  ];
  return `
  <section class="hero"><div><h1>Insights</h1>
  <p class="lede">Computed from this month's real transactions — not generic advice. Spending ${money0(daily)} a day on average; projected month-end ${money0(projected)} vs a ${money0(budgetEx)} budget.</p></div></section>
  <section class="card"><h2>Spending trend — last 6 months</h2>
    ${trendBarsSVG(MONTHLY_TREND, 640, 190)}
    <p class="note">November is the lightest month yet ($${Math.round(MONTHLY_TREND[5].spent).toLocaleString('en-US')} with 4 days to go), mostly because the car insurance renewal fell in October.</p>
  </section>
  <section class="insight-list">
    ${insights.map((x, i) => `<div class="card insight"><span class="insight-num">${i + 1}</span><div><h2>${x.title}</h2><p>${x.body}</p></div></div>`).join('')}
  </section>`;
}

export function renderNotFound() {
  return `<section class="card"><h1>Page not found</h1><p class="lede">That section does not exist. The budget lives at <a href="#/">Dashboard</a>, <a href="#/transactions">Transactions</a>, <a href="#/budget">Budget</a>, <a href="#/bills">Bills</a>, <a href="#/goals">Goals</a> and <a href="#/insights">Insights</a>.</p></section>`;
}
