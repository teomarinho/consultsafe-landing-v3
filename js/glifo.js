/**
 * ConsultSafe · Isotipo 3D formado por caracteres (canvas 2D).
 * Cada <canvas class="glifo"> recebe uma instância; só anima enquanto visível.
 * Respeita prefers-reduced-motion (quadro estático, gira ao arrastar).
 */
(() => {
  "use strict";
  const ROWS = ["0000000000000000000001110000000000000000000000", "0000000000000000000111111110000000000000000000", "0000000000000000111111111111110000000000000000", "0000000000000111111111111111111100000000000000", "0000000000111111111111111111111111100000000000", "0000000111111111111111111111111111111100000000", "0000011111111111111111111111111111111111100000", "0011111111111111111111111111111111111111111100", "1111111111111111111111111111111111111111111110", "1111111111111111111111111111111111111111111110", "1111111111111111111111111111111111111111111110", "1111111111111111111111111111111111111111111110", "1111111111111111111111111111111111111111111110", "1111111111111111111111111111111111111111111110", "1111111111111111111111111111111111111111111110", "1111111111111111111111111111111111111111111110", "1111111111111111111111111111111111111111111110", "1111111111111111111111111111111111111111111110", "1111111111111111111111111000011111111111111110", "1111111111111111111111111000011111111111111110", "1111111111111111111111111000001111111111111110", "1111111111111111111111111000001111111111111110", "1111111111111111100011110000001111111111111110", "1111111111111111000011110000000111111111111110", "1111111111111110000011110000000111111111111110", "1111111111111110000001110000000111111111111110", "1111111111111100000001100000000011111111111110", "1111111111111100000001100000000011111111111110", "1111110000000000000000100000000000000000111110", "1111100000000000000000100001000000000000011110", "1111000000000000000000000001000000000000011110", "0111100000000000010000000001100000000000011110", "0111110000000001110000000001110000000000111110", "0111111111111111111000000011111111111111111110", "0111111111111111111000000011111111111111111100", "0111111111111111111000000011111111111111111100", "0111111111111111111000000011111111111111111100", "0011111111111111111100000111111111111111111100", "0011111111111111111100000111111111111111111000", "0011111111111111111100000111111111111111111000", "0001111111111111111110000111111111111111111000", "0001111111111111111110001111111111111111110000", "0000111111111111111111111111111111111111110000", "0000111111111111111111111111111111111111100000", "0000011111111111111111111111111111111111100000", "0000011111111111111111111111111111111111000000", "0000001111111111111111111111111111111110000000", "0000000111111111111111111111111111111110000000", "0000000011111111111111111111111111111100000000", "0000000011111111111111111111111111111000000000", "0000000001111111111111111111111111110000000000", "0000000000111111111111111111111111100000000000", "0000000000011111111111111111111111000000000000", "0000000000001111111111111111111110000000000000", "0000000000000011111111111111111100000000000000", "0000000000000001111111111111110000000000000000", "0000000000000000011111111111100000000000000000", "0000000000000000001111111110000000000000000000", "0000000000000000000011111000000000000000000000", "0000000000000000000000110000000000000000000000"];
  const DEPTH = 0.3, FRONT = "+#%*+#";
  const pts = [];
  for (let gy = 0; gy < 60; gy++) for (let gx = 0; gx < 46; gx++) {
    if (ROWS[gy][gx] !== "1") continue;
    const x = (gx - 22.5) / 30, y = (29.5 - gy) / 30;
    pts.push([x, y, DEPTH / 2, 0, gx, gy], [x, y, -DEPTH / 2, 1, gx, gy]);
    const edge = gx === 0 || ROWS[gy][gx - 1] !== "1" || gx === 45 || ROWS[gy][gx + 1] !== "1" ||
      gy === 0 || ROWS[gy - 1][gx] !== "1" || gy === 59 || ROWS[gy + 1][gx] !== "1";
    if (edge) for (const z of [-DEPTH / 2, -DEPTH / 6, DEPTH / 6]) pts.push([x, y, z, 2, gx, gy]);
  }
  const EKG = [[10, 62], [27, 62], [35, 49], [44, 79], [53, 43], [61, 62], [81, 62]]
    .map(([px, py]) => [(px - 45) / 60, (59 - py) / 60]);
  const SEG = EKG.slice(1).map((p, i) => Math.hypot(p[0] - EKG[i][0], p[1] - EKG[i][1]));
  const TOTAL = SEG.reduce((a, b) => a + b, 0);
  const ekgAt = (d) => {
    d = Math.max(0, Math.min(TOTAL, d));
    for (let i = 0; i < SEG.length; i++) {
      if (d <= SEG[i]) { const t = SEG[i] ? d / SEG[i] : 0; return [EKG[i][0] + (EKG[i + 1][0] - EKG[i][0]) * t, EKG[i][1] + (EKG[i + 1][1] - EKG[i][1]) * t]; }
      d -= SEG[i];
    }
    return EKG[EKG.length - 1];
  };
  const hash01 = (a, b, c) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - Math.floor(v); };
  const lerp = (c1, c2, t) => { t = Math.max(0, Math.min(1, t)); return "rgb(" + c1.map((v, i) => Math.round(v + (c2[i] - v) * t)).join(",") + ")"; };
  const project = (x, y, z, ry, rx, cx, cy, scale) => {
    const x1 = x * Math.cos(ry) + z * Math.sin(ry), z1 = -x * Math.sin(ry) + z * Math.cos(ry);
    const y2 = y * Math.cos(rx) - z1 * Math.sin(rx), z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
    const p = 3.4 / (3.4 - z2);
    return [cx + x1 * scale * p, cy - y2 * scale * p, z2];
  };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mount(cv) {
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, DPR = 1, visible = false, raf = 0;
    let dragRy = 0, dragRx = 0, dragging = false, lx = 0, ly = 0;
    const resize = () => {
      DPR = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.max(1, W * DPR); cv.height = Math.max(1, H * DPR);
    };
    new ResizeObserver(() => { resize(); if (reduced) draw(performance.now()); }).observe(cv);
    resize();
    cv.addEventListener("pointerdown", (e) => { dragging = true; lx = e.clientX; ly = e.clientY; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      dragRy += (e.clientX - lx) * 0.008; dragRx += (e.clientY - ly) * 0.005;
      dragRx = Math.max(-0.7, Math.min(0.7, dragRx)); lx = e.clientX; ly = e.clientY;
      if (reduced) draw(performance.now());
    });
    const endDrag = () => { dragging = false; };
    cv.addEventListener("pointerup", endDrag); cv.addEventListener("pointercancel", endDrag);

    function draw(now) {
      const t = (now / 4000) % 1, phase = t * 2 * Math.PI;
      if (!dragging) { dragRy *= 0.94; dragRx *= 0.94; }
      const ry = Math.sin(phase) * 0.62 + dragRy;
      const rx = Math.sin(phase * 2 + 0.6) * 0.09 + dragRx;
      const size = Math.min(W, H), scale = size * 0.4 * (1 + Math.sin(phase * 2) * 0.012);
      const cx = W / 2, cy = H * 0.5 + Math.sin(phase * 2) * size * 0.012;
      const sweep = -0.95 + ((t * 2) % 1) * 1.9;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const light = Math.max(0, -0.45 * Math.sin(ry) + 0.85 * Math.cos(ry) * Math.cos(rx));
      const items = pts.map(([x, y, z, kind, gx, gy]) => {
        const [sx, sy, z2] = project(x, y, z, ry, rx, cx, cy, scale);
        return { z2, sx, sy, x, z, kind, gx, gy };
      }).sort((a, b) => a.z2 - b.z2);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = "700 " + Math.max(8, scale * 0.055) + "px ui-monospace,Menlo,Consolas,monospace";
      for (const it of items) {
        const h = hash01(it.gx, it.gy, it.kind); let col, ch;
        if (it.kind === 0) {
          const band = Math.exp(-((it.x - sweep) ** 2) / 0.018);
          const b = 0.58 + 0.5 * light + band * 0.4;
          col = band > 0.55 ? lerp([125, 180, 250], [125, 211, 252], Math.min(1, b)) : lerp([125, 180, 250], [255, 255, 255], b);
          ch = b > 0.62 ? FRONT[Math.min(FRONT.length - 1, Math.floor(h * FRONT.length))] : (h > 0.4 ? "+" : "=");
        } else if (it.kind === 1) { col = "rgb(30,58,138)"; ch = h > 0.5 ? ":" : "."; }
        else { const tt = (it.z + DEPTH / 2) / DEPTH; col = lerp([18, 48, 120], [59, 130, 246], tt * (0.5 + 0.5 * light)); ch = h > 0.45 ? "#" : "%"; }
        ctx.fillStyle = col; ctx.fillText(ch, it.sx, it.sy);
      }
      const head = ((t * 1.15) % 1) * TOTAL * 1.25 - TOTAL * 0.12;
      for (let k = 26; k >= 0; k--) {
        const dd = head - k * 0.016; if (dd < 0 || dd > TOTAL) continue;
        const [ex, ey] = ekgAt(dd);
        const [sx, sy] = project(ex, ey, DEPTH / 2 + 0.045, ry, rx, cx, cy, scale);
        ctx.fillStyle = k === 0 ? "rgb(255,214,165)" : lerp([120, 45, 5], [255, 138, 42], 1 - k / 27);
        ctx.font = "700 " + Math.max(8, scale * (k === 0 ? 0.082 : 0.055)) + "px ui-monospace,Menlo,Consolas,monospace";
        ctx.fillText(k < 3 ? "\u25CF" : "\u2022", sx, sy);
      }
    }
    const loop = (now) => { draw(now); raf = visible && !reduced ? requestAnimationFrame(loop) : 0; };
    new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    }).observe(cv);
    if (reduced) draw(0);
  }
  document.querySelectorAll("canvas.glifo").forEach(mount);
})();