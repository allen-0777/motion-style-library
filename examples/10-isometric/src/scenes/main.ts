// 10 等角立體 / 積木插畫 (isometric illustration). 1080x1920, 30 fps, 7 s. Original shapes and palette.
// Recipe: true-isometric projection helper (cube with 3 shaded faces), a platform with block towers that grow with a spring,
// soft contact shadows, face-aligned windows, a floating cube that bobs, dotted paths with travelling dots, slow camera push.
import { clamp, colorLerp, ease, lerp, pr, spring } from '@mografy/runtime';
import type { FrameContext } from '@mografy/runtime';

// ---- 1. edit these ----
const COPY = { kicker: 'ISOMETRIC', title: '等角立體', sub: '積木式 3D 插畫風' };
const COL = { bg1: '#E9EEFF', bg2: '#FFFFFF', ink: '#22264D', muted: '#6A6FA0', indigo: '#5B6CFF', teal: '#25C2B0', coral: '#FF7A59', sun: '#FFC857', plat: '#F4F1FF' };
// ---- 2. no need to touch below to change copy/colours ----
const W = 1080, H = 1920, DUR = 7, S = 116; // S = pixels per world unit
const SANS = 'Noto Sans CJK TC', LAT = 'Space Grotesk';
export const meta = { width: W, height: H, duration: DUR, fps: 30, background: COL.bg2,
  shots: [{ title: 'S01 Platform', start: 0, end: 1.4 }, { title: 'S02 Build', start: 1.4, end: 4.2 }, { title: 'S03 Float and hold', start: 4.2, end: DUR }] };
export const params = {};
type C = CanvasRenderingContext2D;
const OX = 540, OY = 810; // screen position of world (0,0,0) = back vertex of the platform
const C30 = Math.cos(Math.PI / 6), S30 = Math.sin(Math.PI / 6);
const P = (x: number, y: number, z: number): [number, number] => [OX + (x - y) * C30 * S, OY + (x + y) * S30 * S - z * S];
const shade = (col: string, k: number) => colorLerp(col, '#0A0C2A', k);
const light = (col: string, k: number) => colorLerp(col, '#FFFFFF', k);

function poly(c: C, pts: [number, number][], fill: string) { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fillStyle = fill; c.fill(); }
// a cube whose bottom is at z, with 3 visible faces: top, left (plane y+d, light side), right (plane x+w, dark side)
function cube(c: C, x: number, y: number, z: number, w: number, d: number, h: number, col: string, windows = 0) {
  if (h <= 0.001) return;
  poly(c, [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], shade(col, 0.16));
  poly(c, [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], shade(col, 0.34));
  poly(c, [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], light(col, 0.14));
  if (windows > 0 && h > 0.8) { // face-aligned windows: map unit squares onto the faces
    const rows = Math.floor(h / 0.5);
    for (const side of [0, 1]) {
      c.save(); const [ax, ay] = side ? P(x + w, y + d, z) : P(x, y + d, z);
      c.transform(side ? -C30 * S : C30 * S, S30 * S, 0, -S, ax, ay); // u along the face, v up
      c.fillStyle = side ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.55)';
      const along = side ? d : w;
      for (let r = 0; r < Math.min(rows, windows); r++) for (let k = 0; k < 2; k++) {
        const u = (along - 0.7 * 2 + (along - 1.4 < 0 ? 0 : 0)) / 3 + k * (along / 2.2) * 1; c.fillRect(side ? along - u - 0.28 : u, 0.28 + r * 0.5, 0.28, 0.26);
      }
      c.restore();
    }
  }
}
function diamond(c: C, x: number, y: number, z: number, w: number, d: number, fill: string) { poly(c, [P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], fill); }

type Blk = { x: number; y: number; z: number; w: number; d: number; h: number; col: string; t0: number; win?: number };
const BLOCKS: Blk[] = [
  { x: 0.4, y: 0.4, z: 0.3, w: 1.1, d: 1.1, h: 0.8, col: COL.indigo, t0: 0.9, win: 1 },
  { x: 0.4, y: 0.4, z: 1.1, w: 1.1, d: 1.1, h: 0.8, col: COL.teal, t0: 1.25 },
  { x: 0.4, y: 0.4, z: 1.9, w: 1.1, d: 1.1, h: 0.5, col: COL.sun, t0: 1.6 },
  { x: 2.3, y: 0.4, z: 0.3, w: 1.3, d: 1.3, h: 1.0, col: COL.coral, t0: 2.0, win: 1 },
  { x: 0.4, y: 2.3, z: 0.3, w: 1.3, d: 1.3, h: 1.6, col: COL.teal, t0: 2.4, win: 3 },
  { x: 2.5, y: 2.5, z: 0.3, w: 0.9, d: 0.9, h: 0.55, col: COL.indigo, t0: 2.8 },
];
function dashedPath(c: C, pts: [number, number, number][], t: number, k: number) {
  c.save(); c.setLineDash([14, 14]); c.lineDashOffset = -t * 40; c.lineWidth = 6; c.strokeStyle = 'rgba(91,108,255,0.55)'; c.lineCap = 'round'; c.globalAlpha = k;
  c.beginPath(); pts.forEach((p, i) => { const [sx, sy] = P(p[0], p[1], p[2]); i ? c.lineTo(sx, sy) : c.moveTo(sx, sy); }); c.stroke(); c.setLineDash([]);
  const u = (t * 0.45) % 1; const a = pts[0], b = pts[1]; const [dx, dy] = P(lerp(a[0], b[0], u), lerp(a[1], b[1], u), a[2]);
  c.fillStyle = COL.sun; c.beginPath(); c.arc(dx, dy, 11, 0, Math.PI * 2); c.fill(); c.restore();
}

export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas;
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, COL.bg1); g.addColorStop(1, COL.bg2); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // floating pastel discs and plus marks (parallax drift)
  c.save(); for (let i = 0; i < 9; i++) {
    const x = ctx.noise(i, 1) * W, y = 120 + ((ctx.noise(i, 2) * 1700 + time * (6 + i * 2)) % 1700), r = 30 + ctx.noise(i, 3) * 70;
    c.globalAlpha = 0.35; c.fillStyle = [COL.indigo, COL.teal, COL.coral, COL.sun][i % 4]; c.globalAlpha = 0.10; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  } c.restore();

  // slow camera push around the platform centre
  const zoom = 1 + 0.05 * ease.inOutSine(pr(time, 0, DUR)); const [cx, cy] = P(2, 2, 0.5);
  c.save(); c.translate(cx, cy); c.scale(zoom, zoom); c.translate(-cx, -cy);

  // platform (scales in from its centre with a spring)
  const pk = spring(time, 0.1, 0.7, 0.1); c.save(); c.translate(cx, cy + 90); c.scale(pk, pk); c.translate(-cx, -cy - 90); c.globalAlpha = Math.min(1, pk * 2);
  c.save(); c.fillStyle = 'rgba(34,38,77,0.10)'; c.filter = 'none'; diamond(c, 0.25, 0.25, -0.35, 4.1, 4.1, 'rgba(34,38,77,0.10)'); c.restore();
  cube(c, 0, 0, 0, 4, 4, 0.3, '#DDD8FA');
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) diamond(c, i + 0.04, j + 0.04, 0.3, 0.92, 0.92, (i + j) % 2 ? '#EAE6FF' : COL.plat);
  c.restore();

  // paths on the platform
  const pa = ease.outCubic(pr(time, 2.6, 3.2));
  if (pa > 0) { dashedPath(c, [[1.55, 0.95, 0.31], [2.3, 0.95, 0.31]], time, pa); dashedPath(c, [[0.95, 1.55, 0.31], [0.95, 2.3, 0.31]], time, pa); }
  // blocks sorted back-to-front; contact shadow first
  const live = BLOCKS.map(b => ({ ...b, k: spring(time, b.t0, 0.6, 0.16) })).filter(b => b.k > 0.001).sort((a, b) => (a.x + a.y + a.z) - (b.x + b.y + b.z));
  for (const b of live) if (b.z < 0.5) diamond(c, b.x + 0.16, b.y + 0.16, 0.31, b.w, b.d, 'rgba(34,38,77,0.12)');
  for (const b of live) cube(c, b.x, b.y, b.z, b.w, b.d, b.h * Math.max(0, b.k), b.col, b.win ?? 0);

  // floating cube hovering above the coral block; its shadow on the block top shrinks as it rises
  const fk = spring(time, 3.4, 0.7, 0.2); if (fk > 0.001) {
    const bob = Math.sin(time * 2.4) * 0.12, fz = lerp(1.5, 2.7, fk) + bob;
    diamond(c, 2.65 + 0.12 * (2.7 - fz), 0.75 + 0.12 * (2.7 - fz), 1.31, 0.7, 0.7, `rgba(34,38,77,${0.2 / (1 + (fz - 1.3) * 0.8)})`);
    cube(c, 2.6, 0.7, fz, 0.7, 0.7, 0.7, '#FF8FB8');
  }
  c.restore();

  // text: kicker, title, subtitle (inside y 270..1200)
  const t1 = ease.outQuart(pr(time, 0.2, 0.9)), t2 = ease.outQuart(pr(time, 0.45, 1.15)), t3 = ease.outQuart(pr(time, 0.7, 1.4));
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.globalAlpha = t1; c.font = `700 36px "${LAT}"`; c.fillStyle = COL.indigo; if ('letterSpacing' in c) (c as any).letterSpacing = '12px'; c.fillText(COPY.kicker, 540 + 6, 306 + 20 * (1 - t1)); if ('letterSpacing' in c) (c as any).letterSpacing = '0px';
  c.globalAlpha = t2; c.font = `700 124px "${SANS}"`; c.fillStyle = COL.ink; c.fillText(COPY.title, 540, 410 + 28 * (1 - t2));
  c.globalAlpha = t3; c.font = `700 50px "${SANS}"`; c.fillStyle = COL.muted; c.fillText(COPY.sub, 540, 506 + 20 * (1 - t3));
  c.restore();
  const out = pr(time, DUR - 0.3, DUR); if (out > 0) { c.fillStyle = `rgba(255,255,255,${out})`; c.fillRect(0, 0, W, H); }
}
