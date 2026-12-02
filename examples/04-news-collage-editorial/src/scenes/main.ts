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

// 04 News collage / editorial: paper ground, serif masthead, ransom-note headline, torn photo with tape, rubber stamp. Stop-motion: pieces snap at 12 fps, tiny jitter at 8 fps.
const PAPER = '#E9E0CC', INK = '#1B1B1F', RED = '#D6402B', BLUE = '#2F5BA8', YEL = '#F2C94C', GRN = '#3F8F6B', CREAM = '#FBF6EA';
const DUR = 7.5;
export const meta = {
  width: W, height: H, duration: DUR, fps: 30, background: PAPER,
  shots: [{ title: 'S01 Masthead', start: 0, end: 1.6 }, { title: 'S02 Ransom headline', start: 1.6, end: 4.2 }, { title: 'S03 Photo and stamp', start: 4.2, end: DUR }],
};
const q = (t: number, fps: number) => Math.floor(t * fps) / fps; // stop-motion time
const jit = (seed: number, t: number, amp: number) => (hashNoise(seed, Math.floor(t * 8)) - 0.5) * 2 * amp;
const HEAD = [{ ch: '動', bg: INK, fg: CREAM, rot: -0.05 }, { ch: '態', bg: YEL, fg: INK, rot: 0.04 }, { ch: '拼', bg: RED, fg: CREAM, rot: -0.03 }, { ch: '貼', bg: CREAM, fg: BLUE, rot: 0.06 }];
function tornRect(c: C, w: number, h: number, seed: number) { // torn bottom edge, deterministic
  c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2, h / 2);
  const n = 22; for (let i = 1; i <= n; i++) c.lineTo(w / 2 - (w * i) / n, h / 2 + (hashNoise(seed, i) - 0.5) * 16);
  c.closePath();
}
function tape(c: C, x: number, y: number, rot: number) { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = 'rgba(242,201,76,0.82)'; c.fillRect(-60, -22, 120, 44); c.restore(); }
export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas;
  c.fillStyle = PAPER; c.fillRect(0, 0, W, H);
  // paper fibres: fixed pseudo-random flecks
  c.fillStyle = 'rgba(80,60,30,0.06)'; for (let i = 0; i < 260; i++) c.fillRect(hashNoise(1, i) * W, hashNoise(2, i) * H, 2 + hashNoise(3, i) * 5, 2);

  // masthead: rules draw out, serif title snaps in
  const rule = ease.outQuint(prog(time, 0.1, 0.7));
  c.fillStyle = INK; c.fillRect(540 - 420 * rule, 275, 840 * rule, 6); c.fillRect(540 - 420 * rule, 400, 840 * rule, 3);
  const mk = prog(q(time, 12), 0.35, 0.65);
  c.save(); c.globalAlpha = mk; text(c, '動態日報', 540, 338, 92, INK, { fam: SERIF, sp: 14 }); c.restore();
  c.save(); c.globalAlpha = mk; text(c, '風格示範版 第一期', 540, 438, 34, INK, { weight: 400, sp: 6 }); c.restore();

  // ransom-note headline: each tile drops in on a step, 0.28 s apart
  HEAD.forEach((h, i) => {
    const t0 = 1.5 + i * 0.28, lt = q(time, 12) - t0; if (lt < 0) return;
    const k = Math.min(1, lt / 0.25); const ss = lerp(1.25, 1, k);
    const x = 540 + (i - 1.5) * 214 + jit(10 + i, time, 2), y = 640 + jit(20 + i, time, 2) - (1 - k) * 60;
    c.save(); c.translate(x, y); c.rotate(h.rot + jit(30 + i, time, 0.012)); c.scale(ss, ss);
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(-98 + 8, -108 + 10, 196, 216);
    c.fillStyle = h.bg; c.fillRect(-98, -108, 196, 216);
    text(c, h.ch, 0, 6, 150, h.fg, { fam: SERIF }); c.restore();
  });

  // torn photo with abstract (original) picture: sun, hills, sky
  const pk = Math.min(1, Math.max(0, (q(time, 12) - 4.0) / 0.3));
  if (pk > 0) {
    c.save(); c.translate(500 + jit(40, time, 2), 960 + jit(41, time, 2) - (1 - pk) * 80); c.rotate(-0.06 + jit(42, time, 0.01));
    c.save(); tornRect(c, 640, 330, 7); c.clip();
    c.fillStyle = '#9FD0E6'; c.fillRect(-330, -170, 660, 340);
    c.fillStyle = YEL; c.beginPath(); c.arc(130, -40, 62, 0, Math.PI * 2); c.fill();
    c.fillStyle = GRN; c.beginPath(); c.moveTo(-330, 170); c.lineTo(-330, 40); c.quadraticCurveTo(-170, -70, 0, 60); c.quadraticCurveTo(150, 0, 330, 90); c.lineTo(330, 170); c.fill();
    c.fillStyle = '#2C6B50'; c.beginPath(); c.moveTo(-330, 170); c.lineTo(-330, 110); c.quadraticCurveTo(-100, 40, 120, 130); c.lineTo(160, 170); c.fill();
    // halftone dots overlay
    c.fillStyle = 'rgba(27,27,31,0.12)'; for (let yy = -160; yy < 170; yy += 20) for (let xx = -320; xx < 330; xx += 20) { c.beginPath(); c.arc(xx + ((yy / 20) % 2) * 10, yy, 4 * (0.4 + (yy + 160) / 330), 0, Math.PI * 2); c.fill(); }
    c.restore();
    c.strokeStyle = CREAM; c.lineWidth = 0; tape(c, -250, -168, -0.5); tape(c, 250, -170, 0.4); c.restore();
  }
  // stamp slams in with a squash
  const sk = Math.min(1, Math.max(0, (q(time, 12) - 5.0) / 0.2));
  if (sk > 0) {
    const s = lerp(2.2, 1, sk);
    c.save(); c.translate(800, 880); c.rotate(-0.22); c.scale(s, s); c.globalAlpha = 0.92;
    c.strokeStyle = RED; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 100, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 82, 0, Math.PI * 2); c.stroke();
    text(c, '號外', 0, 4, 78, RED, { fam: SERIF }); c.restore();
  }
  // caption strip
  const ck = prog(q(time, 12), 5.4, 5.8);
  c.save(); c.globalAlpha = ck; text(c, '剪貼 膠帶 印章', 540, 1170, 46, INK, { weight: 400, sp: 16 }); c.restore();
}
