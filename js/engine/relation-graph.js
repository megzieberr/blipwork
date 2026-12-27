/* ============================================================
   RELATION-GRAPH ENGINE  (Grade 12 inverses, round inv1, 27 Dec 2026)
   ------------------------------------------------------------
   Sketches of relations that need not be y = f(x): circle, sideways parabola,
   vertical line and so on, next to the well-known functions. No numbers on
   the axes and no equation: the graph is read by its SHAPE. Same look as
   function-graph.js (axes, arrows, the letters x / y / O, the curve colour).

   To scale: ONE scale for both directions, so a circle is round. An ARROW at
   the end of a curve = it goes on. A solid DOT = it stops there.

   spec: { type: "relation", kind, …the shape…,
           ox, oy,          // where the origin lies, from the middle of the frame, in units
           w?, h?, unit?,   // frame and scale in px (320, 190, 20)
           test?: { v?: x, h?: y } }   // a dashed vertical / horizontal test line

   Every shape is written around its own point (p ; q):
     line y = m(x−p)+q · hline y = q · vline x = p · parabola y = a(x−p)²+q
     sideparabola x = a(y−q)²+p · cubic y = a(t³+ct)+q, t = (x−p)/s
     sidecubic x = a(t³+ct)+p, t = (y−q)/s · exponential y = a·b^(x−p)+q
     hyperbola y = a/(x−p)+q · root y = a√(dir(x−p))+q · wave y = a·sin(2π(x−p)/T)+q
     half (side up/down/left/right, r) · circle r · ellipse rx, ry
     polygon pts = [[dx, dy], …] measured from (p ; q)
   ============================================================ */
const N = (v) => Math.round(v * 100) / 100;
const PAD = 7;                 // the drawing stays this far inside the frame
const TIP = 9, HALF = 4.2;     // the arrowhead of a curve
const DOT = 3.6;
const LET = { w: 9, h: 13 };   // the box of one axis letter (.fg-axlab, 11 px)

const SAY = {
  line: "a slanted straight line", hline: "a horizontal line", vline: "a vertical line", parabola: "a parabola", sideparabola: "a parabola on its side",
  cubic: "a cubic graph", sidecubic: "a cubic graph on its side", exponential: "an exponential graph", hyperbola: "a hyperbola", root: "a square root graph",
  wave: "a wave that goes on in both directions", half: "a half circle", circle: "a circle", ellipse: "an ellipse", polygon: "a closed shape with straight sides",
};

/* where maths units land on the paper */
export function relationFrame(spec) {
  const W = spec.w || 320, H = spec.h || 190, u = spec.unit || 20, ox = spec.ox || 0, oy = spec.oy || 0;
  return { W, H, u, X: (x) => W / 2 + (x + ox) * u, Y: (y) => H / 2 - (y + oy) * u, xOf: (px) => (px - W / 2) / u - ox, yOf: (py) => (H / 2 - py) / u - oy };
}

/* the shape as lists of points in units. stop = both ends are real ends, closed = no ends,
   neither = it runs on past the frame on both sides. ends = [stop at start, stop at end] */
function tracks(s, f) {
  const x0 = f.xOf(0) - 1, x1 = f.xOf(f.W) + 1, y0 = f.yOf(f.H) - 1, y1 = f.yOf(0) + 1, { p = 0, q = 0 } = s;
  const run = (lo, hi, at, n = 900) => Array.from({ length: n + 1 }, (_, i) => at(lo + ((hi - lo) * i) / n));
  const ofX = (fn, lo = x0, hi = x1) => run(lo, hi, (x) => [x, fn(x)]);
  const ofY = (fn) => run(y0, y1, (y) => [fn(y), y]);
  const cub = (t) => s.a * (t ** 3 + s.c * t);
  switch (s.kind) {
    case "line": return [{ pts: ofX((x) => s.m * (x - p) + q) }];
    case "hline": return [{ pts: ofX(() => q) }];
    case "vline": return [{ pts: ofY(() => p) }];
    case "parabola": return [{ pts: ofX((x) => s.a * (x - p) ** 2 + q) }];
    case "sideparabola": return [{ pts: ofY((y) => s.a * (y - q) ** 2 + p) }];
    case "cubic": return [{ pts: ofX((x) => cub((x - p) / s.s) + q) }];
    case "sidecubic": return [{ pts: ofY((y) => cub((y - q) / s.s) + p) }];
    case "exponential": return [{ pts: ofX((x) => s.a * s.b ** (x - p) + q) }];
    case "hyperbola": return [{ pts: ofX((x) => s.a / (x - p) + q, x0, p - 0.05) }, { pts: ofX((x) => s.a / (x - p) + q, p + 0.05, x1) }];
    // sampled in √x, so the steep start is smooth
    case "root": { const far = Math.sqrt(s.dir > 0 ? x1 - p : p - x0); return [{ pts: run(0, far, (t) => [p + s.dir * t * t, s.a * t + q]), ends: [true, false] }]; }
    case "wave": return [{ pts: ofX((x) => s.a * Math.sin((2 * Math.PI * (x - p)) / s.T) + q) }];
    case "half": { const from = { up: 0, left: 90, down: 180, right: 270 }[s.side]; return [{ pts: run(from, from + 180, (d) => [p + s.r * Math.cos((d * Math.PI) / 180), q + s.r * Math.sin((d * Math.PI) / 180)], 240), ends: [true, true] }]; }
    case "circle": case "ellipse": { const a = s.rx || s.r, b = s.ry || s.r; return [{ pts: run(0, 2 * Math.PI, (t) => [p + a * Math.cos(t), q + b * Math.sin(t)], 360), closed: true }]; }
    case "polygon": return [{ pts: [...s.pts, s.pts[0]].map(([x, y]) => [p + x, q + y]), closed: true }];
    default: throw new Error("relation-graph: unknown kind " + s.kind);
  }
}

/* cut one track off at the frame. Each piece knows how it ends: "dot", "arrow" or "" (closed) */
function clip(track, f) {
  const lo = PAD, hx = f.W - PAD, hy = f.H - PAD, pts = track.pts.map(([x, y]) => [f.X(x), f.Y(y)]);
  const inside = ([x, y]) => x >= lo && x <= hx && y >= lo && y <= hy;
  const cross = (a, b) => {      // a inside, b outside: the point on the edge
    let t = 1;
    for (const [i, l, h] of [[0, lo, hx], [1, lo, hy]]) { const d = b[i] - a[i]; if (b[i] > h) t = Math.min(t, (h - a[i]) / d); if (b[i] < l) t = Math.min(t, (l - a[i]) / d); }
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  const out = [], [stopA, stopB] = track.ends || [false, false];
  let cur = null;
  pts.forEach((p, i) => {
    const was = i > 0 && inside(pts[i - 1]);
    if (inside(p)) {
      if (!cur) cur = i === 0 ? { pts: [], start: stopA ? "dot" : "arrow" } : { pts: [cross(p, pts[i - 1])], start: "arrow" };
      cur.pts.push(p);
    } else if (was && cur) { cur.pts.push(cross(pts[i - 1], p)); out.push({ ...cur, end: "arrow" }); cur = null; }
  });
  if (cur) out.push({ ...cur, end: stopB ? "dot" : "arrow" });
  return track.closed ? out.map((c) => ({ ...c, start: "", end: "", closed: out.length === 1 })) : out;
}

/* an arrowhead whose tip is the last point, and the curve cut back to its middle */
function arrowAt(pts) {
  const tip = pts[pts.length - 1]; let i = pts.length - 2;
  while (i > 0 && Math.hypot(tip[0] - pts[i][0], tip[1] - pts[i][1]) < TIP) i--;
  const d = Math.hypot(tip[0] - pts[i][0], tip[1] - pts[i][1]) || 1, ux = (tip[0] - pts[i][0]) / d, uy = (tip[1] - pts[i][1]) / d;
  const bx = tip[0] - ux * TIP, by = tip[1] - uy * TIP;
  return { tip, corners: [tip, [bx - uy * HALF, by + ux * HALF], [bx + uy * HALF, by - ux * HALF]], keep: [...pts.slice(0, i + 1), [tip[0] - ux * TIP * 0.6, tip[1] - uy * TIP * 0.6]] };
}

export function computeRelation(spec) {
  const f = relationFrame(spec), x0 = f.X(0), y0 = f.Y(0), pieces = [], arrows = [], dots = [];
  for (const track of tracks(spec, f)) for (const c of clip(track, f)) {
    let pts = c.pts;
    if (c.end === "arrow") { const a = arrowAt(pts); arrows.push(a); pts = a.keep; }
    if (c.start === "arrow") { const a = arrowAt([...pts].reverse()); arrows.push(a); pts = a.keep.reverse(); }
    if (c.start === "dot") dots.push(pts[0]);
    if (c.end === "dot") dots.push(pts[pts.length - 1]);
    pieces.push({ pts, full: c.pts, closed: !!c.closed });
  }
  // an asymptote that is an axis needs no dashed line of its own
  const asym = [];
  if ((spec.kind === "exponential" || spec.kind === "hyperbola") && Math.abs(spec.q) > 1e-9) asym.push({ y: f.Y(spec.q) });
  if (spec.kind === "hyperbola" && Math.abs(spec.p) > 1e-9) asym.push({ x: f.X(spec.p) });
  // the letters: the first place where no curve, arrow, dot or asymptote runs
  const near = (cx, cy) => {
    const L = cx - LET.w / 2 - 2, R = cx + LET.w / 2 + 2, T = cy - LET.h / 2 - 1, B = cy + LET.h / 2 + 1, hit = ([x, y], m = 0) => x > L - m && x < R + m && y > T - m && y < B + m;
    const onSeg = (pts) => pts.some((p, i) => { if (hit(p, 1.5)) return true; const o = pts[i - 1]; if (!o) return false; const n = Math.ceil(Math.hypot(p[0] - o[0], p[1] - o[1]) / 3); for (let k = 1; k < n; k++) if (hit([o[0] + ((p[0] - o[0]) * k) / n, o[1] + ((p[1] - o[1]) * k) / n], 1.5)) return true; return false; });
    return pieces.some((c) => onSeg(c.pts)) || arrows.some((a) => a.corners.some((p) => hit(p, 1))) || dots.some((d) => hit(d, DOT))
      || asym.some((a) => (a.y != null ? a.y > T && a.y < B : a.x > L && a.x < R));
  };
  const letters = [
    ["x", [[f.W - 11, y0 + 13], [f.W - 11, y0 - 12]]],
    ["y", [[x0 - 11, 12], [x0 + 11, 12]]],
    ["O", [[x0 - 9, y0 + 11], [x0 + 9, y0 + 11], [x0 - 9, y0 - 10], [x0 + 9, y0 - 10]]],
  ].map(([text, places]) => { const k = places.findIndex(([x, y]) => !near(x, y)); return { text, x: places[Math.max(k, 0)][0], y: places[Math.max(k, 0)][1], clear: k >= 0 }; });
  return { ...f, x0, y0, pieces, arrows, dots, asym, letters };
}

/* where one line cuts what is drawn, in px, sorted. dir "v" or "h" */
export function drawnCuts(g, dir, px) {
  const k = dir === "v" ? 0 : 1, hits = [];
  for (const c of g.pieces) c.full.forEach((p, i) => { const o = c.full[i - 1]; if (o && (o[k] < px) !== (p[k] < px)) hits.push(o[1 - k] + ((p[1 - k] - o[1 - k]) * (px - o[k])) / (p[k] - o[k])); });
  return hits.sort((a, b) => a - b);
}
/* the most cuts that are drawn, and the best place to SHOW such a line (in units).
   A line that lies on top of the graph: max Infinity */
export function bestTest(spec, dir) {
  if (spec.kind === "vline" && dir === "v") return { max: Infinity, at: spec.p };
  if (spec.kind === "hline" && dir === "h") return { max: Infinity, at: spec.q };
  const g = computeRelation(spec), size = dir === "v" ? g.W : g.H, axis = dir === "v" ? g.x0 : g.y0, all = [];
  for (let px = 14.37; px < size - 14; px++) all.push({ px, hits: drawnCuts(g, dir, px) });
  const max = Math.max(...all.map((a) => a.hits.length)), // not through a corner, and not next to an asymptote: there the cuts are hard to count
    avoid = [...(spec.pts || []).map(([x, y]) => (dir === "v" ? g.X(spec.p + x) : g.Y(spec.q + y))), ...g.asym.map((a) => (dir === "v" ? a.x : a.y)).filter((v) => v != null)];
  // a wave: 5 cuts and more all say the same ("it goes on"), so take the clearest place
  const most = (a) => a.hits.length >= Math.min(max, 5);
  let best = null, start = 0;
  all.forEach((a, i) => {
    if (!most(a)) { start = i + 1; return; }
    let end = i; while (end + 1 < all.length && most(all[end + 1])) end++;
    const gap = Math.min(40, ...a.hits.slice(1).map((h, k) => h - a.hits[k])), far = (v, cap) => Math.min(cap, Math.abs(a.px - v));
    const letter = g.letters.some((l) => Math.abs((dir === "v" ? l.x : l.y) - a.px) < 9);
    const score = Math.min(i - start, end - i, 24) + 3 * gap + 2 * far(axis, 14) + Math.min(28, ...avoid.map((v) => 2 * far(v, 14))) - (letter ? 25 : 0) - Math.abs(a.px - size / 2) / size;
    if (!best || score > best.score) best = { score, px: a.px };
  });
  return { max, at: dir === "v" ? g.xOf(best.px) : g.yOf(best.px) };
}

export function renderRelation(spec) {
  const g = computeRelation(spec), { W, H, x0, y0 } = g, L = 6, R = W - 6, T = 6, B = H - 6;
  const line = (cls, xa, ya, xb, yb, more = "") => `<line class="${cls}" x1="${N(xa)}" y1="${N(ya)}" x2="${N(xb)}" y2="${N(yb)}"${more}/>`;
  const tri = (cls, pts, more = "") => `<path class="${cls}" d="M ${pts.map(([x, y]) => `${N(x)} ${N(y)}`).join(" L ")} Z"${more}/>`;
  let out = g.asym.map((a) => (a.y != null ? line("fg-asym", L, a.y, R, a.y) : line("fg-asym", a.x, T, a.x, B))).join("");
  out += line("fg-axis", L, y0, R, y0) + line("fg-axis", x0, T, x0, B);
  out += [[[R, y0], [R - 7, y0 - 3.5], [R - 7, y0 + 3.5]], [[L, y0], [L + 7, y0 - 3.5], [L + 7, y0 + 3.5]], [[x0, T], [x0 - 3.5, T + 7], [x0 + 3.5, T + 7]], [[x0, B], [x0 - 3.5, B - 7], [x0 + 3.5, B - 7]]].map((p) => tri("fg-arrow", p)).join("");
  out += g.pieces.map((c) => `<path class="fg-curve" d="M ${c.pts.map(([x, y]) => `${N(x)} ${N(y)}`).join(" L ")}${c.closed ? " Z" : ""}"/>`).join("");
  out += g.arrows.map((a) => tri("rg-tip", a.corners, ' style="fill:var(--accent)"')).join("");
  out += g.dots.map(([x, y]) => `<circle class="rg-end" cx="${N(x)}" cy="${N(y)}" r="${DOT}" style="fill:var(--accent)"/>`).join("");
  const t = spec.test || {}, thick = ' style="stroke-width:2;stroke-dasharray:7 5;opacity:1"';
  if (t.v != null) out += line("fg-vline rg-test", g.X(t.v), 2, g.X(t.v), H - 2, thick);
  if (t.h != null) out += line("fg-vline rg-test", 2, g.Y(t.h), W - 2, g.Y(t.h), thick);
  out += g.letters.map((l) => `<text class="fg-axlab" x="${N(l.x)}" y="${N(l.y)}" text-anchor="middle" dominant-baseline="middle">${l.text}</text>`).join("");
  const say = `A sketch of ${SAY[spec.kind]} on a set of axes.${t.v != null ? " A dashed vertical line is drawn on it." : ""}${t.h != null ? " A dashed horizontal line is drawn on it." : ""}`;
  // at most 200 px high, and a quarter of the screen: the step under it must stay readable
  return `<svg class="sg fg rg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${say}" preserveAspectRatio="xMidYMid meet" style="max-width:min(${N(W * 1.04)}px,42vh);margin:0 auto">${out}</svg>`;
}

/* Can this picture be misread? The dealer throws away every spec with an issue. */
export function verifyRelation(spec) {
  const g = computeRelation(spec), issues = [], bad = (m) => issues.push(m), want = spec.kind === "hyperbola" ? 2 : 1;
  if (g.x0 < 30 || g.x0 > g.W - 30 || g.y0 < 24 || g.y0 > g.H - 24) bad("an axis lies too close to the edge");
  if (g.pieces.length !== want) bad(`${g.pieces.length} pieces, want ${want}`);
  if (["circle", "ellipse", "polygon"].includes(spec.kind) && !g.pieces.every((c) => c.closed)) bad("a closed shape is cut off");
  if (g.dots.length !== ({ half: 2, root: 1 }[spec.kind] || 0)) bad("an end of the graph is cut off");
  g.letters.forEach((l) => { if (!l.clear) bad(`the letter ${l.text} has no clear place`); if (l.x < 6 || l.x > g.W - 6 || l.y < 8 || l.y > g.H - 8) bad(`the letter ${l.text} is cut off`); });
  const [O, xl, yl] = ["O", "x", "y"].map((t) => g.letters.find((l) => l.text === t));
  for (const [a, b] of [[O, xl], [O, yl], [xl, yl]]) if (Math.abs(a.x - b.x) < 12 && Math.abs(a.y - b.y) < 15) bad(`the letters ${a.text} and ${b.text} overlap`);
  // the end of a curve must not run into the arrow of an axis
  const tips = [[g.W - 6, g.y0], [6, g.y0], [g.x0, 6], [g.x0, g.H - 6]];
  g.arrows.forEach((a) => tips.forEach((t) => { if (Math.hypot(a.tip[0] - t[0], a.tip[1] - t[1]) < 15) bad("a curve ends on the arrow of an axis"); }));
  // a line or an end that lies on an axis cannot be told apart from it
  if (spec.kind === "hline" && Math.abs(spec.q) < 1.2) bad("the line lies too close to the x-axis");
  if (spec.kind === "vline" && Math.abs(spec.p) < 1.4) bad("the line lies too close to the y-axis");
  g.dots.forEach(([x, y]) => { if (Math.abs(x - g.x0) < 12 || Math.abs(y - g.y0) < 12) bad("an end dot lies on an axis"); });
  g.asym.forEach((a) => { if (a.y != null ? Math.abs(a.y - g.y0) < 16 : Math.abs(a.x - g.x0) < 16) bad("an asymptote lies too close to an axis"); });
  return { ok: issues.length === 0, issues };
}
