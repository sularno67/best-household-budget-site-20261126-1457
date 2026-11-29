// Views: one render function per page. Each returns HTML for #view and a
// mount step that draws its charts. All figures come from store.js, so every
// page agrees with every other page.

import { HOUSEHOLD, CATEGORIES, TIPS } from './data.js';
import { fmtIDR, fmtShort, fmtDate, fmtPct, escapeHtml } from './format.js';
import {
  state, totalIncome, totalSpent, spentByCategory, budgetFor,
} from './store.js';
import { drawDonut, drawBars } from './charts.js';

function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#8a8a7a', icon: '📦' };
}

function progressBar(pct, over) {
  const clamped = Math.min(100, Math.max(0, pct));
  return '<div class="bar"><span class="' + (over ? 'over' : '') + '" style="width:' + clamped + '%"></span></div>';
}

function summaryCards() {
  const income = totalIncome();
  const spent = totalSpent();
  const left = income - spent;
  const rate = income ? Math.round(((income - spent) / income) * 100) : 0;
  const totalLimit = state.budgets.reduce((s, b) => s + b.limit, 0);
  return '<section class="cards" aria-label="Ringkasan bulan ini">'
    + '<article class="card"><p class="card-label">Pemasukan</p><p class="card-value">' + fmtIDR(income) + '</p><p class="card-note">4 sumber · gaji, freelance, bunga</p></article>'
    + '<article class="card"><p class="card-label">Pengeluaran</p><p class="card-value">' + fmtIDR(spent) + '</p><p class="card-note">' + state.transactions.length + ' transaksi tercatat</p></article>'
    + '<article class="card highlight"><p class="card-label">Sisa bulan ini</p><p class="card-value">' + fmtIDR(left) + '</p><p class="card-note">Tingkat tabungan ' + rate + '% dari pemasukan</p></article>'
    + '<article class="card"><p class="card-label">Anggaran dipakai</p><p class="card-value">' + fmtPct(spent, totalLimit) + '</p><p class="card-note">dari total anggaran ' + fmtShort(totalLimit) + '</p></article>'
    + '</section>';
}

export function renderDashboard() {
  const spent = spentByCategory();
  const slices = CATEGORIES
    .map((c) => ({ label: c.label, value: spent[c.id] || 0, color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const total = totalSpent();
  const legend = slices.map((s) => '<li><span class="dot" style="background:' + s.color + '"></span>'
    + escapeHtml(s.label) + '<strong>' + fmtShort(s.value) + ' · ' + fmtPct(s.value, total) + '</strong></li>').join('');
  const recent = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6)
    .map((t) => {
      const c = categoryOf(t.category);
      return '<li><span class="tx-icon">' + c.icon + '</span><span class="tx-desc"><strong>' + escapeHtml(t.description) + '</strong><small>' + fmtDate(t.date) + ' · ' + escapeHtml(c.label) + '</small></span><span class="tx-amount">' + fmtIDR(t.amount) + '</span></li>';
    }).join('');
  const goalMini = state.goals.slice(0, 2).map((g) => '<li><span>' + escapeHtml(g.name) + '</span>'
    + progressBar((g.saved / g.target) * 100, false)
    + '<small>' + fmtShort(g.saved) + ' dari ' + fmtShort(g.target) + ' (' + fmtPct(g.saved, g.target) + ')</small></li>').join('');
  return '<h1>Dasbor ' + escapeHtml(HOUSEHOLD.month) + '</h1>'
    + '<p class="lede">Uang ' + escapeHtml(HOUSEHOLD.name) + ' bulan ini — pemasukan, pengeluaran, dan sisa untuk ditabung, semuanya di satu tempat.</p>'
    + summaryCards()
    + '<section class="grid-2">'
    + '<article class="panel"><h2>Pengeluaran per kategori</h2><canvas id="donut" width="300" height="300" role="img" aria-label="Diagram lingkaran pengeluaran per kategori"></canvas><ul class="legend">' + legend + '</ul></article>'
    + '<article class="panel"><h2>Transaksi terbaru</h2><ul class="tx-list">' + recent + '</ul><p><a class="btn" href="#/transaksi">Lihat semua transaksi →</a></p></article>'
    + '</section>'
    + '<section class="panel"><h2>Target tabungan berjalan</h2><ul class="goal-mini">' + goalMini + '</ul><p><a class="btn" href="#/target">Lihat semua target →</a></p></section>';
}

export function mountDashboard() {
  const canvas = document.getElementById('donut');
  const spent = spentByCategory();
  drawDonut(canvas, CATEGORIES.map((c) => ({ value: spent[c.id] || 0, color: c.color })));
}

export function renderTransactions(filter) {
  const query = (filter.query || '').toLowerCase();
  const cat = filter.category || 'semua';
  const rows = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .filter((t) => (cat === 'semua' || t.category === cat)
      && (!query || t.description.toLowerCase().includes(query)));
  const options = ['<option value="semua">Semua kategori</option>']
    .concat(CATEGORIES.map((c) => '<option value="' + c.id + '"' + (cat === c.id ? ' selected' : '') + '>' + escapeHtml(c.label) + '</option>'))
    .join('');
  const formOptions = CATEGORIES.map((c) => '<option value="' + c.id + '">' + escapeHtml(c.label) + '</option>').join('');
  const list = rows.length ? rows.map((t) => {
    const c = categoryOf(t.category);
    return '<li><span class="tx-icon">' + c.icon + '</span><span class="tx-desc"><strong>' + escapeHtml(t.description) + '</strong><small>' + fmtDate(t.date) + ' · ' + escapeHtml(c.label) + '</small></span><span class="tx-amount">' + fmtIDR(t.amount) + '</span><button class="btn-small" data-action="delete-tx" data-id="' + t.id + '">Hapus</button></li>';
  }).join('') : '<li class="empty">Tidak ada transaksi yang cocok. Ubah pencarian atau kategorinya.</li>';
  const shownTotal = rows.reduce((s, t) => s + t.amount, 0);
  return '<h1>Transaksi</h1>'
    + '<p class="lede">Semua pengeluaran ' + escapeHtml(HOUSEHOLD.month) + ' — cari, saring per kategori, tambah yang baru, atau hapus yang salah catat.</p>'
    + '<section class="panel"><h2>Tambah transaksi</h2>'
    + '<form id="add-tx" class="form-grid"><label>Tanggal<input type="date" name="date" value="2026-11-28" required></label>'
    + '<label>Keterangan<input type="text" name="description" placeholder="cth. Belanja mingguan — Pasar" required maxlength="80"></label>'
    + '<label>Kategori<select name="category">' + formOptions + '</select></label>'
    + '<label>Jumlah (Rp)<input type="number" name="amount" min="1000" placeholder="150000" required></label>'
    + '<button class="btn primary" type="submit">Simpan transaksi</button></form>'
    + '<p class="form-note">Tersimpan di perangkat ini (localStorage). <button class="link-btn" data-action="reset-all">Kembalikan data awal</button></p></section>'
    + '<section class="panel"><h2>Daftar transaksi</h2>'
    + '<div class="filters"><input id="tx-search" type="search" placeholder="Cari keterangan…" value="' + escapeHtml(filter.query || '') + '" aria-label="Cari transaksi"><select id="tx-category" aria-label="Saring kategori">' + options + '</select></div>'
    + '<p class="count">' + rows.length + ' transaksi · total ' + fmtIDR(shownTotal) + '</p>'
    + '<ul class="tx-list">' + list + '</ul></section>';
}

export function renderBudgets() {
  const spent = spentByCategory();
  const rows = CATEGORIES.map((c) => ({ label: c.label, color: c.color, spent: spent[c.id] || 0, limit: budgetFor(c.id) }));
  const cards = CATEGORIES.map((c) => {
    const used = spent[c.id] || 0;
    const limit = budgetFor(c.id);
    const left = limit - used;
    const over = used > limit;
    return '<article class="panel budget-card"><h3><span class="tx-icon">' + c.icon + '</span> ' + escapeHtml(c.label) + '</h3>'
      + '<p class="budget-numbers"><strong>' + fmtIDR(used) + '</strong> dari ' + fmtIDR(limit) + '</p>'
      + progressBar((used / limit) * 100, over)
      + '<p class="' + (over ? 'over-text' : 'ok-text') + '">' + (over ? 'Melebihi anggaran ' + fmtIDR(-left) : 'Sisa ' + fmtIDR(left) + ' · ' + fmtPct(used, limit) + ' terpakai') + '</p>'
      + '<form class="budget-form" data-category="' + c.id + '"><label>Ubah anggaran (Rp) <input type="number" name="limit" min="0" value="' + limit + '" required></label><button class="btn-small" type="submit">Simpan</button></form></article>';
  }).join('');
  const totalLimit = state.budgets.reduce((s, b) => s + b.limit, 0);
  const totalUsed = totalSpent();
  return '<h1>Anggaran bulanan</h1>'
    + '<p class="lede">Rencana belanja ' + escapeHtml(HOUSEHOLD.month) + ': ' + fmtIDR(totalUsed) + ' terpakai dari ' + fmtIDR(totalLimit) + ' anggaran (' + fmtPct(totalUsed, totalLimit) + '). Bar abu-abu adalah rencana, bar berwarna adalah kenyataan — merah berarti lewat batas.</p>'
    + '<section class="panel"><h2>Anggaran vs kenyataan</h2><canvas id="budget-bars" width="720" height="280" role="img" aria-label="Grafik batang anggaran dibanding pengeluaran per kategori"></canvas></section>'
    + '<section class="grid-2">' + cards + '</section>';
}

export function mountBudgets() {
  const canvas = document.getElementById('budget-bars');
  const spent = spentByCategory();
  drawBars(canvas, CATEGORIES.map((c) => ({ label: c.label, color: c.color, spent: spent[c.id] || 0, limit: budgetFor(c.id) })));
}

export function renderGoals() {
  const cards = state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    const left = g.target - g.saved;
    return '<article class="panel goal-card"><h3>' + escapeHtml(g.name) + '</h3><p>' + escapeHtml(g.note) + '</p>'
      + '<p class="budget-numbers"><strong>' + fmtIDR(g.saved) + '</strong> dari ' + fmtIDR(g.target) + '</p>'
      + progressBar(pct, false)
      + '<p>' + pct + '% tercapai · sisa ' + fmtIDR(left) + ' · target ' + escapeHtml(g.deadline) + '</p>'
      + '<form class="goal-form" data-goal="' + g.id + '"><label>Tambah tabungan (Rp) <input type="number" name="amount" min="1000" placeholder="250000" required></label><button class="btn-small" type="submit">Tabung</button></form></article>';
  }).join('');
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return '<h1>Target tabungan</h1>'
    + '<p class="lede">Empat hal yang sedang ditabung ' + escapeHtml(HOUSEHOLD.name) + ': ' + fmtIDR(totalSaved) + ' sudah terkumpul dari ' + fmtIDR(totalTarget) + ' target (' + fmtPct(totalSaved, totalTarget) + ').</p>'
    + '<section class="grid-2">' + cards + '</section>'
    + '<section class="panel"><h2>Buat target baru</h2>'
    + '<form id="add-goal" class="form-grid"><label>Nama target<input type="text" name="name" placeholder="cth. DP motor baru" required maxlength="60"></label>'
    + '<label>Target (Rp)<input type="number" name="target" min="100000" placeholder="5000000" required></label>'
    + '<label>Sudah terkumpul (Rp)<input type="number" name="saved" min="0" value="0" required></label>'
    + '<label>Target selesai<input type="text" name="deadline" placeholder="cth. Desember 2027" required maxlength="30"></label>'
    + '<button class="btn primary" type="submit">Buat target</button></form></section>';
}

export function renderInsights() {
  const income = totalIncome();
  const spent = totalSpent();
  const left = income - spent;
  const rate = income ? Math.round(((income - spent) / income) * 100) : 0;
  const spentMap = spentByCategory();
  const top = CATEGORIES.map((c) => ({ ...c, used: spentMap[c.id] || 0 }))
    .sort((a, b) => b.used - a.used)[0];
  const daily = Math.round(spent / 28);
  const totalLimit = state.budgets.reduce((s, b) => s + b.limit, 0);
  const incomeRows = state.income.map((row) => '<li><span>' + escapeHtml(row.source) + ' <small>' + fmtDate(row.date) + '</small></span><strong>' + fmtIDR(row.amount) + '</strong></li>').join('');
  const tips = TIPS.map((t) => '<article class="panel"><h3>' + escapeHtml(t.title) + '</h3><p>' + escapeHtml(t.body) + '</p></article>').join('');
  return '<h1>Wawasan &amp; tips</h1>'
    + '<p class="lede">Apa yang dikatakan angka ' + escapeHtml(HOUSEHOLD.month) + ' tentang kebiasaan belanja ' + escapeHtml(HOUSEHOLD.name) + '.</p>'
    + '<section class="cards">'
    + '<article class="card"><p class="card-label">Tingkat tabungan</p><p class="card-value">' + rate + '%</p><p class="card-note">Sisa ' + fmtIDR(left) + ' dari pemasukan</p></article>'
    + '<article class="card"><p class="card-label">Pengeluaran terbesar</p><p class="card-value">' + escapeHtml(top.label) + '</p><p class="card-note">' + fmtIDR(top.used) + ' · ' + fmtPct(top.used, spent) + ' dari total belanja</p></article>'
    + '<article class="card"><p class="card-label">Rata-rata per hari</p><p class="card-value">' + fmtIDR(daily) + '</p><p class="card-note">28 hari tercatat bulan ini</p></article>'
    + '<article class="card"><p class="card-label">Sisa anggaran</p><p class="card-value">' + fmtIDR(totalLimit - spent) + '</p><p class="card-note">dari total anggaran ' + fmtIDR(totalLimit) + '</p></article>'
    + '</section>'
    + '<section class="panel"><h2>Pemasukan bulan ini</h2><ul class="tx-list">' + incomeRows + '</ul><p><strong>Total pemasukan: ' + fmtIDR(income) + '</strong></p></section>'
    + '<section class="grid-2">' + tips + '</section>'
    + '<p class="back-link"><a href="#/">← Kembali ke dasbor</a></p>';
}
