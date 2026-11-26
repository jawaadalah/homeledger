// Store — one job: hold household state, derive totals, persist to localStorage.
// Seed data comes from data.js; every edit the user makes is saved and survives reload.
import { CATEGORIES, TRANSACTIONS, BILLS, GOALS, HOUSEHOLD, MONTH } from './data.js';

const KEY = 'homeledger-v1';
let state = null;

function seed() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    bills: BILLS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
  };
}

export function loadState() {
  if (state) return state;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) { state = parsed; return state; }
    }
  } catch (e) { /* private mode or unavailable — fall back to memory */ }
  state = seed();
  return state;
}

export function saveState() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

export function resetState() {
  state = seed();
  saveState();
  return state;
}

export function totalIncome() {
  return HOUSEHOLD.income.reduce((s, i) => s + i.amount, 0);
}

export function spentByCategory() {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of state.transactions) {
    if (out[t.category] !== undefined) out[t.category] += t.amount;
  }
  return out;
}

export function totalSpent() {
  return state.transactions.reduce((s, t) => s + t.amount, 0);
}

export function totalSpentExSavings() {
  return state.transactions.filter((t) => t.category !== 'savings').reduce((s, t) => s + t.amount, 0);
}

export function totalBudgetExSavings() {
  return CATEGORIES.filter((c) => c.id !== 'savings').reduce((s, c) => s + (state.budgets[c.id] ?? c.budget), 0);
}

export function daysLeft() {
  return MONTH.daysInMonth - MONTH.dayToday;
}

export function addTransaction(merchant, category, amount, date) {
  state.transactions.push({ date, merchant, category, amount });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  saveState();
}

export function toggleBill(index) {
  state.bills[index].paid = !state.bills[index].paid;
  saveState();
}

export function contributeToGoal(id, amount) {
  const g = state.goals.find((x) => x.id === id);
  if (g) { g.saved = Math.min(g.target, +(g.saved + amount).toFixed(2)); saveState(); }
}

export function setBudget(categoryId, amount) {
  state.budgets[categoryId] = amount;
  saveState();
}
