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

// 01 Kinetic typography: words are the only picture. Mask-reveal lines, beat-synced word slams, per-character rise, highlight sweep.
const BG = '#0E0E13', INK = '#F4F1EA', LIME = '#D7FF3A', MUTE = '#8C8A96';
const DUR = 7.5;
export const meta = {
  width: W, height: H, duration: DUR, fps: 30, background: BG,
  shots: [{ title: 'S01 Mask reveal', start: 0, end: 2.4 }, { title: 'S02 Word slams', start: 2.4, end: 5.0 }, { title: 'S03 Keyword', start: 5.0, end: DUR }],
};

// a line of text that rises from under an invisible mask line
function maskLine(c: C, t: string, cx: number, cy: number, size: number, color: string, t0: number, time: number, dx = 0) {
  const k = ease.outQuint(prog(time, t0, t0 + 0.7)); if (k <= 0) return;
  c.save(); c.beginPath(); c.rect(0, cy - size * 0.62, W, size * 1.24); c.clip();
  text(c, t, cx + dx, cy + (1 - k) * size * 0.9, size, color); c.restore();
}

const WORDS: [string, number, string][] = [['快', 560, INK], ['慢', 400, LIME], ['大', 700, INK], ['小', 180, LIME], ['輕', 520, INK], ['重', 600, LIME], ['節奏', 400, INK]];
const BEAT = 0.34;

export function renderFrame(ctx: FrameContext, time: number) {
  const c = ctx.canvas;
  c.fillStyle = BG; c.fillRect(0, 0, W, H);

  // S01 two masked lines, they leave sideways
  if (time < 2.6) {
    const out = ease.inOutCubic(prog(time, 1.95, 2.55));
    maskLine(c, '文字', 540, 600, 300, INK, 0.15, time, -out * 1100);
    maskLine(c, '會跳舞', 540, 900, 210, LIME, 0.4, time, out * 1100);
    const rule = ease.outQuint(prog(time, 0.9, 1.5));
    c.fillStyle = MUTE; c.fillRect(540 - 300 * rule, 1060, 600 * rule, 4);
  }

  // S02 seven words, one per beat, each lands from 1.4x with an expo ease and holds
  const T0 = 2.45;
  if (time >= T0 && time < 5.25) {
    const i = Math.min(WORDS.length - 1, Math.floor((time - T0) / BEAT));
    const [w, size0, col] = WORDS[i];
    const lt = time - (T0 + i * BEAT);
    const k = ease.outExpo(prog(lt, 0, 0.2));
    const last = i === WORDS.length - 1;
    const size = Math.min(size0, 880 / [...w].length);
    const outk = last ? ease.inOutCubic(prog(time, 4.75, 5.2)) : 0;
    c.save(); c.globalAlpha = 1 - outk; c.translate(540, 700); const s = lerp(1.4, 1, k) * (1 + outk * 0.35); c.scale(s, s);
    text(c, w, 0, 0, size, col); c.restore();
    // progress ticks under the word: one per beat
    for (let j = 0; j < WORDS.length; j++) {
      const on = time >= T0 + j * BEAT;
      c.fillStyle = on ? LIME : '#2A2A33'; rr(c, 540 - 7 * 44 / 2 + j * 44 + 4, 1120, 36, 10, 5); c.fill();
    }
  }

  // S03 stack: per-character rise, highlight sweep behind the keyword
  if (time >= 5.0) {
    const lt = time - 5.0;
    const chars = [...'動態風格示範'];
    const size = 150, step = size; const x0 = 540 - chars.length * step / 2 + step / 2;
    chars.forEach((ch, i) => {
      const k = ease.outQuint(prog(lt, 0.05 + i * 0.06, 0.55 + i * 0.06));
      c.save(); c.beginPath(); c.rect(0, 380, W, 180); c.clip();
      text(c, ch, x0 + i * step, 470 + (1 - k) * 140, size, INK); c.restore();
    });
    // highlight block sweeps left to right, then the keyword sits on top in dark ink
    const sw = ease.inOutCubic(prog(lt, 0.7, 1.3));
    const kw = '關鍵字', ks = 210, kwW = textW(c, kw, ks);
    c.fillStyle = LIME; c.fillRect(540 - kwW / 2 - 24, 650, (kwW + 48) * sw, 230);
    const kk = ease.outQuint(prog(lt, 0.6, 1.2));
    c.save(); c.beginPath(); c.rect(0, 640, W, 250); c.clip();
    text(c, kw, 540, 765 + (1 - kk) * 200, ks, sw > 0.55 ? BG : INK); c.restore();
    // small line fades in and tracks out
    const a = prog(lt, 1.4, 1.9);
    c.save(); c.globalAlpha = a; text(c, '一眼就懂', 540, 1010, 78, MUTE, { weight: 400, sp: 18 + 14 * (1 - ease.outQuint(a)) }); c.restore();
  }
}
