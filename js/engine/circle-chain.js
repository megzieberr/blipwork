/* ============================================================
   CIRCLE-CHAIN ENGINE  (Grade 12 sequences, round sq12, 27 Dec 2026)
   ------------------------------------------------------------
   Circles that touch each other in a row, their centres on one
   straight line, each radius HALF of the one before. To scale: every
   place comes from one number, the drawn size of the largest radius.
   With that radius = R, the whole chain is 2R + R + R/2 + … = 4R wide,
   and the point C where it closes in lies 3R from the centre A.

   Five circles are drawn. What is left after them is only R/8 wide, so
   three dots stand there. No length is written except the given radius:
   the halves are for the learner to find.

   spec: { type: "circles",
           radius,            // the given number, e.g. 12
           unit,              // "cm"
           shaded?: true,     // fill the circles (an area question)
           ends?: true }      // draw the line AC with the names A and C
   ============================================================ */
import { fmtComma } from "../check.js";

const N = (v) => Math.round(v * 1000) / 1000;
const W = 340, LEFT = 7, RIGHT = 13, TOP = 7, BOTTOM = 7;
const R0 = (W - LEFT - RIGHT) / 4;          // the largest radius, as drawn
const DRAWN = 5, DOTS = 3, DOT_R = 1.3;
const NAME = 13, LAB = 12;                  // font sizes, the same as the triangle engine
/* the box around a label: about 0,62 of the font size per letter */
const box = (l) => {
  const w = String(l.text).length * l.size * 0.62, x0 = l.anchor === "start" ? l.x : l.x - w / 2;
  return { x0, x1: x0 + w, y0: l.y - l.size * 0.78, y1: l.y + l.size * 0.22 };
};

export function computeCircles(spec) {
  const H = TOP + 2 * R0 + BOTTOM, cy = TOP + R0, circles = [];
  for (let i = 0, x = LEFT; i < DRAWN; i++) { const r = R0 / 2 ** i; circles.push({ cx: x + r, cy, r }); x += 2 * r; }
  const A = { x: LEFT + R0, y: cy }, C = { x: LEFT + 4 * R0, y: cy };
  const last = circles[DRAWN - 1], from = last.cx + last.r, gap = (C.x - from) / DOTS;
  const dots = Array.from({ length: DOTS }, (_, i) => ({ x: from + gap * (i + 0.5), y: cy }));
  const labels = [{ kind: "radius", text: `${fmtComma(spec.radius)} ${spec.unit}`, x: A.x + 7, y: cy - R0 / 2 + LAB * 0.28, size: LAB, anchor: "start" }];
  if (spec.ends) for (const [text, p] of [["A", A], ["C", C]]) labels.push({ kind: "name", text, x: p.x, y: cy + 17, size: NAME, anchor: "middle" });
  labels.forEach((l) => { l.box = box(l); });
  return { W, H, circles, A, C, dots, labels, radius: { x1: A.x, y1: cy, x2: A.x, y2: cy - R0 } };
}

export function renderCircles(spec) {
  const g = computeCircles(spec);
  const say = `A row of ${spec.shaded ? "shaded " : ""}circles that touch each other. Their centres lie on one straight line. Each radius is half of the radius before it, and the pattern never ends. The radius of the largest circle is ${fmtComma(spec.radius)} ${spec.unit}.`
    + (spec.ends ? " A is the centre of the largest circle. C is the point that the circles close in on." : "");
  let out = g.circles.map((c, i) => `<circle class="${spec.shaded ? "sg-box" : "sg-line"} cc-circle" cx="${N(c.cx)}" cy="${N(c.cy)}" r="${N(c.r)}" style="stroke-width:${i > 2 ? 1.2 : 1.8}"/>`).join("");
  if (spec.ends) out += `<line class="t2-seg cc-ac" x1="${N(g.A.x)}" y1="${N(g.A.y)}" x2="${N(g.C.x)}" y2="${N(g.C.y)}" style="stroke-width:1.3"/>`;
  out += `<line class="tg-measure cc-radius" x1="${N(g.radius.x1)}" y1="${N(g.radius.y1)}" x2="${N(g.radius.x2)}" y2="${N(g.radius.y2)}"/>`;
  out += g.dots.map((d) => `<circle class="sg-pt cc-dot" cx="${N(d.x)}" cy="${N(d.y)}" r="${DOT_R}"/>`).join("");
  out += (spec.ends ? [g.A, g.C] : [g.A]).map((p) => `<circle class="t2-dot cc-end" cx="${N(p.x)}" cy="${N(p.y)}" r="2.6"/>`).join("");
  // .sg text sets a muted fill, so the ink colour is written on the label itself
  out += g.labels.map((l) => `<text class="${l.kind === "name" ? "t2-vert" : "t2-slab"} cc-lab" x="${N(l.x)}" y="${N(l.y)}" text-anchor="${l.anchor}" style="fill:var(--g-${l.kind === "name" ? "ink" : "read"})">${l.text}</text>`).join("");
  return `<svg class="sg cc" viewBox="0 0 ${g.W} ${N(g.H)}" role="img" aria-label="${say}" preserveAspectRatio="xMidYMid meet">${out}</svg>`;
}

/* the picture cannot lie: halves, touching, C = A + 3R, everything inside, no label on a line */
export function verifyCircles(spec, tol = 1e-6) {
  const g = computeCircles(spec), issues = [], bad = (m) => issues.push(m), near = (a, b) => Math.abs(a - b) <= tol;
  g.circles.forEach((c, i) => {
    const p = g.circles[i - 1];
    if (p && !near(c.r, p.r / 2)) bad(`circle ${i + 1} is not half`);
    if (p && !near(c.cx - p.cx, c.r + p.r)) bad(`circles ${i} and ${i + 1} do not touch`);
    if (c.cx - c.r < 0 || c.cx + c.r > g.W || c.cy - c.r < 0 || c.cy + c.r > g.H) bad(`circle ${i + 1} is cut off`);
  });
  if (!near(g.C.x - g.A.x, 3 * g.circles[0].r)) bad("C is not 3 radii from A");
  g.labels.forEach((l, i) => {
    const b = l.box;
    if (b.x0 < 1 || b.x1 > g.W - 1 || b.y0 < 1 || b.y1 > g.H - 1) bad(`label ${l.text} is cut off`);
    if (spec.ends && b.y0 < g.A.y + 2 && b.y1 > g.A.y - 2) bad(`label ${l.text} lies on the line AC`);
    if (b.x0 < g.radius.x1 + 2 && b.x1 > g.radius.x1 - 2 && b.y0 < g.radius.y1 && b.y1 > g.radius.y2) bad(`label ${l.text} lies on the radius`);
    g.circles.forEach((c, k) => {      // the edge of circle k runs through the box when the nearest point is inside it and the farthest outside
      const dx = Math.max(b.x0 - c.cx, 0, c.cx - b.x1), dy = Math.max(b.y0 - c.cy, 0, c.cy - b.y1);
      const fx = Math.max(Math.abs(b.x0 - c.cx), Math.abs(b.x1 - c.cx)), fy = Math.max(Math.abs(b.y0 - c.cy), Math.abs(b.y1 - c.cy));
      if (Math.hypot(dx, dy) < c.r + 1 && Math.hypot(fx, fy) > c.r - 1) bad(`label ${l.text} lies on circle ${k + 1}`);
    });
    g.labels.slice(i + 1).forEach((m) => { if (b.x0 < m.box.x1 && m.box.x0 < b.x1 && b.y0 < m.box.y1 && m.box.y0 < b.y1) bad(`labels ${l.text} and ${m.text} overlap`); });
  });
  return { ok: issues.length === 0, issues };
}
