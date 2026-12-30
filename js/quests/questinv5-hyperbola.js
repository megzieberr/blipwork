/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv5: Hyperbola and its inverse
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the fifth round of the chapter. Built 29 Dec 2026 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  ownInverse       f(x) = 8/x: find f⁻¹. It is f itself, its own mirror image in y = x
     2  asymptotesSwap   the asymptotes of f (keypad), and then those of f⁻¹
     3  domainRange      domain and range of f, and then of f⁻¹
     4  inverseSteps     f(x) = 8/(x − 3) + 5: find f⁻¹(x), every line of the working
     5  inverseBig       the same with a minus on top, in bigger steps
     6  whichGraph       a sketch of f with its asymptotes: which of the sketches A, B, C and D is f⁻¹?
     7  fromAsymptotes   the asymptotes and one point: find a, then f(x), then f⁻¹(x)

   Megan's method (booklet p.133 to 135, 2027 lesson 8) and the shared steps: "HYPERBOLAS" in _inv12.js.
   Steps: 4, 3, 3, 5, 3, 3, 5.
   What is never dealt: her own functions (HERS), a = 1, p or q = 0 (except in problem 1), |p| = |q| (then f is
   its own inverse, or a swap slip looks right), |a| = |p| or |q|, 8 as p or q (the concept cards), a sketch
   without a clear place for every number (verifyHyperbolas).
   ============================================================ */
import { pick, randInt, shuffled } from "../ui.js";
import { C } from "../patternlib.js";
import { guarded, inSteps, hintLines, tapPart, calcPart, tailNum, wideFrac, MINUS } from "./_seq12.js";
import {
  INV, bold, eqn, FINV, pointT, longTap, wholeQuestion, THIS_INV, lessP, takeP,
  hypFrac, hypT, invHyp, fHyp, fInvHyp, asyT, notT, domRanNot, NO_ZERO, NEVER_ZERO, swapHintsHyp, takeQHint, asySwapPart, hypSteps, hypSpec, hypSpecNear,
  signed } from "./_inv12.js";
import { renderRelation } from "../engine/relation-graph.js";

/* concept ids (js/concepts/inv12.js) */
const CON_SWAP = "invHyperbola";
const CON_FORM = "invHyperbolaForm";

/* [a, p, q] of the functions in her own book and lessons. The last one is the homework with x = 2 and y = −1 */
const HERS = [[2, 1, 3], [1, 2, 1], [1, 2, -1], [1, -3, -2], [3, 1, 0], [4, -1, -2], [3, -2, -1], [1, -1, -3], [2, 3, 4], [3, 2, -1]];
const HERS_OWN = [4, 6, -3, -8];
const sign = () => pick([-1, 1]);
const some = (lo, hi) => sign() * randInt(lo, hi);
const farApart = (a, p, q) => new Set([a, p, q].map(Math.abs)).size === 3;
function dealHyp({ s = sign(), maxPQ = 7 } = {}) {
  for (;;) {
    const a = s * randInt(2, 9), p = some(1, maxPQ), q = some(1, maxPQ);
    if (farApart(a, p, q) && !(p === 2 && q === -1) && !HERS.some((h) => h[0] === a && h[1] === p && h[2] === q)) return { a, p, q };
  }
}

/* ---------- 1. a/x is its own inverse ---------- */
function dealOwn() {
  for (;;) { const a = some(2, 25); if (!HERS_OWN.includes(a)) return { a, p: 0, q: 0 }; }
}
const ownSketch = ({ a }) => renderRelation(hypSpec([{ a, p: 0, q: 0, role: "f", name: "f" }], { mirror: true, w: 260, h: 170, unit: 32 / Math.sqrt(Math.abs(a)), near: 9,
  say: "A sketch to scale of the graph of f, a hyperbola with two branches, and the dashed line y = x." }));
const SAME = `${INV} is the same as f. So the graph of f is its own mirror image in the line ${eqn("y = x")}`;
const ownParts = (g) => { const { a } = g, n = C(a), f = (top, bottom) => wideFrac(top, bottom); return [
  tapPart("Swap x and y. Which line is right?", eqn(`x = ${f(n, "y")}`), [eqn(`x = ${f("y", n)}`), eqn(`x = ${f(C(-a), "y")}`), eqn(`y = ${f("x", n)}`)], [
    hintLines("First write y in the place of f(x):", eqn(`y = ${f(n, "x")}`)),
    "Now swap x and y. Write x where you see y, and write y where you see x. The number stays where it is."]),
  tapPart("Get y out of the bottom of the fraction. Which line is right?", eqn(`xy = ${n}`), [eqn(`x = ${n}y`), eqn(`x + y = ${n}`), eqn(`${f("x", "y")} = ${n}`)], [
    "We want y alone. But y is in the bottom of the fraction. So we first get it out of there.",
    `Look at your line in Step 1. ${n} is divided by y. The opposite of divide is multiply. So multiply both sides by y.`,
    `On the right side, the y in the bottom cancels. Only ${n} is left there. On the left side, x is now multiplied by y.`]),
  tapPart(`What is ${FINV}?`, eqn(`${FINV} = ${f(n, "x")}`), [eqn(`${FINV} = ${f("x", n)}`), eqn(`${FINV} = ${f(C(-a), "x")}`), eqn(`${FINV} = ${n}x`)], [
    "Look at your line in Step 2. y is multiplied by x. The opposite of multiply is divide.",
    `So divide both sides by x. On the left side, the x cancels, and y stands alone.`, THIS_INV]),
  tapPart(`Compare ${INV} with f. What do you notice?`, SAME, [
    `${INV} is the same as f. So the graph of f is the line ${eqn("y = x")}`,
    `${INV} is the same as f. So f does not have an inverse`,
    `${INV} is not the same as f. So their graphs are two different hyperbolas`], [
    `Look at the equation of f in the question, and at your equation of ${INV} in Step 3. Is anything different?`,
    `The graph of an inverse is always the mirror image of the graph of f in the line ${eqn("y = x")}.`,
    hintLines(`Here is the graph of f, with the dashed line ${eqn("y = x")}. Fold the picture on the dashed line in your mind. Where does each branch land?`, ownSketch(g))]),
]; };
const longOwn = (g) => { const n = C(g.a); return longTap(CON_FORM, `${bold(eqn(`f(x) = ${wideFrac(n, "x")}`))}<br>On the graph of f, every y-value has only one x-value. So this time, we do not have to restrict the domain.<br>Find the inverse of f. What do you notice?`, ownParts(g), { solution: [
  { s: eqn(`y = ${wideFrac(n, "x")}`), r: "write y in the place of f(x)" },
  { s: eqn(`x = ${wideFrac(n, "y")}`), r: "swap x and y" },
  { s: eqn(`xy = ${n}`), r: "multiply both sides by y, to get it out of the bottom" },
  { s: eqn(`${FINV} = ${wideFrac(n, "x")}`), r: "divide both sides by x" },
  { s: SAME, r: "f has not moved left, right, up or down, so its asymptotes are the two axes. Swap the axes, and you get the same two axes" },
] }); };

/* ---------- 2. the asymptotes swap ---------- */
const swapParts = (g) => [
  calcPart("For which x-value does f have a vertical asymptote?", "x", g.p, [
    "An asymptote is a line that the graph gets closer and closer to, but never touches. A vertical asymptote goes straight up and down.",
    NO_ZERO,
    `Look at the bottom of the fraction. Which x-value makes it 0? The graph has no point there. So that is where the vertical asymptote stands. Or read it from the equation: in ${eqn(`y = ${wideFrac("a", `x ${MINUS} p`)} + q`)}, the vertical asymptote is ${eqn("x = p")}.`]),
  calcPart("For which y-value does f have a horizontal asymptote?", "y", g.q, [
    "A horizontal asymptote lies flat, from left to right. It stands at the y-value that f can never have.",
    NEVER_ZERO,
    `Put your finger over the fraction. Look at what is left, with its sign. Can y ever be equal to that number? Or read it from the equation: in ${eqn(`y = ${wideFrac("a", `x ${MINUS} p`)} + q`)}, the horizontal asymptote is ${eqn("y = q")}.`]),
  asySwapPart(g, "in Step 1 and Step 2")];
const longSwap = (g) => { const { p, q } = g; return longTap(CON_SWAP, `${bold(fHyp(g))}<br>Find the two asymptotes of f. Then find the two asymptotes of ${INV}.`, swapParts(g), { solution: [
  { s: `vertical asymptote of f: ${eqn(`x = ${C(p)}`)}`, r: `if ${eqn(`x = ${C(p)}`)}, then the bottom of the fraction is 0, and we cannot divide by 0` },
  { s: `horizontal asymptote of f: ${eqn(`y = ${C(q)}`)}`, r: `the fraction is never 0, so y is never ${C(q)}` },
  { s: asyT(q, p), r: `swap x and y: these are the asymptotes of ${INV}` },
] }); };

/* ---------- 3. the domain and the range swap ---------- */
const domParts = (g) => { const { p, q } = g; return [
  { layout: "grid2", ...tapPart("What is the domain of f?", notT("x", p), [notT("x", -p), notT("x", q), eqn("x ∈ ℝ")], [
    hintLines("The domain is all the x-values that we may use. These two signs help us to write it:", "x ∈ ℝ means: x can be any real number", "≠ means: is not equal to"),
    NO_ZERO,
    "Look at the bottom of the fraction. Which x-value makes it 0? That is the only x-value that we may not use."]) },
  { layout: "grid2", ...tapPart("What is the range of f?", notT("y", q), [notT("y", -q), notT("y", p), eqn("y ∈ ℝ")], [
    "The range is all the y-values of f.",
    NEVER_ZERO,
    "Put your finger over the fraction. Look at what is left, with its sign. y can never be equal to that number. Every other y-value is possible."]) },
  tapPart(`What are the domain and the range of ${INV}?`, domRanNot(q, p), [domRanNot(p, q), domRanNot(-q, -p), domRanNot(q, -p)], [
    `To get ${INV}, we swap x and y. So the domain and the range swap too.`,
    `The domain of ${INV} is the same as the range of f. Look at your answer in Step 2. Write x in the place of y.`,
    `The range of ${INV} is the same as the domain of f. Look at your answer in Step 1. Write y in the place of x.`])]; };
const longDom = (g) => { const { p, q } = g; return longTap(CON_SWAP, `${bold(fHyp(g))}<br>Find the domain and the range of f. Then find the domain and the range of ${INV}.`, domParts(g), { solution: [
  { s: `domain of f: ${notT("x", p)}`, r: `if ${eqn(`x = ${C(p)}`)}, then the bottom of the fraction is 0, and we cannot divide by 0` },
  { s: `range of f: ${notT("y", q)}`, r: `the fraction is never 0, so y is never ${C(q)}` },
  { s: domRanNot(q, p), r: "swap x and y: the domain and the range swap" },
] }); };

/* ---------- 4. every line of the working ---------- */
const both = (g) => `(${lessP("x", g.q)})(${lessP("y", g.p)}) = ${C(g.a)}`;
const smallParts = (g) => {
  const { a, p, q } = g, n = C(a), x = lessP("x", q), y = lessP("y", p), F = hypFrac(a, "y", p);
  return [
    tapPart("Swap x and y. Which line is right?", eqn(`x = ${hypT(g, "y")}`), [eqn(`x = ${hypT(invHyp(g), "y")}`), eqn(`x = ${hypT({ a, p: -p, q }, "y")}`), eqn(`x = ${hypT({ a, p, q: -q }, "y")}`)], swapHintsHyp(g)),
    tapPart("Get the fraction alone. Which line is right?", eqn(`${x} = ${F}`), [eqn(`${lessP("x", -q)} = ${F}`), eqn(`${x} = ${hypFrac(a, "y", -p)}`), eqn(`x = ${wideFrac(n, `${y}${tailNum(-q)}`)}`)], [
      "Now we want to make y the subject. That means y must stand alone. We start by getting the whole fraction alone.",
      `Look at your line in Step 1. ${takeQHint(g)}`]),
    tapPart(`Get ${eqn(y)} out of the bottom. Which line is right?`, eqn(both(g)), [eqn(`x${tailNum(-q)}(${y}) = ${n}`), eqn(`${x} = ${n}(${y})`), eqn(`(${x}) + (${y}) = ${n}`)], [
      `Look at your line in Step 2. ${n} is divided by ${eqn(y)}. The opposite of divide is multiply. So multiply both sides by ${eqn(y)}.`,
      `On the right side, the ${eqn(y)} in the bottom cancels. Only ${n} is left there.`,
      `The left side has two terms. The whole left side is multiplied, so it needs brackets. ${eqn(y)} also needs brackets.`]),
    tapPart(`Get ${eqn(y)} alone. Which line is right?`, eqn(`${y} = ${hypFrac(a, "x", q)}`), [eqn(`${y} = ${wideFrac(x, n)}`), eqn(`${y} = ${n} ${MINUS} (${x})`), eqn(`${y} = ${wideFrac(n, "x")}${tailNum(-q)}`)], [
      `Look at your line in Step 3. ${eqn(y)} is multiplied by ${eqn(`(${x})`)}. The opposite of multiply is divide.`,
      `So divide both sides by ${eqn(`(${x})`)}. On the left side, it cancels. On the right side, the whole ${eqn(x)} goes to the bottom.`]),
    inversePart(g, [takeP(p), THIS_INV]),
  ];
};
/* the last line. Wrong: p not changed, f itself, the sign in the bottom changed, or (a < 0) the minus lost */
const inversePart = (g, back) => { const v = invHyp(g); return tapPart(`What is ${FINV}?`, fInvHyp(v), [fInvHyp({ ...v, q: -v.q }), fInvHyp(g), fInvHyp(g.a < 0 ? { ...v, a: -v.a } : { ...v, p: -v.p })], back); };
const longInverse = (parts) => (g) => longTap(CON_FORM, `${bold(fHyp(g))}<br>What is ${FINV}?`, parts(g), { solution: hypSteps(g) });

/* ---------- 5. a minus on top, bigger steps ---------- */
const bigParts = (g) => {
  const { a, p, q } = g, n = C(a), x = lessP("x", q), y = lessP("y", p), F = hypFrac(a, "y", p);
  return [
    tapPart("Swap x and y, and get the fraction alone. Which line is right?", eqn(`${x} = ${F}`), [eqn(`${lessP("x", -q)} = ${F}`), eqn(`${x} = ${hypFrac(-a, "y", p)}`), eqn(`${lessP("x", p)} = ${hypFrac(a, "y", q)}`)], [
      swapHintsHyp(g)[0],
      hintLines("Now swap x and y. The numbers and the minus on top stay where they are:", eqn(`x = ${hypT(g, "y")}`)),
      `We want the fraction alone. ${takeQHint(g)}`]),
    tapPart(`Get ${eqn(y)} alone. Which line is right?`, eqn(`${y} = ${hypFrac(a, "x", q)}`), [eqn(`${y} = ${hypFrac(-a, "x", q)}`), eqn(`${y} = ${wideFrac(x, n)}`), eqn(`${y} = ${hypFrac(a, "x", -q)}`)], [
      `Look at your line in Step 1. ${eqn(y)} is in the bottom of the fraction. So first get it out of there.`,
      hintLines(`Multiply both sides by ${eqn(y)}:`, eqn(both(g))),
      `Now ${eqn(y)} is multiplied by ${eqn(`(${x})`)}. Do the opposite: divide both sides by ${eqn(`(${x})`)}. The minus stays on top, with the ${C(-a)}.`]),
    inversePart(g, [takeP(p), THIS_INV]),
  ];
};

/* ---------- 6. which graph? ----------
   All four sketches have the same size of a. Two of them have the right asymptotes: f⁻¹, and the one with its
   branches in the other two corners. The other two: the asymptotes not swapped, and swapped with a wrong sign */
const NAMES = ["A", "B", "C", "D"];
const drawnOnce = new Map();      // the same graph gives the same sketch, so look for its clear places only once
const small = (c) => { const key = [c.a, c.p, c.q].join(); if (!drawnOnce.has(key)) drawnOnce.set(key, hypSpecNear([{ ...c, role: "pick", numbers: true }], [c.p, c.q], { w: 138, h: 126, unit: 9,
  say: "A small sketch of a hyperbola, with its two dashed asymptotes." })); return drawnOnce.get(key); };
function dealGraphs() {
  const slip = pick([(p, q) => [-q, p], (p, q) => [q, -p], (p, q) => [-q, -p]]);      // chosen first, so that all three come up
  for (;;) {
    const a = sign() * pick([3, 4]), p = some(2, 4), q = some(2, 4);
    if (Math.abs(p) === Math.abs(q) || HERS.some((h) => h[1] === p && h[2] === q)) continue;
    const spec = hypSpecNear([{ a, p, q, role: "f", name: "f", numbers: true }], [p + randInt(-3, 3), q], { w: 288, h: 150, unit: 12,
      say: "A sketch to scale of the graph of f, a hyperbola with two branches and two dashed asymptotes. The numbers of the asymptotes stand on the axes." });
    const [sp, sq] = slip(p, q), picks = [{ a, p: q, q: p, right: true }, { a: -a, p: q, q: p }, { a, p, q }, { a, p: sp, q: sq }].map(({ right, ...c }) => ({ right: !!right, spec: small(c) }));
    if (spec && picks.every((c) => c.spec)) return { a, p, q, spec, picks: shuffled(picks).map((c, i) => ({ ...c, name: NAMES[i] })) };
  }
}
/* the sketch fills its button nearly to the edge */
const picLabel = (c) => `<b>Graph ${c.name}</b> <div class="opt-pic">${renderRelation(c.spec)}</div>`;
const corners = (a) => (a > 0 ? ["top right", "bottom left"] : ["top left", "bottom right"]);
const graphParts = (g) => {
  const { a, p, q } = g, [one, two] = corners(a);
  return [
    tapPart("What are the asymptotes of f?", asyT(p, q), [asyT(q, p), asyT(-p, -q), asyT(p, -q)], [
      "The two dashed lines on the sketch are the asymptotes. The graph gets closer and closer to them, but never touches them.",
      "One dashed line goes straight up and down. All its points have the same x-value. Read that number where the dashed line cuts the x-axis.",
      "The other dashed line lies flat. All its points have the same y-value. Read that number where the dashed line cuts the y-axis."]),
    asySwapPart(g, "in Step 1"),
    { kind: "mc", layout: "grid2", ask: `Which graph is ${INV}?`, options: g.picks.map((c) => ({ label: picLabel(c), correct: c.right })), hints: [
      "Look at the dashed lines first. Find the graphs that have your two asymptotes of Step 2.",
      "Two of the graphs have those asymptotes. So now we must also look at where the two branches are.",
      `Look at the point where the two dashed lines of f cut each other. The branches of f are at the ${one} and at the ${two} of that point.`,
      `${INV} is the mirror image of f in the line ${eqn("y = x")}. In that mirror, ${a > 0 ? "top right stays top right, and bottom left stays bottom left" : "top left becomes bottom right, and bottom right becomes top left"}. So the branches of ${INV} are in the same two corners as the branches of f.`] }];
};
const longGraph = (g) => {
  const { a, p, q } = g, right = `Graph ${g.picks.find((c) => c.right).name}`, [one, two] = corners(a);
  return longTap(CON_SWAP, `The sketch shows f with its two asymptotes. Which graph is ${INV}?<br>${renderRelation(g.spec)}`, graphParts(g), { layout: "grid2", answerLabel: right, solution: [
    { s: `asymptotes of f: ${asyT(p, q)}`, r: "read them where the dashed lines cut the axes" },
    { s: `asymptotes of ${INV}: ${asyT(q, p)}`, r: "swap x and y" },
    { s: `the branches are at the ${one} and at the ${two}`, r: `the same two corners as on f, because f and ${INV} are mirror images of each other in the line ${eqn("y = x")}` },
    { s: right, r: "the only graph with these asymptotes and with its branches in these corners" },
  ] });
};

/* ---------- 7. from the asymptotes and one point ----------  the point (p + d ; q + k), so a = d · k */
function dealPoint() {
  for (;;) {
    const p = some(1, 6), q = some(1, 6), d = some(2, 5), k = some(1, 6), a = d * k, X = p + d, Y = q + k;
    if (!farApart(a, p, q) || Math.abs(a) > 24 || Math.abs(a) < 2 || (p === 2 && q === -1)) continue;
    if (X && Y && Math.abs(X) !== Math.abs(Y) && Y !== p && !HERS.some((h) => h[0] === a && h[1] === p && h[2] === q)) return { a, p, q, d, k, X, Y };
  }
}
/* "2 = a/(5 − 3) − 1" */
const putIn = (Y, top, X, { p, q }) => eqn(`${C(Y)} = ${hypFrac(top, typeof X === "number" ? C(X) : X, p)}${tailNum(q)}`);
const STANDARD = `f(x) = ${wideFrac("a", `x ${MINUS} p`)} + q`;
const fWithA = (p, q) => fHyp({ a: "a", p, q });
const fEqPart = (g) => tapPart("What is the equation of f?", fHyp(g), [fHyp({ ...g, a: -g.a }), fHyp(invHyp(g)), fHyp({ ...g, p: -g.p })], [
  "Look at your line in Step 1. Put your value of a in the place of a. Everything else stays the same."]);
const pointParts = (g) => {
  const { a, p, q, d, k, X, Y } = g;
  return [
    tapPart("Put the asymptotes into the equation. Which line is right?", fWithA(p, q), [fWithA(q, p), fWithA(-p, q), fWithA(p, -q)], [
      hintLines("In the equation, p comes from the vertical asymptote, and q comes from the horizontal asymptote:", eqn("x = p"), eqn("y = q")),
      `p stands in the bottom of the fraction, with a minus in front of it. So the sign of the value that you put into p flips. Our ${C(p)} becomes ${signed(-p)} when we substitute it.`,
      `q stands behind the fraction. Your q is ${q < 0 ? "negative, so write a minus" : "positive, so write a plus"} there.`]),
    tapPart("Now put in the point. Which line is right?", putIn(Y, "a", X, g), [putIn(X, "a", Y, g), putIn(Y, "a", X, { p: -p, q }), putIn(Y, C(X), "a", g)], [
      "We want to find the value of a. The point lies on f. So its x-value and its y-value must fit into the equation of f.",
      `In ${pointT(X, Y)}, the first number is x and the second number is y.`,
      "Take your line in Step 1. Write the y-value in the place of f(x), and the x-value in the place of x. The a stays, because we do not know it yet."]),
    calcPart("What is a?", "a", a, [
      hintLines("Look at your line in Step 2. Work out the bottom of the fraction first:", eqn(`${C(X)}${tailNum(-p)} = ${C(d)}`)),
      hintLines(`Then take the ${eqn(`${q < 0 ? MINUS : "+"} ${C(Math.abs(q))}`)} over to the other side of the =. Its sign changes:`, eqn(`${C(Y)}${tailNum(-q)} = ${wideFrac("a", C(d))}`)),
      hintLines("Work out the left side:", eqn(`${C(k)} = ${wideFrac("a", C(d))}`)),
      `Now a is divided by ${C(d)}. Do the opposite: multiply both sides by ${C(d)}.`]),
    fEqPart(g),
    inversePart(g, [
      hintLines("Write y in the place of f(x), and then swap x and y:", eqn(`x = ${hypT(g, "y")}`)),
      hintLines(`Take the ${eqn(`${q < 0 ? MINUS : "+"} ${C(Math.abs(q))}`)} over. Then multiply both sides by ${eqn(lessP("y", p))}:`, eqn(both(g))),
      `Divide both sides by ${eqn(`(${lessP("x", q)})`)}. Then take the ${eqn(`${p < 0 ? "+" : MINUS} ${C(Math.abs(p))}`)} next to y over to the other side.`,
      `Check your answer: the two asymptotes of ${INV} must be the asymptotes of f, but swapped.`]),
  ];
};
const longPoint = (g) => {
  const { a, p, q, d, k, X, Y } = g, L = hypSteps(g);
  return longTap(CON_FORM, `${bold(eqn(STANDARD))}<br>The asymptotes of f are ${asyT(p, q)}. The point ${pointT(X, Y)} lies on f. Find the equation of f. Then find ${FINV}.`, pointParts(g), { solution: [
    { s: fWithA(p, q), r: "p comes from the vertical asymptote, and q from the horizontal asymptote" },
    { s: putIn(Y, "a", X, g), r: `put the point ${pointT(X, Y)} in` },
    { s: eqn(`${C(k)} = ${wideFrac("a", C(d))}`), r: `work out the bottom, and take the ${eqn(`${q < 0 ? MINUS : "+"} ${C(Math.abs(q))}`)} over` },
    { s: eqn(`a = ${C(a)}`), r: `multiply both sides by ${C(d)}` },
    { s: fHyp(g), r: "this is the equation of f" },
    ...L.slice(1),
  ] });
};

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["ownInverse", CON_FORM, dealOwn, longOwn, ownParts],
  ["asymptotesSwap", CON_SWAP, dealHyp, longSwap, swapParts],
  ["domainRange", CON_SWAP, dealHyp, longDom, domParts],
  ["inverseSteps", CON_FORM, () => dealHyp({ s: 1 }), longInverse(smallParts), smallParts],
  ["inverseBig", CON_FORM, () => dealHyp({ s: -1 }), longInverse(bigParts), bigParts],
  ["whichGraph", CON_SWAP, dealGraphs, longGraph, graphParts],
  ["fromAsymptotes", CON_FORM, dealPoint, longPoint, pointParts],
];

export const questInv5 = {
  id: "inv5",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => ({ id, concept, gen: () => guarded(() => { const g = deal(); return wholeQuestion(inSteps(long(g), parts(g))); }) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => wholeQuestion(long(deal()))) })),
};
