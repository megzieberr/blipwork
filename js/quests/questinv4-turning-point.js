/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv4: Inverse of a turning point parabola
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the fourth round of the chapter. Built 28 Dec 2026 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  restrictWhere     a whole parabola and its equation: which domain makes the inverse a function? (one tap)
     2  endPoint          turning point of f, end point of f⁻¹, range of f, domain and range of f⁻¹
     3  inversePlus       f(x) = (x − 3)² + 5, x ≥ 3: find f⁻¹(x), every line of the working
     4  inverseMinus      the same with x ≤ p, so the minus root, in bigger steps
     5  inverseNeg        f(x) = −(x − 3)² + 5: q − x under the root, and why that is fine
     6  whichGraph        a sketch: which of the graphs A, B and C is f⁻¹?
     7  domainRangeValue  range of f, domain and range of f⁻¹, its equation, and then f⁻¹(14)

   Megan's method (booklet p.129, 131 and 132) and all the shared steps: "TURNING POINT FORM" in _inv12.js.
   Steps: 1 (no steps), 4, 5, 3, 4, 2, 4.
   What is never dealt: her own functions (HERS), p or q = 0, |p| = |q| (then a swap slip looks right),
   p = ±8 (the concept cards), a sketch without a clear place for every name (verifyCurves).
   ============================================================ */
import { pick, randInt, shuffled } from "../ui.js";
import { C } from "../patternlib.js";
import { mc } from "./_shared.js";
import { calcQ } from "./_patterns.js";
import { guarded, inSteps, withHints, hintLines, flatHints, tapPart, calcPart, P, MINUS } from "./_seq12.js";
import {
  INV, bold, eqn, FINV, SWAP_LINE, pointT, longTap, wholeQuestion, PM, signT, TWO_ROOTS, THIS_INV, ONE_SIGN, curveSpec,
  atT, lessP, brT, tpT, restrAt, underTp, rootTp, zeroOr, swapHintsTp, aloneHintTp, swapAlonePartTp, rootLineTp, signHintsTp, signPartTp,
  takeP, inversePartTp, domRanAt, squareHint, rangePartTp, bothPartTp, tpSteps, halfTp, sideAt,
} from "./_inv12.js";
import { renderRelation, computeCurves } from "../engine/relation-graph.js";

/* concept ids (js/concepts/inv12.js) */
const CON_POINT = "invTurningPoint";
const CON_ROOT = "invTurningForm";

/* [a, p, q] of the functions in her own book */
const HERS = [[1, 2, 1], [-1, -1, 9]];
const sign = () => pick([-1, 1]);
const other = (n) => sign() * randInt(1, n);
function dealTp({ a = 1, s = sign(), maxP = 7, maxQ = 9 } = {}) {
  for (;;) {
    const p = other(maxP), q = other(maxQ);
    if (Math.abs(p) !== Math.abs(q) && !HERS.some((h) => h[0] === a && h[1] === p && h[2] === q)) return { a, p, q, s };
  }
}
const fEq = (g) => bold(restrAt(`f(x) = ${tpT(g)}`, "x", g.s, g.p));

/* ---------- 1. which domain? ----------
   Every wrong domain has numbers on both sides of p, so there f(p − t) = f(p + t) for a small t */
function dealWhole() {
  for (;;) {
    const g = dealTp({ a: sign(), maxP: 6, maxQ: 5 }), { a, p, q } = g, low = a > 0 ? Math.min(0, q) - 1.2 : Math.max(0, q) + 1.2;
    if (a * q > 3) continue;                    // else only a small piece of the parabola fits
    const spec = curveSpec([{ of: "x", a, p, q, side: 0, role: "f", name: "f" }], { w: 288, h: 170, unit: 18, ox: -p / 2 + randInt(-1, 1), oy: -(low + a * 4.6),
      say: `A sketch to scale of the graph of f. It is a ${a > 0 ? "happy" : "sad"} parabola.` });
    if (!spec) continue;
    // the dashed line of hint 2: off the x-axis, and not through a letter
    const f = computeCurves(spec), at = [2.4, 1.9, 2.9, 1.5, 3.4].map((t) => q + a * t).find((h) => Math.abs(h) > 0.5 && f.texts.every((t) => Math.abs(f.Y(h) - t.y) > t.h / 2 + 4));
    if (at != null) return { ...g, spec, at, past: randInt(1, 4) };
  }
}
function wholeQ({ p, q, s, a, spec, at, past }) {
  // 0 and −p both lie on one side of p. The third one comes from the other side: q if it fits, else a number past p
  const d = p > 0 ? 1 : -1, third = (q - p) * d > 0 ? q : p + d * past;
  const wrongs = [atT("x", d, 0), atT("x", d, -p), atT("x", -d, third)];
  return withHints(mc(CON_POINT, `${bold(eqn(`f(x) = ${tpT({ a, p, q })}`))}<br>The inverse of f is not a function. Which domain of f makes the inverse a function?<br>${renderRelation(spec)}`, atT("x", s, p), wrongs, { layout: "grid2", solution: [
    { s: "a horizontal line cuts the whole graph 2 times", r: "so the inverse of the whole graph is not a function" },
    { s: `turning point: ${pointT(p, q)}`, r: `the two halves meet at ${eqn(`x = ${C(p)}`)}` },
    { s: wrongs.join("<br>"), r: `these domains still have x-values on both sides of ${C(p)}, so the line can still cut the graph 2 times` },
    { s: atT("x", s, p), r: `only the ${s > 0 ? "right" : "left"} half is left, and a horizontal line cuts it only once` },
  ] }), [
    "The inverse is a function if a horizontal line can cut the graph of f only once.",
    hintLines("Here is a dashed horizontal line. It cuts the graph once on the left of the turning point, and once on the right:", renderRelation({ ...spec, test: { h: at } })),
    `So we may keep only one half of the parabola. The turning point is where the two halves meet. For its x-value, look at ${eqn(brT("x", p))}. Which x makes that bracket 0?`,
    "Test each domain. Does it still have x-values on both sides of the turning point? Then the line can still cut the graph twice.",
  ]);
}

/* ---------- 2. the turning point becomes the end point ---------- */
const turnPart = ({ p, q }) => ({ layout: "grid2", ...tapPart("What is the turning point of f?", pointT(p, q), [pointT(-p, q), pointT(p, -q), pointT(-p, -q)], [
  "This equation is in turning point form. So we can read the turning point from it.",
  hintLines("The x-value of the turning point is the x that makes the bracket 0:", eqn(`${lessP("x", p)} = 0`)),
  "If the bracket is 0, then only the number behind the bracket is left. That is the y-value of the turning point. Its sign stays the same."]) });
const endHints = [
  `"Turning point" is a word for f. The graph of ${INV} is only a half, so it does not turn. On ${INV}, that point is only the place where the graph starts. We call it the end point.`,
  hintLines("For the inverse, we swap x and y in every point:", SWAP_LINE),
];
const endPart = ({ p, q }, more) => ({ layout: "grid2", ...tapPart(`The turning point of f becomes the end point of ${INV}. What is the end point of ${INV}?`, pointT(q, p),
  [pointT(p, q), pointT(-q, -p), pointT(q, -p)], [...endHints, more]) });
const pointParts = (g) => [turnPart(g), endPart(g, "Do this with your point in Step 1. The two numbers change places. Their signs stay the same."), rangePartTp(g), bothPartTp(g, 3)];
const longPoint = (g) => {
  const { p, q, s, a } = g, ans = domRanAt([a, q], [s, p]);
  return longTap(CON_POINT, `${fEq(g)}<br>Find the turning point of f and the end point of ${INV}. Then find the domain and the range of ${INV}.`, pointParts(g), { solution: [
    { s: `turning point of f: ${pointT(p, q)}`, r: `the bracket is 0 if ${eqn(`x = ${C(p)}`)}, and then ${eqn(`y = ${C(q)}`)}` },
    { s: `end point of ${INV}: ${pointT(q, p)}`, r: `swap x and y: here the graph of ${INV} starts` },
    { s: `range of f: ${atT("y", a, q)}`, r: `a square is never negative, so y is ${C(q)} or bigger` },
    { s: ans, r: "swap x and y: the domain and the range swap" },
  ] });
};

/* ---------- 3. x ≥ p, so the plus root ---------- */
const swapOnly = (g) => tapPart("Swap x and y. Which line is right?", restrAt(`x = ${tpT(g, "y")}`, "y", g.s, g.p), [
  restrAt(`x = ${tpT(g, "y")}`, "x", g.s, g.p), restrAt(`x = ${tpT({ ...g, p: g.q, q: g.p }, "y")}`, "y", g.s, g.q), restrAt(`x = ${tpT({ ...g, p: -g.p }, "y")}`, "y", g.s, g.p)], swapHintsTp(g));
const aloneOnly = (g) => { const b = brT("y", g.p); return tapPart(`Get ${eqn(b)} alone. Which line is right?`, eqn(`${b} = ${underTp(g)}`),
  [eqn(`${b} = ${underTp({ a: 1, q: -g.q })}`), eqn(`${b} = ${underTp({ a: 1, q: g.p })}`), eqn(`${b} = ${underTp({ a: -1, q: g.q })}`)], [
    "Now we want to make y the subject. That means y must stand alone. We start by getting the bracket with its square alone.",
    `Look at your line in Step 1. ${aloneHintTp(g)}`]); };
const rootOnly = (g) => { const y = lessP("y", g.p); return tapPart("Take the square root on both sides. Which line is right?", eqn(`${y} = ${rootTp(PM, g)}`),
  [eqn(`${y} = ${PM}(${underTp(g)})`), eqn(`${y} = ${PM}√x${underTp(g).slice(1)}`), eqn(`y = ${rootTp(PM, g)}`)], [
    "Look at your line in Step 2. The bracket has a square. The opposite of a square is a square root. It takes away the square, and what stood inside the bracket is left.",
    TWO_ROOTS,
    "So write ± in front of the root. It means: plus or minus. The whole other side goes under the root."]); };
const plusParts = (g) => [swapOnly(g), aloneOnly(g), rootOnly(g), signPartTp(g, [ONE_SIGN, ...signHintsTp(g, "your line in Step 3")]), inversePartTp(g, [
  "Look at your line in Step 3. It still has two signs. Keep only the sign that you chose in Step 4.", takeP(g.p), THIS_INV])];

/* ---------- 4. x ≤ p, so the minus root ---------- */
const LINE_PM = "the line with the ±";
const minusParts = (g) => [swapAlonePartTp(g), signPartTp(g, [rootLineTp(g), ...signHintsTp(g, LINE_PM)]), inversePartTp(g, [
  "The root comes from your line in Step 1. The whole side with the x goes under it. Write the sign that you chose in Step 2 in front of the root.", takeP(g.p), THIS_INV])];

/* ---------- 5. a minus in front of the bracket ---------- */
const negDomain = (g) => { const { p, q, s } = g; return tapPart(`What is the domain of ${INV}, and why?`, `${atT("x", -1, q)}, because the y-values of f are ${C(q)} or smaller`, [
  `${atT("x", 1, q)}, because the y-values of f are ${C(q)} or bigger`,
  `${atT("x", s, p)}, because that is the domain of f`,
  "no x-values, because a square is never negative"], [
  `The domain of ${INV} is the same as the range of f. So look at the y-values of f.`,
  squareHint(p),
  `In f, there is a minus in front of the bracket. So ${eqn(MINUS + brT("x", p))} is 0 or negative.`,
  `At the turning point, the bracket is 0, and y is ${C(q)}. Are the other y-values of f bigger or smaller than that?`]); };
const negParts = (g) => {
  const x = g.q - 4;      // so that 4 stands under the root
  return [swapAlonePartTp(g), negDomain(g), signPartTp(g, [rootLineTp(g),
    hintLines(`The minus under the root is not a mistake. In Step 2 you saw which x-values we use here. For example, put in ${eqn(`x = ${C(x)}`)} under the root:`, eqn(`${underTp(g, P(x))} = 4`), "That is positive, so we can take its root."),
    ...signHintsTp(g, LINE_PM, true)]),
  inversePartTp(g, ["The root comes from your line in Step 1. The whole side with the x goes under it. Write the sign that you chose in Step 3 in front of the root.", takeP(g.p), THIS_INV])];
};
const solutionOf = (g) => {
  const L = tpSteps(g);
  return g.a > 0 ? L : [...L.slice(0, 4), { s: `domain of ${INV}: ${atT("x", -1, g.q)}`, r: `x is ${C(g.q)} or smaller, so ${eqn(underTp(g))} is 0 or positive. The minus under the root is fine` }, ...L.slice(4)];
};
const longInverse = (parts) => (g) => longTap(CON_ROOT, `${fEq(g)}<br>What is ${FINV}?`, parts(g), { solution: solutionOf(g) });

/* ---------- 6. which graph? ----------
   T is the turning point of f. The wrong graphs: the other half (the other root) from the right end point, and
   the right half from a wrong point: not swapped, or with a wrong sign */
/* no graph runs through the dot where another graph starts: then nobody can say which one starts there */
const clearDots = (curves) => curves.every((c) => curves.every((d) => {
  if (c.p === d.p && c.q === d.q) return true;
  const [u, v, u0, v0] = c.of === "x" ? [d.p, d.q, c.p, c.q] : [d.q, d.p, c.q, c.p];      // c: v = a(u − u0)² + v0
  return Array.from({ length: 121 }, (_, i) => c.side * i / 20).every((k) => Math.hypot(u0 + k - u, v0 + c.a * k * k - v) > 0.6);
}));
/* every name stands clearly nearer to its own graph than to any other one */
function clearNames(spec) {
  const g = computeCurves(spec), far = (x, y, l) => Math.min(...l.segs.map(([a, b]) => { const u = b[0] - a[0], v = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * u + (y - a[1]) * v) / (u * u + v * v || 1))); return Math.hypot(x - a[0] - k * u, y - a[1] - k * v); }));
  return g.lines.every((own) => { const t = g.texts.find((w) => w.text === own.name), to = (l) => Math.min(...[-1, 0, 1].map((i) => far(t.x + (i * t.w) / 2, t.y, l))); return g.lines.every((l) => l === own || to(own) + 2 < to(l)); });
}
function dealGraphs() {
  const slip = pick([(p, q) => [p, q], (p, q) => [-q, -p], (p, q) => [q, -p], (p, q) => [-q, p]]);      // chosen first, so that all four come up
  for (;;) {
    const g = dealTp({ a: pick([1, -1, 0.5, -0.5]), maxP: 4, maxQ: 4 }), { a, p, q, s } = g, names = ["A", "B", "C"];
    if (HERS.some((h) => h[1] === p && h[2] === q)) continue;
    const from = slip(p, q); if (Math.hypot(from[0] - q, from[1] - p) < 2) continue;      // not right next to the end point
    const picks = shuffled([sideAt(a, s, [q, p], { right: true }), sideAt(a, -s, [q, p]), sideAt(a, s, from)]).map((c, i) => ({ ...c, name: names[i] }));
    const right = picks.find((c) => c.right).name, curves = [...picks.map(({ right: _, ...c }) => c), halfTp(g)];
    const spec = curveSpec(curves, { inverse: right, mirror: true, grid: true, w: 288, h: 212, unit: 17, ox: randInt(-2, 2), oy: randInt(-1, 1), dots: [{ x: p, y: q, text: "T" }],
      say: "A sketch to scale of f, which is half of a parabola, the dashed line y = x, and three more graphs A, B and C. A dot shows the turning point T of f." });
    if (spec && clearDots(curves) && clearNames(spec)) return { ...g, spec, right };
  }
}
const graphParts = (g) => {
  const { p, q, s } = g, x = s > 0 ? "right" : "left", size = s > 0 ? "bigger" : "smaller";
  return [endPart(g, "Do this with the point T. The two numbers change places. Their signs stay the same."),
    { kind: "mc", ask: `Which graph is ${INV}?`, options: ["A", "B", "C"].map((n) => ({ label: `Graph ${n}`, correct: n === g.right })), hints: [
      `${INV} starts at the point that you found in Step 1. So find that point on the sketch. Start at O. The first number is how many blocks you go to the ${q < 0 ? "left" : "right"}. The second number is how many blocks you go ${p < 0 ? "down" : "up"}.`,
      "Two graphs start at that point. So we must also look at which way they go.",
      `Look at f. From T it goes to the ${x}, so its x-values get ${size}. For ${INV}, we swap x and y. So the y-values of ${INV} must get ${size}. Is that up or down?`,
      `Check your answer: f and ${INV} are mirror images of each other in the dashed line ${eqn("y = x")}.`] }];
};
const longGraph = (g) => longTap(CON_POINT, `${bold(`T${pointT(g.p, g.q)}`)} is the turning point of f. Which of the graphs A, B and C is ${INV}? ${eqn("(1 block = 1 unit)")}<br>${renderRelation(g.spec)}`, graphParts(g), { solution: [
  { s: `T${pointT(g.p, g.q)}`, r: "this is the turning point of f" },
  { s: pointT(g.q, g.p), r: `swap x and y: this is the end point of ${INV}. Two of the graphs start here` },
  { s: `the y-values of ${INV} get ${g.s > 0 ? "bigger" : "smaller"}`, r: `because the x-values of f get ${g.s > 0 ? "bigger" : "smaller"} from T` },
  { s: `Graph ${g.right}`, r: `the only one that starts at this point and goes ${g.s > 0 ? "up" : "down"}. It is also the mirror image of f in the line ${eqn("y = x")}` },
] });

/* ---------- 7. domain, range and one value ----------  k = q ± r², so f⁻¹(k) = p ± r */
function dealValue() {
  for (;;) {
    const g = dealTp({ a: sign() }), r = randInt(2, 7), k = g.q + g.a * r * r, ans = g.p + g.s * r;
    if (k && ans && k !== ans) return { ...g, r, k, ans };
  }
}
const under = (g) => underTp(g, g.a > 0 ? C(g.k) : P(g.k));
const valueLine = (g) => eqn(`${INV}(${C(g.k)}) = ${signT(g.s)}√(${under(g)})${g.p < 0 ? ` ${MINUS} ` : " + "}${C(Math.abs(g.p))}`);
const valueInverse = (g) => inversePartTp(g, [
  hintLines("Write y in the place of f(x), and then swap x and y:", eqn(`x = ${tpT(g, "y")}`)),
  `Get the bracket with its square alone. ${aloneHintTp(g)} Then take the square root on both sides. That gives two signs, plus and minus.`,
  `Look at the range of ${INV} in Step 2. y is ${C(g.p)} or ${g.s > 0 ? "bigger" : "smaller"}, so ${eqn(lessP("y", g.p))} is ${zeroOr(g.s)}. Keep the sign in front of the square root which makes the square root ${zeroOr(g.s)}.`,
  takeP(g.p)]);
const valuePart = (g) => { const twice = g.a < 0 && g.k < 0; return calcPart(`What is ${INV}(${C(g.k)})?`, `${INV}(${C(g.k)})`, g.ans, [
  hintLines(`Put ${C(g.k)} in the place of x in your answer of Step 3${twice ? ". Use brackets" : ""}:`, valueLine(g)),
  hintLines(`Work out what is under the root first${twice ? ". A minus and a minus give a plus" : ""}:`, eqn(`${under(g)} = ${g.r ** 2}`)),
  `Now take the root of that number. ${g.s < 0 ? "The minus in front of the root stays." : "There is no minus in front of the root, so it is positive."}`,
  `Last, work out the ${eqn(`${g.p < 0 ? MINUS : "+"} ${C(Math.abs(g.p))}`)} that stands behind the root.`]); };
const valueParts = (g) => [rangePartTp(g), bothPartTp(g, 1), valueInverse(g), valuePart(g)];
const longValue = (g) => {
  const { a, p, q, s, k } = g, L = tpSteps(g), ans = eqn(`${INV}(${C(k)}) = ${C(g.ans)}`);
  return withHints(calcQ(CON_ROOT, `${fEq(g)}<br>Find the domain and the range of ${INV}. Then find ${eqn(`${INV}(${C(k)})`)}.`, g.ans, { allowNeg: true, answerLabel: ans, solution: [
    { s: `range of f: ${atT("y", a, q)}`, r: `the turning point is ${pointT(p, q)}, and the other y-values are ${a > 0 ? "bigger" : "smaller"}` },
    { s: domRanAt([a, q], [s, p]), r: "swap x and y: the domain and the range swap" },
    ...L.slice(2),
    { s: `${valueLine(g)}<br>${ans}`, r: `put ${C(k)} in the place of x` },
  ] }), flatHints(valueParts(g)));
};

/* [id, concept, deal, long question, the parts (null: one tap, no steps)] */
const PROBLEMS = [
  ["restrictWhere", CON_POINT, dealWhole, wholeQ, null],
  ["endPoint", CON_POINT, () => dealTp(), longPoint, pointParts],
  ["inversePlus", CON_ROOT, () => dealTp({ s: 1 }), longInverse(plusParts), plusParts],
  ["inverseMinus", CON_ROOT, () => dealTp({ s: -1 }), longInverse(minusParts), minusParts],
  ["inverseNeg", CON_ROOT, () => dealTp({ a: -1 }), longInverse(negParts), negParts],
  ["whichGraph", CON_POINT, dealGraphs, longGraph, graphParts],
  ["domainRangeValue", CON_ROOT, dealValue, longValue, valueParts],
];

export const questInv4 = {
  id: "inv4",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => ({ id, concept, gen: () => guarded(() => { const g = deal(); return wholeQuestion(parts ? inSteps(long(g), parts(g)) : long(g)); }) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => wholeQuestion(long(deal()))) })),
};
