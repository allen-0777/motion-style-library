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

// 02 Flat vector explainer: flat colour shapes, three steps, one icon each, rows that pop in and are linked by a dotted line.
const BG = '#F3F7F0', INK = '#223049', TEAL = '#1F9E89', CORAL = '#FF7A59', SUN = '#FFC94A', LILAC = '#8E7CFF', MUTE = '#6C7A8C', WHITE = '#FFFFFF';
const DUR = 7.5;
export const meta = {
  width: W, height: H, duration: DUR, fps: 30, background: BG,
  shots: [{ title: 'S01 Title', start: 0, end: 1.2 }, { title: 'S02 Three steps', start: 1.2, end: 5.4 }, { title: 'S03 Recap', start: 5.4, end: DUR }],
};
const ROWS = [
  { y: 560, col: SUN, label: '想法', desc: '先把點子畫出來', at: 1.3 },
  { y: 790, col: TEAL, label: '製作', desc: '用簡單形狀組合', at: 2.5 },
  { y: 1020, col: CORAL, label: '分享', desc: '讓大家一看就懂', at: 3.7 },
];
function bulb(c: C, k: number, t: number) { // flat light bulb, rays appear after the pop
  c.fillStyle = INK; rr(c, -22, 34, 44, 26, 8); c.fill();
  c.fillStyle = WHITE; c.beginPath(); c.arc(0, -8, 44, 0, Math.PI * 2); c.fill();
  c.fillRect(-24, 24, 48, 16);
  c.strokeStyle = INK; c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const a = -Math.PI + (i + 0.5) * Math.PI / 5 * 1 - 0.0; const r1 = 62, r2 = 62 + 22 * k;
    if (k > 0.01) { c.beginPath(); c.moveTo(Math.cos(a) * r1, -8 + Math.sin(a) * r1); c.lineTo(Math.cos(a) * r2, -8 + Math.sin(a) * r2); c.stroke(); } }
  void t;
}
function gear(c: C, rot: number) {
  c.save(); c.rotate(rot); c.fillStyle = WHITE;
  c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; c.save(); c.rotate(a); c.rect(-12, -58, 24, 22); c.restore(); } c.fill();
  c.beginPath(); c.arc(0, 0, 46, 0, Math.PI * 2); c.fill();
  c.fillStyle = TEAL; c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.fill(); c.restore();
}
function plane(c: C) { // paper plane
  c.fillStyle = WHITE; c.beginPath(); c.moveTo(-54, -6); c.lineTo(56, -40); c.lineTo(14, 44); c.lineTo(-4, 8); c.closePath(); c.fill();
  c.fillStyle = '#FFD3C6'; c.beginPath(); c.moveTo(-4, 8); c.lineTo(56, -40); c.lineTo(-10, 28); c.closePath(); c.fill();
}
export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas;
  c.fillStyle = BG; c.fillRect(0, 0, W, H);
  // flat background shapes (soft, no motion)
  c.fillStyle = '#E3EFE6'; c.beginPath(); c.arc(960, 420, 260, 0, Math.PI * 2); c.fill();
  c.fillStyle = '#EAEAFB'; c.beginPath(); c.arc(80, 1260, 300, 0, Math.PI * 2); c.fill();

  // title with a drawn underline
  const tk = ease.outQuint(prog(time, 0.1, 0.8));
  c.save(); c.globalAlpha = tk; text(c, '三步驟看懂', 540, 340 + (1 - tk) * 40, 128, INK); c.restore();
  const ul = ease.outQuint(prog(time, 0.6, 1.2));
  c.strokeStyle = CORAL; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(220, 440); c.lineTo(220 + 640 * ul, 440); c.stroke();

  // dotted link between icons
  const link = prog(time, 1.7, 4.2);
  c.fillStyle = '#B9C6D2'; for (let y = 640; y < 960; y += 26) { if ((y - 640) / 320 <= link) { c.beginPath(); c.arc(240, y + 30, 5, 0, Math.PI * 2); c.fill(); } }

  ROWS.forEach((r, i) => {
    const lt = time - r.at, k = pop(lt, 0, 0.55); if (k <= 0) return;
    const out = i === 2 ? 0 : 0;
    c.save(); c.globalAlpha = clamp(k * 2) * (1 - out); c.translate(540, r.y); c.scale(lerp(0.9, 1, Math.min(k, 1.1)), lerp(0.9, 1, Math.min(k, 1.1)));
    // card
    c.fillStyle = 'rgba(34,48,73,0.10)'; rr(c, -420 + 4, -96 + 12, 840, 192, 40); c.fill();
    c.fillStyle = WHITE; rr(c, -420, -96, 840, 192, 40); c.fill();
    // icon disc
    c.fillStyle = r.col; c.beginPath(); c.arc(-310, 0, 70, 0, Math.PI * 2); c.fill();
    c.save(); c.translate(-310, 0); c.scale(0.72, 0.72);
    if (i === 0) bulb(c, ease.outQuint(prog(lt, 0.35, 0.8)), lt);
    if (i === 1) gear(c, ease.inOutCubic(prog(lt, 0.2, 1.4)) * Math.PI / 2);
    if (i === 2) { const f = ease.outQuart(prog(lt, 0.2, 1.2)); c.translate(lerp(-30, 6, f), lerp(24, -4, f)); c.rotate(lerp(0.4, 0, f)); plane(c); }
    c.restore();
    // number + labels
    text(c, String(i + 1), -204, -52, 40, r.col === SUN ? '#B58200' : r.col, { weight: 700 });
    text(c, r.label, -150, -22, 72, INK, { align: 'left' });
    text(c, r.desc, -150, 44, 42, MUTE, { align: 'left', weight: 400 });
    c.restore();
  });

  // recap line
  const rk = ease.outQuint(prog(time, 5.2, 5.9));
  c.save(); c.globalAlpha = rk; text(c, '簡單圖形 清楚表達', 540, 1160 + (1 - rk) * 24, 54, TEAL); c.restore();
}
