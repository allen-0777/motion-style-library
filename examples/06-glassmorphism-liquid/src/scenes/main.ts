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

// 06 Glassmorphism + liquid: a colourful moving ground, frosted glass panels (background re-drawn blurred inside the panel + white tint + hairline border), a morphing liquid blob.
const BG1 = '#2B1B6B', BG2 = '#0F1E5C', WHITE = '#FFFFFF', PINK = '#FF6FB1', ORANGE = '#FFA85C', CYAN = '#4FD8FF', VIOLET = '#8A6BFF';
const DUR = 7.5;
export const meta = {
  width: W, height: H, duration: DUR, fps: 30, background: BG2,
  shots: [{ title: 'S01 Liquid ground', start: 0, end: 1.8 }, { title: 'S02 Glass panel', start: 1.8, end: 4.4 }, { title: 'S03 Second panel', start: 4.4, end: DUR }],
};
function blob(c: C, cx: number, cy: number, r: number, t: number, seed: number, c0: string, c1: string) { // liquid blob: radius wobbles with sines
  const n = 48; c.beginPath();
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2; const w = 1 + 0.14 * Math.sin(a * 3 + t * 0.9 + seed) + 0.08 * Math.sin(a * 5 - t * 1.3 + seed * 2);
    const x = cx + Math.cos(a) * r * w, y = cy + Math.sin(a) * r * w; i ? c.lineTo(x, y) : c.moveTo(x, y);
  }
  c.closePath(); const g = c.createLinearGradient(cx - r, cy - r, cx + r, cy + r); g.addColorStop(0, c0); g.addColorStop(1, c1); c.fillStyle = g; c.fill();
}
function ground(c: C, t: number, fx = 0) { // fx = 1 draws only what needs to be blurred (the whole ground works too)
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, BG1); g.addColorStop(1, BG2); c.fillStyle = g; c.fillRect(-60, -60, W + 120, H + 120);
  blob(c, 250 + Math.sin(t * 0.6) * 60, 560 + Math.cos(t * 0.5) * 40, 300, t, 1, PINK, ORANGE);
  blob(c, 830 + Math.cos(t * 0.5) * 50, 1080 + Math.sin(t * 0.7) * 50, 340, t, 4, CYAN, VIOLET);
  blob(c, 300 + Math.sin(t * 0.4) * 40, 1560, 260, t, 7, VIOLET, PINK);
  // crisp shapes behind the glass: they look sharp outside and soft inside the panel
  c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 14; c.beginPath(); c.arc(900 + Math.sin(t * 0.8) * 14, 590, 90, 0, Math.PI * 2); c.stroke();
  c.fillStyle = '#FFE08A'; c.beginPath(); c.arc(190, 940 + Math.cos(t) * 16, 56, 0, Math.PI * 2); c.fill();
  c.fillStyle = WHITE; rr(c, 790, 1260, 130, 130, 34); c.fill(); c.fillStyle = '#FFB3D9'; c.beginPath(); c.arc(230, 1200 + Math.sin(t * 0.9) * 8, 46, 0, Math.PI * 2); c.fill();
  void fx;
}
function glass(c: C, t: number, x: number, y: number, w: number, h: number, k: number, r = 56) {
  c.save(); c.globalAlpha = clamp(k * 1.6); c.translate(x + w / 2, y + h / 2); c.scale(lerp(0.92, 1, Math.min(k, 1)), lerp(0.92, 1, Math.min(k, 1))); c.translate(-(x + w / 2), -(y + h / 2));
  c.save(); rr(c, x, y, w, h, r); c.clip(); c.filter = 'blur(26px)'; ground(c, t); c.filter = 'none';
  c.fillStyle = 'rgba(255,255,255,0.16)'; c.fillRect(x, y, w, h);
  const sh = c.createLinearGradient(x, y, x + w, y + h); sh.addColorStop(0, 'rgba(255,255,255,0.28)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); c.fillStyle = sh; c.fillRect(x, y, w, h); c.restore();
  rr(c, x + 1, y + 1, w - 2, h - 2, r); c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,255,255,0.55)'; c.stroke();
  c.restore();
}
export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas;
  ground(c, time);
  const tk = ease.outQuint(prog(time, 0.2, 1.0));
  c.save(); c.globalAlpha = tk; text(c, '透明感', 540, 350 + (1 - tk) * 40, 150, WHITE); text(c, '毛玻璃 流動色彩', 540, 500 + (1 - tk) * 30, 56, 'rgba(255,255,255,0.82)', { weight: 400, sp: 8 }); c.restore();
  // panel A
  const a = ease.outQuart(prog(time, 1.8, 2.7));
  if (a > 0) {
    const y = 640 + (1 - a) * 60; glass(c, time, 130, y, 820, 290, a);
    c.save(); c.globalAlpha = prog(time, 2.3, 2.9); text(c, '玻璃卡片', 200, y + 96, 78, WHITE, { align: 'left' }); text(c, '模糊背景 柔和邊框', 200, y + 190, 42, 'rgba(255,255,255,0.85)', { align: 'left', weight: 400 });
    // toggle switch slides on
    const sk = ease.inOutCubic(prog(time, 3.4, 3.9)); rr(c, 790, y + 80, 110, 60, 30); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fill(); c.save(); c.globalAlpha *= sk; c.fillStyle = CYAN; c.fill(); c.restore();
    c.fillStyle = WHITE; c.beginPath(); c.arc(820 + 50 * sk, y + 110, 24, 0, Math.PI * 2); c.fill(); c.restore();
  }
  // panel B
  const b = ease.outQuart(prog(time, 4.4, 5.3));
  if (b > 0) {
    const y = 990 + (1 - b) * 60; glass(c, time, 130, y, 820, 190, b, 48);
    c.save(); c.globalAlpha = prog(time, 4.9, 5.5);
    ['流動', '玻璃', '光澤'].forEach((s, i) => { const px = 270 + i * 270; rr(c, px - 110, y + 55, 220, 80, 40); c.fillStyle = i === 1 ? 'rgba(255,255,255,0.92)' : 'rgba(43,27,107,0.38)'; c.fill(); text(c, s, px, y + 97, 42, i === 1 ? '#2B1B6B' : WHITE); });
    c.restore();
  }
}
