/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv8: Harder exponential inverses
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the eighth round of the chapter. Built 29 Dec 2026 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  shiftInverse     f(x) = b^(x − p) + q: swap, the power alone, BAP, the log, p over
     2  asymptoteDomain  the asymptote, the domain and the range of f, and then of f⁻¹
     3  intercepts       both intercepts of f, and those of f⁻¹ by swapping
     4  numberInFront    p(x) = a·bˣ: divide the number away first, and then BAP
     5  onePower         f(x) = a·(1/b)^(x − p): first one single power of b, and then the inverse
     6  logBack          k(x) = log_b(x − p): the inverse is an exponential, and the asymptotes swap
     7  mix              f and f⁻¹ in one sketch with their asymptotes, a point, and f⁻¹(x) = c without finding f⁻¹

   Megan's method (booklet p.141 to 143, 2027 lesson 9 eg.6 to eg.8 and Exam Fav 1 to 3) and the shared helpers:
   "EXPONENTIALS AND LOGS" and "… WITH SHIFTS" in _inv12.js. Steps: 5, 4, 4, 3, 4, 4, 5.
   NO log law is used or named: the learners have not done them. log with the base 1/b is the same as MINUS log with the
   base b, so linePart() throws out every wrong option that has the same values as the right one.
   What is never dealt: the base 7 and 2^(x + 1) − 4 (the concept cards), the base 10, her own functions, |p| = |q|.
   The base from a point and the domain of a log with an inequality are round inv9, inequalities are inv10. A domain here
   comes only from the range of the other function.
   ============================================================ */
import { pick, randInt } from "../ui.js";
import { C } from "../patternlib.js";
import { calcQ } from "./_patterns.js";
import { guarded, inSteps, withHints, flatHints, hintLines, tapPart, calcPart, frac, pow, logOf, tailNum, MINUS, LOG_RULE, BAP_RULE } from "./_seq12.js";
import {
  INV, bold, eqn, FINV, pointT, longTap, wholeQuestion, THIS_INV, SWAP_LINE, swapCutsPart, inverseCuts, lessP, takeP,
  powT, logT, X_REAL, Y_REAL, X_POS, Y_POS, domRan, bapList, BAP_WORDS, PUT_IN, logAsks, swapHintsExp, linePart, logV, expSpec,
  expT, expV, logShiftT, moreT, tryAt, logFracT, takeOver, WHOLE_BR, swapLineHints } from "./_inv12.js";
import { renderRelation } from "../engine/relation-graph.js";

/* concept ids (js/concepts/inv12.js) */
const CON_SHIFT = "invExpShift";
const CON_GRAPH = "invExpShiftGraph";
const CON_FRONT = "invExpFront";

const sign = () => pick([-1, 1]);
const BASES = [2, 3, 4, 5, 6, 8, 9];
const EVERY = "Every number";
/* [b, p, q] of b^(x − p) + q: hers, and the one on the concept card */
const HERS = new Set(["3,-1,-2", "2,1,3", "2,-1,-4"]);
const fIs = (g) => eqn(`f(x) = ${expT(g)}`);
const giveName = (fn) => THIS_INV.replace(FINV, `${fn}⁻¹(x)`);
/* p and q with different sizes, and none of them as big as the base */
function dealShift(max = 9) {
  for (;;) {
    const g = { b: pick(BASES), s: 1, p: sign() * randInt(1, max), q: sign() * randInt(1, max) };
    if (new Set([g.b, Math.abs(g.p), Math.abs(g.q)]).size === 3 && !HERS.has([g.b, g.p, g.q].join())) return g;
  }
}

/* ---------- 1. the inverse of b^(x − p) + q ---------- */
const shiftParts = (g) => {
  const { b: n, p, q } = g, b = C(n), X = lessP("x", q), Y = lessP("y", p), at = tryAt(q), inv = (x) => logV(n, x - q) + p, other = (x) => logV(n, x + q) + p;
  return [
    linePart("Swap x and y. Which line is right?", [eqn(`x = ${expT(g, "y")}`), inv], [[eqn(`y = ${expT(g)}`), (x) => expV(g, x)], [eqn(`x = ${expT({ ...g, p: q, q: p }, "y")}`), (x) => logV(n, x - p) + q], [eqn(`x = ${expT({ ...g, q: -q }, "y")}`), other]],
      swapHintsExp("f", (v) => expT(g, v), EVERY), at),
    linePart("Get the power alone. Which line is right?", [eqn(`${X} = ${powT(g, Y)}`), inv], [[eqn(`${lessP("x", -q)} = ${powT(g, Y)}`), other], [eqn(`${X} = ${powT(g, lessP("y", -p))}`), (x) => logV(n, x - q) - p], [eqn(`${lessP("x", p)} = ${powT(g, "y")}${tailNum(q)}`), (x) => logV(n, x - p - q)]], [
      "We want y alone. But y is stuck in the exponent. Only a log gets it out, and before we may write a log, the power must stand alone on its side of the =.",
      takeOver(q, "Behind the power"),
      `The exponent ${eqn(Y)} is one whole piece. Nothing changes inside it now.`], at),
    tapPart("Label the parts of your line with BAP. Which list is right?", bapList(b, X, Y), [bapList(b, X, "y"), bapList(b, "x", Y), bapList(b, Y, X)], [
      BAP_WORDS,
      "The base is the number that has the power on it. The answer is everything on the other side of the =.",
      "The power is the whole exponent. So it is not only the y, but also the number next to it."]),
    linePart("Write it as a log. Which line is right?", [logOf(b, X, ` = ${Y}`), inv], [[logOf(b, Y, ` = ${X}`), (x) => n ** (x - q) + p], [logOf(b, "x", `${tailNum(-q)} = ${Y}`), (x) => logV(n, x) - q + p], [logOf(b, X, " = y"), (x) => logV(n, x - q)]], [
      logAsks(b, eqn(X)),
      hintLines("The log form is:", LOG_RULE),
      `${PUT_IN} ${WHOLE_BR}`], at),
    linePart(`What is ${FINV}?`, [eqn(`${FINV} = ${logShiftT(g)}`), inv], [[eqn(`${FINV} = ${logShiftT({ ...g, p: -p })}`), (x) => logV(n, x - q) - p], [eqn(`${FINV} = ${logShiftT({ ...g, q: -q })}`), other], [eqn(`${FINV} = ${logT(g, lessP("x", q - p))}`), (x) => logV(n, x - q + p)]], [
      takeP(p),
      "The log is one whole piece. So the number that you take over stands behind the log, and not inside its bracket.",
      THIS_INV], at),
  ];
};
const longShift = (g) => { const { b: n, p, q } = g, b = C(n), X = lessP("x", q), Y = lessP("y", p); return longTap(CON_SHIFT, `${bold(fIs(g))}<br>What is ${FINV}?`, shiftParts(g), { solution: [
  { s: eqn(`x = ${expT(g, "y")}`), r: "write y in the place of f(x), and swap x and y" },
  { s: eqn(`${X} = ${powT(g, Y)}`), r: `take the ${eqn(tailNum(q).trim())} over: its sign changes. Now the power stands alone` },
  { s: bapList(b, X, Y), r: "label the parts: Base, Answer, Power" },
  { s: logOf(b, X, ` = ${Y}`), r: `write the log form: ${LOG_RULE}` },
  { s: eqn(`${FINV} = ${logShiftT(g)}`), r: `take the ${eqn(tailNum(-p).trim())} over: its sign changes. This y is ${FINV}` },
] }); };

/* Janko, 30 Dec: a hint on how to find an asymptote also says where to read it in the equation */
const READ_Q = `Or read it from the equation: in ${eqn(`y = ${pow("b", `x ${MINUS} p`)} + q`)}, the asymptote is ${eqn("y = q")}.`;
const READ_P = `Or read it from the equation of k: in ${eqn(`y = ${logOf("b", `x ${MINUS} p`)}`)}, the asymptote is ${eqn("x = p")}.`;

/* ---------- 2. the asymptote, the domain and the range ---------- */
const dealAny = () => ({ ...dealShift(), s: sign() });
const ABOVE = (g) => `The base is positive, and a positive number with any exponent gives a positive answer. So we always add something positive to ${C(g.q)}, and that is why the whole graph lies above its asymptote.`;
const asymptoteParts = (g) => { const { b, s, p, q } = g, n = C(q); return [
  { layout: "grid2", ...tapPart("What is the asymptote of f?", eqn(`y = ${n}`), [eqn("y = 0"), eqn(`x = ${C(p)}`), eqn(`y = ${C(-q)}`)], [
    "An asymptote is a line that the graph gets closer and closer to, but never touches.",
    hintLines(`Look only at the power. If the exponent gets ${s > 0 ? "smaller and smaller" : "bigger and bigger"}, then the power gets closer and closer to 0, but it never reaches 0:`, ...[1, 2, 3].map((k) => eqn(`${powT(g, C(-s * k))} = ${frac("1", C(b ** k))}`))),
    `So the power nearly disappears. Which number is then left on the right side of f? The y-values get closer and closer to that number. ${READ_Q}`]) },
  tapPart("What are the domain and the range of f?", domRan(X_REAL, moreT("y", q)), [domRan(moreT("x", q), Y_REAL), domRan(X_REAL, moreT("y", q, "≥")), domRan(X_REAL, Y_POS)], [
    hintLines("The domain is all the x-values that we may use. The range is all the y-values that we get. These signs help us to write them:", "∈ ℝ means: can be any real number", "&gt; means: is bigger than", "≥ means: is bigger than, or equal to"),
    "First the domain. x stands in the exponent. Try a positive number, a negative number and 0 there. Do we get an answer every time?",
    `Now the range. ${ABOVE(g)}`,
    "The graph never touches its asymptote. So may y be equal to that number?"]),
  { layout: "grid2", ...tapPart(`What is the asymptote of ${INV}?`, eqn(`x = ${n}`), [eqn(`y = ${n}`), eqn(`x = ${C(-q)}`), eqn("x = 0")], swapLineHints(INV, "f")) },
  tapPart(`What are the domain and the range of ${INV}?`, domRan(moreT("x", q), Y_REAL), [domRan(X_REAL, moreT("y", q)), domRan(moreT("x", q, "≥"), Y_REAL), domRan(X_POS, Y_REAL)], [
    `To get ${INV}, we swap x and y. So the domain and the range swap too.`,
    `The domain of ${INV} is the same as the range of f. Look at your answer in Step 2. Write x in the place of y.`,
    `The range of ${INV} is the same as the domain of f. Write y in the place of x.`]),
]; };
const longAsymptote = (g) => { const n = C(g.q); return longTap(CON_GRAPH, `${bold(fIs(g))}<br>Find the asymptote, the domain and the range of f. Then do the same for ${INV}.`, asymptoteParts(g), { solution: [
  { s: `asymptote of f: ${eqn(`y = ${n}`)}`, r: `the power gets closer and closer to 0, but it never reaches it. So y gets closer and closer to ${n}` },
  { s: domRan(X_REAL, moreT("y", g.q)), r: `this is for f: any number may stand in the exponent, and the power is always positive, so y is always bigger than ${n}` },
  { s: `asymptote of ${INV}: ${eqn(`x = ${n}`)}`, r: "swap x and y" },
  { s: domRan(moreT("x", g.q), Y_REAL), r: `this is for ${INV}: the domain and the range swap` },
] }); };

/* ---------- 3. the intercepts ----------  f(x) = b^(x + n) − bᵐ cuts the y-axis at bⁿ − bᵐ and the x-axis at m − n.
   Left out: every deal where a wrong line is also true, or where an answer also stands as a number in a hint */
const CUTS = [];
for (const b of [2, 3, 4, 5, 6]) for (let n = 1; n <= 5; n++) for (let m = 1; m <= 6; m++) {
  const N = b ** n, M = b ** m, y = N - M, x = m - n, seen = [0, 1, b, n, m, N, M];
  if (N <= 125 && M <= 125 && x && n !== M && Math.abs(x) !== Math.abs(y) && !seen.includes(x) && !seen.includes(y) && Math.abs(b ** x - (M - n)) > 1e-9 && !HERS.has([b, -n, -M].join())) CUTS.push({ b, s: 1, p: -n, q: -M, n, m, x, y });
}
const cutParts = (g) => {
  const { b: k, p, q, n, m, x, y } = g, b = C(k), M = C(-q), E = lessP("x", p);
  return [
    calcPart("At which y-value does f cut the y-axis?", "y", y, [
      hintLines("To get the y-intercept, we get the y-value where x = 0. So write 0 in the place of x:", eqn(`y = ${powT(g, lessP("0", p))}${tailNum(q)}`)),
      hintLines("First work out the exponent, and then the power:", eqn(`${pow(b, C(n))} = ${C(k ** n)}`)),
      hintLines("Put that in the place of the power, and work it out:", eqn(`y = ${C(k ** n)}${tailNum(q)}`))]),
    tapPart("On the x-axis, y is 0. Put that into f, and get the power alone. Which line is right?", eqn(`${M} = ${pow(b, E)}`), [eqn(`${C(q)} = ${pow(b, E)}`), eqn(`${M} = ${pow(b, lessP("x", -p))}`), eqn(`${M} ${MINUS} ${n} = ${pow(b, "x")}`)], [
      hintLines("Write 0 in the place of f(x):", eqn(`0 = ${expT(g)}`)),
      takeOver(q, "Behind the power"),
      `The exponent ${eqn(E)} is one whole piece. Nothing changes inside it now.`]),
    calcPart("At which x-value does f cut the x-axis?", "x", x, [
      `x is stuck in the exponent. If both sides are powers of the same base, then we can get it out. The right side has the base ${b}. So which power of ${b} gives ${M}?`,
      hintLines(`Write ${M} as a power of ${b}:`, eqn(`${pow(b, C(m))} = ${pow(b, E)}`)),
      hintLines("The bases are the same now. So the exponents must be the same too:", eqn(`${m} = ${E}`)),
      `We want x alone. ${takeOver(n, "Next to x")}`]),
    swapCutsPart(x, y),
  ];
};
const longCuts = (g) => { const { b: k, p, q, n, m, x, y } = g, b = C(k), M = C(-q), E = lessP("x", p); return longTap(CON_GRAPH, `${bold(fIs(g))}<br>Find the y-intercept and the x-intercept of f. Then write down the intercepts of ${INV}.`, cutParts(g), { solution: [
  { s: eqn(`y = ${pow(b, C(n))}${tailNum(q)} = ${C(y)}`), r: `on the y-axis, x is 0. So f cuts the y-axis at ${pointT(0, y)}` },
  { s: eqn(`${M} = ${pow(b, E)}`), r: `on the x-axis, y is 0. Take the ${eqn(tailNum(q).trim())} over` },
  { s: eqn(`${pow(b, C(m))} = ${pow(b, E)}`), r: `write ${M} as a power of ${b}` },
  { s: eqn(`x = ${m} ${MINUS} ${n} = ${C(x)}`), r: `the bases are the same, so the exponents are the same. So f cuts the x-axis at ${pointT(x, 0)}` },
  { s: inverseCuts(x, y), r: `these are for ${INV}: swap x and y in both points` },
] }); };

/* ---------- 4. a number in front ----------  a is never a power of b: that is problem 5 */
const PINV = "p⁻¹(x)";
const FRONT = [];
for (const b of BASES) for (let a = 2; a <= 9; a++) if (a !== b && a !== 7 && Math.abs(Math.log(a) / Math.log(b) % 1) > 1e-9 && !["2,3", "3,2"].includes(`${a},${b}`)) FRONT.push({ a, b });
const frontParts = ({ a, b: n }) => {
  const b = C(n), rhs = (v) => `${a}·${pow(b, v)}`, inv = (x) => logV(n, x / a), top = (t, d) => frac(t, C(d));
  return [
    linePart("Swap x and y. Which line is right?", [eqn(`x = ${rhs("y")}`), inv], [[eqn(`y = ${rhs("x")}`), (x) => a * n ** x], [eqn(`x = ${n}·${pow(C(a), "y")}`), (x) => logV(a, x / n)], [eqn(`x = ${a}·${pow("y", b)}`), (x) => (x / a) ** (1 / n)]],
      swapHintsExp("p", rhs, EVERY)),
    linePart("Get the power alone. Which line is right?", [eqn(`${top("x", a)} = ${pow(b, "y")}`), inv], [[eqn(`x = ${pow(C(a * n), "y")}`), (x) => logV(a * n, x)], [eqn(`x ${MINUS} ${a} = ${pow(b, "y")}`), (x) => logV(n, x - a)], [eqn(`${a}x = ${pow(b, "y")}`), (x) => logV(n, a * x)]], [
      "y is stuck in the exponent, so we need a log. But first the power must stand alone on its side of the =.",
      `The exponent y belongs only to the ${b}. So do not multiply ${a} and ${b} with each other.`,
      `The whole power is multiplied by ${a}. Do the opposite: divide both sides by ${a}.`]),
    linePart(`Write it as a log. What is ${PINV}?`, [eqn(`${PINV} = ${logFracT(b, "x", a)}`), inv], [[eqn(`${PINV} = ${top(logOf(b, "x"), a)}`), (x) => logV(n, x) / a], [eqn(`${PINV} = ${logOf(b, `${a}x`)}`), (x) => logV(n, a * x)], [eqn(`${PINV} = ${logOf(C(a * n), "x")}`), (x) => logV(a * n, x)]], [
      hintLines("Label the parts of your line with BAP:", `B = ${b}`, eqn(`A = ${top("x", a)}`), "P = y"),
      hintLines("The log form is:", LOG_RULE),
      `${PUT_IN} ${WHOLE_BR}`,
      giveName("p")]),
  ];
};
const longFront = (g) => { const { a, b: n } = g, b = C(n); return longTap(CON_FRONT, `${bold(eqn(`p(x) = ${a}·${pow(b, "x")}`))}<br>What is ${PINV}?`, frontParts(g), { solution: [
  { s: eqn(`x = ${a}·${pow(b, "y")}`), r: "write y in the place of p(x), and swap x and y" },
  { s: eqn(`${frac("x", C(a))} = ${pow(b, "y")}`), r: `divide both sides by ${a}. Now the power stands alone` },
  { s: eqn(`${logFracT(b, "x", a)} = y`), r: `B = ${b}, A = ${frac("x", C(a))} and P = y` },
  { s: eqn(`${PINV} = ${logFracT(b, "x", a)}`), r: `write ${PINV} in the place of y` },
] }); };

/* ---------- 5. one single power ----------  bᵐ·(1/b)^(x − p) = b^(c − x), with c = m + p */
const ONE = [];
for (const [b, ms] of [[2, [2, 3, 4, 5]], [3, [2, 3, 4]], [4, [2, 3]], [5, [2, 3]], [6, [2]], [8, [2]], [9, [2]]]) for (const m of ms) for (const p of [-4, -3, -2, -1, 1, 2, 3, 4, 5]) {
  const c = m + p; if (c >= 1 && c !== b && Math.abs(p) !== m && !(b === 2 && m === 2 && p === -1)) ONE.push({ b, m, p, c });
}
const oneParts = ({ b: n, m, p, c }) => {
  const b = C(n), a = C(n ** m), E = lessP("x", p), front = pow(b, C(m)), under = `(${pow(b, `${MINUS}1`)})`, f = (e) => (x) => n ** e(x), as = (t) => eqn(`f(x) = ${t}`);
  const inv = (x) => c - logV(n, x), minus = `${MINUS}x${tailNum(p)}`;
  return [
    linePart(`Write the number in front and the fraction as powers of ${b}. Which line is right?`, [as(`${front}·${pow(under, E)}`), f((x) => c - x)], [[as(`${front}·${pow(b, E)}`), f((x) => m + x - p)], [as(pow(`(${front}·${pow(b, `${MINUS}1`)})`, E)), f((x) => (m - 1) * (x - p))], [as(`${pow(b, C(-m))}·${pow(under, E)}`), f((x) => p - m - x)]], [
      hintLines(`Start with the fraction. A negative exponent turns a number upside down. So we can write the fraction as a power of ${b}:`, eqn(`${frac("1", b)} = ${pow(b, `${MINUS}1`)}`)),
      `Now the number in front. Multiply ${b} by itself again and again, until you get ${a}. Count how many times you wrote ${b}.`,
      `The exponent ${eqn(E)} belongs only to the fraction. So it stays on the bracket, and it does not go onto the number in front.`]),
    { layout: "grid2", ...linePart(`Now write f as one single power of ${b}. Which line is right?`, [as(pow(b, `${c} ${MINUS} x`)), f((x) => c - x)], [[as(pow(b, `${C(m - p)} ${MINUS} x`)), f((x) => m - p - x)], [as(pow(b, `x${tailNum(c)}`)), f((x) => x + c)], [as(pow(b, `${MINUS}${m}x${tailNum(m * p)}`)), f((x) => m * (p - x))]], [
      hintLines(`Start with the bracket. For a power of a power, multiply the exponents. So ${eqn(E)} is multiplied by ${MINUS}1, and both of its signs change:`, pow(b, minus)),
      hintLines("Now two powers with the same base are multiplied. So add the exponents:", as(pow(b, `${m} ${MINUS} x${tailNum(p)}`))),
      hintLines(`Work out the two numbers in the exponent, and write that answer in front of the ${eqn(`${MINUS} x`)}:`, eqn(`${m}${tailNum(p)}`))]) },
    linePart("Swap x and y, and write it as a log. Which line is right?", [logOf(b, "x", ` = ${c} ${MINUS} y`), inv], [[logOf(b, `${c} ${MINUS} y`, " = x"), (x) => c - n ** x], [logOf(b, "x", ` = ${c} + y`), (x) => logV(n, x) - c], [logOf("x", b, ` = ${c} ${MINUS} y`), (x) => c - logV(x, n)]], [
      hintLines("Write y in the place of f(x), and then swap x and y:", eqn(`x = ${pow(b, `${c} ${MINUS} y`)}`)),
      hintLines("The power stands alone. So label the parts with BAP. The power is the whole exponent:", `B = ${b}`, "A = x", eqn(`P = ${c} ${MINUS} y`)),
      hintLines("The log form is:", LOG_RULE),
      PUT_IN]),
    linePart(`What is ${FINV}?`, [eqn(`${FINV} = ${c} ${MINUS} ${logOf(b, "x")}`), inv], [[eqn(`${FINV} = ${logOf(b, "x")} ${MINUS} ${c}`), (x) => logV(n, x) - c], [eqn(`${FINV} = ${c} + ${logOf(b, "x")}`), (x) => c + logV(n, x)], [eqn(`${FINV} = ${logOf(b, `${c} ${MINUS} x`)}`), (x) => logV(n, c - x)]], [
      `We want y, but in your last line y has a minus in front of it. So take the ${eqn(`${MINUS} y`)} over to the left side of the =, and take the whole log over to the right side. The signs of both change.`,
      `The ${c} does not move, so its sign stays the same. It also does not go into the bracket of the log.`,
      THIS_INV]),
  ];
};
const longOne = (g) => { const { b: n, m, p, c } = g, b = C(n), E = lessP("x", p); return longTap(CON_FRONT, `${bold(eqn(`f(x) = ${C(n ** m)}·${powT({ b: n, s: -1 }, E)}`))}<br>Write f as one single power of ${b}. Then find ${FINV}.`, oneParts(g), { solution: [
  { s: eqn(`f(x) = ${pow(b, C(m))}·${pow(`(${pow(b, `${MINUS}1`)})`, E)}`), r: `write ${C(n ** m)} and the fraction as powers of ${b}` },
  { s: eqn(`f(x) = ${pow(b, C(m))}·${pow(b, `${MINUS}x${tailNum(p)}`)}`), r: "a power of a power: multiply the exponents" },
  { s: eqn(`f(x) = ${pow(b, `${c} ${MINUS} x`)}`), r: `the same base: add the exponents, ${eqn(`${m}${tailNum(p)} = ${c}`)}` },
  { s: eqn(`x = ${pow(b, `${c} ${MINUS} y`)}`), r: "swap x and y" },
  { s: logOf(b, "x", ` = ${c} ${MINUS} y`), r: `B = ${b}, A = x and P = ${eqn(`${c} ${MINUS} y`)}` },
  { s: eqn(`${FINV} = ${c} ${MINUS} ${logOf(b, "x")}`), r: `take the ${eqn(`${MINUS} y`)} to the left and the log to the right: their signs change` },
] }); };

/* ---------- 6. from a shifted log back to an exponential ---------- */
const KINV = "k⁻¹(x)", KI = "k⁻¹";
function dealLog() { for (;;) { const b = pick(BASES), p = sign() * randInt(1, 9); if (Math.abs(p) !== b && !["2,-4", "2,3", "2,1"].includes(`${b},${p}`)) return { b, s: 1, p, q: 0 }; } }
const backParts = (g) => {
  const { b: n, p } = g, b = C(n), k = C(p), inv = (x) => n ** x + p, at = tryAt(p);
  return [
    linePart("Swap x and y, and write it as a power. Which line is right?", [eqn(`${pow(b, "x")} = ${lessP("y", p)}`), inv], [[eqn(`${pow(b, lessP("y", p))} = x`), (x) => logV(n, x) + p], [eqn(`${pow(b, "x")} = y${tailNum(p)}`), (x) => n ** x - p], [eqn(`${pow("x", b)} = ${lessP("y", p)}`), (x) => x ** n + p]], [
      hintLines("Write y in the place of k(x), and then swap x and y:", eqn(`x = ${logT(g, lessP("y", p))}`)),
      hintLines("y is inside the log. If we write the log as a power, then y comes out. In a log, the parts of BAP stand here:", LOG_RULE),
      hintLines("So label the parts. The answer is everything inside the bracket:", `B = ${b}`, eqn(`A = ${lessP("y", p)}`), "P = x"),
      hintLines("Now write the three parts as a power:", BAP_RULE)], at),
    linePart(`What is ${KINV}?`, [eqn(`${KINV} = ${pow(b, "x")}${tailNum(p)}`), inv], [[eqn(`${KINV} = ${pow(b, "x")}${tailNum(-p)}`), (x) => n ** x - p], [eqn(`${KINV} = ${pow(b, `x${tailNum(p)}`)}`), (x) => n ** (x + p)], [eqn(`${KINV} = ${pow(b, lessP("x", p))}`), (x) => n ** (x - p)]], [
      takeP(p),
      "The number that you take over stands behind the power. It does not go up into the exponent.",
      giveName("k")], at),
    { layout: "grid2", ...tapPart(`What is the asymptote of ${KI}?`, eqn(`y = ${k}`), [eqn("y = 0"), eqn(`x = ${k}`), eqn(`y = ${C(-p)}`)], [
      `${KI} is an exponential function. Look only at its power. If x gets smaller and smaller, then the power gets closer and closer to 0, but it never reaches 0.`,
      `So which number is then left on the right side? The y-values get closer and closer to that number. So the asymptote is a line y = … ${READ_Q}`]) },
    { layout: "grid2", ...tapPart("What is the asymptote of k?", eqn(`x = ${k}`), [eqn("x = 0"), eqn(`y = ${k}`), eqn(`x = ${C(-p)}`)], [...swapLineHints("k", KI), READ_P]) },
  ];
};
const longBack = (g) => { const { b: n, p } = g, b = C(n); return longTap(CON_SHIFT, `${bold(eqn(`k(x) = ${logT(g, lessP("x", p))}`))}<br>Find ${KINV}. Then write down the asymptotes of ${KI} and of k.`, backParts(g), { layout: "grid2", solution: [
  { s: eqn(`x = ${logT(g, lessP("y", p))}`), r: "write y in the place of k(x), and swap x and y" },
  { s: eqn(`${pow(b, "x")} = ${lessP("y", p)}`), r: `B = ${b}, A = ${eqn(lessP("y", p))} and P = x` },
  { s: eqn(`${KINV} = ${pow(b, "x")}${tailNum(p)}`), r: `take the ${eqn(tailNum(-p).trim())} over: its sign changes` },
  { s: `asymptote of ${KI}: ${eqn(`y = ${C(p)}`)}`, r: `the power gets closer and closer to 0, so y gets closer and closer to ${C(p)}` },
  { s: `asymptote of k: ${eqn(`x = ${C(p)}`)}`, r: "swap x and y" },
] }); };

/* ---------- 7. f and f⁻¹ in one sketch, and f⁻¹(x) = c ----------
   [b, p, q, e, on f?, unit, ox, oy]: P = (p + e ; q + bᵉ) on f, or swapped on f⁻¹. The last three numbers are a place where
   the drawing is clear: they were searched once, and verifyExponentials() still checks every deal */
const MIX = [[2, -1, -2, 2, 1, 20, -3.4, -.8], [2, -1, -2, 2, 0, 20, -3.4, -.8], [2, 1, -3, 2, 1, 18, -.8, .8], [2, 1, -3, 2, 0, 18, -.8, .8], [2, 1, -2, 2, 1, 20, -1.6, .4], [2, 1, -2, 2, 0, 18, -1.8, -.1],
  [2, 1, 2, 1, 1, 20, -5.7, -2.4], [2, 1, 2, 2, 0, 20, -5.7, -2.4], [2, 2, -1, 2, 1, 20, -2.5, -.4], [2, 2, -1, 2, 0, 16, -3.7, -1.1], [2, 2, 1, 2, 1, 15, -7.6, -3.3], [2, 2, 1, 2, 0, 20, -3.4, -2],
  [2, 2, 3, 1, 1, 20, -5.7, -2.4], [2, 2, 3, 2, 0, 20, -3.4, -2], [2, 3, -1, 2, 1, 20, -2.5, -.8], [2, 3, -1, 2, 0, 16, -3.7, -1.1], [2, 3, -2, 2, 1, 18, -4.8, -.9], [2, 3, 2, 2, 0, 16, -4.3, -2.1],
  [3, 1, -2, 1, 0, 20, -1.6, 0], [3, 1, 2, 1, 1, 20, -5.7, -2.4], [3, 1, 2, 1, 0, 20, -5.7, -2.4], [3, 2, -1, 1, 1, 20, -5.2, -2], [3, 2, -1, 1, 0, 20, -5.2, -2], [3, 2, 1, 1, 1, 18, -6.3, -2.7], [3, 2, 1, 1, 0, 20, -5.7, -2.4], [3, 3, -1, 1, 1, 20, -2.5, -.8], [3, 3, -1, 1, 0, 20, -2.5, -.8]];
const mixSeen = new Map();
function mixSpec([b, p, q, e, onF, unit, ox, oy], fName) {
  const key = [b, p, q, e, onF, fName].join(); if (mixSeen.has(key)) return mixSeen.get(key);
  const other = fName === "A" ? "B" : "A", on = onF ? fName : other, role = (n) => (n === "A" ? "f" : "pick"), P = onF ? [p + e, q + b ** e] : [q + b ** e, p + e];
  // the point is only called P on the sketch, and the dashed lines have no numbers: the asymptote of f⁻¹ is asked
  const spec = expSpec([{ of: "x", b, s: 1, p, q, role: role(fName), name: fName }, { of: "y", b, s: 1, p: q, q: p, role: role(other), name: other }], { mirror: true, inverse: other, of: fName, w: 288, h: 154, unit, ox, oy,
    dots: [{ x: P[0], y: P[1], text: "P", on, role: role(on) }], say: "A sketch to scale of two graphs, called A and B, each with its dashed asymptote, the dashed line y = x, and a point P on one of the graphs." });
  mixSeen.set(key, spec && { spec, P }); return mixSeen.get(key);
}
function dealMix() {
  for (;;) {
    const row = pick(MIX), [b, p, q, , onF] = row, fName = pick(["A", "B"]), pic = mixSpec(row, fName), m = randInt(2, b === 2 ? 5 : 4), c = p + m, x = b ** m + q;
    // the answer never stands as a number in the question or in a hint, and c is a new number
    if (!pic || c < 2 || [b, Math.abs(p), Math.abs(q), m, ...pic.P].includes(c) || [b, Math.abs(p), Math.abs(q), m, c, ...pic.P].includes(x)) continue;
    return { b, s: 1, p, q, m, c, x, onF: !!onF, fName, other: fName === "A" ? "B" : "A", ...pic };
  }
}
const FLAT = "because its asymptote is a horizontal line", UP = "because its asymptote is a vertical line";
const mixParts = (g) => {
  const { p, q, m, c, x: ans, fName, other, onF } = g, b = C(g.b), [x, y] = g.P, on = onF ? fName : other, off = onF ? other : fName, n = C(q);
  return [
    tapPart(`Which graph is ${INV}, and why?`, `Graph ${other}, ${UP}`, [`Graph ${fName}, ${UP}`, `Graph ${other}, ${FLAT}`, `Graph ${fName}, ${FLAT}`], [
      `Start with the equation of f. The power in it is always positive, because the base ${b} is positive. So y can never go down to the number behind the power. That is why the asymptote of f is a line y = …`,
      `For ${INV}, we swap x and y. So the asymptote of ${INV} is a line x = … Does such a line lie flat, or does it stand straight up?`,
      "Now look at the sketch. The dashed lines that stand straight up or lie flat are the two asymptotes. Which graph gets closer and closer to the asymptote that stands straight up?"]),
    { layout: "grid2", ...tapPart(`What is the asymptote of ${INV}?`, eqn(`x = ${n}`), [eqn(`y = ${n}`), eqn(`x = ${C(p)}`), eqn(`x = ${C(-q)}`)], [
      `First find the asymptote of f. If the exponent gets smaller and smaller, then the power gets closer and closer to 0. Which number is then left on the right side of f? ${READ_Q}`,
      ...swapLineHints(INV, "f")]) },
    { layout: "grid2", ...tapPart(`P lies on Graph ${on}. Which point must lie on Graph ${off}?`, pointT(y, x), [pointT(-x, y), pointT(x, -y), pointT(-y, -x)], [
      `The two graphs are mirror images of each other in the line ${eqn("y = x")}, because the one is the inverse of the other.`,
      hintLines("So x and y swap in every point:", SWAP_LINE)]) },
    { layout: "grid2", ...tapPart(`We want to solve ${eqn(`${FINV} = ${c}`)}. Which line gives the same x, but uses only f?`, eqn(`x = f(${c})`), [eqn(`f(x) = ${c}`), eqn(`x = ${MINUS}f(${c})`), eqn(`x = ${frac("1", `f(${c})`)}`)], [
      `Think of a point again. ${eqn(`${FINV} = ${c}`)} means: the point ${eqn(`(x ; ${c})`)} lies on ${INV}.`,
      `For f, we swap the two numbers. So the point ${eqn(`(${c} ; x)`)} lies on f.`,
      "In a point on f, the first number is the one that you put into f. The second number is the answer that you get. So which number goes into the bracket of f?"]) },
    calcPart(`So what is x if ${eqn(`${FINV} = ${c}`)}?`, "x", ans, [
      hintLines(`Use your line in Step 4. Write ${c} in the place of x in the equation of f:`, eqn(`f(${c}) = ${powT(g, lessP(C(c), p))}${tailNum(q)}`)),
      hintLines("First work out the exponent, and then the power:", eqn(`${pow(b, C(m))} = ${C(g.b ** m)}`)),
      hintLines("Put that in the place of the power, and work it out:", eqn(`x = ${C(g.b ** m)}${tailNum(q)}`))]),
  ];
};
const longMix = (g) => {
  const { q, m, c, x: ans, other, fName, onF, P } = g, b = C(g.b), last = eqn(`x = ${C(ans)}`);
  return withHints(calcQ(CON_GRAPH, `${bold(fIs(g))}<br>The sketch shows f and ${INV} with their asymptotes. ${eqn(`P${pointT(...P)}`)} lies on one graph. Which graph is ${INV}? What is its asymptote? Solve ${eqn(`${FINV} = ${c}`)} without finding ${FINV}.<br>${renderRelation(g.spec)}`, ans, { dp: 2, allowNeg: true, answerLabel: last, solution: [
    { s: `Graph ${other} is ${INV}`, r: `the asymptote of f is horizontal. For ${INV} we swap x and y, so its asymptote is vertical` },
    { s: `asymptote of ${INV}: ${eqn(`x = ${C(q)}`)}`, r: `the asymptote of f is ${eqn(`y = ${C(q)}`)}, and we swap x and y` },
    { s: pointT(P[1], P[0]), r: `this point lies on Graph ${onF ? other : fName}: swap the x and the y of P` },
    { s: eqn(`x = f(${c})`), r: `${eqn(`(x ; ${c})`)} lies on ${INV}, so ${eqn(`(${c} ; x)`)} lies on f` },
    { s: eqn(`x = ${pow(b, C(m))}${tailNum(q)}`), r: `write ${c} in the place of x in the equation of f` },
    { s: last, r: `because ${eqn(`${pow(b, C(m))} = ${C(g.b ** m)}`)}` },
  ] }), flatHints(mixParts(g)));
};

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["shiftInverse", CON_SHIFT, dealShift, longShift, shiftParts],
  ["asymptoteDomain", CON_GRAPH, dealAny, longAsymptote, asymptoteParts],
  ["intercepts", CON_GRAPH, () => pick(CUTS), longCuts, cutParts],
  ["numberInFront", CON_FRONT, () => pick(FRONT), longFront, frontParts],
  ["onePower", CON_FRONT, () => pick(ONE), longOne, oneParts],
  ["logBack", CON_SHIFT, dealLog, longBack, backParts],
  ["mix", CON_GRAPH, dealMix, longMix, mixParts],
];

export const questInv8 = {
  id: "inv8",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => ({ id, concept, gen: () => guarded(() => { const g = deal(); return wholeQuestion(inSteps(long(g), parts(g))); }) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => wholeQuestion(long(deal()))) })),
};
