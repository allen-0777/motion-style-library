// 12 對話介面 / 小工具卡片 (chat UI + widget cards). 1080x1920, 30 fps, 7 s. Drawn in code; generic design, not a copy of any app.
// Recipe: pastel gradient ground with drifting blobs, frosted white cards with two-layer shadows, chat bubbles that pop from their
// corner, a bouncing typing indicator, widget cards (weather sparkline, progress ring), quick-reply chips, an input bar.
import { clamp, ease, lerp, pr, spring } from '@mografy/runtime';
import type { FrameContext } from '@mografy/runtime';

// ---- 1. edit these ----
const COPY = {
  name: '小助手', status: '線上', avatar: '小', user: '幫我看今天天氣', bot: '今天晴時多雲 適合出門',
  city: '台北 晴時多雲', temp: '24°', ring: '76%', ringLabel: '步數', chips: ['明天呢', '週末', '提醒我'], input: '輸入訊息',
};
const COL = { bg1: '#EDE7FF', bg2: '#FFE6DA', violet: '#6C5CE7', violet2: '#9A8BFF', pink: '#FF7EB3', ink: '#2B2750', muted: '#8A86B0', green: '#34D399', sun: '#FFB84D' };
// ---- 2. no need to touch below to change copy/colours ----
const W = 1080, H = 1920, DUR = 7, L = 90, R = 990, SANS = 'Noto Sans CJK TC';
export const meta = { width: W, height: H, duration: DUR, fps: 30, background: COL.bg1,
  shots: [{ title: 'S01 Header and user message', start: 0, end: 1.6 }, { title: 'S02 Typing and reply', start: 1.6, end: 3.0 }, { title: 'S03 Widgets', start: 3.0, end: 4.6 }, { title: 'S04 Chips and input', start: 4.6, end: DUR }] };
export const params = {};
type C = CanvasRenderingContext2D;

function card(c: C, x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient = 'rgba(255,255,255,0.86)', shadow = 1) {
  if (shadow) { c.save(); c.shadowColor = 'rgba(70,50,140,0.14)'; c.shadowBlur = 50; c.shadowOffsetY = 22; c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); c.restore();
    c.save(); c.shadowColor = 'rgba(70,50,140,0.18)'; c.shadowBlur = 8; c.shadowOffsetY = 3; c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); c.restore(); }
  else { c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
}
function txt(c: C, s: string, x: number, y: number, size: number, color: string, align: CanvasTextAlign = 'left') { c.font = `700 ${size}px "${SANS}"`; c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(s, x, y); }
// pop about an anchor point: scale + small rise + fade
function pop(c: C, k: number, ax: number, ay: number, draw: () => void) { if (k <= 0.001) return; c.save(); c.globalAlpha *= Math.min(1, k * 2); c.translate(ax, ay + 24 * (1 - k)); const s = lerp(0.82, 1, k); c.scale(s, s); c.translate(-ax, -ay); draw(); c.restore(); }
function bubble(c: C, s: string, side: 'L' | 'R', y: number, k: number) {
  c.font = `700 44px "${SANS}"`; const w = c.measureText(s).width + 80, h = 100, x = side === 'R' ? R - w : L;
  pop(c, k, side === 'R' ? R : L, y + h, () => {
    if (side === 'R') { const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, COL.violet); g.addColorStop(1, COL.violet2); card(c, x, y, w, h, 44, g); txt(c, s, x + w / 2, y + h / 2 + 2, 44, '#FFFFFF', 'center'); }
    else { card(c, x, y, w, h, 44); txt(c, s, x + w / 2, y + h / 2 + 2, 44, COL.ink, 'center'); }
  });
}
export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas;
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, COL.bg1); g.addColorStop(1, COL.bg2); c.fillStyle = g; c.fillRect(0, 0, W, H);
  [[220, 420, 420, COL.violet2, 0.35], [880, 900, 480, COL.pink, 0.28], [300, 1450, 520, '#FFC9A8', 0.4]].forEach(([x, y, r, col, a], i) => { // drifting colour blobs
    const bx = (x as number) + Math.sin(time * 0.6 + i * 2) * 40, by = (y as number) + Math.cos(time * 0.5 + i) * 40;
    const rg = c.createRadialGradient(bx, by, 0, bx, by, r as number); rg.addColorStop(0, (col as string) + 'AA'); rg.addColorStop(1, (col as string) + '00'); c.globalAlpha = a as number; c.fillStyle = rg; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
  });

  // header card
  const hk = spring(time, 0.1, 0.6, 0.1);
  pop(c, hk, 540, 330, () => {
    card(c, L, 270, R - L, 130, 48);
    const ag = c.createLinearGradient(L + 28, 292, L + 118, 382); ag.addColorStop(0, COL.violet); ag.addColorStop(1, COL.pink);
    c.fillStyle = ag; c.beginPath(); c.arc(L + 73, 335, 45, 0, Math.PI * 2); c.fill(); txt(c, COPY.avatar, L + 73, 338, 46, '#fff', 'center');
    txt(c, COPY.name, L + 144, 318, 46, COL.ink); c.fillStyle = COL.green; c.beginPath(); c.arc(L + 154, 366, 9, 0, Math.PI * 2); c.fill(); txt(c, COPY.status, L + 178, 366, 30, COL.muted);
    [0, 1, 2].forEach(i => { c.fillStyle = 'rgba(138,134,176,0.7)'; c.beginPath(); c.arc(R - 60 + i * 0 , 315 + i * 20, 5, 0, Math.PI * 2); c.fill(); }); // menu dots
  });
  // messages
  bubble(c, COPY.user, 'R', 440, spring(time, 0.7, 0.55, 0.16));
  const tk = spring(time, 1.4, 0.5, 0.16) * (1 - ease.outCubic(pr(time, 2.35, 2.5)));
  pop(c, tk, L, 670, () => { card(c, L, 570, 190, 100, 44); [0, 1, 2].forEach(i => { const j = Math.max(0, Math.sin(time * 8 - i * 0.9)); c.fillStyle = COL.muted; c.globalAlpha *= 0.55 + 0.45 * j; c.beginPath(); c.arc(L + 60 + i * 35, 620 - j * 12, 10, 0, Math.PI * 2); c.fill(); }); });
  bubble(c, COPY.bot, 'L', 570, spring(time, 2.4, 0.55, 0.16));

  // widget row
  const wk = spring(time, 3.0, 0.6, 0.14), rk = spring(time, 3.25, 0.6, 0.14);
  pop(c, wk, L, 985, () => { // weather
    const x = L, y = 705, w = 560, h = 280; card(c, x, y, w, h, 48);
    c.save(); c.translate(x + 92, y + 92); const rot = time * 0.5; c.strokeStyle = COL.sun; c.lineWidth = 8; c.lineCap = 'round';
    for (let i = 0; i < 8; i++) { const a = rot + i * Math.PI / 4; c.beginPath(); c.moveTo(Math.cos(a) * 46, Math.sin(a) * 46); c.lineTo(Math.cos(a) * 60, Math.sin(a) * 60); c.stroke(); }
    c.fillStyle = COL.sun; c.beginPath(); c.arc(0, 0, 32, 0, Math.PI * 2); c.fill(); c.restore();
    txt(c, COPY.temp, x + 190, y + 78, 104, COL.ink); txt(c, COPY.city, x + 36, y + 176, 34, COL.muted);
    // sparkline reveals left → right
    const pts = [0.55, 0.4, 0.5, 0.25, 0.35, 0.15, 0.3, 0.1], sx = x + 36, sw = w - 72, sy = y + 205, sh = 50, p = ease.inOutCubic(pr(time, 3.4, 4.5));
    c.save(); c.beginPath(); c.rect(sx - 6, sy - 10, (sw + 12) * p, sh + 30); c.clip();
    c.beginPath(); pts.forEach((v, i) => { const px = sx + (i / 7) * sw, py = sy + v * sh; i ? c.lineTo(px, py) : c.moveTo(px, py); });
    c.strokeStyle = COL.violet; c.lineWidth = 6; c.lineJoin = 'round'; c.stroke(); c.lineTo(sx + sw, sy + sh + 8); c.lineTo(sx, sy + sh + 8); c.closePath();
    const ag = c.createLinearGradient(0, sy, 0, sy + sh + 8); ag.addColorStop(0, 'rgba(108,92,231,0.25)'); ag.addColorStop(1, 'rgba(108,92,231,0)'); c.fillStyle = ag; c.fill(); c.restore();
    if (p > 0.98) { c.fillStyle = COL.violet; c.beginPath(); c.arc(sx + sw, sy + pts[7] * sh, 9 + Math.sin(time * 5) * 2, 0, Math.PI * 2); c.fill(); }
  });
  pop(c, rk, 835, 985, () => { // ring
    const x = 680, y = 705, w = 310, h = 280; card(c, x, y, w, h, 48); const cx = x + w / 2, cy = y + 118, p = ease.outCubic(pr(time, 3.5, 4.7)) * 0.76;
    c.lineWidth = 20; c.lineCap = 'round'; c.strokeStyle = 'rgba(108,92,231,0.14)'; c.beginPath(); c.arc(cx, cy, 72, 0, Math.PI * 2); c.stroke();
    const rg = c.createLinearGradient(cx - 70, cy - 70, cx + 70, cy + 70); rg.addColorStop(0, COL.pink); rg.addColorStop(1, COL.violet); c.strokeStyle = rg;
    c.beginPath(); c.arc(cx, cy, 72, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); c.stroke();
    txt(c, COPY.ring, cx, cy + 3, 46, COL.ink, 'center'); txt(c, COPY.ringLabel, cx, y + 232, 32, COL.muted, 'center');
  });
  // quick-reply chips
  let cxp = L; COPY.chips.forEach((s, i) => {
    c.font = `700 36px "${SANS}"`; const w = c.measureText(s).width + 64, k = spring(time, 4.5 + i * 0.18, 0.5, 0.16);
    pop(c, k, cxp + w / 2, 1050, () => { card(c, cxp, 1010, w, 76, 38, 'rgba(255,255,255,0.9)'); c.strokeStyle = 'rgba(108,92,231,0.45)'; c.lineWidth = 3; c.beginPath(); c.roundRect(cxp, 1010, w, 76, 38); c.stroke(); txt(c, s, cxp + w / 2, 1050, 36, COL.violet, 'center'); });
    cxp += w + 24;
  });
  // input bar
  const ik = spring(time, 5.1, 0.6, 0.1);
  pop(c, ik, 540, 1150, () => {
    card(c, L, 1118, R - L, 80, 40); txt(c, COPY.input, L + 40, 1160, 36, 'rgba(138,134,176,0.85)');
    if (Math.floor(time * 2) % 2 === 0) { c.fillStyle = COL.violet; c.fillRect(L + 36 + c.measureText(COPY.input).width + 6, 1140, 4, 40); }
    const pulse = 1 + 0.12 * Math.max(0, Math.sin((time - 5.6) * 4)) * (time > 5.6 ? 1 : 0);
    c.save(); c.translate(R - 44, 1158); c.scale(pulse, pulse); const bg = c.createLinearGradient(-34, -34, 34, 34); bg.addColorStop(0, COL.violet); bg.addColorStop(1, COL.pink); c.fillStyle = bg;
    c.beginPath(); c.arc(0, 0, 34, 0, Math.PI * 2); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-9, -15); c.lineTo(16, 0); c.lineTo(-9, 15); c.lineTo(-4, 0); c.closePath(); c.fill(); c.restore();
  });
  const out = pr(time, DUR - 0.3, DUR); if (out > 0) { c.fillStyle = `rgba(237,231,255,${out})`; c.fillRect(0, 0, W, H); }
}
