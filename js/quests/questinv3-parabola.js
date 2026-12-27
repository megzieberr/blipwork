/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv3: Inverse of y = ax²
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the third round of the chapter. Built 27 Dec 2026 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  restrictWhich     a whole parabola: which domain makes the inverse a function? (one tap)
     2  inversePlus       f(x) = 5x², x ≥ 0: find f⁻¹(x), every line of the working
     3  inverseMinus      the same with x ≤ 0, so the minus root. Also ⅕x²
     4  inverseNegA       a < 0: a minus under the root, and why that is fine
     5  twoWays           no restriction given: both of them, and the inverse of each
     6  whichGraph        a sketch: which of the graphs A, B and C is f⁻¹?
     7  domainRangeValue  the domain and the range of f⁻¹, and then f⁻¹(45)

   Megan's method (booklet p.127 to 130): limit the domain at the turning point; swap x and y (the domain and
   the range swap too); get y² alone; square root; the restriction picks the sign.
   Steps: 1 (no steps), 5, 3, 4, 4, 2, 4.
   What is never dealt: her own functions (HERS), a square number in front of x² (√(x/4) = ½√x), the
   turning-point form (that is inv4), a sketch without a clear place for every name (verifyCurves).
   ============================================================ */
import { rng } from "../rng.js";
import { pick, randInt, shuffled } from "../ui.js";
import { C } from "../patternlib.js";
import { mc } from "./_shared.js";
import { calcQ } from "./_patterns.js";
import { guarded, inSteps, withHints, hintLines, flatHints, tapPart, calcPart, ratio, MINUS } from "./_seq12.js";
import {
  INV, bold, eqn, FINV, mTerm, SWAP_LINE, pointT, longTap, wholeQuestion,
  isPlus, aVal, domT, sqT, restr, overA, flipA, negA, PM, signT, rootT, fInv, swapHints, aloneHint, TWO_ROOTS, THIS_INV,
  swapAlonePart, signPart, inversePart, parabolaSteps, halfF, halfInv, curveSpec,
} from "./_inv12.js";
import { renderRelation } from "../engine/relation-graph.js";

/* concept ids (js/concepts/inv12.js) */
const CON_CUT = "invRestrict";
const CON_ROOT = "invParabola";

/* a of the functions in her own books and pages: ±x², ±2x², 4x², −½x². 12 is on the concept cards */
const HERS = [1, -1, 2, -2, 4, -0.5];
const WHOLE = [3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21], UNIT = [2, 3, 5, 6, 7, 10];
const coin = () => rng() < 0.5;
const sign = () => (coin() ? 1 : -1);
const dealA = (s, unit = 0) => { for (;;) { const a = rng() < unit ? ratio(s, pick(UNIT)) : ratio(s * pick(WHOLE)); if (!HERS.includes(aVal(a))) return a; } };
const fEq = ({ a, s }) => bold(s ? restr(`f(x) = ${sqT(a)}`, "x", s) : eqn(`f(x) = ${sqT(a)}`));

/* ---------- 1. which domain? ----------
   Every wrong domain has numbers on both sides of 0, so there f(−t) = f(t) for a small t. "x ≥ 2" would also
   work, so nothing like that is ever an option. */
const ALL_X = "all real numbers";
function dealWhole() {
  for (;;) {
    const a = pick([ratio(3), ratio(-3), ratio(1, 2), ratio(1, 3), ratio(-1, 3), ratio(1, 4), ratio(-1, 4), ratio(1, 5), ratio(-1, 5)]), s = sign(), up = isPlus(a) ? 1 : -1;
    const spec = curveSpec([{ of: "x", a: aVal(a), side: 0, role: "f", name: "f" }], { w: 288, h: 170, unit: 18, ox: randInt(-4, 4), oy: -up * randInt(1, 3),
      say: `A sketch to scale of the graph of f. It is a ${isPlus(a) ? "happy" : "sad"} parabola with its turning point at O.` });
    if (spec) return { a, s, spec, up, over: [randInt(2, 6), randInt(2, 6)] };
  }
}
function wholeQ({ a, s, spec, up, over: [m, n] }) {
  const wrongs = [eqn(`x ≥ ${C(-m)}`), eqn(`x ≤ ${C(n)}`), ALL_X];
  return withHints(mc(CON_CUT, `${fEq({ a })}<br>The inverse of f is not a function. Which domain of f makes the inverse a function?<br>${renderRelation(spec)}`, domT("x", s), wrongs, { layout: "grid2", solution: [
    { s: "a horizontal line cuts the whole graph 2 times", r: "so the inverse of the whole graph is not a function" },
    { s: `${wrongs[0]}<br>${wrongs[1]}<br>${ALL_X}`, r: "these domains still have x-values on both sides of 0, so the line can still cut the graph 2 times" },
    { s: domT("x", s), r: `only the ${s > 0 ? "right" : "left"} half is left, and a horizontal line cuts it only once` },
  ] }), [
    "The inverse is a function if a horizontal line can cut the graph of f only once.",
    hintLines("Here is a dashed horizontal line. It cuts the graph once on the left of the y-axis, and once on the right:", renderRelation({ ...spec, test: { h: up * 1.8 } })),
    "So we may keep only one half of the parabola. The turning point is where the two halves meet.",
    "Test each domain. Does it still have x-values on both sides of 0? Then the line can still cut the graph twice.",
  ]);
}

/* ---------- 2. x ≥ 0, so the plus root ---------- */
const swapOnly = ({ a, s }) => tapPart("Swap x and y. Which line is right?", restr(`x = ${sqT(a, "y")}`, "y", s),
  [restr(`x = ${sqT(a, "y")}`, "x", s), restr(`y² = ${mTerm(a)}`, "y", s), restr(`x = ${sqT(negA(a), "y")}`, "y", s)], swapHints(a, s));
const aloneOnly = ({ a }) => tapPart("Get y² alone. Which line is right?", eqn(`y² = ${overA(a)}`), [eqn(`y² = ${overA(flipA(a))}`), eqn(`y² = x ${MINUS} ${C(a.p)}`), eqn(`y² = ${overA(negA(a))}`)], [
  "Now we want to make y the subject. That means y must stand alone. We start by getting y² alone.",
  `Look at your line in Step 1. ${aloneHint(a)}`,
]);
const rootOnly = ({ a }) => tapPart("Take the square root on both sides. Which line is right?", eqn(`y = ${rootT(PM, a)}`), [eqn(`y = ${rootT(PM, flipA(a))}`), eqn(`y = ${PM}${overA(a)}`), eqn(`y = ${PM}${C(a.p)}√x`)], [
  "Look at your line in Step 2. We have y², but we want y. The opposite of a square is a square root.",
  TWO_ROOTS,
  "So write ± in front of the root. It means: plus or minus. The whole other side goes under the root.",
]);
const plusParts = (g) => [swapOnly(g), aloneOnly(g), rootOnly(g), signPart(g.a, g.s, []), inversePart(g.a, g.s, [
  "Look at your line in Step 3. It still has two signs. Keep only the sign that you chose in Step 4.", THIS_INV])];

/* ---------- 3. x ≤ 0, so the minus root ---------- */
const rootLine = (a) => hintLines("Take the square root on both sides. A square root gives two signs:", eqn(`y = ${rootT(PM, a)}`));
const minusParts = (g) => [swapAlonePart(g.a, g.s), signPart(g.a, g.s, [rootLine(g.a)]), inversePart(g.a, g.s, [
  "The root comes from your line in Step 1. The whole side with the x goes under it.",
  "Write the sign that you chose in Step 2 in front of the root.", THIS_INV])];

/* ---------- 4. a < 0: a minus under the root ---------- */
/* one x-value that shows it: −(−12)/3 = 4, or −5 × (−5) = 25 */
const underRoot = (a) => (a.q > 1 ? { x: -a.q, line: eqn(`${C(-a.q)} × (${C(-a.q)}) = ${a.q ** 2}`) } : { x: 4 * a.p, line: eqn(`${overA(a, `(${C(4 * a.p)})`)} = 4`) });
const negDomain = ({ a, s }) => tapPart(`What is the domain of ${INV}, and why?`, `${domT("x", -1)}, because the y-values of f are 0 or negative`, [
  `${domT("x", 1)}, because the y-values of f are 0 or positive`,
  s > 0 ? `${domT("x", 1)}, because that is the domain of f` : `all real numbers, because ${INV} has no restriction`,
  "no x-values, because a square is never negative"], [
  `The domain of ${INV} is the same as the range of f. So look at the y-values of f.`,
  "x² is never negative. It is 0 or positive.",
  `In f, the x² is multiplied by ${eqn(mTerm(a, ""))}. What does the minus do to the sign of the y-values?`,
]);
const negParts = (g) => {
  const t = underRoot(g.a);
  return [swapAlonePart(g.a, g.s), negDomain(g), signPart(g.a, g.s, [rootLine(g.a),
    hintLines(`The minus under the root is not a mistake. In Step 2 you saw which x-values we use here. For example, put in ${eqn(`x = ${C(t.x)}`)} under the root:`, t.line, "That is positive, so we can take its root.")]),
  inversePart(g.a, g.s, ["The root comes from your line in Step 1. The whole side with the x goes under it, and its minus goes with it.",
    "Write the sign that you chose in Step 3 in front of the root.", THIS_INV])];
};
const longInverse = (parts) => (g) => longTap(CON_ROOT, `${fEq(g)}<br>What is ${FINV}?`, parts(g), { solution: solutionOf(g) });
const solutionOf = ({ a, s }) => {
  const L = parabolaSteps(a, s);
  return isPlus(a) ? L : [...L.slice(0, 4), { s: `domain of ${INV}: ${domT("x", -1)}`, r: `x is 0 or negative, so ${eqn(overA(a))} is 0 or positive. The minus under the root is fine` }, L[4]];
};

/* ---------- 5. two ways ---------- */
const bothT = (x, y) => `${x} or ${y}`;
const bothWays = (t = randInt(1, 5)) => tapPart("In which two ways can we restrict the domain of f?", bothT(domT("x", 1), domT("x", -1)),
  [bothT(eqn(`x ≥ ${C(-t)}`), eqn(`x ≤ ${C(t)}`)), bothT(eqn(`x ≥ ${C(t)}`), eqn(`x ≤ ${C(t)}`)), bothT(domT("x", 1), ALL_X)], [
    "The inverse is a function if a horizontal line can cut the graph of f only once. So we may keep only one half of the parabola.",
    "The two halves of a parabola meet at the turning point. So that is where we must cut it.",
    "What is the x-value of the turning point of f? One half lies on its right side, and the other half lies on its left side.",
  ]);
const rootBoth = ({ a }) => tapPart("Swap x and y, and make y the subject. Which line is right?", eqn(`y = ${rootT(PM, a)}`), [eqn(`y = ${rootT(PM, flipA(a))}`), eqn(`y = ${rootT(PM, negA(a))}`), eqn(`y = ${PM}${overA(a)}`)], [
  swapHints(a, 0)[0],
  hintLines("Now swap x and y:", eqn(`x = ${sqT(a, "y")}`)),
  `Get y² alone. ${aloneHint(a)}`,
  "Then take the square root on both sides. Two numbers have the same square, so write ± in front of the root.",
]);
const half = ({ a }, s) => inversePart(a, s, [
  `For ${INV}, we swap x and y. So the restriction ${domT("x", s)} on f becomes a restriction on y: ${domT("y", s)}.`,
  `Remember, the restriction on f is now ${domT("x", s)}. So ${INV} may give only y-values that are 0 or ${s > 0 ? "positive" : "negative"}. Look at your line in Step 2. Which sign in front of the square root gives only those y-values? Keep only that sign.`,
], `${s > 0 ? "First way" : "Second way"}: ${domT("x", s)}. What is ${FINV}?`);
const waysParts = (g) => [bothWays(g.t), rootBoth(g), half(g, 1), half(g, -1)];
const pairT = (a, up, down) => `${domT("x", 1)}: ${fInv(up, a)}<br>${domT("x", -1)}: ${fInv(down, a)}`;
const longWays = (g) => {
  const { a } = g, bad = isPlus(a) ? flipA(a) : negA(a), right = pairT(a, "", MINUS), L = parabolaSteps(a, 1);
  return longTap(CON_CUT, `${fEq(g)}<br>The inverse of f is not a function. Restrict the domain of f in two ways. For each way, find ${FINV}.`, waysParts(g), {
    options: shuffled([{ label: right, correct: true }, ...[pairT(a, MINUS, ""), pairT(bad, "", MINUS), pairT(bad, MINUS, "")].map((label) => ({ label, correct: false }))]), solution: [
      { s: bothT(domT("x", 1), domT("x", -1)), r: "keep one half of the parabola: cut it at the turning point" },
      { s: eqn(`x = ${sqT(a, "y")}`), r: "write y in the place of f(x), and swap x and y" },
      L[2], L[3],
      { s: right, r: `${domT("x", 1)} on f becomes ${domT("y", 1)} for ${INV}: the plus. ${domT("x", -1)} on f becomes ${domT("y", -1)} for ${INV}: the minus` },
    ] });
};

/* ---------- 6. which graph? ----------
   P lies on f. The wrong graphs: the other root, and the reflection of f in an axis that has a quadrant of its own */
const SPOTS = [[1, 3], [2, 1], [2, 3], [2, 5], [3, 2], [3, 4], [3, 5], [4, 3], [4, 5]];
function dealGraphs() {
  for (;;) {
    const [px, py] = pick(SPOTS), s = sign(), k = sign(), x = s * px, y = k * py, a = y / (x * x), names = ["A", "B", "C"];
    // f lies in the quadrant (s, k), so f⁻¹ in (k, s) and the other root in (k, −s)
    const other = s === k ? [-s, k] : [s, -k];
    const picks = shuffled([halfInv(a, s, { right: true }), halfInv(a, -s), { of: "x", a: Math.abs(a) * other[1], side: other[0], role: "pick" }]).map((c, i) => ({ ...c, name: names[i] }));
    const right = picks.find((c) => c.right).name, curves = [...picks.map(({ right: _, ...c }) => c), halfF(a, s)];
    const spec = curveSpec(curves, { inverse: right, mirror: true, grid: true, w: 288, h: 212, unit: 17, ox: randInt(-1, 1), dots: [{ x, y, text: "P" }],
      say: `A sketch to scale of f, which is half of a parabola, the dashed line y = x, and three more graphs A, B and C. A dot shows the point P on f.` });
    if (spec) return { x, y, spec, right };
  }
}
const WAYS = ({ x, y }) => `The first number is how many blocks you go to the ${y < 0 ? "left" : "right"}. The second number is how many blocks you go ${x < 0 ? "down" : "up"}.`;
const graphParts = (g) => [
  { layout: "grid2", ...tapPart(`P lies on f. Which point lies on ${INV}?`, pointT(g.y, g.x), [pointT(g.x, -g.y), pointT(-g.x, g.y), pointT(-g.y, -g.x)], [
    hintLines("For the inverse, we swap x and y:", SWAP_LINE),
    "So the two numbers in the point change places. Their signs stay the same."]) },
  { kind: "mc", ask: `Which graph is ${INV}?`, options: ["A", "B", "C"].map((n) => ({ label: `Graph ${n}`, correct: n === g.right })), hints: [
    `${INV} goes through the point that you found in Step 1. So find that point on the sketch. Start at O.`,
    WAYS(g),
    `Which graph goes through that point? Check your answer: f and ${INV} are mirror images of each other in the dashed line ${eqn("y = x")}.`] },
];
const longGraph = (g) => longTap(CON_CUT, `${bold(`P${pointT(g.x, g.y)}`)} lies on f. Which of the graphs A, B and C is ${INV}? ${eqn("(1 block = 1 unit)")}<br>${renderRelation(g.spec)}`, graphParts(g), { solution: [
  { s: `P${pointT(g.x, g.y)}`, r: "this point lies on f" },
  { s: pointT(g.y, g.x), r: `swap x and y: this point lies on ${INV}` },
  { s: `Graph ${g.right}`, r: `the only one that goes through this point. It is also the mirror image of f in the line ${eqn("y = x")}` },
] });

/* ---------- 7. domain, range and one value ----------  k = a·r², so f⁻¹(k) = s·r. An answer 1, 2 or 3 would
   also stand in "Step 3", so a plus answer starts at 4 */
function dealValue() {
  for (;;) {
    const a = ratio(sign() * pick([3, 5, 6, 7, 10])), s = sign(), r = s > 0 ? randInt(4, 8) : randInt(2, 6), k = a.p * r * r;
    if (Math.abs(a.p) !== r && Math.abs(k) <= 250) return { a, s, r, k };
  }
}
const domRan = (x, y) => `domain: ${domT("x", x)}<br>range: ${domT("y", y)}`;
const rangePart = ({ a }) => { const k = isPlus(a) ? 1 : -1; return tapPart("What is the range of f?", domT("y", k), [domT("y", -k), eqn(`y ${k > 0 ? "≥" : "≤"} ${C(a.p)}`), ALL_X], [
  "The range is all the y-values of f.",
  "x² is never negative. It is 0 or positive.",
  `Now multiply that by ${C(a.p)}. Are the y-values 0 or positive, or are they 0 or negative?`]); };
const bothPart = ({ a, s }) => { const k = isPlus(a) ? 1 : -1; return tapPart(`What are the domain and the range of ${INV}?`, domRan(k, s), [[k, -s], [-k, s], [-k, -s]].map(([x, y]) => domRan(x, y)), [
  `To get ${INV}, we swap x and y. So the domain and the range swap too.`,
  `The domain of ${INV} is the same as the range of f. That is your answer in Step 1. Write x in the place of y.`,
  `The range of ${INV} is the same as the domain of f. It stands in the question. Write y in the place of x.`]); };
const valueInverse = ({ a, s }) => inversePart(a, s, [
  hintLines("Write y in the place of f(x), and then swap x and y:", eqn(`x = ${sqT(a, "y")}`)),
  `Get y² alone. ${aloneHint(a)}`,
  "Take the square root on both sides. That gives two signs, plus and minus.",
  `Look at the range of ${INV} in Step 2. Keep the sign that gives those y-values.`]);
const under = ({ a, k }) => overA(a, isPlus(a) ? C(k) : `(${C(k)})`);
const valueLine = (g) => eqn(`${INV}(${C(g.k)}) = ${signT(g.s)}√(${under(g)})`);
const valuePart = (g) => calcPart(`What is ${INV}(${C(g.k)})?`, `${INV}(${C(g.k)})`, g.s * g.r, [
  hintLines(`Put ${C(g.k)} in the place of x in your answer of Step 3${isPlus(g.a) ? "" : ". Use brackets"}:`, valueLine(g)),
  hintLines(`Work out what is under the root first${isPlus(g.a) ? "" : ". A minus and a minus give a plus"}:`, eqn(`${under(g)} = ${g.r ** 2}`)),
  `Now take the root of that number. ${g.s < 0 ? "The minus in front of the root stays." : "There is no minus in front of the root, so the answer is positive."}`]);
const valueParts = (g) => [rangePart(g), bothPart(g), valueInverse(g), valuePart(g)];
const longValue = (g) => {
  const L = parabolaSteps(g.a, g.s), k = isPlus(g.a) ? 1 : -1, ans = eqn(`${INV}(${C(g.k)}) = ${C(g.s * g.r)}`);
  return withHints(calcQ(CON_ROOT, `${fEq(g)}<br>Find the domain and the range of ${INV}. Then find ${eqn(`${INV}(${C(g.k)})`)}.`, g.s * g.r, { allowNeg: true, answerLabel: ans, solution: [
    { s: `range of f: ${domT("y", k)}`, r: `x² is 0 or positive, and it is multiplied by ${C(g.a.p)}` },
    { s: domRan(k, g.s), r: "swap x and y: the domain and the range swap" },
    L[3], { ...L[4], r: `the range of ${INV} is ${domT("y", g.s)}, so we keep the ${g.s > 0 ? "plus" : "minus"}` },
    { s: `${valueLine(g)}<br>${ans}`, r: `put ${C(g.k)} in the place of x` },
  ] }), flatHints(valueParts(g)));
};

/* [id, concept, deal, long question, the parts (null: one tap, no steps)] */
const PROBLEMS = [
  ["restrictWhich", CON_CUT, dealWhole, wholeQ, null],
  ["inversePlus", CON_ROOT, () => ({ a: dealA(1), s: 1 }), longInverse(plusParts), plusParts],
  ["inverseMinus", CON_ROOT, () => ({ a: dealA(1, 0.4), s: -1 }), longInverse(minusParts), minusParts],
  ["inverseNegA", CON_ROOT, () => ({ a: dealA(-1, 0.3), s: sign() }), longInverse(negParts), negParts],
  ["twoWays", CON_CUT, () => ({ a: dealA(sign(), 0.3), t: randInt(1, 5) }), longWays, waysParts],
  ["whichGraph", CON_CUT, dealGraphs, longGraph, graphParts],
  ["domainRangeValue", CON_ROOT, dealValue, longValue, valueParts],
];

export const questInv3 = {
  id: "inv3",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => ({ id, concept, gen: () => guarded(() => { const g = deal(); return wholeQuestion(parts ? inSteps(long(g), parts(g)) : long(g)); }) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => wholeQuestion(long(deal()))) })),
};
