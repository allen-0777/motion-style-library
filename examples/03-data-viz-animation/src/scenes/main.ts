// Shared helpers (copied into every example so each project stays self-contained).
import { clamp, ease, lerp, pr, colorLerp, hashNoise } from '@mografy/runtime';
import type { FrameContext, SetupContext } from '@mografy/runtime';

type C = CanvasRenderingContext2D;
const W = 1080, H = 1920;
// Text is kept inside y 270..1200 (Reels safe zone) and x 80..960.
const SANS = 'Demo Sans', SERIF = 'Demo Serif';
const prog = (t: number, a: number, b: number) => clamp(pr(t, a, b));
const font = (size: number, weight = 700, fam = SANS) => `${weight} ${size}px "${fam}"`;
function rr(c: C, x: number, y: number, w: number, h: number, r: number) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
// scale 0 -> 1 with a small overshoot (Mografy has no ease.outBack, so it is written out here)
function pop(t: number, start: number, dur = 0.45) {
  const x = (t - start) / dur; if (x <= 0) return 0; if (x >= 1) return 1;
  const c1 = 1.7, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}
type TextOpts = { weight?: number; align?: CanvasTextAlign; fam?: string; sp?: number };
function textW(c: C, t: string, size: number, o: TextOpts = {}) {
  c.font = font(size, o.weight ?? 700, o.fam ?? SANS);
  return [...t].reduce((a, ch) => a + c.measureText(ch).width, 0) + (o.sp ?? 0) * (Math.max(1, [...t].length) - 1);
}
function text(c: C, t: string, x: number, y: number, size: number, color: string, o: TextOpts = {}) {
  c.font = font(size, o.weight ?? 700, o.fam ?? SANS); c.fillStyle = color; c.textBaseline = 'middle';
  if (!o.sp) { c.textAlign = o.align ?? 'center'; c.fillText(t, x, y); return; }
  const chars = [...t]; const ws = chars.map(ch => c.measureText(ch).width);
  const total = ws.reduce((a, b) => a + b, 0) + o.sp * (chars.length - 1);
  let px = o.align === 'left' ? x : o.align === 'right' ? x - total : x - total / 2;
  c.textAlign = 'left'; chars.forEach((ch, i) => { c.fillText(ch, px, y); px += ws[i] + o.sp!; });
}
export const params = {};
export async function setup(_ctx: SetupContext) { /* everything is drawn in code: no external assets */ }

// 03 Data visualisation: bars grow, the highest one is called out, the bars collapse into dots and become a line (the handoff object is the dot).
const BG1 = '#13233A', BG2 = '#0B1424', INK = '#EAF2FF', MUTE = '#8499B6', CYAN = '#38D6C4', AMBER = '#FFB547', GRID = 'rgba(234,242,255,0.10)';
const DUR = 7.5;
export const meta = {
  width: W, height: H, duration: DUR, fps: 30, background: BG2,
  shots: [{ title: 'S01 Bars', start: 0, end: 3.6 }, { title: 'S02 Bars to line', start: 3.6, end: 6.0 }, { title: 'S03 Callout', start: 6.0, end: DUR }],
};
const LABELS = ['一月', '二月', '三月', '四月', '五月'];
const VALUES = [38, 55, 47, 72, 64]; // demo numbers only
const X0 = 150, X1 = 930, BASE = 1040, TOP = 650; // chart box; value 80 = full height
const bx = (i: number) => X0 + (i + 0.5) * (X1 - X0) / 5;
const vy = (v: number) => BASE - (v / 80) * (BASE - TOP);
export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas;
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, BG1); g.addColorStop(1, BG2); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // title
  const tk = ease.outQuint(prog(time, 0.1, 0.8));
  c.save(); c.globalAlpha = tk; text(c, '數據會說話', 540, 340 + (1 - tk) * 36, 118, INK); c.restore();
  // big number counts up while the highest bar is called out
  const nk = prog(time, 2.2, 3.4), num = Math.round(72 * ease.outQuart(nk));
  const ak = ease.outQuint(prog(time, 2.1, 2.6)) * (1 - prog(time, 5.9, 6.3));
  c.save(); c.globalAlpha = ak; text(c, String(num), 540, 560, 150, AMBER); text(c, '最高值', 540, 650, 44, MUTE, { weight: 400, sp: 12 }); c.restore();
  // grid
  c.strokeStyle = GRID; c.lineWidth = 2; for (let v = 0; v <= 80; v += 20) { const y = vy(v); c.beginPath(); c.moveTo(X0 - 20, y); c.lineTo(X1 + 20, y); c.stroke(); }

  const grow = (i: number) => ease.outQuart(prog(time, 0.7 + i * 0.12, 1.7 + i * 0.12));
  const collapse = ease.inOutCubic(prog(time, 3.7, 4.5)); // bars shrink to their top dot
  const hi = ease.inOutCubic(prog(time, 2.0, 2.6));
  // bars
  VALUES.forEach((v, i) => {
    const h = (BASE - vy(v)) * grow(i), barW = 96, x = bx(i);
    const topY = BASE - h; const hh = h * (1 - collapse);
    const isHi = i === 3;
    c.fillStyle = isHi ? colorLerp(CYAN, AMBER, hi) : colorLerp(CYAN, '#2A5A66', hi * 0.8);
    if (hh > 1) { rr(c, x - barW / 2, topY, barW, Math.max(hh, 1), Math.min(18, hh / 2)); c.fill(); }
    // labels
    c.save(); c.globalAlpha = prog(time, 1.3 + i * 0.1, 1.8 + i * 0.1) * (1 - collapse * 0.0); text(c, LABELS[i], x, BASE + 50, 40, MUTE, { weight: 400 }); c.restore();
  });
  // dots + line
  const line = ease.inOutCubic(prog(time, 4.3, 5.5));
  if (collapse > 0) {
    const pts = VALUES.map((v, i) => [bx(i), vy(v)] as [number, number]);
    // area under the line
    if (line > 0) {
      c.save(); c.beginPath(); c.rect(X0 - 40, 0, (X1 - X0 + 80) * 0 + (pts[4][0] - (X0 - 40)) * line + 0, H); c.clip();
      const a = c.createLinearGradient(0, TOP, 0, BASE); a.addColorStop(0, 'rgba(56,214,196,0.35)'); a.addColorStop(1, 'rgba(56,214,196,0)');
      c.beginPath(); c.moveTo(pts[0][0], BASE); pts.forEach(p => c.lineTo(p[0], p[1])); c.lineTo(pts[4][0], BASE); c.closePath(); c.fillStyle = a; c.fill(); c.restore();
      c.save(); c.beginPath(); c.rect(X0 - 40, 0, (pts[4][0] - (X0 - 40)) * line + 1, H); c.clip();
      c.strokeStyle = CYAN; c.lineWidth = 8; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.restore();
    }
    pts.forEach((p, i) => { c.fillStyle = i === 3 ? AMBER : CYAN; c.beginPath(); c.arc(p[0], p[1] - (1 - collapse) * 0, 14 * Math.min(1, collapse * 3), 0, Math.PI * 2); c.fill(); });
  }
  // callout pin on the last point
  const pk = pop(time, 5.9, 0.5);
  if (pk > 0) {
    const px = bx(4), py = vy(64);
    c.save(); c.translate(px - 80, py - 100); c.scale(Math.min(pk, 1.1), Math.min(pk, 1.1)); c.globalAlpha = clamp(pk * 2);
    c.fillStyle = INK; rr(c, -150, -42, 300, 84, 42); c.fill();
    text(c, '持續成長', 0, 2, 44, BG2); c.restore();
  }
  // honesty tag
  c.save(); c.globalAlpha = prog(time, 0.8, 1.4); text(c, '示範數據', 540, 1170, 38, MUTE, { weight: 400, sp: 10 }); c.restore();
}
