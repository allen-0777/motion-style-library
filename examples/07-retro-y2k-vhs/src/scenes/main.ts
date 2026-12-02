// 07 復古千禧 / VHS 錄影帶風 (retro Y2K + VHS). 1080x1920, 30 fps, 7 s. Original colours and shapes.
// Recipe: indigo night gradient + striped sun + neon grid floor, chrome title with RGB split, scanlines,
// a tracking tear that re-draws the frame with a sideways offset inside a band, OSD text (PLAY / timecode), static noise.
import { clamp, ease, lerp, pr } from '@mografy/runtime';
import type { FrameContext } from '@mografy/runtime';

// ---- 1. edit these ----
const COPY = { title1: '回到千禧年', title2: '錄影帶復古風', tag: '色偏 · 掃描線 · 雜訊', osdTop: 'PLAY', osdMode: 'SP', osdBottom: 'CH 03' };
const COL = { bgTop: '#1B1250', bgBot: '#0A0820', sun1: '#FFD36B', sun2: '#FF4FA3', grid: '#38E8FF', star: '#FFFFFF', r: '#FF2E6E', b: '#2EE6FF' };
// ---- 2. no need to touch below to change copy/colours ----
const W = 1080, H = 1920, DUR = 7, FPS = 30;
const SANS = 'Noto Sans CJK TC', OSD = 'VT323';
export const meta = { width: W, height: H, duration: DUR, fps: FPS, background: COL.bgBot,
  shots: [{ title: 'S01 Power on', start: 0, end: 2.2 }, { title: 'S02 Title', start: 2.2, end: 4.5 }, { title: 'S03 Tear and hold', start: 4.5, end: DUR }] };
export const params = {};
type C = CanvasRenderingContext2D;

function stripedSun(c: C, cx: number, cy: number, r: number, t: number) {
  c.save(); c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
  const g = c.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, COL.sun1); g.addColorStop(1, COL.sun2);
  c.fillStyle = g; c.fillRect(cx - r, cy - r, r * 2, r * 2);
  // dark stripes get thicker towards the bottom and crawl slowly upward
  c.fillStyle = COL.bgBot;
  for (let i = 0; i < 9; i++) {
    const k = ((i + t * 0.35) % 9) / 9; const y = cy - r * 0.1 + k * r * 1.1; const h = 4 + k * 26;
    c.fillRect(cx - r, y, r * 2, h);
  }
  c.restore();
}
function gridFloor(c: C, horizon: number, t: number) {
  c.save(); c.beginPath(); c.rect(0, horizon, W, H - horizon); c.clip();
  const g = c.createLinearGradient(0, horizon, 0, H); g.addColorStop(0, '#2B1B6E'); g.addColorStop(1, COL.bgBot); c.fillStyle = g; c.fillRect(0, horizon, W, H - horizon);
  c.strokeStyle = COL.grid; c.lineWidth = 3; c.shadowColor = COL.grid; c.shadowBlur = 12;
  for (let i = -14; i <= 14; i++) { c.globalAlpha = 0.75; c.beginPath(); c.moveTo(W / 2 + i * 18, horizon); c.lineTo(W / 2 + i * 190, H); c.stroke(); }
  for (let i = 0; i < 12; i++) { // horizontal lines move toward the camera
    const k = ((i + t * 1.2) % 12) / 12, y = horizon + (H - horizon) * k * k; c.globalAlpha = 0.25 + 0.7 * k; c.lineWidth = 1 + 4 * k;
    c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
  }
  c.restore();
}
function sparkle(c: C, x: number, y: number, r: number, a: number) { // 4-point star
  c.save(); c.globalAlpha *= a; c.fillStyle = COL.star; c.translate(x, y); c.beginPath();
  for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * 0.18 : r; const an = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
  c.closePath(); c.fill(); c.restore();
}
// chrome gradient text with an RGB split (red left / cyan right, screen blend) that relaxes as the title settles
function chrome(c: C, s: string, x: number, y: number, size: number, split: number, alpha: number) {
  if (alpha <= 0.01) return;
  c.save(); c.globalAlpha = alpha; c.font = `700 ${size}px "${SANS}"`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.globalCompositeOperation = 'screen';
  c.fillStyle = COL.r; c.fillText(s, x - split, y); c.fillStyle = COL.b; c.fillText(s, x + split, y);
  c.globalCompositeOperation = 'source-over';
  const g = c.createLinearGradient(0, y - size * 0.5, 0, y + size * 0.5);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.48, '#BFD3FF'); g.addColorStop(0.52, '#4A3B9C'); g.addColorStop(0.7, '#C9B6FF'); g.addColorStop(1, '#FFFFFF');
  c.fillStyle = g; c.shadowColor = 'rgba(255,79,163,0.6)'; c.shadowBlur = 20; c.fillText(s, x, y); c.restore();
}
function osd(c: C, s: string, x: number, y: number, size: number, a = 1, align: CanvasTextAlign = 'left') {
  c.save(); c.globalAlpha *= a; c.font = `400 ${size}px "${OSD}"`; c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = 'rgba(0,0,0,0.55)'; c.fillText(s, x + 3, y + 3); c.fillStyle = '#EDEBFF'; c.fillText(s, x, y); c.restore();
}

function world(ctx: FrameContext, time: number) {
  const c = ctx.canvas; const f = Math.floor(time * FPS);
  const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, COL.bgTop); bg.addColorStop(0.62, '#3A1672'); bg.addColorStop(1, COL.bgBot);
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  // stars
  for (let i = 0; i < 38; i++) {
    const x = ctx.noise(i, 1) * W, y = 240 + ctx.noise(i, 2) * 700; const tw = 0.5 + 0.5 * Math.sin(time * (2 + ctx.noise(i, 3) * 3) + i);
    sparkle(c, x, y, 5 + ctx.noise(i, 4) * 10, 0.25 + 0.7 * tw * ease.outCubic(pr(time, 0.3, 1.2)));
  }
  const rise = ease.outQuart(pr(time, 0.2, 2.6));
  const horizon = 1330;
  stripedSun(c, W / 2, lerp(horizon + 260, 1105, rise), 295, time);
  gridFloor(c, horizon, time);
  // title (chrome + split), characters drop in one by one
  const split = 3 + 22 * Math.pow(1 - ease.outCubic(pr(time, 0.9, 2.2)), 2) + (Math.sin(time * 40) > 0.97 ? 8 : 0);
  const a1 = ease.outCubic(pr(time, 0.8, 1.2)), a2 = ease.outCubic(pr(time, 1.9, 2.3));
  chrome(c, COPY.title1, W / 2, 430 + 30 * (1 - a1), 150, split, a1);
  chrome(c, COPY.title2, W / 2, 600 + 30 * (1 - a2), 96, split * 0.7, a2);
  // tag pill
  const ap = ease.outCubic(pr(time, 3.0, 3.5));
  if (ap > 0.01) {
    c.save(); c.globalAlpha = ap; c.translate(W / 2, 742 + 20 * (1 - ap)); c.font = `700 46px "${SANS}"`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const w = c.measureText(COPY.tag).width + 80; c.strokeStyle = COL.grid; c.lineWidth = 4; c.shadowColor = COL.grid; c.shadowBlur = 14;
    c.beginPath(); c.roundRect(-w / 2, -45, w, 90, 45); c.stroke(); c.shadowBlur = 0; c.fillStyle = '#EAFBFF'; c.fillText(COPY.tag, 0, 3); c.restore();
  }
  // OSD (kept inside y 270..1200)
  const blink = Math.floor(time * 2) % 2 === 0;
  osd(c, '▶ ' + COPY.osdTop, 90, 300, 74, ease.outCubic(pr(time, 0.55, 0.65)));
  osd(c, COPY.osdMode, W - 90, 300, 62, ease.outCubic(pr(time, 0.55, 0.65)), 'right');
  const tc = (n: number) => String(n).padStart(2, '0');
  osd(c, `00:00:${tc(Math.floor(time))}:${tc(f % FPS)}`, 90, 1170, 60, 0.95);
  osd(c, COPY.osdBottom, W - 90, 1170, 60, blink ? 0.95 : 0.35, 'right');
  // lightly pulsing REC dot
  c.save(); c.globalAlpha = blink ? 1 : 0.15; c.fillStyle = '#FF3355'; c.beginPath(); c.arc(W - 330, 300, 14, 0, Math.PI * 2); c.fill(); c.restore();
}

export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas; const f = Math.floor(time * FPS);
  world(ctx, time);
  // tracking tears: two sweeps (about 3.2 s and 5.6 s). Re-draw the frame inside a band shifted sideways, plus a wobble on the very first frames.
  const tears = [3.2, 5.6];
  for (const t0 of tears) {
    const k = pr(time, t0, t0 + 0.5); if (k <= 0 || k >= 1) continue;
    const y0 = lerp(1250, 260, k), h = 150 + 120 * Math.sin(k * Math.PI);
    const dx = (ctx.noise(f, 9) - 0.5) * 120 * Math.sin(k * Math.PI);
    c.save(); c.beginPath(); c.rect(0, y0, W, h); c.clip(); c.translate(dx, 0); world(ctx, time); c.restore();
    c.save(); c.globalAlpha = 0.18 * Math.sin(k * Math.PI); c.fillStyle = '#fff'; c.fillRect(0, y0 + h * 0.45, W, 8); c.restore();
  }
  // power-on flicker: first 0.5 s is blue "no signal" static that dissolves
  const on = pr(time, 0.0, 0.5);
  if (on < 1) {
    c.save(); c.globalAlpha = 1 - on; c.fillStyle = '#1A2BD8'; c.fillRect(0, 0, W, H); c.restore();
  }
  // static noise (deterministic), heavier at the start and during tears
  const heavy = 1 - on + (tears.some(t0 => time > t0 && time < t0 + 0.5) ? 0.6 : 0);
  const n = Math.floor(260 + 700 * heavy);
  c.save(); c.fillStyle = '#FFFFFF';
  for (let i = 0; i < n; i++) { c.globalAlpha = 0.08 + 0.35 * ctx.noise(f, i, 5) * (0.3 + heavy); c.fillRect(ctx.noise(f, i, 1) * W, ctx.noise(f, i, 2) * H, 20 + ctx.noise(f, i, 3) * 90 * (0.3 + heavy), 3); }
  c.restore();
  // scanlines + vignette
  c.save(); c.fillStyle = 'rgba(0,0,0,0.16)';
  for (let y = (f % 2) * 2; y < H; y += 6) c.fillRect(0, y, W, 2);
  c.restore();
  const v = c.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.5)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
  // closing fade
  const out = pr(time, DUR - 0.35, DUR); if (out > 0) { c.fillStyle = `rgba(0,0,0,${out * 0.9})`; c.fillRect(0, 0, W, H); }
}
