// 11 孔版印刷 × 瑞士網格 (risograph + Swiss grid). 1080x1920, 30 fps, 7 s. Original colours and shapes.
// Recipe: warm paper, two or three spot inks drawn with `multiply` (overlaps mix like real overprint), halftone dot fields,
// per-ink misregistration that settles, flush-left grotesque type on a visible grid, mask-rise lines, grain specks, registration mark.
import { clamp, ease, lerp, pr } from '@mografy/runtime';
import type { FrameContext } from '@mografy/runtime';

// ---- 1. edit these ----
const COPY = { no: 'No.07', tag: 'RISO / 3 INKS', l1: '印刷質感', l2: '瑞士網格', foot: 'Riso × Swiss grid', note: '每層油墨各自套版' };
const COL = { paper: '#F1ECE0', pink: '#FF4FA0', blue: '#3558FF', yellow: '#FFD52E', black: '#1B1B20' };
// ---- 2. no need to touch below to change copy/colours ----
const W = 1080, H = 1920, DUR = 7, M = 90;
const SANS = 'Noto Sans CJK TC', GRO = 'Space Grotesk', MONO = 'Space Mono';
export const meta = { width: W, height: H, duration: DUR, fps: 30, background: COL.paper,
  shots: [{ title: 'S01 Grid and type', start: 0, end: 1.6 }, { title: 'S02 Inks overprint', start: 1.6, end: 4.2 }, { title: 'S03 Settle and hold', start: 4.2, end: DUR }] };
export const params = {};
type C = CanvasRenderingContext2D;

// misregistration offset of one ink plate: large and jittery early, then a small 6 fps wobble
function reg(ctx: FrameContext, id: number, time: number): [number, number] {
  const settle = 1 - ease.outCubic(pr(time, 0.4, 3.2)), f6 = Math.floor(time * 6);
  return [(ctx.noise(id, f6, 1) - 0.5) * (4 + 46 * settle), (ctx.noise(id, f6, 2) - 0.5) * (4 + 46 * settle)];
}
function halftone(c: C, cx: number, cy: number, R: number, pitch: number, k: number, ang: number) {
  c.save(); c.beginPath(); c.arc(cx, cy, R * Math.min(1, k * 1.25), 0, Math.PI * 2); c.clip();
  const n = Math.ceil(R / pitch) + 2, ca = Math.cos(ang), sa = Math.sin(ang);
  for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
    const u = i * pitch, v = j * pitch, x = cx + u * ca - v * sa, y = cy + u * sa + v * ca;
    const val = clamp(0.1 + 0.95 * ((x - (cx - R)) / (2 * R)) * 0.6 + 0.55 * ((y - (cy - R)) / (2 * R))); // gradient: small top-left → big bottom-right
    const kk = clamp(k * 1.6 - (Math.hypot(u, v) / R) * 0.6);
    c.beginPath(); c.arc(x, y, pitch * 0.5 * val * 1.15 * kk, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}
function maskLine(c: C, y: number, h: number, k: number, draw: (dy: number) => void) { c.save(); c.beginPath(); c.rect(0, y - h / 2, W, h); c.clip(); draw((1 - k) * h * 0.9); c.restore(); }

export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas;
  c.fillStyle = COL.paper; c.fillRect(0, 0, W, H);
  // paper fibres
  c.strokeStyle = 'rgba(120,100,70,0.09)'; c.lineWidth = 1.2;
  for (let i = 0; i < 500; i++) { const x = ctx.noise(i, 1) * W, y = ctx.noise(i, 2) * H, a = ctx.noise(i, 3) * 3.14; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 18, y + Math.sin(a) * 18); c.stroke(); }

  // Swiss grid: hairlines draw from the top (text-safe band y 270..1200)
  const gk = ease.outCubic(pr(time, 0.05, 0.9)); c.fillStyle = 'rgba(27,27,32,0.28)';
  for (const x of [M, W / 2, W - M]) c.fillRect(x - 1, 270, 2, 930 * gk);
  c.fillStyle = COL.black; c.fillRect(M, 338, (W - 2 * M) * gk, 4);

  c.save(); c.globalCompositeOperation = 'multiply';
  // ---- ink 1: black (text) ----
  const [bx, by] = reg(ctx, 1, time);
  c.fillStyle = COL.black; c.textBaseline = 'middle';
  const ma = ease.outCubic(pr(time, 0.3, 0.8)); c.globalAlpha = ma;
  c.font = `700 32px "${MONO}"`; c.textAlign = 'left'; c.fillText(COPY.no, M + bx, 304 + by); c.textAlign = 'right'; c.fillText(COPY.tag, W - M + bx, 304 + by); c.globalAlpha = 1;
  const l1 = ease.outQuart(pr(time, 0.35, 1.15)), l2 = ease.outQuart(pr(time, 0.6, 1.4));
  c.font = `700 176px "${SANS}"`; c.textAlign = 'left';
  maskLine(c, 470, 190, l1, dy => c.fillText(COPY.l1, M - 6 + bx, 470 + dy + by));
  maskLine(c, 650, 190, l2, dy => c.fillText(COPY.l2, M - 6 + bx, 650 + dy + by));
  // ghost of the title on the blue plate (misregistered), fades as plates settle
  const gh = 1 - ease.outCubic(pr(time, 0.8, 3.0)); if (gh > 0.01) { const [gx, gy] = reg(ctx, 5, time); c.globalAlpha = 0.5 * gh; c.fillStyle = COL.blue; c.font = `700 176px "${SANS}"`; c.fillText(COPY.l1, M - 6 + gx + 10, 470 + gy + 8); c.globalAlpha = 1; }
  // footer line
  const fa = ease.outCubic(pr(time, 3.6, 4.2)); c.globalAlpha = fa; c.fillStyle = COL.black; c.textAlign = 'left';
  c.font = `700 38px "${GRO}"`; c.fillText(COPY.foot, M + bx, 1178 + by + 10 * (1 - fa));
  c.font = `700 34px "${SANS}"`; c.textAlign = 'right'; c.fillText(COPY.note, W - M + bx, 1178 + by + 10 * (1 - fa)); c.globalAlpha = 1;

  // ---- ink 2: pink (solid circle that scales in) ----
  const [px, py] = reg(ctx, 2, time); const pk = ease.outQuart(pr(time, 0.9, 1.9));
  c.fillStyle = COL.pink; c.beginPath(); c.arc(690 + px, 930 + py, 205 * pk, 0, Math.PI * 2); c.fill();
  // ---- ink 3: blue (halftone disc + a bar that wipes in) ----
  const [lx, ly] = reg(ctx, 3, time); const hk = ease.outCubic(pr(time, 1.5, 3.4));
  c.fillStyle = COL.blue; halftone(c, 400 + lx, 940 + ly, 205, 30, hk, 0.26);
  const wk = ease.inOutCubic(pr(time, 2.2, 3.0)); c.fillRect(M + lx, 1124 + ly, 330 * wk, 16);
  // ---- ink 4: yellow accents (small circle + square) ----
  const [yx, yy] = reg(ctx, 4, time); const yk = ease.outCubic(pr(time, 2.6, 3.4));
  c.fillStyle = COL.yellow; c.beginPath(); c.arc(M + 600 + 190 + yx, 770 + yy, 56 * yk, 0, Math.PI * 2); c.fill(); c.fillRect(W - M - 130 + yx, 960 + yy + 130 * (1 - yk), 130, 130 * yk);
  c.restore();

  // registration mark (rotates in, then idle) — top-right corner of the footer row
  const rk = ease.outCubic(pr(time, 3.8, 4.6)); if (rk > 0) {
    c.save(); c.translate(W - M - 50, 590); c.rotate((1 - rk) * 1.6 + time * 0.1); c.globalAlpha = rk; c.strokeStyle = COL.black; c.lineWidth = 3;
    c.beginPath(); c.arc(0, 0, 18, 0, Math.PI * 2); c.moveTo(-30, 0); c.lineTo(30, 0); c.moveTo(0, -30); c.lineTo(0, 30); c.stroke(); c.restore();
  }
  // grain: paper-coloured voids and tiny ink specks over everything
  const f = Math.floor(time * 8);
  for (let i = 0; i < 700; i++) { const x = ctx.noise(i, 6) * W, y = ctx.noise(i, 7) * H; c.fillStyle = `rgba(241,236,224,${0.35 + 0.4 * ctx.noise(i, f % 3, 9)})`; c.fillRect(x, y, 2 + ctx.noise(i, 8) * 3, 2 + ctx.noise(i, 10) * 3); }
  c.fillStyle = 'rgba(27,27,32,0.25)'; for (let i = 0; i < 120; i++) c.fillRect(ctx.noise(i, 12) * W, ctx.noise(i, 13) * H, 2, 2);
  const out = pr(time, DUR - 0.3, DUR); if (out > 0) { c.fillStyle = `rgba(241,236,224,${out})`; c.fillRect(0, 0, W, H); }
}
