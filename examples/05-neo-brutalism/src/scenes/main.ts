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

// 05 Neo-brutalism: flat saturated colours, thick black outlines, hard offset shadows, chunky type, motion in steps (no soft easing on the shadows).
const BG = '#FFE55C', INK = '#111111', PINK = '#FF7AB6', BLUE = '#6D8BFF', MINT = '#45E0A0', WHITE = '#FFFFFF';
const DUR = 7.5;
export const meta = {
  width: W, height: H, duration: DUR, fps: 30, background: BG,
  shots: [{ title: 'S01 Title slam', start: 0, end: 1.8 }, { title: 'S02 Cards', start: 1.8, end: 4.4 }, { title: 'S03 Button press', start: 4.4, end: DUR }],
};
const LW = 8; // outline width
function block(c: C, x: number, y: number, w: number, h: number, fill: string, sh = 14, r = 18) { // outlined block with a hard shadow
  if (sh > 0) { c.fillStyle = INK; rr(c, x + sh, y + sh, w, h, r); c.fill(); }
  c.fillStyle = fill; rr(c, x, y, w, h, r); c.fill(); c.lineWidth = LW; c.strokeStyle = INK; c.stroke();
}
function starBadge(c: C, x: number, y: number, rot: number, s: number) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const pts = 12; const mk = (dx: number, dy: number) => { c.beginPath(); for (let i = 0; i < pts * 2; i++) { const r = i % 2 ? 78 : 104, a = (i * Math.PI) / pts; c.lineTo(dx + Math.cos(a) * r, dy + Math.sin(a) * r); } c.closePath(); };
  mk(8, 8); c.fillStyle = INK; c.fill(); mk(0, 0); c.fillStyle = PINK; c.fill(); c.lineWidth = LW; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke();
  text(c, '新', 0, 4, 84, INK); c.restore();
}
export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas;
  c.fillStyle = BG; c.fillRect(0, 0, W, H);
  // dotted grid corner (flat decoration, fixed)
  c.fillStyle = 'rgba(17,17,17,0.18)'; for (let y = 1500; y < 1900; y += 40) for (let x = 40; x < 400; x += 40) { c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); }

  // title: two words slam in at 12 fps steps with a hard shadow
  const lines = [{ t: '粗框', at: 0.15, col: INK, y: 400 }, { t: '硬陰影', at: 0.55, col: BLUE, y: 580 }];
  lines.forEach(L => {
    const lt = Math.floor((time - L.at) * 12) / 12; if (lt < 0) return;
    const k = Math.min(1, lt / 0.25), s = lerp(1.35, 1, k * k);
    c.save(); c.translate(110, L.y); c.scale(s, s);
    text(c, L.t, 10, 10, 170, INK, { align: 'left' });
    c.lineWidth = 0; text(c, L.t, 0, 0, 170, L.col === INK ? WHITE : L.col, { align: 'left' });
    c.restore();
  });
  // badge pops
  const bk = pop(time, 1.0, 0.45); if (bk > 0) starBadge(c, 810, 420, 0.25 + Math.sin(0) * 0, bk);

  // cards slide in from alternating sides, land with a bounce
  const CARDS = [{ y: 700, fill: WHITE, t: '粗黑邊框', sub: '輪廓線要夠粗', at: 1.8, dir: -1 }, { y: 880, fill: PINK, t: '硬邊陰影', sub: '陰影不模糊', at: 2.4, dir: 1 }];
  CARDS.forEach(cd => {
    const lt = time - cd.at; if (lt < 0) return;
    const k = Math.min(1, lt / 0.5), ek = ease.outQuart(k);
    const bounce = k < 1 ? 0 : 0; const x = lerp(cd.dir * 1200, 120, ek) + bounce;
    block(c, x, cd.y, 840, 140, cd.fill);
    text(c, cd.t, x + 44, cd.y + 54, 62, INK, { align: 'left' });
    text(c, cd.sub, x + 44, cd.y + 108, 36, INK, { align: 'left', weight: 400 });
    // checkbox
    const ck = prog(time, cd.at + 0.6, cd.at + 0.8);
    block(c, x + 740, cd.y + 40, 60, 60, WHITE, 0, 12);
    if (ck > 0) { c.strokeStyle = INK; c.lineWidth = 10; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x + 752, cd.y + 72); c.lineTo(x + 768, cd.y + 88); c.lineTo(x + 790, cd.y + 54); c.stroke(); }
  });
  // button: the shadow collapses when pressed (offset 14 -> 4) and the button moves with it
  const bt = time - 3.2; const bk2 = Math.min(1, Math.max(0, bt / 0.4));
  if (bt >= 0) {
    const press = time >= 4.6 && time < 5.4 ? 1 : 0;
    const flip = time >= 5.4 ? 1 : 0;
    const off = press ? 4 : 14, mv = press ? 10 : 0;
    const x = 120, y = 1060 + (1 - ease.outQuart(bk2)) * 400;
    block(c, x + mv, y + mv, 840, 120, flip ? MINT : BLUE, off, 60);
    text(c, flip ? '已按下' : '按我', x + mv + 420, y + mv + 62, 64, flip ? INK : WHITE);
  }
}
