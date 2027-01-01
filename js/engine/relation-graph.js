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

   kind "lines" (round inv2, 27 Dec 2026) = one or more straight lines, or pieces of them, with
   names and marked points. See the second half of this file.
   kind "curves" (round inv3, 27 Dec 2026) = parabolas y = ax² and x = ay², whole or half, with
   the same names and points. See the third part of this file. Since round inv6 (29 Dec 2026) also ONE
   branch of y = a/x, so a root graph and a hyperbola stand in one sketch, with their point A.
   kind "hyperbolas" (round inv5, 29 Dec 2026) = one or more hyperbolas y = a/(x − p) + q with their
   dashed asymptotes, and the numbers on them. See the fourth part of this file.
   kind "exponentials" (round inv7, 29 Dec 2026) = exponential graphs and log graphs in one sketch, with
   y = x, names and points, since round inv8 with shifts and dashed asymptotes, and since round inv10 with dashed lines y = h. See the end of this file. (kind "exponential" above draws one graph, without names.)
   kind "sidecubics" (round inv11, 1 Jan 2027) = one cubic on its side, x = ±a(y − r₁)(y − r₂)(y − r₃), with the points A, B and C on the y-axis. The last part of this file.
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
function arrowAt(pts, HALF_W = HALF) {
  const tip = pts[pts.length - 1]; let i = pts.length - 2;
  while (i > 0 && Math.hypot(tip[0] - pts[i][0], tip[1] - pts[i][1]) < TIP) i--;
  const d = Math.hypot(tip[0] - pts[i][0], tip[1] - pts[i][1]) || 1, ux = (tip[0] - pts[i][0]) / d, uy = (tip[1] - pts[i][1]) / d;
  const bx = tip[0] - ux * TIP, by = tip[1] - uy * TIP;
  return { tip, corners: [tip, [bx - uy * HALF_W, by + ux * HALF_W], [bx + uy * HALF_W, by - ux * HALF_W]], keep: [...pts.slice(0, i + 1), [tip[0] - ux * TIP * 0.6, tip[1] - uy * TIP * 0.6]] };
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
  if (spec.kind === "lines") return renderLines(spec);
  if (spec.kind === "curves") return renderCurves(spec);
  if (spec.kind === "hyperbolas") return renderHyperbolas(spec);
  if (spec.kind === "exponentials") return renderExponentials(spec);
  if (spec.kind === "sidecubics") return renderSideCubic(spec);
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

/* ============================================================
   STRAIGHT LINES  (Grade 12, round inv2, 27 Dec 2026)
   ------------------------------------------------------------
   spec: { type: "relation", kind: "lines", ox, oy, w?, h?, unit?,
           grid?: true,                                   // faint blocks of 1 unit
           lines: [{ m, c, role, name?, from?, to? }],    // y = mx + c
             role "f" (thick, the accent colour), "mirror" (dashed) or "pick" (a line to choose)
             from / to = the piece from x = from to x = to; without them the line runs on (arrows)
           dots: [{ x, y, open?, text? }],                // open = not included
           say }                                          // the words for a screen reader
   Every text looks for its own place: clear of every line, axis, dot and other text, and the
   name of a line stands closer to that line than to any other one. No place = verifyLines() fails.
   ============================================================ */
const TXT = { dot: 12.5, name: 14.5, mirror: 12.5 };      // font sizes: still readable at 360 px
const textBox = (t, size) => ({ w: t.length * size * 0.62 + 2, h: size * 0.92 });
/* how far a segment stays from a box (0 = it touches it). Exact: they are closest at an end of
   the segment or at a corner of the box */
function boxGap([a, b], x, y, { w, h }) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dd = dx * dx + dy * dy, hw = w / 2, hh = h / 2; let best = Infinity, up = 0, down = 0;
  for (const p of [a, b]) best = Math.min(best, Math.hypot(Math.max(0, Math.abs(p[0] - x) - hw), Math.max(0, Math.abs(p[1] - y) - hh)));
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const cx = x + sx * hw, cy = y + sy * hh, t = dd ? Math.max(0, Math.min(1, ((cx - a[0]) * dx + (cy - a[1]) * dy) / dd)) : 0;
    best = Math.min(best, Math.hypot(cx - a[0] - t * dx, cy - a[1] - t * dy));
    if (dx * (cy - a[1]) - dy * (cx - a[0]) > 0) up++; else down++;
  }
  // corners on both sides of the line, and the two really overlap: the segment runs through the box
  const meet = Math.min(a[0], b[0]) <= x + hw && Math.max(a[0], b[0]) >= x - hw && Math.min(a[1], b[1]) <= y + hh && Math.max(a[1], b[1]) >= y - hh;
  return dd && up && down && meet ? 0 : best;
}
const boxesGap = (p, q) => Math.max(Math.abs(p.x - q.x) - (p.w + q.w) / 2, Math.abs(p.y - q.y) - (p.h + q.h) / 2);

export function computeLines(spec, bare = false) {     // bare = without the texts (quick)
  const f = relationFrame(spec), x0 = f.X(0), y0 = f.Y(0), dots = (spec.dots || []).map((d) => ({ ...d, px: f.X(d.x), py: f.Y(d.y) }));
  const lines = spec.lines.map((l) => {
    const at = (x) => [x, l.m * x + l.c], piece = l.from != null, lo = piece ? l.from : f.xOf(0) - 1, hi = piece ? l.to : f.xOf(f.W) + 1;
    const pts = Array.from({ length: 201 }, (_, i) => at(lo + ((hi - lo) * i) / 200)), c = clip({ pts, ends: [piece, piece] }, f)[0];
    if (!c) return { ...l, lost: true, seg: [[0, 0], [0, 0]], tips: [] };
    const a = c.pts[0], b = c.pts[c.pts.length - 1], tips = [];
    if (l.role !== "mirror" && c.start === "arrow") tips.push(arrowAt([b, a]).corners);
    if (l.role !== "mirror" && c.end === "arrow") tips.push(arrowAt([a, b]).corners);
    return { ...l, seg: [a, b], tips, whole: !piece || (c.start === "dot" && c.end === "dot") };
  });
  if (bare) return { ...f, x0, y0, lines, dots, texts: [] };
  const { texts, put, putDots, putLetters } = placer(f, lines, dots);
  putDots(); putLetters();
  for (const l of lines) if (l.name) {
    const [a, b] = l.seg, d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, size = l.role === "mirror" ? TXT.mirror : TXT.name, { w, h } = textBox(l.name, size), P = [];
    const half = Math.abs(uy) * (w / 2) + Math.abs(ux) * (h / 2);      // the box measured straight away from the line
    for (let t = 6; t < d - 6; t += 5) for (const s of [1, -1]) for (const r of [4, 6, 8]) P.push([a[0] + ux * t - s * uy * (half + r), a[1] + uy * t + s * ux * (half + r)]);
    put(l.name, l.role === "mirror" ? "rg-mirror-name" : `rg-name rg-name-${l.role}`, size, P, 4, l, (x, y) => Math.hypot(x - x0, y - y0) / 14);     // rather far from the middle
  }
  return { ...f, x0, y0, lines, dots, texts };
}

/* finds a place for every text. lines = [{ seg }], or [{ segs }] for a curve: a list of short pieces */
function lineGap(l, x, y, box) {
  if (!l.segs) return boxGap(l.seg, x, y, box);
  let best = Infinity; const reach = Math.hypot(box.w, box.h) / 2;
  // a piece that is far away cannot be the nearest one: skip the exact sum
  for (const s of l.segs) if (Math.hypot(s[0][0] - x, s[0][1] - y) - Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]) - reach < best) best = Math.min(best, boxGap(s, x, y, box));
  return best;
}
function placer(f, lines, dots) {
  const x0 = f.X(0), y0 = f.Y(0), axes = [[[6, y0], [f.W - 6, y0]], [[x0, 6], [x0, f.H - 6]]], texts = [];
  const free = (x, y, box, skip, need) => {      // stops as soon as the place is too tight
    if (x - box.w / 2 < 3 || x + box.w / 2 > f.W - 3 || y - box.h / 2 < 3 || y + box.h / 2 > f.H - 3) return -1;
    let gap = Infinity;
    for (const s of axes) gap = Math.min(gap, boxGap(s, x, y, box));
    for (const l of lines) { if (gap < need) return gap; if (l !== skip) gap = Math.min(gap, lineGap(l, x, y, box)); }
    for (const d of dots) gap = Math.min(gap, boxGap([[d.px, d.py], [d.px, d.py]], x, y, box) - DOT - 1);
    for (const t of texts) gap = Math.min(gap, boxesGap(t, { x, y, ...box }));
    return gap;
  };
  const put = (text, cls, size, places, need, skip, rate = () => 0) => {
    const box = textBox(text, size); let best = null;
    for (const [x, y] of places) {
      const gap = free(x, y, box, skip, need); if (gap < need) continue;
      const own = skip ? lineGap(skip, x, y, box) : 0; if (skip && (own < 2.5 || gap < own + 3)) continue;   // closest to its own line
      const score = Math.min(gap, 14) + rate(x, y); if (!best || score > best.score) best = { x, y, score };
    }
    texts.push({ text, cls, size, ...box, x: best ? best.x : -99, y: best ? best.y : -99, clear: !!best });
  };
  // the numbers and points first (they must stand at their dot), then the axis letters, then the names
  const putDots = () => { for (const d of dots) if (d.text) {
    const { w, h } = textBox(d.text, TXT.dot), P = [];
    for (const r of [7, 10, 14]) for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]]) P.push([d.px + sx * (w / 2 + (sy ? r * 0.6 : r)), d.py + sy * (h / 2 + (sx ? r * 0.6 : r))]);
    put(d.text, "rg-num", TXT.dot, P, 1.5, null, (x, y) => -0.9 * Math.hypot(Math.max(0, Math.abs(x - d.px) - w / 2), Math.max(0, Math.abs(y - d.py) - h / 2)));
  } };
  const putLetters = (more = [], rateO) => {      // more = extra places for the O, rateO = which of them is best
    put("x", "fg-axlab", 11, [[f.W - 10, y0 + 12], [f.W - 10, y0 - 11], [f.W - 24, y0 + 12], [f.W - 24, y0 - 11]], 1);
    put("y", "fg-axlab", 11, [[x0 - 11, 12], [x0 + 11, 12], [x0 - 11, 26], [x0 + 11, 26]], 1);
    put("O", "fg-axlab", 11, [6, 9, 13].flatMap((r) => [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => [x0 + sx * (r + 3), y0 + sy * (r + 4)])).concat(more), 1, null, rateO);
  };
  return { texts, put, putDots, putLetters };
}

const ROLE = { f: "stroke:var(--accent);stroke-width:3", pick: "stroke:var(--g-ink);stroke-width:1.8", mirror: "stroke:var(--g-read);stroke-width:1.6;stroke-dasharray:6 5" };
const NAME_FILL = { f: "var(--accent)", pick: "var(--g-ink)", mirror: "var(--g-read)" };
const svgLine = (cls, xa, ya, xb, yb, more = "") => `<line class="${cls}" x1="${N(xa)}" y1="${N(ya)}" x2="${N(xb)}" y2="${N(yb)}"${more}/>`;
const svgTri = (cls, pts, more = "") => `<path class="${cls}" d="M ${pts.map(([x, y]) => `${N(x)} ${N(y)}`).join(" L ")} Z"${more}/>`;
/* blocks and axes, then body, then the dots and the texts */
function sheet(spec, g, body) {
  const { W, H, x0, y0, u } = g, L = 6, R = W - 6, T = 6, B = H - 6;
  let out = "";
  if (spec.grid) {
    for (let k = Math.ceil((L - x0) / u); x0 + k * u <= R; k++) if (k) out += svgLine("fg-grid", x0 + k * u, T, x0 + k * u, B, ' style="stroke-width:1"');
    for (let k = Math.ceil((T - y0) / u); y0 + k * u <= B; k++) if (k) out += svgLine("fg-grid", L, y0 + k * u, R, y0 + k * u, ' style="stroke-width:1"');
  }
  out += svgLine("fg-axis", L, y0, R, y0) + svgLine("fg-axis", x0, T, x0, B);
  out += [[[R, y0], [R - 7, y0 - 3.5], [R - 7, y0 + 3.5]], [[L, y0], [L + 7, y0 - 3.5], [L + 7, y0 + 3.5]], [[x0, T], [x0 - 3.5, T + 7], [x0 + 3.5, T + 7]], [[x0, B], [x0 - 3.5, B - 7], [x0 + 3.5, B - 7]]].map((p) => svgTri("fg-arrow", p)).join("");
  out += body;
  const ink = (d) => (d.role ? NAME_FILL[d.role] : "var(--accent)");      // role (inv7): the dot has the colour of its own curve
  out += g.dots.map((d) => `<circle class="rg-dot${d.open ? " open" : ""}" cx="${N(d.px)}" cy="${N(d.py)}" r="${DOT + 0.6}" style="fill:${d.open ? "var(--bg)" : ink(d)};stroke:${ink(d)};stroke-width:2"/>`).join("");
  const halo = "paint-order:stroke;stroke:var(--bg);stroke-width:3.5px;stroke-linejoin:round";
  out += g.texts.map((t) => `<text class="${t.cls}" x="${N(t.x)}" y="${N(t.y)}" text-anchor="middle" dominant-baseline="middle"${t.cls === "fg-axlab" ? "" : ` style="font-size:${t.size}px;font-weight:700;${halo};fill:${/^rg-(mirror|test)-name$/.test(t.cls) ? NAME_FILL.mirror : /name-pick|asy-num/.test(t.cls) ? NAME_FILL.pick : NAME_FILL.f}"`}>${t.text}</text>`).join("");
  return `<svg class="sg fg rg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${spec.say}" preserveAspectRatio="xMidYMid meet" style="max-width:min(${N(W * 1.04)}px,42vh);margin:0 auto">${out}</svg>`;
}
/* the lines to choose from first, so that f lies on top */
const drawn = (lines, d) => [...lines].sort((a, b) => (a.role === "f") - (b.role === "f")).map((l) => `<path class="rg-line rg-${l.role}" d="M ${d(l).map(([x, y]) => `${N(x)} ${N(y)}`).join(" L ")}" style="fill:none;${ROLE[l.role]}"/>`
  + l.tips.map((c) => svgTri("rg-tip", c, ` style="fill:${NAME_FILL[l.role]}"`)).join("")).join("");
export function renderLines(spec) {
  const g = computeLines(spec);
  return sheet(spec, g, drawn(g.lines, (l) => l.seg));
}

/* The dealer throws away every spec with an issue. */
export function verifyLines(spec) {
  const g = computeLines(spec, true), issues = [];
  g.lines.forEach((l) => { if (l.lost || !l.whole) issues.push("a line is not whole inside the frame"); });
  g.dots.forEach((d) => { if (d.px < 8 || d.px > g.W - 8 || d.py < 8 || d.py > g.H - 8) issues.push("a dot lies outside the frame"); });
  // two arrowheads on top of each other, or on the arrow of an axis: then the lines run together there
  const tips = g.lines.flatMap((l) => l.tips.map((c) => c[0])), ends = [[g.W - 6, g.y0], [6, g.y0], [g.x0, 6], [g.x0, g.H - 6]];
  if (tips.some((a, i) => [...tips.slice(i + 1), ...ends].some((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 13))) issues.push("two arrows overlap");
  // the texts take the most work, so they come last
  if (!issues.length) computeLines(spec).texts.forEach((t) => { if (!t.clear) issues.push(`no clear place for "${t.text}"`); });
  if (g.x0 < 20 || g.x0 > g.W - 20 || g.y0 < 16 || g.y0 > g.H - 16) issues.push("an axis lies too close to the edge");
  return { ok: issues.length === 0, issues };
}

/* ============================================================
   PARABOLAS y = ax² AND x = ay², WHOLE OR HALF  (Grade 12, round inv3, 27 Dec 2026)
   ------------------------------------------------------------
   spec: { type: "relation", kind: "curves", ox, oy, w?, h?, unit?, grid?, dots?, say,   // as for "lines"
           mirror?: true,                            // the dashed line y = x, with its name
           curves: [{ of, a, side, p?, q?, role, name? }],
             of "x": y = a(x − p)² + q · of "y": x = a(y − q)² + p
             side 1 / −1 = only the half with x ≥ p / x ≤ p (of "y": y ≥ q / y ≤ q) · 0 = the whole curve
             of "xy" (round inv6): the ONE branch of y = a/x with x > 0 (side 1) or x < 0 (side −1)
             role "f" or "pick"
           near?: 9,                                 // px: a branch stops this far from the axes
           dots: [{ …, meet?: true }]                // meet = this point lies on every curve (checked)
           test?: { h: y } }                         // a dashed horizontal test line
   A root graph y = ±√(kx) is the half curve { of: "y", a: 1/k, side: ±1 }: x = y²/k is the same thing.
   ONE scale for both directions, so f and f⁻¹ are true mirror images. A half curve stops in a dot at
   its turning point, and has an arrow at the other end. verifyCurves(spec, "B") also checks, on the
   drawing, that curve B is f reflected in y = x.
   ============================================================ */
/* one branch of y = a/x. Both arms end, with an arrow, `near` px from their axis */
function branchOf(c, f, near) {
  const n = 500, lo = near / f.u, hi = (f.u * Math.abs(c.a)) / near, pts = Array.from({ length: n + 1 }, (_, i) => { const t = c.side * lo * (hi / lo) ** (i / n); return [t, c.a / t]; });
  const got = clip({ pts }, f), one = got[0];
  if (!one || one.pts.length < 3) return { ...c, lost: true, pts: [[0, 0], [0, 0]], full: [], segs: [[[0, 0], [0, 0]]], tips: [], pieces: 0 };
  const thin = [one.pts[0]]; for (const pt of one.pts) { const l = thin[thin.length - 1]; if (Math.hypot(pt[0] - l[0], pt[1] - l[1]) > 1.5) thin.push(pt); }
  thin[thin.length - 1] = one.pts[one.pts.length - 1];
  const end = arrowAt(thin), start = arrowAt([...end.keep].reverse());
  return { ...c, pts: start.keep.reverse(), full: thin, segs: thin.slice(1).map((b, i) => [thin[i], b]), tips: [end.corners, start.corners], pieces: got.length };
}
export function computeCurves(spec, bare = false) {
  const f = relationFrame(spec), x0 = f.X(0), y0 = f.Y(0), ends = [];
  const curves = spec.curves.map((c) => {
    if (c.of === "xy") return branchOf(c, f, spec.near || 9);
    const { p = 0, q = 0, side = 0 } = c, up = c.of === "x", mid = up ? p : q, far = 40 / Math.sqrt(Math.abs(c.a)), n = 1600;
    const from = side ? 0 : -far, to = side < 0 ? -far : far, pts = Array.from({ length: n + 1 }, (_, i) => { const t = from + ((to - from) * i) / n; return up ? [mid + t, c.a * t * t + q] : [c.a * t * t + p, mid + t]; });
    const got = clip({ pts, ends: [!!side, false] }, f), one = got[0];
    if (!one) return { ...c, lost: true, pts: [[0, 0], [0, 0]], full: [], segs: [[[0, 0], [0, 0]]], tips: [], pieces: 0 };
    const full = one.pts, tips = []; let line = full;
    if (one.end === "arrow") { const a = arrowAt(line); tips.push(a.corners); line = a.keep; }
    if (one.start === "arrow") { const a = arrowAt([...line].reverse()); tips.push(a.corners); line = a.keep.reverse(); }
    // a few px between two points is enough, for the drawing and for the texts
    const thin = [full[0]]; for (const pt of full) { const l = thin[thin.length - 1]; if (Math.hypot(pt[0] - l[0], pt[1] - l[1]) > 3) thin.push(pt); } thin.push(full[full.length - 1]);
    if (side) ends.push({ x: p, y: q, px: f.X(p), py: f.Y(q) });
    return { ...c, pts: line, full, segs: thin.slice(1).map((b, i) => [thin[i], b]), tips, pieces: got.length };
  });
  const lines = [...curves];
  if (spec.mirror) { const m = clip({ pts: Array.from({ length: 401 }, (_, i) => [i / 5 - 40, i / 5 - 40]) }, f)[0].pts, seg = [m[0], m[m.length - 1]]; lines.push({ role: "mirror", name: "y = x", pts: seg, full: seg, segs: [seg], tips: [], pieces: 1 }); }
  // all the halves start in one point: one dot is enough
  const dots = [...ends.filter((e, i) => ends.findIndex((d) => d.x === e.x && d.y === e.y) === i), ...(spec.dots || []).map((d) => ({ ...d, px: f.X(d.x), py: f.Y(d.y) }))];
  if (bare) return { ...f, x0, y0, lines, dots, texts: [] };
  // with a branch in the sketch, the texts also stay away from the arrowheads: they are wider than the line
  const heads = curves.some((c) => c.of === "xy") ? curves.flatMap((c) => c.tips.flatMap(([p, q, r]) => [[p, q], [q, r], [r, p]].map((seg) => ({ role: "tip", seg })))) : [];
  const { texts, put, putDots, putLetters } = placer(f, [...lines, ...heads], dots);
  // four halves and y = x all meet at O: then the letter stands a little further down (or up) the y-axis, or along the x-axis
  putDots(); putLetters([18, 22, 26].flatMap((r) => [-1, 1].flatMap((i) => [-1, 1].flatMap((j) => [[x0 + 8 * i, y0 + r * j], [x0 + r * i, y0 + 9 * j]]))));
  for (const l of lines) if (l.name) {
    const size = l.role === "mirror" ? TXT.mirror : TXT.name, { w, h } = textBox(l.name, size), P = [];
    for (const [a, b] of l.segs) {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, half = Math.abs(uy) * (w / 2) + Math.abs(ux) * (h / 2);
      for (let t = 0; t < d; t += 5) for (const s of [1, -1]) for (const r of [4, 6, 8]) P.push([a[0] + ux * t - s * uy * (half + r), a[1] + uy * t + s * ux * (half + r)]);
    }
    put(l.name, l.role === "mirror" ? "rg-mirror-name" : `rg-name rg-name-${l.role}`, size, P, 4, l, (x, y) => Math.hypot(x - x0, y - y0) / 14);
  }
  return { ...f, x0, y0, lines, dots, texts };
}
export function renderCurves(spec) {
  const g = computeCurves(spec), t = spec.test || {};
  return sheet(spec, g, drawn(g.lines, (l) => l.pts) + (t.h != null ? svgLine("fg-vline rg-test", 2, g.Y(t.h), g.W - 2, g.Y(t.h), ' style="stroke-width:2;stroke-dasharray:7 5;opacity:1"') : ""));
}
export function verifyCurves(spec, inverse = null) {
  const g = computeCurves(spec, true), issues = [], bad = (m) => issues.push(m);
  g.lines.forEach((l) => { if (l.lost || l.pieces !== 1) bad("a curve is not one whole piece inside the frame"); else if (l.role !== "mirror" && (l.tips.length !== (l.side && l.of !== "xy" ? 1 : 2) || l.segs.length < 20)) bad("a curve is too short, or an end is missing"); });
  g.dots.forEach((d) => { if (d.px < 8 || d.px > g.W - 8 || d.py < 8 || d.py > g.H - 8) bad("a dot lies outside the frame"); });
  for (const b of g.lines) if (b.of === "xy" && !b.lost) {      // the bend lies well inside the frame, with an arm on both sides of it, and no part of it touches an axis
    const r = Math.sqrt(Math.abs(b.a)), bend = [g.X(b.side * r), g.Y(b.side * Math.sign(b.a) * r)], arm = (p) => Math.hypot(p[0] - bend[0], p[1] - bend[1]);
    if (bend[0] < 12 || bend[0] > g.W - 12 || bend[1] < 12 || bend[1] > g.H - 12 || arm(b.full[0]) < 18 || arm(b.full[b.full.length - 1]) < 18) bad("a branch is too short to recognise");
    if (![...b.full, ...b.tips.flat()].every(([x, y]) => (x - g.x0) * b.side > 3 && (g.y0 - y) * b.side * Math.sign(b.a) > 3)) bad("a branch touches an axis, or stands in the wrong corner");
  }
  for (const d of g.dots) if (d.meet && g.lines.some((l) => l.role !== "mirror" && Math.min(...l.segs.map((s) => boxGap(s, d.px, d.py, { w: 0, h: 0 }))) > 0.8)) bad("the meeting point does not lie on every curve");
  if (g.x0 < 20 || g.x0 > g.W - 20 || g.y0 < 16 || g.y0 > g.H - 16) bad("an axis lies too close to the edge");
  // two arrowheads on top of each other, or on the arrow of an axis
  const tips = g.lines.flatMap((l) => l.tips.map((c) => c[0])), ends = [[g.W - 6, g.y0], [6, g.y0], [g.x0, 6], [g.x0, g.H - 6]];
  if (tips.some((a, i) => [...tips.slice(i + 1), ...ends].some((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 13))) bad("two arrows overlap");
  if (inverse && !issues.length) {      // every drawn point of f, swapped, lies on the drawn inverse
    const f = g.lines.find((l) => l.role === "f"), v = g.lines.find((l) => l.name === inverse); let seen = 0, off = 0;
    for (const [px, py] of f.full) { const x = g.X(g.yOf(py)), y = g.Y(g.xOf(px)); if (x < PAD || x > g.W - PAD || y < PAD || y > g.H - PAD) continue; seen++; off = Math.max(off, Math.min(...v.segs.map((s) => boxGap(s, x, y, { w: 0, h: 0 })))); }
    if (seen < 10 || off > 1) bad(`${inverse} is not the mirror image of f (${off.toFixed(1)} px off)`);
  }
  if (!issues.length) computeCurves(spec).texts.forEach((t) => { if (!t.clear) bad(`no clear place for "${t.text}"`); });
  return { ok: issues.length === 0, issues };
}

/* ============================================================
   HYPERBOLAS y = a/(x − p) + q WITH THEIR ASYMPTOTES  (Grade 12, round inv5, 29 Dec 2026)
   ------------------------------------------------------------
   spec: { type: "relation", kind: "hyperbolas", ox, oy, w?, h?, unit?, grid?, say,      // as for "curves"
           mirror?: true,                       // the dashed line y = x, with its name
           near?: 7,                            // px: an arm stops this far from its asymptote
           curves: [{ a, p, q, role, name?, numbers? }] }
             role "f" or "pick" · numbers: true = p on the x-axis and q on the y-axis, at the dashed lines
             (only where the question GIVES the asymptotes)
   Each curve is TWO branches, two separate paths, and never one path over the asymptote. An asymptote is a thin
   grey line with short dashes; y = x has long dashes and its own colour. An asymptote that is an axis
   (p = 0 or q = 0) gets no line of its own. ONE scale for both directions.
   ============================================================ */
const ASY = ' style="stroke-width:1.5;stroke-dasharray:3 3;opacity:.95"';
export function computeHyperbolas(spec, bare = false) {
  const f = relationFrame(spec), x0 = f.X(0), y0 = f.Y(0), n = 500, near = spec.near || 7, asym = [];
  const branches = spec.curves.flatMap((c) => [1, -1].map((s) => {
    // x − p runs in equal steps of its logarithm, so both arms are smooth. An arm ends, with its arrow, where it is
    // `near` px from its asymptote: closer than that, the arrow would touch the dashed line
    const lo = near / f.u, hi = (f.u * Math.abs(c.a)) / near, pts = Array.from({ length: n + 1 }, (_, i) => { const t = lo * (hi / lo) ** (i / n); return [c.p + s * t, c.q + (s * c.a) / t]; });
    const got = clip({ pts }, f), one = got[0];
    if (!one) return { ...c, s, lost: true, pts: [[0, 0], [0, 0]], full: [], segs: [[[0, 0], [0, 0]]], tips: [], pieces: 0, long: 0 };
    const thin = [one.pts[0]]; for (const pt of one.pts) { const l = thin[thin.length - 1]; if (Math.hypot(pt[0] - l[0], pt[1] - l[1]) > 1.5) thin.push(pt); }
    thin[thin.length - 1] = one.pts[one.pts.length - 1];
    const end = arrowAt(thin), start = arrowAt([...end.keep].reverse()), segs = thin.slice(1).map((b, i) => [thin[i], b]);
    return { ...c, s, pts: start.keep.reverse(), full: thin, segs, tips: [end.corners, start.corners], pieces: got.length, long: segs.reduce((d, [a, b]) => d + Math.hypot(b[0] - a[0], b[1] - a[1]), 0) };
  }));
  for (const c of spec.curves) {
    if (c.p) asym.push({ role: "asym", x: f.X(c.p), seg: [[f.X(c.p), 6], [f.X(c.p), f.H - 6]] });
    if (c.q) asym.push({ role: "asym", y: f.Y(c.q), seg: [[6, f.Y(c.q)], [f.W - 6, f.Y(c.q)]] });
  }
  const lines = [...branches];
  if (spec.mirror) { const m = clip({ pts: Array.from({ length: 401 }, (_, i) => [i / 5 - 40, i / 5 - 40]) }, f)[0].pts, seg = [m[0], m[m.length - 1]]; lines.push({ role: "mirror", name: "y = x", pts: seg, full: seg, segs: [seg], tips: [] }); }
  if (bare) return { ...f, x0, y0, branches, lines, asym, dots: [], texts: [] };
  const { texts, put, putLetters } = placer(f, [...lines, ...asym, ...branches.flatMap((b) => b.tips.flatMap(([p, q, r]) => [[p, q], [q, r], [r, p]].map((seg) => ({ role: "tip", seg }))))], []);      // the arrowheads too: they are wider than the line
  // the numbers first: right at the place where the dashed line cuts the axis
  for (const c of spec.curves) if (c.numbers) for (const [v, px, py] of [[c.p, f.X(c.p), y0], [c.q, x0, f.Y(c.q)]]) if (v) {
    const t = String(v).replace("-", "−"), { w, h } = textBox(t, TXT.dot), P = [];
    for (const rx of [2, 4, 7]) for (const ry of [3, 5, 8, 12]) for (const sx of [1, -1]) for (const sy of [1, -1]) P.push([px + sx * (w / 2 + rx), py + sy * (h / 2 + ry)]);
    put(t, "rg-asy-num", TXT.dot, P, 1.5, null, (x, y) => -1.2 * Math.hypot(x - px, y - py) + ((x - px) * (px - x0) + (y - py) * (py - y0) > 0 ? 12 : 0) - (texts.some((o) => Math.abs(o.y - y) < 9 && Math.abs(o.x - x) < 34) ? 20 : 0));      // rather on the far side of its dashed line: between the axes and the dashed lines the two numbers would stand side by side
  }
  putLetters([18, 22, 26].flatMap((r) => [-1, 1].flatMap((i) => [-1, 1].flatMap((j) => [[x0 + 8 * i, y0 + r * j], [x0 + r * i, y0 + 9 * j]]))), (x, y) => -1.2 * Math.hypot(x - x0, y - y0));      // the O close to the origin
  const nameAt = (l, last) => {
    const size = l.role === "mirror" ? TXT.mirror : TXT.name, { w, h } = textBox(l.name, size), P = [];
    for (const [a, b] of l.segs) {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, half = Math.abs(uy) * (w / 2) + Math.abs(ux) * (h / 2);
      for (let t = 0; t < d; t += 5) for (const s of [1, -1]) for (const r of [4, 6, 8]) P.push([a[0] + ux * t - s * uy * (half + r), a[1] + uy * t + s * ux * (half + r)]);
    }
    put(l.name, l.role === "mirror" ? "rg-mirror-name" : `rg-name rg-name-${l.role}`, size, P, 4, l, (x, y) => Math.hypot(x - x0, y - y0) / 14);
    if (!last && !texts[texts.length - 1].clear) { texts.pop(); return false; }
    return true;
  };
  // the name stands at the longer branch; if there is no room, at the other one
  for (const c of spec.curves) if (c.name) { const [one, two] = branches.filter((b) => b.p === c.p && b.q === c.q && b.a === c.a).sort((a, b) => b.long - a.long); nameAt(one, false) || nameAt(two, true); }
  for (const l of lines) if (l.role === "mirror") nameAt(l, true);
  return { ...f, x0, y0, branches, lines, asym, dots: [], texts };
}
export function renderHyperbolas(spec) {
  const g = computeHyperbolas(spec);
  return sheet(spec, g, g.asym.map((a) => svgLine("fg-asym rg-asy", ...a.seg[0], ...a.seg[1], ASY)).join("") + drawn(g.lines, (l) => l.pts));
}
/* inverse = the name of the curve that must be the mirror image of f */
export function verifyHyperbolas(spec, inverse = null) {
  const g = computeHyperbolas(spec, true), issues = [], bad = (m) => issues.push(m), cut = (px, py, m) => px < m || px > g.W - m || py < m || py > g.H - m;
  for (const b of g.branches) {
    if (b.lost || b.pieces !== 1) { bad("a branch is not one whole piece inside the frame"); continue; }
    // the bend lies well inside the frame, with an arm on both sides of it
    const r = Math.sqrt(Math.abs(b.a)), bend = [g.X(b.p + b.s * r), g.Y(b.q + b.s * Math.sign(b.a) * r)], arm = (p) => Math.hypot(p[0] - bend[0], p[1] - bend[1]);
    if (cut(...bend, 12) || arm(b.full[0]) < 18 || arm(b.full[b.full.length - 1]) < 18) bad("a branch is too short to recognise");
    const ax = g.X(b.p), ay = g.Y(b.q), side = (m) => ([x, y]) => (x - ax) * b.s > m && (ay - y) * b.s * Math.sign(b.a) > m;
    if (!b.full.every(side(4)) || !b.tips.flat().every(side(1.2))) bad("a branch touches its asymptote, or stands in the wrong corner");
  }
  g.asym.forEach((a) => {
    const d = a.x != null ? Math.abs(a.x - g.x0) : Math.abs(a.y - g.y0), e = a.x != null ? Math.min(a.x, g.W - a.x) : Math.min(a.y, g.H - a.y);
    if (d < 13) bad("an asymptote lies too close to an axis"); if (e < 16) bad("an asymptote lies too close to the edge");
  });
  if (g.x0 < 20 || g.x0 > g.W - 20 || g.y0 < 16 || g.y0 > g.H - 16) bad("an axis lies too close to the edge");
  const tips = g.lines.flatMap((l) => l.tips.map((c) => c[0])), ends = [[g.W - 6, g.y0], [6, g.y0], [g.x0, 6], [g.x0, g.H - 6]];
  if (tips.some((a, i) => [...tips.slice(i + 1), ...ends].some((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 13))) bad("two arrows overlap");
  if (inverse && !issues.length) {      // every drawn point of f, swapped, lies on the drawn inverse
    const v = g.branches.filter((b) => b.name === inverse); let seen = 0, off = 0;
    for (const b of g.branches) if (b.role === "f") for (const [px, py] of b.full) { const x = g.X(g.yOf(py)), y = g.Y(g.xOf(px)); if (x < PAD || x > g.W - PAD || y < PAD || y > g.H - PAD) continue; seen++; off = Math.max(off, Math.min(...v.flatMap((l) => l.segs).map((s) => boxGap(s, x, y, { w: 0, h: 0 })))); }
    if (seen < 20 || off > 1) bad(`${inverse} is not the mirror image of f (${off.toFixed(1)} px off)`);
  }
  if (!issues.length) computeHyperbolas(spec).texts.forEach((t) => { if (!t.clear) bad(`no clear place for "${t.text}"`); });
  return { ok: issues.length === 0, issues };
}

/* ============================================================
   EXPONENTIAL GRAPHS AND LOG GRAPHS TOGETHER  (Grade 12, round inv7, 29 Dec 2026)
   ------------------------------------------------------------
   spec: { type: "relation", kind: "exponentials", ox, oy, w?, h?, unit?, grid?, say,      // as for "curves"
           mirror?: true,                       // the dashed line y = x, with its name
           near?: 4.5,                          // px: the flat end stops, with its arrow, this far from the asymptote
           curves: [{ of, b, s, k?, p?, q?, role, name? }],
             of "x": y = k·b^(s(x − p)) + q, an exponential graph · of "y": x = k·b^(s(y − q)) + p, a log graph
             p moves a curve to the right and q moves it up, for both kinds (as in "curves"). So f with p and q has
             the inverse { of: "y", …, p: q, q: p }. A number in front needs nothing new: a·b^x = b^(x + n), with bⁿ = a
             b > 1 always. s = 1, or −1 for a base between 0 and 1: (1/b)^x = b^(−x)
             k = 1, or −1 for the mirror image on the other side of the asymptote
             so { of: "x", b, s } and { of: "y", b, s } are f and f⁻¹
             role "f" or "pick"
           dots: [{ x, y, text?, role?, on? }],       // on = the name of the curve that it must lie on (checked)
           test?: [{ h, text? }],                     // round inv10: one or two dashed horizontal lines y = h with their names. Long
                                                      // dashes in their own colour, so nobody takes them for an asymptote
           show?: { curve, from?, to?, openFrom?, openTo? } }   // round inv10: that part of the curve (name `curve`, or the first one) drawn
                                                      // thick, and the same x-values on the x-axis, with a dot at each end (open = not
                                                      // included). No from / to = it goes on. Only for a card or a worked solution: on a
                                                      // question it gives the answer away
   The asymptote (y = q of an "x" curve, x = p of a "y" curve) is a thin dashed line, as in "hyperbolas" (round inv8).
   When it is an axis, it has no line of its own. ONE scale for both directions.
   ============================================================ */
const SHOW = "var(--good)";     // the colour of an answer (show)
const FLAT_HALF = 2.8;         // a slimmer arrowhead at the flat end, so that it does not touch the asymptote
export function computeExponentials(spec, bare = false) {
  const f = relationFrame(spec), x0 = f.X(0), y0 = f.Y(0), near = spec.near || 4.5, n = 900;
  const curves = spec.curves.map((c) => {
    const { b, s = 1, k = 1, p = 0, q = 0 } = c, up = c.of === "x", at = (t) => (up ? [p + t, q + k * b ** (s * t)] : [p + k * b ** (s * t), q + t]);
    // t runs from the flat end (near px from the asymptote) to a place far outside the frame
    const lo = Math.log(near / f.u) / Math.log(b), hi = Math.log((2 * (f.W + f.H)) / f.u) / Math.log(b), pts = Array.from({ length: n + 1 }, (_, i) => at(s * (lo + ((hi - lo) * i) / n)));
    const got = clip({ pts }, f), one = got[0];
    const lost = () => ({ ...c, k, s, p, q, lost: true, pts: [[0, 0], [0, 0]], full: [], segs: [[[0, 0], [0, 0]]], tips: [], pieces: 0 });
    if (!one || one.pts.length < 3) return lost();
    const thin = [one.pts[0]]; for (const pt of one.pts) { const l = thin[thin.length - 1]; if (Math.hypot(pt[0] - l[0], pt[1] - l[1]) > 1.5) thin.push(pt); }
    if (thin.length < 2) return lost();      // with a shift, only a crumb of the curve may lie inside the frame
    thin[thin.length - 1] = one.pts[one.pts.length - 1];
    const end = arrowAt(thin), start = arrowAt([...end.keep].reverse(), FLAT_HALF);
    return { ...c, k, s, p, q, pts: start.keep.reverse(), full: thin, segs: thin.slice(1).map((q, i) => [thin[i], q]), tips: [end.corners, start.corners], pieces: got.length };
  });
  const asym = curves.flatMap((c) => (c.of === "x" ? (c.q ? [{ role: "asym", y: f.Y(c.q), seg: [[6, f.Y(c.q)], [f.W - 6, f.Y(c.q)]] }] : []) : c.p ? [{ role: "asym", x: f.X(c.p), seg: [[f.X(c.p), 6], [f.X(c.p), f.H - 6]] }] : []));
  const lines = [...curves], dots = (spec.dots || []).map((d) => ({ ...d, px: f.X(d.x), py: f.Y(d.y) }));
  if (spec.mirror) { const m = clip({ pts: Array.from({ length: 401 }, (_, i) => [i / 5 - 40, i / 5 - 40]) }, f)[0].pts, seg = [m[0], m[m.length - 1]]; lines.push({ role: "mirror", name: "y = x", pts: seg, full: seg, segs: [seg], tips: [] }); }
  const tests = (spec.test || []).map((t) => ({ ...t, role: "test", y: f.Y(t.h), seg: [[6, f.Y(t.h)], [f.W - 6, f.Y(t.h)]] })), show = spec.show ? shown(spec.show, f, curves) : null;
  if (bare) return { ...f, x0, y0, curves, lines, asym, tests, show, dots, texts: [] };
  const heads = curves.flatMap((c) => c.tips.flatMap(([p, q, r]) => [[p, q], [q, r], [r, p]].map((seg) => ({ role: "tip", seg }))));
  const { texts, put, putDots, putLetters } = placer(f, [...lines, ...asym, ...tests, ...heads], show ? [...dots, ...show.ends] : dots);
  putDots(); for (const t of texts) if (dots.some((d) => d.text === t.text && d.role === "pick")) t.cls += " rg-name-pick";      // the letter of a point has the colour of its dot
  putLetters([18, 22, 26].flatMap((r) => [-1, 1].flatMap((i) => [-1, 1].flatMap((j) => [[x0 + 8 * i, y0 + r * j], [x0 + r * i, y0 + 9 * j]]))), (x, y) => -1.2 * Math.hypot(x - x0, y - y0));
  // the name of a dashed line stands just above or just below its own line
  for (const t of tests) if (t.text) {
    const { w, h } = textBox(t.text, TXT.mirror), P = [];
    for (let x = 8 + w / 2; x < f.W - 8 - w / 2; x += 4) for (const s of [-1, 1]) for (const r of [3, 4.5]) P.push([x, t.y + s * (h / 2 + r)]);
    put(t.text, "rg-test-name", TXT.mirror, P, 2.5, t, (x) => Math.abs(x - x0) / 40);
  }
  for (const l of lines) if (l.name) {
    const size = l.role === "mirror" ? TXT.mirror : TXT.name, { w, h } = textBox(l.name, size), P = [];
    for (const [a, b] of l.segs) {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, half = Math.abs(uy) * (w / 2) + Math.abs(ux) * (h / 2);
      for (let t = 0; t < d; t += 5) for (const s of [1, -1]) for (const r of [4, 6, 8]) P.push([a[0] + ux * t - s * uy * (half + r), a[1] + uy * t + s * ux * (half + r)]);
    }
    put(l.name, l.role === "mirror" ? "rg-mirror-name" : `rg-name rg-name-${l.role}`, size, P, 4, l, (x, y) => Math.hypot(x - x0, y - y0) / 14);
  }
  return { ...f, x0, y0, curves, lines, asym, tests, show, dots, texts };
}
/* the part of a curve with x from `from` to `to`, and the same piece of the x-axis (round inv10) */
function shown({ curve, from, to, openFrom, openTo }, f, curves) {
  const c = curves.find((l) => l.name === curve) || curves[0], a = from == null ? 12 : f.X(from), b = to == null ? f.W - 12 : f.X(to), y0 = f.Y(0), end = (x, px, open) => (x == null ? [] : [{ x, y: 0, px, py: y0, open: !!open }]);
  return { pts: c.pts.filter(([x]) => x >= a && x <= b), axis: [a, b], ends: [...end(from, a, openFrom), ...end(to, b, openTo)] };
}
const testLines = (g) => g.tests.map((t) => svgLine("fg-vline rg-test", ...t.seg[0], ...t.seg[1], ` style="stroke:${NAME_FILL.mirror};stroke-width:1.8;stroke-dasharray:8 5;opacity:1"`)).join("");
const showLines = ({ show: s, y0 }) => (s ? `<path class="rg-show" d="M ${s.pts.map(([x, y]) => `${N(x)} ${N(y)}`).join(" L ")}" style="fill:none;stroke:${SHOW};stroke-width:6;stroke-linecap:round"/>${svgLine("rg-show-axis", s.axis[0], y0, s.axis[1], y0, ` style="stroke:${SHOW};stroke-width:5"`)}` : "");
const showDots = ({ show: s }) => (s ? s.ends.map((d) => `<circle class="rg-show-dot${d.open ? " open" : ""}" cx="${N(d.px)}" cy="${N(d.py)}" r="${DOT + 0.9}" style="fill:${d.open ? "var(--bg)" : SHOW};stroke:${SHOW};stroke-width:2"/>`).join("") : "");
export function renderExponentials(spec) {
  const g = computeExponentials(spec);
  return sheet(spec, g, g.asym.map((a) => svgLine("fg-asym rg-asy", ...a.seg[0], ...a.seg[1], ASY)).join("") + testLines(g) + drawn(g.lines, (l) => l.pts) + showLines(g) + showDots(g));
}
/* inverse = the name of the curve that must be the mirror image of the curve named `of` */
export function verifyExponentials(spec, inverse = null, of = "f") {
  const g = computeExponentials(spec, true), issues = [], bad = (m) => issues.push(m), zero = { w: 0, h: 0 };
  for (const c of g.curves) {
    if (c.lost || c.pieces !== 1) { bad("a curve is not one whole piece inside the frame"); continue; }
    // the point where the exponent is 0 (without a shift it lies on an axis) stands well inside the frame, with an arm on both sides of it
    const up = c.of === "x", cut = up ? [g.X(c.p), g.Y(c.q + c.k)] : [g.X(c.p + c.k), g.Y(c.q)], arm = (p) => Math.hypot(p[0] - cut[0], p[1] - cut[1]), flat = c.full[0], steep = c.full[c.full.length - 1];
    if (cut[0] < 14 || cut[0] > g.W - 14 || cut[1] < 14 || cut[1] > g.H - 14 || arm(flat) < 24 || arm(steep) < 30) bad("a curve is too short to recognise");
    // how far a point lies from the asymptote, on the side where the curve is
    const off = ([x, y]) => c.k * (up ? g.Y(c.q) - y : x - g.X(c.p));
    if (off(flat) > 8) bad("a curve does not come close to its asymptote");
    if (![...c.full, ...c.tips.flat()].every((p) => off(p) > 1.2)) bad("a curve touches its asymptote, or lies on the wrong side of it");
  }
  g.asym.forEach((a) => {
    const d = a.x != null ? Math.abs(a.x - g.x0) : Math.abs(a.y - g.y0), e = a.x != null ? Math.min(a.x, g.W - a.x) : Math.min(a.y, g.H - a.y);
    if (d < 13) bad("an asymptote lies too close to an axis"); if (e < 16) bad("an asymptote lies too close to the edge");
  });
  // a dashed test line: clear of the edge, the x-axis, an asymptote and the other line, and a curve cuts it well inside the frame and ends clearly above and below it
  g.tests.forEach((t, i) => {
    if (t.y < 12 || t.y > g.H - 12) bad("a dashed line lies too close to the edge");
    if ([g.y0, ...g.asym.filter((a) => a.y != null).map((a) => a.y), ...g.tests.slice(i + 1).map((o) => o.y)].some((y) => Math.abs(y - t.y) < 13)) bad("a dashed line lies too close to an axis or to another line");
    const meets = g.curves.some((c) => { const P = c.full, a = P[0], b = P[P.length - 1], at = P.find((p, k) => k && (P[k - 1][1] < t.y) !== (p[1] < t.y)); return at && at[0] > 20 && at[0] < g.W - 30 && Math.min(Math.abs(a[1] - t.y), Math.abs(b[1] - t.y)) > 6 && (a[1] < t.y) !== (b[1] < t.y); });
    if (!meets) bad("a dashed line does not cut the curve with room to spare");
  });
  if (g.show && (g.show.pts.length < 6 || g.show.axis[1] - g.show.axis[0] < 12)) bad("the part to show is too short");
  g.dots.forEach((d) => {
    if (d.px < 8 || d.px > g.W - 8 || d.py < 8 || d.py > g.H - 8) bad("a dot lies outside the frame");
    if (d.on) { const l = g.curves.find((c) => c.name === d.on); if (!l || Math.min(...l.segs.map((s) => boxGap(s, d.px, d.py, zero))) > 0.8) bad(`a dot does not lie on ${d.on}`); }
  });
  if (g.x0 < 20 || g.x0 > g.W - 20 || g.y0 < 16 || g.y0 > g.H - 16) bad("an axis lies too close to the edge");
  const tips = g.lines.flatMap((l) => l.tips.map((c) => c[0])), ends = [[g.W - 6, g.y0], [6, g.y0], [g.x0, 6], [g.x0, g.H - 6]];
  if (tips.some((a, i) => [...tips.slice(i + 1), ...ends].some((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 13))) bad("two arrows overlap");
  if (inverse && !issues.length) {      // every drawn point of one curve, swapped, lies on the drawn inverse
    const a = g.curves.find((l) => l.name === of), v = g.curves.find((l) => l.name === inverse); let seen = 0, off = 0;
    if (!a || !v) bad("no curve with that name");
    else {
      for (const [px, py] of a.full) { const x = g.X(g.yOf(py)), y = g.Y(g.xOf(px)); if (x < PAD || x > g.W - PAD || y < PAD || y > g.H - PAD) continue; seen++; off = Math.max(off, Math.min(...v.segs.map((s) => boxGap(s, x, y, zero)))); }
      if (seen < 10 || off > 1) bad(`${inverse} is not the mirror image of ${of} (${off.toFixed(1)} px off)`);
    }
  }
  if (!issues.length) computeExponentials(spec).texts.forEach((t) => { if (!t.clear) bad(`no clear place for "${t.text}"`); });
  return { ok: issues.length === 0, issues };
}

/* ============================================================
   A CUBIC ON ITS SIDE THAT CUTS THE y-AXIS 3 TIMES  (Grade 12, round inv11, 1 Jan 2027)
   ------------------------------------------------------------
   spec: { type: "relation", kind: "sidecubics", ox, oy, w?, h?, unit?, say,
           roots: [r1, r2, r3],      // the y-values of the three cuts, none of them 0
           sign: 1 or -1,            // x = sign · (y − r1)(y − r2)(y − r3)
           reach?: 70 }              // px: how far the widest bulge stands away from the y-axis
   `unit` is the scale of y. The x-direction has its OWN scale (from reach): there are no numbers on the sketch, so nobody can
   read an x-value off it. The dots and the letters A (the highest), B and C (the lowest) come from the roots.
   verifySideCubic() reads the drawing back: both bulges whole, clear of the y-axis and on the side that the equation says.
   ============================================================ */
const cubicAt = (spec, y) => spec.sign * spec.roots.reduce((p, r) => p * (y - r), 1);
export function computeSideCubic(spec, bare = false) {
  const f = relationFrame(spec), x0 = f.X(0), y0 = f.Y(0), R = [...spec.roots].sort((a, b) => b - a);
  const peak = (lo, hi) => { let best = lo; for (let i = 1; i < 400; i++) { const y = lo + ((hi - lo) * i) / 400; if (Math.abs(cubicAt(spec, y)) > Math.abs(cubicAt(spec, best))) best = y; } return best; };
  const peaks = [peak(R[1], R[0]), peak(R[2], R[1])], k = (spec.reach || 70) / Math.max(...peaks.map((y) => Math.abs(cubicAt(spec, y)))), at = (y) => [x0 + k * cubicAt(spec, y), f.Y(y)];
  const lo = f.yOf(f.H) - 1, hi = f.yOf(0) + 1, px = { ...f, X: (v) => v, Y: (v) => v };
  const got = clip({ pts: Array.from({ length: 1601 }, (_, i) => at(lo + ((hi - lo) * i) / 1600)) }, px), one = got.reduce((a, b) => (b.pts.length > a.pts.length ? b : a), got[0]);
  const dots = R.map((r, i) => ({ x: 0, y: r, px: x0, py: f.Y(r), text: "ABC"[i] })), bulges = peaks.map((y) => ({ y, px: at(y) }));
  const thin = [one.pts[0]]; for (const p of one.pts) { const l = thin[thin.length - 1]; if (Math.hypot(p[0] - l[0], p[1] - l[1]) > 1.5) thin.push(p); }
  thin[thin.length - 1] = one.pts[one.pts.length - 1];
  const end = arrowAt(thin), start = arrowAt([...end.keep].reverse()), segs = thin.slice(1).map((b, i) => [thin[i], b]);
  const lines = [{ role: "f", pts: start.keep.reverse(), full: thin, segs, tips: [end.corners, start.corners], pieces: got.length }];
  if (bare) return { ...f, x0, y0, lines, dots, bulges, texts: [] };
  const heads = lines[0].tips.flatMap(([p, q, r]) => [[p, q], [q, r], [r, p]].map((seg) => ({ role: "tip", seg })));
  const { texts, putDots, putLetters } = placer(f, [...lines, ...heads], dots);
  putDots(); putLetters();
  return { ...f, x0, y0, lines, dots, bulges, texts };
}
export function renderSideCubic(spec) {
  const g = computeSideCubic(spec);
  return sheet(spec, g, drawn(g.lines, (l) => l.pts));
}
/* The dealer throws away every spec with an issue. */
export function verifySideCubic(spec) {
  const g = computeSideCubic(spec, true), issues = [], bad = (m) => issues.push(m), l = g.lines[0];
  if (spec.roots.length !== 3 || new Set(spec.roots).size !== 3 || spec.roots.includes(0)) bad("want three different y-values, and none of them 0");
  if (l.pieces !== 1) bad("the curve is not one whole piece inside the frame");
  g.bulges.forEach(({ y, px: [x, py] }) => {
    if (x < 16 || x > g.W - 16 || py < 12 || py > g.H - 12) bad("a turning point lies outside the frame, or on its edge");
    if (Math.abs(x - g.x0) < 14) bad("a bulge lies too close to the y-axis");
    // the side is read from the drawn curve at the height of the turning point, and compared with the equation
    const near = l.full.reduce((a, b) => (Math.abs(b[1] - py) < Math.abs(a[1] - py) ? b : a)); if (Math.sign(near[0] - g.x0) !== Math.sign(cubicAt(spec, y))) bad("a bulge goes to the wrong side");
  });
  const cuts = drawnCuts({ pieces: l.full.length ? [{ full: l.full }] : [] }, "v", g.x0 + 0.01);
  if (cuts.length !== 3 || cuts.some((c, i) => Math.abs(c - g.dots[i].py) > 1)) bad("the curve does not cut the y-axis at the three dots");
  g.dots.forEach((d, i) => { if (d.py < 12 || d.py > g.H - 12) bad("a dot lies outside the frame, or on its edge"); if (Math.abs(d.py - g.y0) < 12) bad("a dot lies too close to the x-axis"); if (i && d.py - g.dots[i - 1].py < 22) bad("two dots lie too close to each other"); });
  const tips = l.tips.map((c) => c[0]), ends = [[g.W - 6, g.y0], [6, g.y0], [g.x0, 6], [g.x0, g.H - 6]];
  if (tips.some((a) => ends.some((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 15))) bad("the curve ends on the arrow of an axis");
  if (g.x0 < 20 || g.x0 > g.W - 20 || g.y0 < 16 || g.y0 > g.H - 16) bad("an axis lies too close to the edge");
  if (!issues.length) computeSideCubic(spec).texts.forEach((t) => {
    if (!t.clear) bad(`no clear place for "${t.text}"`);
    const own = g.dots.find((d) => d.text === t.text), far = (d) => Math.hypot(t.x - d.px, t.y - d.py);      // a letter stands clearly closer to its own dot than to any other dot
    if (own && g.dots.some((d) => d !== own && far(d) < far(own) + 4)) bad(`the letter ${t.text} stands at the wrong dot`);
  });
  return { ok: issues.length === 0, issues };
}
