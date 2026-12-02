// @ts-nocheck
// The Intersect mark drawn in characters, with a soft pulse rippling out from
// the centre. Each cell's character is fixed (it comes from how much of the
// mark covers that cell); only its brightness moves, every frame, so the motion
// is smooth rather than flickering. Colour comes from the canvas's CSS `color`.
import { MARK_D, MARK_D2 } from "./mark-paths.js";

export function asciiMark(c, { cell = 12 } = {}) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const off = document.createElement("canvas");
  const oc = off.getContext("2d", { willReadFrequently: true });
  const RAMP = " .:-=+*#%@";
  let cells = [];
  let r = 1;
  const build = () => {
    r = Math.min(devicePixelRatio || 1, 2);
    c.width = Math.max(1, Math.round(c.clientWidth * r));
    c.height = Math.max(1, Math.round(c.clientHeight * r));
    const cw = cell * 0.62 * r, chh = cell * r;
    const cols = Math.max(4, Math.floor(c.width / cw)), rows = Math.max(3, Math.floor(c.height / chh));
    // Sample the mark at 4x per cell for a clean coverage value.
    const S = 4;
    off.width = cols * S;
    off.height = rows * S;
    oc.clearRect(0, 0, off.width, off.height);
    const pad = 0.06;
    oc.save();
    oc.translate(off.width * pad, off.height * pad);
    oc.scale((off.width * (1 - 2 * pad)) / 851, (off.height * (1 - 2 * pad)) / 847);
    oc.fill(new Path2D(MARK_D), "evenodd");
    oc.fill(new Path2D(MARK_D2));
    oc.restore();
    const id = oc.getImageData(0, 0, off.width, off.height).data;
    cells = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let a = 0;
        for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) a += id[((y * S + sy) * off.width + (x * S + sx)) * 4 + 3];
        const m = a / (S * S * 255);
        if (m < 0.12) continue;
        const ch = RAMP[Math.min(RAMP.length - 1, 2 + Math.floor(m * (RAMP.length - 2)))];
        const d = Math.hypot(x - cols / 2, (y - rows / 2) * 1.6) / cols;
        cells.push({ x: x * cw, y: y * chh, ch, m, d });
      }
    }
    ctx.font = `${cell * r}px "Geist Mono", ui-monospace, monospace`;
    ctx.textBaseline = "top";
  };
  let visible = true;
  const draw = (t) => {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.font = `${cell * r}px "Geist Mono", ui-monospace, monospace`;
    ctx.textBaseline = "top";
    ctx.fillStyle = getComputedStyle(c).color;
    for (const p of cells) {
      const w = 0.5 + 0.5 * Math.sin(p.d * 14 - t * 1.6);
      ctx.globalAlpha = 0.28 + 0.72 * w * (0.55 + 0.45 * p.m);
      ctx.fillText(p.ch, p.x, p.y);
    }
    ctx.globalAlpha = 1;
  };
  build();
  new ResizeObserver(() => { build(); draw(performance.now() / 1000); }).observe(c);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(c);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(1); return; }
  const loop = (ms) => { if (visible) draw(ms / 1000); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}
