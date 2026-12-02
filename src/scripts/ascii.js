// @ts-nocheck
// The Intersect mark drawn in characters. Optionally spins around its vertical
// axis like a coin, with a soft pulse running through it. Used on the home page,
// careers and 404. Colour comes from the canvas's CSS `color`.
import { MARK_D, MARK_D2 } from "./mark-paths.js";

export function asciiMark(c, { cell = 11, rotate = false, speed = 0.35 } = {}) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const off = document.createElement("canvas");
  const oc = off.getContext("2d", { willReadFrequently: true });
  const RAMP = " .:-=+*#%@";
  let cols, rows, cw, chh, mask, r;
  const build = () => {
    r = Math.min(devicePixelRatio || 1, 2);
    c.width = Math.max(1, Math.round(c.clientWidth * r));
    c.height = Math.max(1, Math.round(c.clientHeight * r));
    cw = cell * 0.62 * r;
    chh = cell * r;
    cols = Math.max(4, Math.floor(c.width / cw));
    rows = Math.max(3, Math.floor(c.height / chh));
    off.width = cols;
    off.height = rows;
    oc.clearRect(0, 0, cols, rows);
    const pad = 0.08;
    oc.save();
    oc.translate(cols * pad, rows * pad);
    oc.scale((cols * (1 - 2 * pad)) / 851, (rows * (1 - 2 * pad)) / 847);
    oc.fill(new Path2D(MARK_D), "evenodd");
    oc.fill(new Path2D(MARK_D2));
    oc.restore();
    const id = oc.getImageData(0, 0, cols, rows).data;
    mask = new Float32Array(cols * rows);
    for (let i = 0; i < cols * rows; i++) mask[i] = id[i * 4 + 3] / 255;
  };
  let t = Math.random() * 4;
  let f = 0;
  let visible = true;
  const step = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.font = `${cell * r}px "Geist Mono", ui-monospace, monospace`;
    ctx.textBaseline = "top";
    ctx.fillStyle = getComputedStyle(c).color;
    const cx = (cols - 1) / 2;
    const face = rotate ? Math.abs(Math.cos(t * speed)) : 1;
    const shade = rotate ? 0.4 + 0.6 * face : 1;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let m;
        if (rotate) {
          if (face < 0.04) continue;
          const u = Math.round(cx + (x - cx) / face);
          if (u < 0 || u >= cols) continue;
          m = mask[y * cols + u];
        } else {
          m = mask[y * cols + x];
        }
        if (m < 0.05) continue;
        const d = Math.hypot(x - cols / 2, (y - rows / 2) * 1.6) / cols;
        const w = 0.5 + 0.5 * Math.sin(d * 18 - t * 3);
        ctx.globalAlpha = (0.35 + 0.65 * w) * shade;
        const v = Math.min(0.999, m * (0.35 + 0.65 * w) * (0.6 + 0.4 * shade));
        ctx.fillText(RAMP[Math.floor(v * RAMP.length)], x * cw, y * chh);
      }
    }
    ctx.globalAlpha = 1;
    t += 0.03;
  };
  build();
  new ResizeObserver(() => { build(); step(); }).observe(c);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(c);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { step(); return; }
  const loop = () => { if (visible && f++ % 2 === 0) step(); requestAnimationFrame(loop); };
  loop();
}
