// Router and wiring for Dompet Keluarga.
// Hash routes: #/ (dasbor), #/transaksi, #/anggaran, #/target, #/wawasan.
// Every control on every page is wired here: filters, add/delete forms,
// budget edits and goal contributions all re-render the current view.

import { HOUSEHOLD } from './data.js';
import {
  state, addTransaction, deleteTransaction, setBudget, addToGoal, addGoal, resetAll,
} from './store.js';
import {
  renderDashboard, mountDashboard,
  renderTransactions,
  renderBudgets, mountBudgets,
  renderGoals, renderInsights,
} from './views.js';

const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('nav a')];
const filter = { query: '', category: 'semua' };
let toastTimer = null;

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('p');
    toast.id = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function route() {
  const hash = window.location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  let html = '';
  let mount = null;
  if (path === '/' || path === '') {
    html = renderDashboard();
    mount = mountDashboard;
  } else if (path.startsWith('/transaksi')) {
    html = renderTransactions(filter);
  } else if (path.startsWith('/anggaran')) {
    html = renderBudgets();
    mount = mountBudgets;
  } else if (path.startsWith('/target')) {
    html = renderGoals();
  } else if (path.startsWith('/wawasan')) {
    html = renderInsights();
  } else {
    html = '<h1>Halaman tidak ditemukan</h1><p class="lede">Tautan ini tidak ada di Dompet Keluarga.</p><p><a class="btn" href="#/">Kembali ke dasbor</a></p>';
  }
  view.innerHTML = html;
  for (const link of navLinks) {
    const target = link.getAttribute('href') || '';
    link.classList.toggle('active', target === '#' + path || (path === '/' && target === '#/'));
  }
  if (mount) mount();
  window.scrollTo(0, 0);
}

function wireFilters() {
  const search = document.getElementById('tx-search');
  if (search) {
    search.addEventListener('input', () => {
      filter.query = search.value;
      const cursor = search.selectionStart;
      route();
      const again = document.getElementById('tx-search');
      if (again) {
        again.focus();
        again.setSelectionRange(cursor, cursor);
      }
    });
  }
  const category = document.getElementById('tx-category');
  if (category) category.addEventListener('change', () => { filter.category = category.value; route(); });
}

function wireForms() {
  const addTx = document.getElementById('add-tx');
  if (addTx) {
    addTx.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(addTx);
      const amount = Number(data.get('amount'));
      if (!amount || amount < 1000) {
        showToast('Jumlah harus Rp 1.000 atau lebih.');
        return;
      }
      addTransaction({
        date: String(data.get('date') || '2026-11-28'),
        description: String(data.get('description') || '').trim(),
        category: String(data.get('category') || 'lainnya'),
        amount,
      });
      showToast('Transaksi disimpan.');
      route();
    });
  }
  const addGoalForm = document.getElementById('add-goal');
  if (addGoalForm) {
    addGoalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(addGoalForm);
      addGoal({
        name: String(data.get('name') || '').trim(),
        note: 'Target baru keluarga.',
        target: Number(data.get('target')),
        saved: Number(data.get('saved') || 0),
        deadline: String(data.get('deadline') || '').trim(),
      });
      showToast('Target baru dibuat.');
      route();
    });
  }
  for (const form of document.querySelectorAll('.budget-form')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      setBudget(form.dataset.category, Number(data.get('limit')));
      showToast('Anggaran diperbarui.');
      route();
    });
  }
  for (const form of document.querySelectorAll('.goal-form')) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const amount = Number(data.get('amount'));
      if (!amount || amount < 1000) {
        showToast('Jumlah tabungan harus Rp 1.000 atau lebih.');
        return;
      }
      addToGoal(form.dataset.goal, amount);
      showToast('Tabungan ditambahkan.');
      route();
    });
  }
}

view.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  if (button.dataset.action === 'delete-tx') {
    if (deleteTransaction(button.dataset.id)) {
      showToast('Transaksi dihapus.');
      route();
    }
  } else if (button.dataset.action === 'reset-all') {
    resetAll();
    showToast('Data dikembalikan ke awal.');
    route();
  }
});

// Re-wire forms and filters after every render.
const observer = new MutationObserver(() => {
  wireFilters();
  wireForms();
});
observer.observe(view, { childList: true });

window.addEventListener('hashchange', route);
document.getElementById('year').textContent = String(new Date().getFullYear());
document.querySelector('header .household').textContent = HOUSEHOLD.name + ' · ' + HOUSEHOLD.city;
route();
