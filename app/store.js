// Household state: the seed data plus anything the family adds, edits or
// deletes. Saved to localStorage when it works; if storage is unavailable
// (private mode, blocked cookies/storage, the hosted copy) the site keeps
// working in memory for the session and nothing breaks.

import { TRANSACTIONS, INCOME, BUDGETS, GOALS } from './data.js';

const KEY = 'dompet-keluarga-v1';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function readStorage() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage(state) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function seedState() {
  return {
    transactions: clone(TRANSACTIONS),
    income: clone(INCOME),
    budgets: clone(BUDGETS),
    goals: clone(GOALS),
  };
}

export const state = (() => {
  const saved = readStorage();
  return saved || seedState();
})();

export function persist() {
  return writeStorage(state);
}

export function resetAll() {
  const fresh = seedState();
  state.transactions = fresh.transactions;
  state.income = fresh.income;
  state.budgets = fresh.budgets;
  state.goals = fresh.goals;
  persist();
}

export function totalIncome() {
  return state.income.reduce((sum, row) => sum + row.amount, 0);
}

export function totalSpent() {
  return state.transactions.reduce((sum, row) => sum + row.amount, 0);
}

export function spentByCategory() {
  const totals = {};
  for (const row of state.transactions) {
    totals[row.category] = (totals[row.category] || 0) + row.amount;
  }
  return totals;
}

export function budgetFor(categoryId) {
  const found = state.budgets.find((b) => b.category === categoryId);
  return found ? found.limit : 0;
}

export function setBudget(categoryId, limit) {
  const found = state.budgets.find((b) => b.category === categoryId);
  if (found) found.limit = limit;
  else state.budgets.push({ category: categoryId, limit });
  persist();
}

export function addTransaction(tx) {
  const id = 'tx-' + Date.now().toString(36);
  state.transactions.push({ ...tx, id });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
  persist();
  return id;
}

export function deleteTransaction(id) {
  const index = state.transactions.findIndex((row) => row.id === id);
  if (index !== -1) {
    state.transactions.splice(index, 1);
    persist();
    return true;
  }
  return false;
}

export function addToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return false;
  goal.saved = Math.min(goal.target, goal.saved + amount);
  persist();
  return true;
}

export function addGoal(goal) {
  const id = 'goal-' + Date.now().toString(36);
  state.goals.push({ ...goal, id });
  persist();
  return id;
}
