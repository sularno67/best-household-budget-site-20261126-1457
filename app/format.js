// Formatting helpers: rupiah amounts, dates and percentages.
// Kept separate so every view prints money the same way.

export function fmtIDR(amount) {
  const n = Math.round(Number(amount) || 0);
  return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function fmtShort(amount) {
  const n = Number(amount) || 0;
  if (Math.abs(n) >= 1000000) {
    const v = n / 1000000;
    return 'Rp ' + (Number.isInteger(v) ? v : v.toFixed(1).replace('.', ',')) + ' jt';
  }
  if (Math.abs(n) >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return fmtIDR(n);
}

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function fmtDate(iso) {
  const parts = String(iso).split('-');
  if (parts.length !== 3) return String(iso);
  const day = Number(parts[2]);
  const month = MONTHS_ID[Number(parts[1]) - 1] || '';
  return day + ' ' + month + ' ' + parts[0];
}

export function fmtPct(part, whole) {
  if (!whole) return '0%';
  return Math.round((part / whole) * 100) + '%';
}

export function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
