// Main — one job: route hash URLs to views and wire every control.
// Routes: #/ dashboard, #/transactions, #/budget, #/bills, #/goals, #/insights.
import { loadState, addTransaction, toggleBill, contributeToGoal, setBudget } from './store.js';
import {
  renderDashboard, renderTransactions, renderBudget, renderBills, renderGoals,
  renderInsights, renderNotFound,
} from './views.js';

const app = document.getElementById('app');

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/');
  const page = parts[0] || '';
  const arg = parts[1] || '';
  let html;
  if (page === '') html = renderDashboard();
  else if (page === 'transactions') html = renderTransactions(arg || 'all');
  else if (page === 'budget') html = renderBudget();
  else if (page === 'bills') html = renderBills();
  else if (page === 'goals') html = renderGoals();
  else if (page === 'insights') html = renderInsights();
  else html = renderNotFound();
  app.innerHTML = html;
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#/' + page || (page === '' && a.getAttribute('href') === '#/'));
  });
  wire(page);
  window.scrollTo(0, 0);
}

function wire(page) {
  if (page === 'transactions') {
    const form = document.getElementById('add-tx');
    const msg = document.getElementById('add-msg');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const amount = parseFloat(f.get('amount'));
      if (!f.get('merchant').trim() || !amount || amount <= 0) {
        msg.textContent = 'Please fill in a description and an amount above $0.';
        return;
      }
      addTransaction(f.get('merchant').trim(), f.get('category'), Math.round(amount * 100) / 100, f.get('date'));
      msg.textContent = `Added “${f.get('merchant').trim()}” — $${amount.toFixed(2)}. Totals updated everywhere.`;
      route();
      document.getElementById('add-msg').textContent = msg.textContent;
    });
    document.getElementById('tx-filter').addEventListener('change', (e) => {
      location.hash = e.target.value === 'all' ? '#/transactions' : '#/transactions/' + e.target.value;
    });
  }
  if (page === 'budget') {
    const msg = document.getElementById('budget-msg');
    document.querySelectorAll('.budget-input').forEach((input) => {
      input.addEventListener('change', () => {
        const v = parseFloat(input.value);
        if (Number.isFinite(v) && v >= 0) {
          setBudget(input.dataset.cat, Math.round(v));
          msg.textContent = 'Budget saved.';
          route();
          document.getElementById('budget-msg').textContent = 'Budget saved.';
        }
      });
    });
  }
  if (page === 'bills') {
    document.querySelectorAll('[data-bill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleBill(parseInt(btn.dataset.bill, 10));
        route();
      });
    });
  }
  if (page === 'goals') {
    document.querySelectorAll('[data-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        contributeToGoal(btn.dataset.goal, parseFloat(btn.dataset.amount));
        route();
      });
    });
  }
}

loadState();
window.addEventListener('hashchange', route);
route();
