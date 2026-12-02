// 09 水墨 / 留白 (sumi-e ink wash). 1080x1920, 30 fps, 7 s. Everything is drawn in code; no photo or copied brush asset.
// Recipe: warm paper + fibre speckle, layered ink-wash mountains with mist, an ensō brush ring drawn as a variable-width
// strip with dry-brush gaps, vertical serif title that fades in like ink soaking in, a red seal that stamps once.
import { clamp, ease, lerp, pr } from '@mografy/runtime';
import type { FrameContext } from '@mografy/runtime';

// ---- 1. edit these ----
const COPY = { col1: '水墨留白', col2: '動靜之間', seal: '墨' };
const COL = { paper: '#F2ECDD', paper2: '#E7DFCB', ink: '#1D1B1A', seal: '#C23B2E' };
// ---- 2. no need to touch below to change copy/colours ----
const W = 1080, H = 1920, DUR = 7;
const SERIF = 'Noto Serif CJK TC';
export const meta = { width: W, height: H, duration: DUR, fps: 30, background: COL.paper,
  shots: [{ title: 'S01 Paper and mountains', start: 0, end: 2.2 }, { title: 'S02 Ensō and title', start: 2.2, end: 4.4 }, { title: 'S03 Seal and hold', start: 4.4, end: DUR }] };
export const params = {};
type C = CanvasRenderingContext2D;
const ink = (a: number) => `rgba(29,27,26,${a})`;

function paper(ctx: FrameContext) {
  const c = ctx.canvas; const g = c.createRadialGradient(W / 2, H * 0.4, 100, W / 2, H / 2, H * 0.75);
  g.addColorStop(0, COL.paper); g.addColorStop(1, COL.paper2); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.lineWidth = 1.2; c.strokeStyle = 'rgba(120,100,70,0.10)';
  for (let i = 0; i < 700; i++) { // paper fibres
    const x = ctx.noise(i, 1) * W, y = ctx.noise(i, 2) * H, a = ctx.noise(i, 3) * Math.PI, l = 8 + ctx.noise(i, 4) * 26;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
  }
  c.fillStyle = 'rgba(110,90,60,0.12)';
  for (let i = 0; i < 500; i++) c.fillRect(ctx.noise(i, 5) * W, ctx.noise(i, 6) * H, 2, 2);
}
// ridge line: a few sines, deterministic
const ridge = (x: number, s: number, amp: number) => Math.sin(x * 0.006 + s) * amp + Math.sin(x * 0.015 + s * 2.3) * amp * 0.45 + Math.sin(x * 0.034 + s * 4) * amp * 0.15;
function mountain(c: C, base: number, s: number, amp: number, alpha: number, k: number) {
  if (k <= 0) return; const g = c.createLinearGradient(0, base - amp * 1.6, 0, base + 420);
  g.addColorStop(0, ink(alpha * k)); g.addColorStop(0.55, ink(alpha * 0.45 * k)); g.addColorStop(1, 'rgba(29,27,26,0)');
  c.fillStyle = g; c.beginPath(); c.moveTo(-10, base + 600);
  for (let x = -10; x <= W + 10; x += 10) c.lineTo(x, base - Math.abs(ridge(x, s, amp)) - amp * 0.4 + 40 * (1 - k));
  c.lineTo(W + 10, base + 600); c.closePath(); c.fill();
}
function mist(c: C, y: number, t: number, a: number) {
  const x = ((t * 14) % 1400) - 200; const g = c.createRadialGradient(x + 400, y, 10, x + 400, y, 460);
  g.addColorStop(0, `rgba(242,236,221,${a})`); g.addColorStop(1, 'rgba(242,236,221,0)'); c.fillStyle = g; c.save(); c.scale(1, 0.28); c.translate(0, y * (1 / 0.28 - 1)); c.fillRect(x - 100, y - 460, 1000, 920); c.restore();
}
type Pt = { x: number; y: number; w: number };
function strip(c: C, pts: Pt[], upto: number) { // variable-width brush strip (left/right offsets along normals)
  const n = Math.max(2, Math.floor(pts.length * upto)); const L: number[][] = [], R: number[][] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    const nx = -dy / d, ny = dx / d; L.push([pts[i].x + nx * pts[i].w / 2, pts[i].y + ny * pts[i].w / 2]); R.push([pts[i].x - nx * pts[i].w / 2, pts[i].y - ny * pts[i].w / 2]);
  }
  c.beginPath(); L.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); R.reverse().forEach(p => c.lineTo(p[0], p[1])); c.closePath(); c.fill();
}
function enso(ctx: FrameContext, cx: number, cy: number, R: number, k: number) {
  const c = ctx.canvas; if (k <= 0) return; const N = 140, a0 = -2.25, span = 5.55; const pts: Pt[] = [];
  for (let i = 0; i < N; i++) { const u = i / (N - 1), a = a0 + u * span, r = R + Math.sin(u * 9) * 5 + (u - 0.5) * 20; const w = lerp(54, 9, Math.pow(u, 0.8)) * (0.85 + 0.3 * ctx.noise(i, 11)) * (u < 0.06 ? 0.6 + u * 6 : 1); pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, w }); }
  c.save(); c.fillStyle = ink(0.88); strip(c, pts, k);
  c.fillStyle = ink(0.35); strip(c, pts.map(p => ({ ...p, w: p.w * 1.18 })), k); // soft bleed halo
  // dry brush (飛白): paper-coloured hairlines across the later part of the stroke
  const n = Math.floor(N * k); c.strokeStyle = COL.paper; c.lineCap = 'round';
  for (let j = 0; j < 7; j++) for (let i = Math.floor(N * 0.35); i < n - 1; i++) {
    if (ctx.noise(i, j, 21) < 0.45 + 0.2 * (i / N)) continue; const p = pts[i], o = (j / 6 - 0.5) * p.w * 0.8; const a = a0 + (i / (N - 1)) * span;
    c.globalAlpha = 0.8; c.lineWidth = 1.5 + ctx.noise(i, j, 22) * 2.5; c.beginPath();
    c.moveTo(p.x + Math.cos(a) * o, p.y + Math.sin(a) * o); const q = pts[i + 1]; c.lineTo(q.x + Math.cos(a) * o, q.y + Math.sin(a) * o); c.stroke();
  }
  c.restore();
}
function vtext(ctx: FrameContext, s: string, x: number, y0: number, size: number, pitch: number, t: number, t0: number, alpha: number) {
  const c = ctx.canvas; [...s].forEach((ch, i) => {
    const k = ease.outCubic(pr(t, t0 + i * 0.16, t0 + i * 0.16 + 0.9)); if (k <= 0) return;
    c.save(); c.globalAlpha = k * alpha; c.shadowColor = ink(0.5 * (1 - k)); c.shadowBlur = 24 * (1 - k); // ink soaking in: blurred → sharp
    c.font = `700 ${size}px "${SERIF}"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = ink(0.95); c.fillText(ch, x, y0 + i * pitch + 18 * (1 - k)); c.restore();
  });
}
function sealStamp(ctx: FrameContext, x: number, y: number, size: number, t: number, t0: number) {
  const c = ctx.canvas; const k = pr(t, t0, t0 + 0.28); if (k <= 0) return;
  const sc = k < 1 ? lerp(1.5, 1, ease.outCubic(k)) : 1 + Math.max(0, 0.05 * (1 - pr(t, t0 + 0.28, t0 + 0.5))); const hit = pr(t, t0 + 0.28, t0 + 1.1);
  c.save(); c.translate(x, y); c.rotate(-0.05); c.scale(sc, sc); c.globalAlpha = Math.min(1, k * 1.6);
  c.fillStyle = COL.seal; c.beginPath(); c.roundRect(-size / 2, -size / 2, size, size, 8); c.fill();
  c.fillStyle = COL.paper; c.font = `700 ${size * 0.74}px "${SERIF}"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(COPY.seal, 0, size * 0.04);
  for (let i = 0; i < 40; i++) { c.globalAlpha = 0.5; c.fillStyle = COL.paper; c.fillRect((ctx.noise(i, 31) - 0.5) * size * 0.95, (ctx.noise(i, 32) - 0.5) * size * 0.95, 3 + ctx.noise(i, 33) * 4, 3); } // worn ink
  c.restore();
  if (hit > 0 && hit < 1) { c.save(); c.strokeStyle = `rgba(194,59,46,${0.35 * (1 - hit)})`; c.lineWidth = 3; c.beginPath(); c.roundRect(x - size / 2 - 40 * hit, y - size / 2 - 40 * hit, size + 80 * hit, size + 80 * hit, 14); c.stroke(); c.restore(); }
}

export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas; paper(ctx);
  // mountains rise in three layers; far ones first, with drifting mist between them
  const m1 = ease.outQuart(pr(time, 0.2, 1.8)), m2 = ease.outQuart(pr(time, 0.6, 2.2)), m3 = ease.outQuart(pr(time, 1.0, 2.6));
  mountain(c, 1010, 1.1, 120, 0.16, m1); mist(c, 1030, time, 0.55 * m1);
  mountain(c, 1130, 3.4, 150, 0.30, m2); mist(c, 1150, time + 8, 0.5 * m2);
  mountain(c, 1290, 5.6, 170, 0.62, m3);
  // ensō (moon-like ring) — drawn clockwise over 1.7 s, then breathes
  const breathe = 1 + Math.sin(time * 1.3) * 0.006;
  c.save(); c.translate(420, 640); c.scale(breathe, breathe); c.translate(-420, -640);
  enso(ctx, 420, 640, 190, ease.inOutCubic(pr(time, 1.0, 2.7))); c.restore();
  // ink splashes at the end of the stroke
  for (let i = 0; i < 6; i++) { const k = ease.outCubic(pr(time, 2.65 + i * 0.03, 2.9 + i * 0.03)); if (k <= 0) continue;
    const a = 0.9 + i * 0.5; c.fillStyle = ink(0.6); c.beginPath(); c.arc(420 + Math.cos(a) * (250 + i * 14) + 30, 640 + Math.sin(a) * (225 + i * 8) + 90, (2 + ctx.noise(i, 41) * 6) * k, 0, Math.PI * 2); c.fill(); }
  // vertical title: main column, then a smaller one to its left
  vtext(ctx, COPY.col1, 868, 340, 128, 148, time, 2.3, 1);
  vtext(ctx, COPY.col2, 742, 372, 58, 82, time, 3.3, 0.78);
  // thin vertical rule next to the small column
  const rk = ease.outCubic(pr(time, 3.6, 4.4)); c.fillStyle = ink(0.35); c.fillRect(676, 350, 3, 330 * rk);
  sealStamp(ctx, 868, 1040, 112, time, 4.4);
  // soft closing fade of the edges
  const out = pr(time, DUR - 0.35, DUR); if (out > 0) { c.fillStyle = `rgba(242,236,221,${out * 0.85})`; c.fillRect(0, 0, W, H); }
}
