// Charts drawn on <canvas> from real figures — no chart library, no network.
// Both functions are defensive: a missing canvas or an empty data set draws
// nothing instead of throwing.

import { fmtShort } from './format.js';

export function drawDonut(canvas, slices) {
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) / 2 - 8;
  ctx.clearRect(0, 0, width, height);
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  if (!total) {
    ctx.fillStyle = '#8a8a7a';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Belum ada pengeluaran', cx, cy);
    return;
  }
  let angle = -Math.PI / 2;
  for (const slice of slices) {
    const sweep = (slice.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = slice.color;
    ctx.fill();
    angle += sweep;
  }
  // Hole in the middle, with the total printed inside it.
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf6';
  ctx.fill();
  ctx.fillStyle = '#22312b';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(fmtShort(total), cx, cy - 2);
  ctx.fillStyle = '#6b7a72';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('total belanja', cx, cy + 16);
}

export function drawBars(canvas, rows) {
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  const max = Math.max(1, ...rows.map((r) => r.spent), ...rows.map((r) => r.limit));
  const labelWidth = 118;
  const barArea = width - labelWidth - 70;
  const rowHeight = height / Math.max(1, rows.length);
  const barHeight = Math.min(16, rowHeight * 0.32);
  rows.forEach((row, i) => {
    const y = i * rowHeight + rowHeight / 2;
    ctx.fillStyle = '#22312b';
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(row.label, 4, y - 6);
    // Budget outline bar (the plan).
    const planWidth = (row.limit / max) * barArea;
    ctx.fillStyle = '#e4ddd0';
    ctx.fillRect(labelWidth, y - barHeight / 2, planWidth, barHeight);
    // Actual spending bar (what really happened).
    const spentWidth = (row.spent / max) * barArea;
    ctx.fillStyle = row.spent > row.limit ? '#b0563a' : row.color;
    ctx.fillRect(labelWidth, y - barHeight / 2, spentWidth, barHeight);
    ctx.fillStyle = '#6b7a72';
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(fmtShort(row.spent), labelWidth + planWidth + 6, y + 4);
  });
}
