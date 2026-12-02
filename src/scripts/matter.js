// @ts-nocheck
// A slow, morphing field of slanted characters, after the style of matterform.ai:
// a noise-driven terrain drawn in tiny marks whose density shades the form, with
// the Intersect mark carved into it as a brighter shape. The pointer leaves a
// soft ripple. Colour comes from the canvas's CSS `color`.
import { MARK_D, MARK_D2 } from "./mark-paths.js";

// 2D simplex noise (Stefan Gustavson), compact.
const G = [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]];
const P = new Uint8Array(512);
{ const p = [...Array(256).keys()]; let s = 7; for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
function noise(x, y) {
  const F = 0.366025403784, Gs = 0.211324865405;
  const s = (x + y) * F, i = Math.floor(x + s), j = Math.floor(y + s), t = (i + j) * Gs;
  const x0 = x - (i - t), y0 = y - (j - t), i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1;
  const x1 = x0 - i1 + Gs, y1 = y0 - j1 + Gs, x2 = x0 - 1 + 2 * Gs, y2 = y0 - 1 + 2 * Gs;
  const ii = i & 255, jj = j & 255;
  let n = 0, tt;
  tt = 0.5 - x0 * x0 - y0 * y0; if (tt > 0) { const g = G[P[ii + P[jj]] & 7]; tt *= tt; n += tt * tt * (g[0] * x0 + g[1] * y0); }
  tt = 0.5 - x1 * x1 - y1 * y1; if (tt > 0) { const g = G[P[ii + i1 + P[jj + j1]] & 7]; tt *= tt; n += tt * tt * (g[0] * x1 + g[1] * y1); }
  tt = 0.5 - x2 * x2 - y2 * y2; if (tt > 0) { const g = G[P[ii + 1 + P[jj + 1]] & 7]; tt *= tt; n += tt * tt * (g[0] * x2 + g[1] * y2); }
  return 70 * n;
}

export function matterField(c, { cell = 9 } = {}) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const CH = [".", "·", "⁄", "/", "/", "/"];
  let cols = 0, rows = 0, cw = 0, chh = 0, r = 1, mark = null;
  let px = -9, py = -9, pAmt = 0;
  const build = () => {
    r = Math.min(devicePixelRatio || 1, 2);
    c.width = Math.max(1, Math.round(c.clientWidth * r));
    c.height = Math.max(1, Math.round(c.clientHeight * r));
    cw = cell * 0.62 * r; chh = cell * r;
    cols = Math.floor(c.width / cw); rows = Math.floor(c.height / chh);
    // The mark, centred in the upper right of the field.
    const off = document.createElement("canvas"); off.width = cols; off.height = rows;
    const oc = off.getContext("2d", { willReadFrequently: true });
    const size = Math.min(cols * 0.5, rows * 0.5 * (chh / cw));
    const sx = size / 851, sy = (size * (cw / chh)) / 847;
    oc.translate(cols * 0.6 - (851 * sx) / 2, rows * 0.38 - (847 * sy) / 2);
    oc.scale(sx, sy);
    oc.fill(new Path2D(MARK_D), "evenodd"); oc.fill(new Path2D(MARK_D2));
    const id = oc.getImageData(0, 0, cols, rows).data;
    mark = new Float32Array(cols * rows);
    for (let i = 0; i < cols * rows; i++) mark[i] = id[i * 4 + 3] / 255;
  };
  c.parentElement.addEventListener("pointermove", (e) => {
    const b = c.getBoundingClientRect();
    px = ((e.clientX - b.left) / b.width) * cols; py = ((e.clientY - b.top) / b.height) * rows; pAmt = 1;
  });
  let visible = true;
  const buckets = 6;
  const draw = (t) => {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.font = `${cell * r}px "Geist Mono", ui-monospace, monospace`;
    ctx.textBaseline = "top";
    ctx.fillStyle = getComputedStyle(c).color;
    const lists = Array.from({ length: buckets }, () => []);
    pAmt *= 0.985;
    for (let y = 0; y < rows; y++) {
      const ny = y / rows;
      for (let x = 0; x < cols; x++) {
        const nx = x / cols;
        // Terrain: two octaves drifting slowly, weighted toward the top-right corner.
        const n = noise(nx * 2.2 + t * 0.05, ny * 2.6 - t * 0.04) * 0.65 + noise(nx * 5.5 - t * 0.08, ny * 6 + t * 0.06) * 0.35;
        const corner = 1 - Math.hypot(1 - nx, ny * 0.9) * 0.95;
        let h = n * 0.7 + corner * 0.95 - 0.46;
        // Pointer ripple.
        if (pAmt > 0.01) { const d = Math.hypot((x - px) / cols, (y - py) / rows * 0.6); h += Math.sin(d * 40 - t * 4) * Math.exp(-d * 9) * 0.25 * pAmt; }
        // The mark, brighter inside the form.
        const m = mark[y * cols + x];
        if (m > 0.2) h = Math.max(h, 0.72 + 0.27 * m + Math.sin(t * 0.8 + nx * 4) * 0.04);
        if (h <= 0.02) {
          // Sparse dust outside the form.
          if (((x * 73856093) ^ (y * 19349663)) % 97 === 0) lists[0].push(".", x * cw, y * chh);
          continue;
        }
        const v = Math.min(0.999, h);
        const ch = CH[Math.min(CH.length - 1, Math.floor(v * CH.length))];
        lists[Math.min(buckets - 1, Math.floor(v * buckets))].push(ch, x * cw, y * chh);
      }
    }
    for (let b = 0; b < buckets; b++) {
      ctx.globalAlpha = 0.16 + Math.pow(b / (buckets - 1), 1.4) * 0.84;
      const L = lists[b];
      for (let i = 0; i < L.length; i += 3) ctx.fillText(L[i], L[i + 1], L[i + 2]);
    }
    ctx.globalAlpha = 1;
  };
  build();
  new ResizeObserver(() => { build(); draw(performance.now() / 1000); }).observe(c);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(c);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(10); return; }
  let last = 0;
  const loop = (ms) => {
    if (visible && ms - last > 33) { last = ms; draw(ms / 1000); }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
