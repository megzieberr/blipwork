/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv7: Exponential to log
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the seventh round of the chapter. Built 29 Dec 2026 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  expInverse       f(x) = 8ˣ: find f⁻¹(x). Swap, label B, A and P, write the log
     2  pointsSwap       f(k) and the y-intercept of f, and then the matching points on f⁻¹
     3  asymptoteDomain  the asymptote, the domain and the range of f, and then of f⁻¹
     4  fractionBase     g(x) = (1/8)ˣ: a negative exponent, and then g⁻¹(x) in her two ways
     5  logBack          k(x) = log₈(x): BAP in the other direction
     6  whichGraph       a sketch of f: which of the sketches A, B, C and D is f⁻¹?
     7  mix              f and f⁻¹ in one sketch, named A and B, with a point: which is which, the equation, a value

   Megan's method (booklet p.139 to 143, 2027 lesson 9) and the shared helpers: "EXPONENTIALS AND LOGS" in _inv12.js.
   Steps: 4, 4, 4, 4, 3, 3, 5.
   NO log law is used or named: the learners have not done them. Also log with the base 1/b is the same as MINUS log
   with the base b, so those two never stand in one step when one of them is right.
   What is never dealt: the base 7 (the concept cards), the base 10, and her own functions, except in the sketch of
   problem 7: there a big base has no flat end that a learner can see, so 2, 3 and 5 stay in.
   Shifts and a number in front are round inv8, the base from a point is inv9, inequalities are inv10.
   ============================================================ */
import { pick, randInt, shuffled } from "../ui.js";
import { C } from "../patternlib.js";
import { calcQ } from "./_patterns.js";
import { guarded, inSteps, withHints, flatHints, hintLines, tapPart, calcPart, frac, pow, logOf, logKeys, ratio, rText, MINUS, LOG_RULE, BAP_RULE } from "./_seq12.js";
import {
  INV, bold, eqn, FINV, pointT, longTap, wholeQuestion, THIS_INV, INV_SIGN, SWAP_LINE,
  powT, baseT, logT, X_REAL, Y_REAL, X_POS, Y_POS, domRan, bapList, BAP_WORDS, PUT_IN, logAsks, swapHintsExp, linePart, logV, expF, expInv, expSpec, expSpecNear } from "./_inv12.js";
import { renderRelation } from "../engine/relation-graph.js";

/* concept ids (js/concepts/inv12.js) */
const CON_BAP = "invExpLog";
const CON_GRAPH = "invExpLogGraph";

const sign = () => pick([-1, 1]);
/* her whole bases are 2, 3 and 5, her fraction bases 1/2, 1/3 and 1/4 */
const BASES = [4, 6, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
const UNDER = [5, 6, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
const fIs = (g) => eqn(`f(x) = ${powT(g)}`);
const giveName = (fn) => THIS_INV.replace(FINV, `${fn}⁻¹(x)`);

/* ---------- 1. the inverse with BAP ---------- */
const dealWhole = () => ({ b: pick(BASES), s: 1 });
const inverseParts = (g) => { const b = C(g.b), n = g.b, inv = (x) => logV(n, x), turned = (x) => logV(x, n); return [
  linePart("Swap x and y. Which line is right?", [eqn(`x = ${pow(b, "y")}`), inv], [[eqn(`x = ${pow("y", b)}`), (x) => x ** (1 / n)], [eqn(`y = ${pow("x", b)}`), (x) => x ** n], [eqn(`${b} = ${pow("x", "y")}`), turned]], swapHintsExp("f", (v) => pow(b, v), "The number")),
  tapPart("Label the parts of your line with BAP. Which list is right?", bapList(b, "x", "y"), [bapList("x", b, "y"), bapList(b, "y", "x"), bapList("y", "x", b)], [
    "We want y alone. But y is stuck in the exponent. A log gets it out. First we must know which part is which.",
    BAP_WORDS,
    "The base is the number that has the power on it. The power is the small letter at the top. The answer stands alone, on the other side of the =."]),
  linePart("Write it as a log. Which line is right?", [logOf(b, "x", " = y"), inv], [[logOf("x", b, " = y"), turned], [logOf(b, "y", " = x"), (x) => n ** x], [logOf("y", "x", ` = ${b}`), (x) => x ** (1 / n)]], [
    logAsks(b),
    hintLines("The log form is:", LOG_RULE),
    PUT_IN]),
  linePart(`What is ${FINV}?`, [eqn(`${FINV} = ${logT(g)}`), inv], [[eqn(`${FINV} = ${frac("1", pow(b, "x"))}`), (x) => n ** -x], [eqn(`${FINV} = ${logT("x", b)}`), turned], [eqn(`${FINV} = ${MINUS}${logT(g)}`), (x) => -inv(x)]], [
    INV_SIGN,
    "Look at your last line. y already stands alone, on the right side of the =. So you may swap the two sides, and write y first.",
    THIS_INV]),
]; };
const longInverse = (g) => { const b = C(g.b); return longTap(CON_BAP, `${bold(fIs(g))}<br>What is ${FINV}?`, inverseParts(g), { solution: [
  { s: eqn(`y = ${pow(b, "x")}`), r: "write y in the place of f(x)" },
  { s: eqn(`x = ${pow(b, "y")}`), r: "swap x and y" },
  { s: bapList(b, "x", "y"), r: "label the parts: Base, Answer, Power" },
  { s: logOf(b, "x", " = y"), r: `write the log form: ${LOG_RULE}` },
  { s: eqn(`${FINV} = ${logT(g)}`), r: `write ${FINV} in the place of y` },
] }); };

/* ---------- 2. the points swap ---------- */
const POWERS = [[4, 2], [4, 3], [4, 4], [6, 2], [6, 3], [8, 2], [8, 3], [9, 2], [9, 3], [11, 2], [12, 2], [13, 2], [14, 2], [15, 2], [16, 2], [18, 2], [20, 2], [20, 3]];
const dealPower = () => { const [b, k] = pick(POWERS); return { b, k, s: 1, A: b ** k }; };
const pointParts = (g) => { const { k, A } = g, b = C(g.b); return [
  calcPart(`What is f(${k})?`, `f(${k})`, A, [
    `f(${k}) means: the y-value of f when x is ${k}. So write ${k} in the place of x.`,
    hintLines("Now work out the power:", eqn(`${pow(b, k)} = ${Array(k).fill(b).join(" · ")}`))]),
  calcPart("At which y-value does f cut the y-axis?", "y", 1, [
    "Every point on the y-axis has the same x-value. That x-value is 0. So write 0 in the place of x.",
    hintLines("Now work out this power. You may use your calculator:", eqn(`y = ${pow(b, 0)}`)),
    `The answer is not 0. If the exponent is 0, then the answer is the same for ${b} as for any other base.`]),
  tapPart(`At which point does ${INV} cut the x-axis?`, pointT(1, 0), [pointT(0, 1), pointT(-1, 0), pointT(g.b, 0)], [
    hintLines("Write your last answer as a point on f. The x-value comes first:", pointT(0, 1)),
    hintLines(`To get ${INV}, we swap x and y. So every point changes like this:`, SWAP_LINE),
    `f cuts the y-axis there. So ${INV} cuts the other axis. Swap the two numbers in the point.`]),
  tapPart(`Use your answer for f(${k}). Which point lies on ${INV}?`, pointT(A, k), [pointT(k, A), pointT(k, -A), pointT(-A, -k)], [
    hintLines(`First write f(${k}) as a point on f. The x-value comes first, and then the y-value:`, pointT(k, A)),
    `Now swap the two numbers in the point, to get a point on ${INV}. Their signs stay the same.`]),
]; };
const longPoints = (g) => { const { k, A } = g, b = C(g.b); return longTap(CON_GRAPH, `${bold(fIs(g))}<br>Find f(${k}) and the y-intercept of f. Then write down the two matching points on ${INV}.`, pointParts(g), { layout: "grid2", solution: [
  { s: eqn(`f(${k}) = ${pow(b, k)} = ${C(A)}`), r: `write ${k} in the place of x. So ${pointT(k, A)} lies on f` },
  { s: eqn(`f(0) = ${pow(b, 0)} = 1`), r: `on the y-axis, x is 0. So f cuts the y-axis at ${pointT(0, 1)}` },
  { s: pointT(1, 0), r: `swap x and y: here ${INV} cuts the x-axis` },
  { s: pointT(A, k), r: `swap x and y: this point lies on ${INV}` },
] }); };

/* ---------- 3. the asymptote, the domain and the range ---------- */
const dealAny = () => { const s = sign(); return { b: pick(s > 0 ? BASES : UNDER), s }; };
const asymptoteParts = (g) => { const { b, s } = g, n = C(b); return [
  { layout: "grid2", ...tapPart("What is the asymptote of f?", eqn("y = 0"), [eqn("x = 0"), eqn("y = 1"), eqn(`x = ${n}`)], [
    "An asymptote is a line that the graph gets closer and closer to, but never touches.",
    hintLines(`Put ${s > 0 ? "smaller and smaller" : "bigger and bigger"} x-values into f, and look at the y-values:`, ...[1, 2, 3].map((k) => eqn(`f(${C(-s * k)}) = ${frac("1", C(b ** k))}`))),
    "These y-values are fractions that get smaller and smaller. They get closer and closer to one number, but they never reach it. Which number is that?"]) },
  { layout: "grid2", ...tapPart(`What is the asymptote of ${INV}?`, eqn("x = 0"), [eqn("y = 0"), eqn("x = 1"), eqn(`y = ${n}`)], [
    `To get ${INV}, we swap x and y. So the asymptote swaps too.`,
    hintLines("The letter changes, and the number stays the same:", "a line y = … becomes a line x = …")]) },
  tapPart("What are the domain and the range of f?", domRan(X_REAL, Y_POS), [domRan(X_POS, Y_REAL), domRan(X_REAL, eqn("y ≥ 0")), domRan(X_REAL, Y_REAL)], [
    hintLines("The domain is all the x-values that we may use. The range is all the y-values that we get. These signs help us to write them:", "∈ ℝ means: can be any real number", "&gt; means: is bigger than", "≥ means: is bigger than, or equal to"),
    "First the domain. x stands in the exponent. Try a positive number, a negative number and 0 there. Do we get an answer every time?",
    "Now the range. Look at the asymptote of f. The base is positive, and a positive number with any exponent gives a positive answer, so the whole graph lies above that line."]),
  tapPart(`What are the domain and the range of ${INV}?`, domRan(X_POS, Y_REAL), [domRan(X_REAL, Y_POS), domRan(eqn("x ≥ 0"), Y_REAL), domRan(X_POS, Y_POS)], [
    `To get ${INV}, we swap x and y. So the domain and the range swap too.`,
    `The domain of ${INV} is the same as the range of f. Look at your last answer. Write x in the place of y.`,
    `The range of ${INV} is the same as the domain of f. Write y in the place of x.`]),
]; };
const longAsymptote = (g) => longTap(CON_GRAPH, `${bold(fIs(g))}<br>Find the asymptote, the domain and the range of f. Then do the same for ${INV}.`, asymptoteParts(g), { solution: [
  { s: `asymptote of f: ${eqn("y = 0")}`, r: "the y-values get closer and closer to 0, but they never reach it" },
  { s: `asymptote of ${INV}: ${eqn("x = 0")}`, r: "swap x and y" },
  { s: domRan(X_REAL, Y_POS), r: "this is for f: any number may stand in the exponent, and the answer is always positive" },
  { s: domRan(X_POS, Y_REAL), r: `this is for ${INV}: the domain and the range swap` },
] });

/* ---------- 4. a fraction as the base, in two ways ---------- */
const GINV = "g⁻¹(x)";
const dealUnder = () => ({ b: pick(UNDER), s: -1 });
const underParts = (g) => { const b = C(g.b), up = { b: g.b, s: 1 }, minus = (v) => pow(b, `${MINUS}${v}`), n = g.b, inv = (x) => logV(1 / n, x), slip = (x) => logV(n, x); return [
  { layout: "grid2", ...linePart("Write g with a negative exponent. Which line is right?", [eqn(`g(x) = ${minus("x")}`), (x) => n ** -x], [[eqn(`g(x) = ${MINUS}${pow(b, "x")}`), (x) => -(n ** x)], [eqn(`g(x) = ${pow(`(${MINUS}${b})`, "x")}`), (x) => (-n) ** x], [eqn(`g(x) = ${powT(g, `${MINUS}x`)}`), (x) => (1 / n) ** -x]], [
    hintLines("A negative exponent turns a number upside down. For example:", eqn(`${pow("7", `${MINUS}1`)} = ${frac("1", "7")}`)),
    hintLines(`So we can write the fraction as a power of ${b}:`, eqn(`${frac("1", b)} = ${pow(b, `${MINUS}1`)}`)),
    hintLines("Put that power in the bracket. Then multiply the two exponents:", eqn(`g(x) = ${pow(`(${pow(b, `${MINUS}1`)})`, "x")}`))]) },
  linePart(`The first way: start with ${powT(g)}. Swap x and y, and write it as a log. Which line is right?`, [eqn(`y = ${logT(g)}`), inv], [[eqn(`y = ${logT(up)}`), slip], [eqn(`y = ${logT("x", baseT(g))}`), (x) => logV(x, 1 / n)], [eqn(`x = ${logT(g, "y")}`), (x) => (1 / n) ** x]], [
    hintLines("Write y in the place of g(x), and then swap x and y:", eqn(`x = ${powT(g, "y")}`)),
    hintLines("y is stuck in the exponent, so we need a log. Label the parts with BAP:", `B = ${baseT(g)}`, "A = x", "P = y"),
    hintLines("The log form is:", LOG_RULE),
    PUT_IN]),
  linePart(`The second way: start with ${minus("x")}. Swap x and y, and write it as a log. Which line is right?`, [eqn(`${MINUS}y = ${logT(up)}`), inv], [[eqn(`y = ${logT(up)}`), slip], [eqn(`${MINUS}y = ${logT("x", b)}`), (x) => -logV(x, n)], [eqn(`y = ${logT(up, `${MINUS}x`)}`), (x) => slip(-x)]], [
    hintLines("Write y in the place of g(x), and then swap x and y:", eqn(`x = ${minus("y")}`)),
    hintLines("Label the parts with BAP. The power is the whole exponent, with its minus:", `B = ${b}`, "A = x", `P = ${MINUS}y`),
    hintLines("Now write the log form again. Put each part in the place of its letter:", LOG_RULE)]),
  linePart(`So what is ${GINV} in the second way?`, [eqn(`${GINV} = ${MINUS}${logT(up)}`), inv], [[eqn(`${GINV} = ${logT(up)}`), slip], [eqn(`${GINV} = ${logT(up, `${MINUS}x`)}`), (x) => slip(-x)], [eqn(`${GINV} = ${logT(`${MINUS}${b}`)}`), (x) => logV(-n, x)]], [
    `Look at your last line. On the left side stands ${MINUS}y. But we want y.`,
    `So multiply both sides by ${MINUS}1. Then the sign of the left side changes, and the sign of the right side changes too.`,
    "The right side is one whole log. So its minus stands in front of the log, and not inside the bracket.",
    giveName("g")]),
]; };
const longUnder = (g) => { const b = C(g.b), up = { b: g.b, s: 1 }, minus = (v) => pow(b, `${MINUS}${v}`), both = `${eqn(`${GINV} = ${logT(g)}`)} or ${eqn(`${GINV} = ${MINUS}${logT(up)}`)}`; return longTap(CON_BAP, `${bold(eqn(`g(x) = ${powT(g)}`))}<br>Write g with a negative exponent. Then find ${GINV} in two ways.`, underParts(g), { answerLabel: both, solution: [
  { s: eqn(`g(x) = ${minus("x")}`), r: "a negative exponent turns the number upside down" },
  { s: eqn(`x = ${powT(g, "y")}`), r: "the first way: swap x and y" },
  { s: eqn(`y = ${logT(g)}`), r: `B = ${baseT(g)}, A = x and P = y` },
  { s: eqn(`x = ${minus("y")}`), r: "the second way: swap x and y" },
  { s: eqn(`${MINUS}y = ${logT(up)}`), r: `B = ${b}, A = x and P = ${MINUS}y` },
  { s: eqn(`y = ${MINUS}${logT(up)}`), r: "change the sign of both sides" },
  { s: both, r: "both are right. They are the same inverse, written in two ways" },
] }); };

/* ---------- 5. from a log back to an exponential ---------- */
const KINV = "k⁻¹(x)";
const dealLog = () => ({ b: pick([3, 5, ...BASES]), s: 1 });
const backParts = (g) => { const b = C(g.b), n = g.b, inv = (x) => n ** x; return [
  linePart("Swap x and y. Which line is right?", [eqn(`x = ${logT(g, "y")}`), inv], [[eqn(`x = ${logT("y", b)}`), (x) => n ** (1 / x)], [eqn(`y = ${logT("x", b)}`), (x) => logV(x, n)], [eqn(`${b} = ${logT("x", "y")}`), (x) => x ** n]], swapHintsExp("k", (v) => logT(g, v), "The base")),
  tapPart("Label the parts of your line with BAP. Which list is right?", bapList(b, "y", "x"), [bapList(b, "x", "y"), bapList("y", b, "x"), bapList("x", "y", b)], [
    "We want y alone. But y is inside the log. If we write the log as a power, then y comes out.",
    hintLines("B = Base, A = Answer, P = Power. In a log, they stand here:", LOG_RULE),
    "The base is the small number at the bottom of the log. The answer stands inside the bracket. The power is what the whole log is equal to."]),
  { layout: "grid2", ...linePart(`Write it as a power. What is ${KINV}?`, [eqn(`${KINV} = ${pow(b, "x")}`), inv], [[eqn(`${KINV} = ${pow("x", b)}`), (x) => x ** n], [eqn(`${KINV} = ${pow(b, `${MINUS}x`)}`), (x) => n ** -x], [eqn(`${KINV} = ${logT("x", b)}`), (x) => logV(x, n)]], [
    hintLines("Now write the three parts as a power:", BAP_RULE),
    "Put each part in the place of its letter. The power is written small, at the top of the base.",
    giveName("k")]) },
]; };
const longBack = (g) => { const b = C(g.b); return longTap(CON_BAP, `${bold(eqn(`k(x) = ${logT(g)}`))}<br>What is ${KINV}?`, backParts(g), { layout: "grid2", solution: [
  { s: eqn(`y = ${logT(g)}`), r: "write y in the place of k(x)" },
  { s: eqn(`x = ${logT(g, "y")}`), r: "swap x and y" },
  { s: bapList(b, "y", "x"), r: "label the parts: Base, Answer, Power" },
  { s: eqn(`${pow(b, "x")} = y`), r: `write it as a power: ${BAP_RULE}` },
  { s: eqn(`${KINV} = ${pow(b, "x")}`), r: `write ${KINV} in the place of y` },
] }); };

/* ---------- 6. which graph? ----------
   A curve is { of, s, k }, as in relation-graph.js. The inverse swaps "x" and "y" and keeps s and k. The wrong direction (a log
   graph that goes down where it must go up) always stands there, next to two of the other mirror images of f */
const NAMES = ["A", "B", "C", "D"];
function dealGraphs() {
  const s = sign();
  for (;;) {
    const b = randInt(17, 23) / 10, f = { of: "x", s, k: 1 };
    const spec = expSpecNear([{ ...f, b, role: "f", name: "f" }], { mirror: true, w: 288, h: 150, unit: randInt(20, 26), ox: randInt(-20, 20) / 10, oy: randInt(-12, 2) / 10,
      say: "A sketch to scale of the graph of f, an exponential graph, and the dashed line y = x." });
    const others = shuffled([{ of: "x", s, k: -1 }, { of: "x", s: -s, k: 1 }, { of: "y", s, k: -1 }]).slice(0, 2);
    const picks = [{ of: "y", s, k: 1, right: true }, { of: "y", s: -s, k: 1 }, ...others].map(({ right, ...c }) => ({ right: !!right,
      spec: expSpec([{ ...c, b, role: "pick" }], { w: 138, h: 126, unit: 20, say: "A small sketch of one graph on a set of axes." }) }));
    if (spec && picks.every((c) => c.spec)) return { b, s, spec, picks: shuffled(picks).map((c, i) => ({ ...c, name: NAMES[i] })) };
  }
}
const picLabel = (c) => `<b>Graph ${c.name}</b> <div class="opt-pic">${renderRelation(c.spec)}</div>`;
const lies = (side, way) => `${side} of the y-axis, and it goes ${way} from left to right`;
const graphParts = (g) => { const up = g.s > 0, way = up ? "up" : "down", not = up ? "down" : "up"; return [
  tapPart(`What is the asymptote of ${INV}?`, "the y-axis", ["the x-axis", `the line ${eqn("y = x")}`, `${INV} has no asymptote`], [
    "Look at the flat end of f on the sketch. The graph gets closer and closer to one of the two axes, but never touches it. That axis is the asymptote of f.",
    `${INV} is the mirror image of f in the line ${eqn("y = x")}. In that mirror, the two axes change places.`]),
  tapPart(`Where does ${INV} lie, and does it go up or down?`, lies("right", way), [lies("right", not), lies("left", way), lies("left", not)], [
    `Look at f on the sketch. All its y-values are positive. For ${INV}, we swap x and y. So all the x-values of ${INV} are positive. On which side of the y-axis is that?`,
    `Now the direction. On f, if x gets bigger, then y gets ${up ? "bigger" : "smaller"}.`,
    `Swap x and y in that sentence. On ${INV}, if y gets bigger, then x gets ${up ? "bigger" : "smaller"}. So does ${INV} go up or down?`]),
  { kind: "mc", layout: "grid2", ask: `Which graph is ${INV}?`, options: g.picks.map((c) => ({ label: picLabel(c), correct: c.right })), hints: [
    "First find the graphs that lie on the side of the y-axis that you found in Step 2.",
    "Then look at those graphs from left to right. Which one goes in the direction that you found in Step 2?",
    `Check your graph. f cuts the y-axis and never touches the x-axis. So ${INV} must cut the x-axis and never touch the y-axis.`] },
]; };
const longGraph = (g) => { const right = `Graph ${g.picks.find((c) => c.right).name}`; return longTap(CON_GRAPH, `The sketch shows ${eqn(`f(x) = ${pow("b", "x")}`)}, with ${eqn(g.s > 0 ? "b &gt; 1" : "0 &lt; b &lt; 1")}. Which graph is ${INV}?<br>${renderRelation(g.spec)}`, graphParts(g), { layout: "grid2", answerLabel: right, solution: [
  { s: `asymptote of ${INV}: the y-axis`, r: "the asymptote of f is the x-axis, and the two axes change places" },
  { s: lies("right", g.s > 0 ? "up" : "down"), r: `the y-values of f are positive, so the x-values of ${INV} are positive. ${INV} goes in the same direction as f` },
  { s: right, r: "the only graph on that side that goes in that direction" },
] }); };

/* ---------- 7. f and f⁻¹ in one sketch ----------  [b, k, the exponents m that are asked]. P = (k ; bᵏ) on f, or swapped on f⁻¹.
   m is never a number that stands in the question or in a hint: b, bᵏ, k, 0 or 1 */
const MIX = [[2, 2, [3, 5, 6, 7, -3, -4, -5]], [3, 1, [2, 4, 5, -2, -3, -4]], [4, 1, [2, 3, 5, -2, -3]], [5, 1, [2, 3, 4, -2, -3]]];
const PLACE = { 2: [20, -.6], 3: [23, -.8], 4: [22, -1.2], 5: [20, -1.7] };      // [unit, oy] to start with: the first try is nearly always clear
const mixSeen = new Map();
function mixSpec(b, k, onF, fName) {
  const key = [b, k, onF, fName].join(); if (mixSeen.has(key)) return mixSeen.get(key);
  const [x, y] = onF ? [k, b ** k] : [b ** k, k], other = fName === "A" ? "B" : "A", on = onF ? fName : other, role = (n) => (n === "A" ? "f" : "pick"); let found = null;
  // the point is only called P on the sketch: its two numbers stand in the question, and there is no room for them next to f
  for (const unit of [0, 1, 2, 3].map((d) => PLACE[b][0] - d)) if (!found) found = expSpecNear([expF({ b }, { role: role(fName), name: fName }), expInv({ b }, { role: role(other), name: other })], { mirror: true, inverse: other, of: fName, w: 288, h: 150, unit, ox: -.5, oy: PLACE[b][1],
    dots: [{ x, y, text: "P", on, role: role(on) }], say: "A sketch to scale of two graphs, called A and B, with the dashed line y = x and a point P on one of the graphs." });
  mixSeen.set(key, found); return found;
}
function dealMix() {
  for (;;) {
    const [b, k, ms] = pick(MIX), m = pick(ms), onF = pick([true, false]), fName = pick(["A", "B"]), spec = mixSpec(b, k, onF, fName);
    if (spec) return { b, s: 1, k, m, c: m > 0 ? ratio(b ** m) : ratio(1, b ** -m), onF, fName, other: fName === "A" ? "B" : "A", P: onF ? [k, b ** k] : [b ** k, k], spec };
  }
}
const BY_Y = "because the y-axis is its asymptote";
const mixParts = (g) => {
  const { m, c, fName, other, P, onF } = g, b = C(g.b), v = rText(c), on = onF ? fName : other, off = onF ? other : fName, [x, y] = P;
  return [
    tapPart(`Which graph is ${INV}, and why?`, `Graph ${other}, ${BY_Y}`, [`Graph ${fName}, ${BY_Y}`, `Graph ${other}, because the x-axis is its asymptote`, `Graph ${fName}, because it cuts the y-axis`], [
      hintLines(`Look at the equation of f. ${b} to any power is always positive. So y can never be 0 on f:`, eqn(`y = ${pow(b, "x")}`)),
      `That tells us which axis f never touches. For ${INV}, we swap x and y. So which axis does ${INV} never touch?`,
      "Now look at the sketch. One graph gets closer and closer to the x-axis. The other graph gets closer and closer to the y-axis. Which one is which?"]),
    { layout: "grid2", ...tapPart(`P lies on Graph ${on}. Which point must lie on Graph ${off}?`, pointT(y, x), [pointT(-x, y), pointT(x, -y), pointT(-y, -x)], [
      `The two graphs are mirror images of each other in the line ${eqn("y = x")}, because the one is the inverse of the other.`,
      hintLines("So x and y swap in every point:", SWAP_LINE)]) },
    linePart(`What is ${FINV}?`, [eqn(`${FINV} = ${logT(g)}`), (z) => logV(g.b, z)], [[eqn(`${FINV} = ${logT("x", b)}`), (z) => logV(z, g.b)], [eqn(`${FINV} = ${pow(b, `${MINUS}x`)}`), (z) => g.b ** -z], [eqn(`${FINV} = ${MINUS}${logT(g)}`), (z) => -logV(g.b, z)]], [
      hintLines("Write y in the place of f(x), and then swap x and y:", eqn(`x = ${pow(b, "y")}`)),
      hintLines("y is stuck in the exponent. Label the parts with BAP:", `B = ${b}`, "A = x", "P = y"),
      hintLines("Now write the log form:", LOG_RULE),
      THIS_INV]),
    { layout: "grid2", ...tapPart(`What is the domain of ${INV}?`, X_POS, [X_REAL, eqn("x ≥ 0"), eqn("x &lt; 0")], [
      `The domain is all the x-values that we may use. Look at the graph of ${INV} on the sketch. On which side of the y-axis does it lie?`,
      `Remember, the y-axis is the asymptote of ${INV}. The graph never touches it. So may x be equal to 0?`]) },
    calcPart(`What is ${INV}(${v})?`, `${INV}(${v})`, m, [
      hintLines(`Write ${v} in the place of x in your equation of ${INV}:`, eqn(`${INV}(${v}) = ${logOf(b, v)}`)),
      logAsks(b, v),
      ...(m > 0 ? [`Multiply ${b} by itself again and again, until you get ${v}. Count how many times you wrote ${b}.`]
        : [`${v} is a fraction with 1 on top. A negative exponent turns a number upside down. So first ask: which power of ${b} gives ${C(c.q)}? Then make that exponent negative.`]),
      hintLines(`Check it on your calculator.${m > 0 ? "" : " Type the fraction with the fraction key."} Go one key at a time:`, ...logKeys(ratio(g.b), c))]),
  ];
};
const longMix = (g) => {
  const { m, c, other, P, onF } = g, b = C(g.b), v = rText(c), parts = mixParts(g), last = eqn(`${INV}(${v}) = ${C(m)}`);
  return withHints(calcQ(CON_GRAPH, `${bold(fIs(g))}<br>The sketch shows f and ${INV}, called A and B. ${eqn(`P${pointT(...P)}`)} lies on one of them. Which one is ${INV}? Find ${FINV}, its domain and ${eqn(`${INV}(${v})`)}.<br>${renderRelation(g.spec)}`, m, { dp: 2, allowNeg: true, answerLabel: last, solution: [
    { s: `Graph ${other} is ${INV}`, r: `the y-axis is its asymptote. For f it is the x-axis, and for ${INV} we swap x and y` },
    { s: pointT(P[1], P[0]), r: `this point lies on Graph ${onF ? other : g.fName}: swap the x and the y of P` },
    { s: eqn(`${FINV} = ${logT(g)}`), r: `swap x and y: ${eqn(`x = ${pow(b, "y")}`)}. Then B = ${b}, A = x and P = y` },
    { s: `domain of ${INV}: ${X_POS}`, r: `it is the same as the range of f, because x and y swap` },
    { s: eqn(`${INV}(${v}) = ${logOf(b, v)}`), r: `write ${v} in the place of x` },
    { s: last, r: `because ${eqn(`${pow(b, C(m))} = ${v}`)}` },
  ] }), flatHints(parts));
};

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["expInverse", CON_BAP, dealWhole, longInverse, inverseParts],
  ["pointsSwap", CON_GRAPH, dealPower, longPoints, pointParts],
  ["asymptoteDomain", CON_GRAPH, dealAny, longAsymptote, asymptoteParts],
  ["fractionBase", CON_BAP, dealUnder, longUnder, underParts],
  ["logBack", CON_BAP, dealLog, longBack, backParts],
  ["whichGraph", CON_GRAPH, dealGraphs, longGraph, graphParts],
  ["mix", CON_GRAPH, dealMix, longMix, mixParts],
];

export const questInv7 = {
  id: "inv7",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => ({ id, concept, gen: () => guarded(() => { const g = deal(); return wholeQuestion(inSteps(long(g), parts(g))); }) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => wholeQuestion(long(deal()))) })),
};
