// DataNusa charts — small canvas chart helpers written for this site.
// No chart library is used: every bar and line is drawn by the functions
// below, so the first load stays tiny and nothing comes from a CDN.

const INK = '#17324a';
const FAINT = '#5d7386';
const GRID = '#dfe7ee';
const TEAL = '#0f766e';
const AMBER = '#d97706';
const ROSE = '#be123c';

// Fit a canvas to its element size (and the device pixel ratio) so charts
// stay sharp on phones as well as desktops. A canvas with no width yet
// (hidden tab, early render) is left alone and drawn when it has one.
function fitCanvas(canvas, height) {
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  if (width <= 0) return null;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);
  return { ctx, width, height };
}

function niceMax(values) {
  const max = Math.max(...values.map((v) => Math.abs(v)));
  if (max <= 0) return 1;
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  return Math.ceil(max / step) * step;
}

// Draw a vertical bar chart. labels sit under each bar, values above it.
export function drawBarChart(canvas, labels, values, options = {}) {
  const height = options.height || 260;
  const fitted = fitCanvas(canvas, height);
  if (!fitted) return;
  const { ctx, width } = fitted;
  const pad = { top: 26, right: 12, bottom: 30, left: 44 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceMax(values);
  const highlight = options.highlight ?? -1;

  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = FAINT;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (plotH * i) / 4;
    const v = max * (1 - i / 4);
    ctx.fillText(v >= 1 ? String(Math.round(v)) : v.toFixed(1), pad.left - 8, y);
    ctx.strokeStyle = GRID;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
  }

  const slot = plotW / values.length;
  const barW = Math.min(46, slot * 0.62);
  values.forEach((value, i) => {
    const h = (Math.abs(value) / max) * plotH;
    const x = pad.left + slot * i + (slot - barW) / 2;
    const y = pad.top + plotH - h;
    ctx.fillStyle = i === highlight ? AMBER : TEAL;
    ctx.fillRect(x, y, barW, h);
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(String(value), x + barW / 2, y - 4);
    ctx.fillStyle = FAINT;
    ctx.textBaseline = 'top';
    ctx.fillText(labels[i], x + barW / 2, pad.top + plotH + 8);
  });
}

// Draw a horizontal bar chart — best for long labels like province names.
export function drawHBarChart(canvas, labels, values, options = {}) {
  const rowH = options.rowHeight || 30;
  const height = values.length * rowH + 44;
  const fitted = fitCanvas(canvas, height);
  if (!fitted) return;
  const { ctx, width } = fitted;
  const pad = { top: 8, right: 56, bottom: 16, left: 8 };
  const max = niceMax(values);
  const labelW = options.labelWidth || 150;
  const plotW = width - pad.left - labelW - pad.right;
  const highlight = options.highlight ?? -1;

  ctx.font = '12px system-ui, sans-serif';
  values.forEach((value, i) => {
    const y = pad.top + i * rowH;
    const barH = 16;
    const w = (value / max) * plotW;
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(labels[i], pad.left + labelW - 8, y + barH / 2);
    ctx.fillStyle = i === highlight ? AMBER : TEAL;
    ctx.fillRect(pad.left + labelW, y, w, barH);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText(String(value), pad.left + labelW + w + 6, y + barH / 2);
  });
}

// Draw a line chart with dots at each year. Negative values dip below the
// zero line, which is drawn darker.
export function drawLineChart(canvas, labels, values, options = {}) {
  const height = options.height || 260;
  const fitted = fitCanvas(canvas, height);
  if (!fitted) return;
  const { ctx, width } = fitted;
  const pad = { top: 26, right: 16, bottom: 30, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const yOf = (v) => pad.top + plotH - ((v - min) / span) * plotH;
  const xOf = (i) => pad.left + (plotW * i) / (values.length - 1);

  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i++) {
    const v = min + (span * i) / 4;
    const y = yOf(v);
    ctx.fillStyle = FAINT;
    ctx.fillText(v.toFixed(1), pad.left - 8, y);
    ctx.strokeStyle = v === 0 ? '#b6c4d0' : GRID;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
  }

  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => {
    if (i === 0) ctx.moveTo(xOf(i), yOf(v));
    else ctx.lineTo(xOf(i), yOf(v));
  });
  ctx.stroke();

  values.forEach((v, i) => {
    ctx.fillStyle = v < 0 ? ROSE : TEAL;
    ctx.beginPath();
    ctx.arc(xOf(i), yOf(v), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    // The first and last value labels align inward, so they never run
    // over the axis labels on the left or off the edge on the right.
    ctx.textAlign = i === 0 ? 'left' : i === values.length - 1 ? 'right' : 'center';
    ctx.textBaseline = 'bottom';
    const labelX = i === 0 ? xOf(i) + 6 : i === values.length - 1 ? xOf(i) - 6 : xOf(i);
    ctx.fillText(v.toFixed(2).replace(/\.00$/, ''), labelX, yOf(v) - 8);
    ctx.fillStyle = FAINT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(labels[i], xOf(i), pad.top + plotH + 8);
  });
  ctx.lineWidth = 1;
}
