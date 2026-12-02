// 08 像素終端機 / HUD (pixel terminal + game HUD). 1080x1920, 30 fps, 7 s. Original colours and sprites.
// Recipe: everything snaps to a 12 px grid, motion is stepped (10 fps), typewriter lines, block progress bar,
// pixel hearts / EXP bar HUD, a 12x12 hand-drawn sprite, blinking cursor. Fonts: DotGothic16 (pixel CJK) + Press Start 2P (pixel Latin).
import { clamp, ease, pr } from '@mografy/runtime';
import type { FrameContext } from '@mografy/runtime';

// ---- 1. edit these ----
const COPY = {
  title: '像素終端機', sub: 'PIXEL TERMINAL', bar: 'TERM.EXE',
  lines: ['> 載入範例中', '> 讀取字型 完成', '> 準備匯出', '> 全部完成'], start: 'PRESS START',
};
const COL = { bg: '#0B1226', panel: '#101B3A', amber: '#FFB938', cyan: '#5CE9F2', pink: '#FF6FA8', mint: '#7DFFB2', dim: '#2A3A6E', ink: '#0B1226' };
// ---- 2. no need to touch below to change copy/colours ----
const W = 1080, H = 1920, DUR = 7, PX = 12;
const CJK = 'DotGothic16', LAT = 'Press Start 2P';
export const meta = { width: W, height: H, duration: DUR, fps: 30, background: COL.bg,
  shots: [{ title: 'S01 Title', start: 0, end: 1.4 }, { title: 'S02 Typing', start: 1.4, end: 5.2 }, { title: 'S03 Done', start: 5.2, end: DUR }] };
export const params = {};
type C = CanvasRenderingContext2D;
const q = (v: number) => Math.round(v / PX) * PX;

const HEART = ['.XX..XX.', 'XXXXXXXX', 'XXXXXXXX', 'XXXXXXXX', '.XXXXXX.', '..XXXX..', '...XX...'];
const SLIME = ['....XXXXXX....', '..XXXXXXXXXX..', '.XXXXXXXXXXXX.', 'XXXXXXXXXXXXXX', 'XXXWWXXXXWWXXX', 'XXXWKXXXXWKXXX', 'XXXXXXXXXXXXXX', 'XXXXXKXXKXXXXX', '.XXXXXKKXXXXX.', '..XXXXXXXXXX..'];
function sprite(c: C, map: string[], x: number, y: number, px: number, pal: Record<string, string>) {
  map.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.') { c.fillStyle = pal[ch] ?? pal.X; c.fillRect(x + i * px, y + j * px, px, px); } }));
}
function pixText(c: C, s: string, x: number, y: number, size: number, color: string, font = CJK, align: CanvasTextAlign = 'left', shadow = '') {
  c.font = `400 ${size}px "${font}"`; c.textAlign = align; c.textBaseline = 'middle';
  if (shadow) { c.fillStyle = shadow; c.fillText(s, x + 6, y + 6); }
  c.fillStyle = color; c.fillText(s, x, y);
}
function panelFrame(c: C, x: number, y: number, w: number, h: number, col: string) { // stepped (pixel) rounded border
  c.fillStyle = col; const t = PX;
  c.fillRect(x + t, y, w - 2 * t, t); c.fillRect(x + t, y + h - t, w - 2 * t, t);
  c.fillRect(x, y + t, t, h - 2 * t); c.fillRect(x + w - t, y + t, t, h - 2 * t);
}
function bracket(c: C, x: number, y: number, sx: number, sy: number) { // L-shaped HUD corner
  c.fillRect(x, y, sx * 84, 9 * 1); c.fillRect(x, y, 9, sy * 84);
  if (sx < 0) c.fillRect(x - 84, y, 84, 9); if (sy < 0) c.fillRect(x, y - 84, 9, 84);
}

export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas; const f10 = Math.floor(time * 10); // stepped clock
  c.fillStyle = COL.bg; c.fillRect(0, 0, W, H);
  // dither dots + twinkling pixel stars (stepped)
  c.fillStyle = '#16224A';
  for (let y = 0; y < H; y += 48) for (let x = (y / 48) % 2 ? 24 : 0; x < W; x += 48) c.fillRect(x, y, 6, 6);
  for (let i = 0; i < 30; i++) {
    const on = ctx.noise(i, 1, Math.floor(time * 3 + i)) > 0.35; if (!on) continue;
    c.fillStyle = i % 3 ? '#5C78C8' : COL.cyan; c.fillRect(q(ctx.noise(i, 2) * W), q(60 + ctx.noise(i, 3) * 1700), 6, 6);
  }
  // HUD corner brackets that frame the text-safe area (270..1200)
  const hk = ease.outCubic(pr(time, 0, 0.5)); c.globalAlpha = 0.7 * hk; c.fillStyle = COL.amber;
  const bx0 = 54, bx1 = W - 54, by0 = 258, by1 = 1212;
  bracket(c, bx0, by0, 1, 1); bracket(c, bx1, by0, -1, 1); bracket(c, bx0, by1, 1, -1); bracket(c, bx1, by1, -1, -1); c.globalAlpha = 1;

  // title: block-stepped wipe, 12 px steps
  const wipe = Math.floor(ease.outCubic(pr(time, 0.15, 1.0)) * 40) / 40;
  c.save(); c.beginPath(); c.rect(0, 280, W * wipe, 220); c.clip();
  pixText(c, COPY.title, W / 2, 375, 138, COL.amber, CJK, 'center', '#7A3B00'); c.restore();
  if (time > 0.95) { c.globalAlpha = ease.outCubic(pr(time, 0.95, 1.2)); pixText(c, COPY.sub, W / 2, 490, 30, COL.cyan, LAT, 'center'); c.globalAlpha = 1; }

  // panel
  const pk = ease.outQuart(pr(time, 0.5, 1.2)); const py = q(560 + 40 * (1 - pk)); c.globalAlpha = pk;
  const PXL = 90, PW = 900, PH = 600;
  c.fillStyle = COL.panel; c.fillRect(PXL + PX, py + PX, PW - 2 * PX, PH - 2 * PX); panelFrame(c, PXL, py, PW, PH, COL.amber);
  c.fillStyle = COL.amber; c.fillRect(PXL + PX, py + PX, PW - 2 * PX, 60);
  pixText(c, COPY.bar, PXL + 36, py + PX + 32, 26, COL.ink, LAT);
  [COL.pink, COL.mint, COL.cyan].forEach((cc, i) => { c.fillStyle = COL.ink; c.fillRect(PXL + PW - 48 - i * 48, py + 30, 24, 24); c.fillStyle = cc; c.fillRect(PXL + PW - 44 - i * 48, py + 34, 16, 16); });
  // HUD row: LV, hearts (beating), EXP bar
  const hy = py + 110; pixText(c, 'LV 07', PXL + 40, hy + 24, 26, COL.cyan, LAT);
  for (let i = 0; i < 3; i++) { const beat = f10 % 6 < 2 ? 1 : 0; sprite(c, HEART, PXL + 290 + i * 84, hy - 2 - beat * 0, 8 + beat, { X: i < 2 ? COL.pink : COL.dim }); }
  const exp = Math.floor(clamp(pr(time, 1.2, 6.2)) * 12);
  pixText(c, 'EXP', PXL + 600, hy + 24, 26, COL.cyan, LAT);
  c.fillStyle = COL.dim; c.fillRect(PXL + 700, hy + 6, 12 * 15 + 6, 36);
  for (let i = 0; i < 12; i++) { c.fillStyle = i < exp ? COL.amber : COL.panel; c.fillRect(PXL + 703 + i * 15, hy + 9, 12, 30); }
  // typewriter lines (DotGothic16 44 px)
  const starts = [1.2, 2.4, 3.2, 5.2], ly = py + 250, pitch = 84, cols = [COL.cyan, COL.mint, COL.cyan, COL.pink];
  COPY.lines.forEach((ln, i) => {
    const n = Math.floor(Math.max(0, time - starts[i]) * 16); if (n <= 0) return;
    const sh = [...ln].slice(0, n).join(''); pixText(c, sh, PXL + 44, ly + i * pitch, 46, cols[i]);
  });
  // progress bar on line 3 (blocks)
  const pb = Math.floor(clamp(pr(time, 3.6, 5.1)) * 12);
  if (time > 3.4) {
    const bx = PXL + 300, by = ly + 2 * pitch - 22; c.fillStyle = COL.dim; c.fillRect(bx, by, 12 * 24 + 12, 44);
    for (let i = 0; i < 12; i++) { c.fillStyle = i < pb ? COL.amber : COL.panel; c.fillRect(bx + 6 + i * 24, by + 6, 20, 32); }
    pixText(c, String(Math.round(pb / 12 * 100)).padStart(3, ' ') + '%', bx + 12 * 24 + 36, by + 24, 24, COL.amber, LAT);
  }
  // cursor block after the last typed line
  const last = Math.min(COPY.lines.length - 1, starts.filter(s => time > s).length - 1);
  if (last >= 0 && Math.floor(time * 3) % 2 === 0) {
    c.font = `400 46px "${CJK}"`; c.textAlign = 'left';
    const n = Math.min([...COPY.lines[last]].length, Math.floor(Math.max(0, time - starts[last]) * 16));
    const wx = c.measureText([...COPY.lines[last]].slice(0, n).join('')).width + (last === 2 && time > 3.4 ? 0 : 0);
    if (!(last === 2 && time > 3.4)) { c.fillStyle = COL.amber; c.fillRect(PXL + 44 + wx + 6, ly + last * pitch - 24, 24, 48); }
  }
  // ground strip under the panel (outside the text band): scrolling tiles, drifting clouds, a slime hopping along (all stepped)
  c.globalAlpha = 1; const gy = 1392, off = (f10 * 12) % 96;
  [[100, 1290, 1], [640, 1250, 1.4], [920, 1330, 0.8]].forEach(([cx, cy, sc], i) => { // pixel clouds drift left, wrap
    const x = ((cx - f10 * 3 * sc) % 1300 + 1300) % 1300 - 120; c.fillStyle = '#22336E';
    c.fillRect(x, cy, 120 * sc, 24); c.fillRect(x + 24 * sc, cy - 24, 60 * sc, 24); c.fillRect(x + 12 * sc, cy + 24, 96 * sc, 12);
  });
  c.fillStyle = COL.mint; c.fillRect(0, gy, W, 12);
  for (let y = 0; y < 6; y++) for (let x = -96; x < W + 96; x += 48) { const odd = (Math.round(x / 48) + y) % 2; c.fillStyle = odd ? '#2A2058' : '#352A6E'; c.fillRect(x - off + 96 - 96, gy + 12 + y * 48, 48, 48); }
  const hop = [0, 12, 24, 36, 24, 12][f10 % 6], sx = q(300 + 480 * ((time / DUR) % 1));
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(sx + 18, gy - 8, 12 * 14 - 36, 8);
  sprite(c, SLIME, sx, gy - 120 - hop, 12, { X: COL.mint, W: '#FFFFFF', K: COL.ink });
  c.globalAlpha = 1;
  // PRESS START (blinks), bottom of the text-safe band
  if (time > 5.4 && Math.floor(time * 2.5) % 2 === 0) pixText(c, COPY.start, W / 2, 1180, 32, COL.amber, LAT, 'center');
  // scanlines + gentle flicker
  c.fillStyle = 'rgba(0,0,0,0.12)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2);
  if (ctx.noise(f10, 77) > 0.93) { c.fillStyle = 'rgba(92,233,242,0.05)'; c.fillRect(0, 0, W, H); }
  const out = pr(time, DUR - 0.3, DUR); if (out > 0) { c.fillStyle = `rgba(11,18,38,${out})`; c.fillRect(0, 0, W, H); }
}
