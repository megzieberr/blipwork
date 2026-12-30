/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv9: Log graph questions
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the ninth round of the chapter. Built 30 Dec 2026 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  baseWhole     f(x) = log_a(x) goes through (125 ; 3): the point in, BAP, a
     2  baseExp       g(x) = bˣ goes through (2 ; 64): b, and then g⁻¹(x)
     3  baseFraction  h(x) = log_a(x) goes through (36 ; −2): a negative power, a fraction base, h⁻¹(x)
     4  domainPlus    the domain of log_b(kx + c), and the asymptote
     5  domainMinus   the domain of log_b(c − kx): the sign turns. Then: which x-value can we put in?
     6  sketchFull    a sketch of log_a(x) with a point: a, f⁻¹(x), domain and range, increasing or decreasing
     7  mix           a sketch of aˣ + q with its asymptote and a point: q, a, g⁻¹(x) and its domain, from the bracket

   Megan's method (2027 lesson 10, "Find the Base" and "Domain of a Log"): the point into the equation, turn it round
   with BAP, and then a. For a domain: what is inside the bracket must be more than 0. Steps: 3, 3, 4, 4, 4, 5, 5.
   NO log law is used or named: the learners have not done them. A log only asks "which power of the base gives this number?".
   log with the base 1/b is the same as MINUS log with the base b: never two options that are equal (linePart, truePart).
   What is never dealt: her own points and functions, the base 7 (the concept cards), the base 10, a point with y = 0, 1 or −1
   or x = 1. Inside one round problem 3 never has the base of problem 1 or 2, and problem 5 never has the numbers of problem 4 (`used`).
   Left out on purpose: a letter in the base (log_x(9 − x)) and a log with no base (log(10 − 2x)): Megan decides.
   Inequalities that are read from a graph are round inv10.
   ============================================================ */
import { pick, randInt, shuffled } from "../ui.js";
import { C } from "../patternlib.js";
import { calcQ } from "./_patterns.js";
import { guarded, inSteps, withHints, flatHints, hintLines, tapPart, calcPart, frac, pow, logOf, tailNum, MINUS, LOG_RULE, BAP_RULE } from "./_seq12.js";
import {
  INV, bold, eqn, FINV, pointT, longTap, wholeQuestion, THIS_INV, lessP, signed,
  powT, logT, X_REAL, Y_REAL, X_POS, Y_POS, domRan, PUT_IN, logAsks, linePart, logV, expSpecNear, moreT, takeOver, WHOLE_BR } from "./_inv12.js";
import { renderRelation } from "../engine/relation-graph.js";

/* concept ids (js/concepts/inv12.js) */
const CON_BASE = "invFindBase";
const CON_DOMAIN = "invLogDomain";

const sign = () => pick([-1, 1]);
const GT = "&gt;", LT = "&lt;";
const giveName = (fn) => THIS_INV.replace(FINV, `${fn}⁻¹(x)`);
/* the base as a number that stands alone: 5, or 1/5 as a stacked fraction. A base is { b, s }, as in _inv12.js */
const numT = ({ b, s = 1 }) => (s > 0 ? C(b) : frac("1", C(b)));
const baseV = ({ b, s = 1 }) => b ** s;
/* a tap step on lines with a (or b) in them. wrongs = [label, is it true for the right base?]: a slip that happens to be true is thrown out */
const truePart = (ask, right, wrongs, hints) => tapPart(ask, right, wrongs.filter(([, ok]) => !ok).map(([label]) => label), hints);
const same = (x, y) => Math.abs(x - y) < 1e-9 * (1 + Math.abs(y));

/* ---------- a root ---------- */
const ROOTS = { 2: ["square root", "√"], 3: ["cube root", "³√"], 4: ["4th root", "⁴√"], 5: ["5th root", "⁵√"], 6: ["6th root", "⁶√"] };
const rootT = (n, A) => `${ROOTS[n][1]}${C(A)}`;
/* how to type it, one key press per line */
const rootKeys = (n, A) => hintLines("Work out the root on your calculator. Go one key at a time:", ...(n === 2 ? ["Press the √□ key"] : n === 3 ? ["Press SHIFT", "Press the √□ key (it now gives ³√□)"]
  : ["Press SHIFT", "Press the x^□ key (it now gives □√□)", `In the small box, type ${n}`, "Press ▶ to go to the big box"]), `Type ${C(A)}`, "Press the = key");
const undoRoot = (v, n) => `We want ${v} alone. The ${ROOTS[n][0]} undoes the power ${n}. So take the ${ROOTS[n][0]} of both sides:`;
/* an even power: a positive and a negative number both fit. of = "the base of a log" */
const evenHint = (v, n, of) => (n % 2 ? [] : [`${n} is an even number. So a positive number and a negative number both fit here. But ${v} is ${of}, and that base is always positive. So only the positive number counts.`]);
const evenWhy = (v, n) => (n % 2 ? "" : `. This base is always positive, so ${v} is not negative`);
const LOG_BASE = "the base of a log";

/* ---------- from a point to a power ----------  A = the x of the point, n = its y (on a log graph) */
const pointLines = (x, y) => [eqn(`x = ${C(x)}`), eqn(`y = ${C(y)}`)];
const bapLabels = (B, A, P) => [`B = ${B}`, eqn(`A = ${A}`), eqn(`P = ${P}`)];
/* put the point in and turn it round, in one step (problems 3 and 6) */
const turnHints = (fn, A, n) => [
  hintLines(`The point lies on ${fn}. The first number is its x-value, and the second number is its y-value. Put both of them into the equation of ${fn}:`, logOf("a", C(A), ` = ${C(n)}`)),
  hintLines("a is the base of the log. If we write the log as a power, then a comes out. In a log, the parts of BAP stand here:", LOG_RULE),
  hintLines("So label the parts of your line:", ...bapLabels("a", C(A), C(n))),
  hintLines("Now write the three parts as a power:", BAP_RULE)];
/* the slips: base and answer swapped, a times n, base and power swapped, the answer to the power n */
const turnWrongs = (A, n, a) => [
  [eqn(`${C(n)}a = ${C(A)}`), same(n * a, A)], [eqn(`${pow(C(A), "a")} = ${C(n)}`), same(A ** a, n)], [eqn(`${pow("a", C(A))} = ${C(n)}`), same(a ** A, n)], [eqn(`${pow(C(A), C(n))} = a`), same(A ** n, a)]];
/* a⁻ⁿ = A becomes aⁿ = 1/A. m = the positive power */
const upHints = (A, m) => [
  hintLines("A negative exponent means: one over the power. So for this exponent:", eqn(`${pow("a", C(-m))} = ${frac("1", pow("a", C(m)))}`)),
  hintLines(`Write that in the place of ${pow("a", C(-m))}:`, eqn(`${frac("1", pow("a", C(m)))} = ${C(A)}`))];
/* the root of 1/A: the top and the bottom, each on its own */
const fracRoot = (A, m) => hintLines(`${undoRoot("a", m).slice(0, -1)}. Do it for the top and for the bottom:`, eqn(`a = ${frac(rootT(m, 1), rootT(m, A))}`));

/* ---------- from the base to the inverse ---------- */
/* fn(x) = log_base(x) → its inverse, an exponential */
const backHints = (fn, g) => [
  hintLines("Put your value in the place of a:", eqn(`${fn}(x) = ${logT(g)}`)),
  hintLines(`Write y in the place of ${fn}(x), and then swap x and y:`, eqn(`x = ${logT(g, "y")}`)),
  hintLines("y is inside the log. If we write the log as a power, then y comes out. So label the parts with BAP:", `B = ${numT(g)}`, "A = y", "P = x"),
  `${hintLines("Now write the three parts as a power:", BAP_RULE)}<br>${giveName(fn)}`];
const backPart = (fn, g) => { const a = baseV(g), N = `${fn}⁻¹(x)`, up = { b: g.b, s: -g.s }; return { layout: "grid2", ...linePart(`What is ${N}?`, [eqn(`${N} = ${powT(g)}`), (x) => a ** x],
  [[eqn(`${N} = ${powT(up)}`), (x) => a ** -x], [eqn(`${N} = ${pow("x", numT(g))}`), (x) => x ** a], [eqn(`${N} = ${MINUS}${powT(g)}`), (x) => -(a ** x)]], backHints(fn, g)) }; };

/* ---------- 1. a whole base ---------- */
const WHOLE = [[5, 3], [5, 4], [6, 3], [6, 4], [12, 3], [15, 3], [20, 3], [12, 2], [15, 2], [20, 2], [6, 5]];
const used = { whole: 0, exp: 0, dom: null };      // what problems 1, 2 and 4 dealt last: problems 3 and 5 stay away from it
const dealWhole = () => { const [a, n] = pick(WHOLE); used.whole = a; return { a, n, A: a ** n }; };
const wholeParts = ({ a, n, A }) => { const x = C(A), y = C(n); return [
  truePart("The point lies on f. So put it into the equation of f. Which line is right?", logOf("a", x, ` = ${y}`), [[logOf("a", y, ` = ${x}`), same(a ** A, n)], [logOf(x, "a", ` = ${y}`), same(A ** n, a)], [logOf(y, x, " = a"), same(n ** a, A)]], [
    hintLines("In a point, the first number is the x-value, and the second number is the y-value:", ...pointLines(A, n)),
    `f(x) is another name for y. So write ${y} in the place of f(x).`,
    `Now write ${x} in the place of x. The a stays where it is, because we do not know it yet.`]),
  { layout: "grid2", ...truePart("Turn it round with BAP. Which line is right?", eqn(`${pow("a", y)} = ${x}`), turnWrongs(A, n, a), turnHints("f", A, n).slice(1)) },
  calcPart("What is a?", "a", a, [
    hintLines(undoRoot("a", n), eqn(`a = ${rootT(n, A)}`)),
    rootKeys(n, A),
    ...evenHint("a", n, LOG_BASE)]),
]; };
const longWhole = (g) => { const { a, n, A } = g; return withHints(calcQ(CON_BASE, `${bold(eqn(`f(x) = ${logT("a")}`))}<br>f goes through the point ${pointT(A, n)}. Find a.`, a, { dp: 2, allowNeg: true, answerLabel: eqn(`a = ${C(a)}`), solution: [
  { s: logOf("a", C(A), ` = ${C(n)}`), r: "put the point into the equation of f" },
  { s: eqn(`${pow("a", C(n))} = ${C(A)}`), r: `turn it round with BAP: B = a, A = ${C(A)} and P = ${C(n)}` },
  { s: eqn(`a = ${C(a)}`), r: `take the ${ROOTS[n][0]} of both sides${evenWhy("a", n)}` },
] }), flatHints(wholeParts(g))); };

/* ---------- 2. the base of an exponential function ----------  always an even power: two roots, and only one is a base */
const EXPS = [[8, 2], [9, 2], [11, 2], [13, 2], [14, 2], [16, 2], [17, 2], [18, 2], [19, 2], [30, 2], [8, 4], [9, 4]];
const dealExp = () => { const [b, n] = pick(EXPS); used.exp = b; return { b, s: 1, n, A: b ** n }; };
const GINV = "g⁻¹(x)";
const expParts = (g) => { const { b, n, A } = g, x = C(n), y = C(A); return [
  { layout: "grid2", ...truePart("The point lies on g. So put it into the equation of g. Which line is right?", eqn(`${y} = ${pow("b", x)}`), [[eqn(`${x} = ${pow("b", y)}`), same(b ** A, n)], [eqn(`${y} = ${pow(x, "b")}`), same(n ** b, A)], [eqn(`${y} = ${x}b`), same(n * b, A)]], [
    hintLines("In a point, the first number is the x-value, and the second number is the y-value:", ...pointLines(n, A)),
    `g(x) is another name for y. So write ${y} in the place of g(x).`,
    `Now write ${x} in the place of x. In g, the x is the exponent. The b stays where it is, because we do not know it yet.`]) },
  calcPart("What is b?", "b", b, [
    hintLines(undoRoot("b", n), eqn(`b = ${rootT(n, A)}`)),
    rootKeys(n, A),
    ...evenHint("b", n, "the base of an exponential function").map((h) => `${h} The question says so too: ${eqn(`b ${GT} 0`)}.`)]),
  linePart(`What is ${GINV}?`, [eqn(`${GINV} = ${logT(g)}`), (z) => logV(b, z)], [[eqn(`${GINV} = ${logT("x", C(b))}`), (z) => logV(z, b)], [eqn(`${GINV} = ${logT(x)}`), (z) => logV(n, z)], [eqn(`${GINV} = ${frac("1", pow(C(b), "x"))}`), (z) => b ** -z]], [
    hintLines("Put your value in the place of b:", eqn(`g(x) = ${powT(g)}`)),
    hintLines("Write y in the place of g(x), and then swap x and y:", eqn(`x = ${powT(g, "y")}`)),
    hintLines("y is stuck in the exponent, so we need a log. Label the parts with BAP:", `B = ${C(b)}`, "A = x", "P = y"),
    `${hintLines("Now write the log form:", LOG_RULE)}<br>${PUT_IN} ${giveName("g")}`]),
]; };
const longExp = (g) => { const { b, n, A } = g; return longTap(CON_BASE, `${bold(eqn(`g(x) = ${pow("b", "x")}, b ${GT} 0`))}<br>g goes through the point ${pointT(n, A)}. Find b. Then find ${GINV}.`, expParts(g), { solution: [
  { s: eqn(`${C(A)} = ${pow("b", C(n))}`), r: "put the point into the equation of g" },
  { s: eqn(`b = ${C(b)}`), r: `take the ${ROOTS[n][0]} of both sides${evenWhy("b", n)}` },
  { s: eqn(`x = ${powT(g, "y")}`), r: "write y in the place of g(x), and swap x and y" },
  { s: eqn(`${GINV} = ${logT(g)}`), r: `B = ${C(b)}, A = x and P = y` },
] }); };

/* ---------- 3. a base between 0 and 1 ---------- */
const FRACS = [[3, 4], [3, 5], [6, 2], [6, 3], [8, 2], [8, 3], [9, 2], [9, 3], [11, 2], [12, 2], [15, 2], [20, 2], [6, 4], [11, 3]];
const dealFrac = () => { const [b, m] = pick(FRACS.filter(([v]) => v !== used.whole && v !== used.exp)); return { b, s: -1, m, A: b ** m }; };
const fracParts = (g) => { const { b, m, A } = g, x = C(A), a = 1 / b, up = pow("a", C(m)), one = (t) => eqn(`a = ${t}`); return [
  { layout: "grid2", ...truePart("Put the point into h, and turn it round with BAP. Which line is right?", eqn(`${pow("a", C(-m))} = ${x}`), turnWrongs(A, -m, a), turnHints("h", A, -m)) },
  { layout: "grid2", ...truePart(`Write it with a positive exponent. What is ${up}?`, eqn(`${up} = ${frac("1", x)}`), [[eqn(`${up} = ${MINUS}${x}`), false], [eqn(`${up} = ${x}`), false], [eqn(`${up} = ${MINUS}${frac("1", x)}`), false]], [
    ...upHints(A, m),
    `We want the power on top. ${x} is the same as ${eqn(frac(x, "1"))}. So turn both sides upside down.`]) },
  { layout: "grid2", ...truePart("What is a?", one(frac("1", C(b))), [[one(C(b)), false], [one(`${MINUS}${frac("1", C(b))}`), false], [one(frac("1", A % m ? C(m) : C(A / m))), A / m === b || (A % m !== 0 && m === b)]], [
    fracRoot(A, m),
    `1 to any power is 1. So the root of 1 is 1, and the top stays 1. ${rootKeys(m, A).replace("Work out the root on your calculator.", "Work out the root at the bottom on your calculator.")}`,
    ...evenHint("a", m, LOG_BASE)]) },
  backPart("h", g),
]; };
const longFrac = (g) => { const { b, m, A } = g; return longTap(CON_BASE, `${bold(eqn(`h(x) = ${logT("a")}`))}<br>h goes through the point ${pointT(A, -m)}. Find a. Then find h⁻¹(x).`, fracParts(g), { layout: "grid2", solution: [
  { s: eqn(`${pow("a", C(-m))} = ${C(A)}`), r: `put the point into h, and turn it round with BAP: B = a, A = ${C(A)} and P = ${C(-m)}` },
  { s: eqn(`${pow("a", C(m))} = ${frac("1", C(A))}`), r: "a negative exponent means: one over the power" },
  { s: eqn(`a = ${frac("1", C(b))}`), r: `take the ${ROOTS[m][0]} of both sides${evenWhy("a", m)}` },
  { s: eqn(`h⁻¹(x) = ${powT(g)}`), r: `swap x and y: ${eqn(`x = ${logT(g, "y")}`)}. Then B = ${numT(g)}, A = y and P = x` },
] }); };

/* ---------- 4 and 5. the domain ----------  the bracket is kx + c. e = the end of the domain */
const inT = ({ k, c }) => (k > 0 ? `${k}x${tailNum(c)}` : `${C(c)} ${MINUS} ${-k}x`);
const kxT = (k) => `${k < 0 ? MINUS : ""}${Math.abs(k)}x`;
const HERS = new Set(["2,2,6", "3,4,-8", "5,-3,6", "2,-2,1"]);
function dealDomain(way) {
  for (;;) {
    const k = way * randInt(2, 6), e = sign() * randInt(2, 9), c = -k * e, b = pick([2, 3, 5, 6, 8, 9]);
    // the end never looks like the number in front, the constant or the base
    if (Math.abs(e) !== Math.abs(k) && Math.abs(e) !== b && Math.abs(k) !== b && !HERS.has([b, k, c].join())) return { b, k, c, e };
  }
}
const mustHints = (g) => { const { b } = g, t = inT(g); return [
  logAsks(b, eqn(t)),
  `Can the bracket be negative? Try it: which power of ${b} gives ${C(-b * b)}? A power of ${b} is always positive, so no power works.`,
  hintLines(`Can the bracket be 0? Look at these powers of ${b}. They get closer and closer to 0, but no power gives 0:`, ...[1, 2, 3].map((n) => eqn(`${pow(C(b), C(-n))} = ${frac("1", C(b ** n))}`))),
  "So the bracket cannot be negative, and it cannot be 0. What must be true? Write an inequality for the whole bracket, and not only for x."]; };
const mustPart = (g) => { const t = inT(g); return tapPart("What must be true before we can work out this log?", eqn(`${t} ${GT} 0`), [eqn(`${t} ≥ 0`), eqn(`${t} ${LT} 0`), X_POS], mustHints(g)); };
const OVER = "Take it over to the other side of the &gt;. Its sign changes.";
const STAYS = "Only a number moves here. We do not multiply or divide. So the sign &gt; does not turn.";

const plusParts = (g) => { const { b, k, c, e } = g, t = inT(g), n = C(-c), x = (s, v) => moreT("x", v, s); return [
  mustPart(g),
  { layout: "grid2", ...tapPart(`Get ${k}x alone. Which line is right?`, eqn(`${k}x ${GT} ${n}`), [eqn(`${k}x ${GT} ${C(c)}`), eqn(`${k}x ${LT} ${n}`), eqn(`x ${GT} ${n} ${MINUS} ${k}`)], [
    `Behind ${k}x stands ${signed(c)}. ${OVER}`, STAYS]) },
  { layout: "grid2", ...tapPart("What is the domain of f?", x(GT, e), [x(LT, e), x(GT, -e), x("≥", e)], [
    `x is multiplied by ${k}. Do the opposite: divide both sides by ${k}.`,
    `${k} is a positive number. So the sign &gt; stays the same.`,
    hintLines("Now work out the right side:", eqn(frac(n, C(k))))]) },
  { layout: "grid2", ...tapPart("What is the asymptote of f?", eqn(`x = ${C(e)}`), [eqn(`y = ${C(e)}`), eqn(`x = ${C(-e)}`), eqn("x = 0")], [
    "An asymptote is a line that the graph gets closer and closer to, but never touches.",
    hintLines(`Think of a bracket that is very close to 0. Then the power must be a big negative number. For example:`, eqn(`${pow(C(b), C(-4))} = ${frac("1", C(b ** 4))}`), "So the closer the bracket gets to 0, the lower the graph goes. But the bracket is never 0."),
    hintLines("That is why the asymptote stands where the bracket is 0. For which x is that?", eqn(`${t} = 0`)),
    "This line goes through one place on the x-axis, and it stands straight up. So its equation starts with x = …"]) },
]; };
const longPlus = (g) => { const { b, k, c, e } = g; return longTap(CON_DOMAIN, `${bold(eqn(`f(x) = ${logOf(C(b), inT(g))}`))}<br>Write down the domain of f. Then write down the equation of its asymptote.`, plusParts(g), { layout: "grid2", solution: [
  { s: eqn(`${inT(g)} ${GT} 0`), r: `a power of ${b} is always positive. So the bracket must be more than 0` },
  { s: eqn(`${k}x ${GT} ${C(-c)}`), r: `take the ${signed(c)} over: its sign changes` },
  { s: moreT("x", e), r: `divide both sides by ${k}. This is the domain of f` },
  { s: eqn(`x = ${C(e)}`), r: "the asymptote stands where the bracket is 0" },
] }); };

/* x-values for the last step of problem 5: one below e, then e itself and two above it. With e < 0, −e is one of them: the lost minus */
const dealPlus = () => (used.dom = dealDomain(1));
const sameNumbers = (g, d) => d && (g.b === d.b || Math.abs(g.e) === Math.abs(d.e) || Math.abs(g.k) === Math.abs(d.k));
function dealMinus() {
  let g; do g = dealDomain(-1); while (sameNumbers(g, used.dom));
  const { e } = g, up = e < 0 ? [-e, e + randInt(1, 3)] : shuffled([1, 2, 3, 4, 5]).slice(0, 2).map((d) => e + d);
  return { ...g, yes: e - randInt(1, 4), no: [e, ...up] };
}
const minusParts = (g) => { const { k, c, e, yes, no } = g, m = -k, n = C(-c), x = (s, v) => moreT("x", v, s), at = (v) => eqn(`x = ${C(v)}`), far = Math.max(...no), put = (v) => eqn(`${C(c)} ${MINUS} ${m}${v < 0 ? `(${C(v)})` : `·${C(v)}`} = ${C(c - m * v)}`); return [
  mustPart(g),
  { layout: "grid2", ...tapPart(`Get ${kxT(k)} alone. Which line is right?`, eqn(`${kxT(k)} ${GT} ${n}`), [eqn(`${kxT(k)} ${GT} ${C(c)}`), eqn(`${m}x ${GT} ${n}`), eqn(`${kxT(k)} ${LT} ${n}`)], [
    `${c > 0 ? `The bracket starts with ${C(c)}. It has no sign in front of it, so it is ${signed(c)}.` : `The bracket starts with ${C(c)}.`} ${OVER}`,
    `The ${kxT(k)} does not move. So it keeps its minus.`, STAYS]) },
  { layout: "grid2", ...tapPart("What is the domain of g?", x(LT, e), [x(GT, e), x(LT, -e), x("≤", e)], [
    `x is multiplied by ${C(k)}. Do the opposite: divide both sides by ${C(k)}.`,
    hintLines("If we divide by a negative number, then the sign turns. To understand why, take any two numbers in an inequality and divide them by −1. For example:", eqn(`3 ${GT} 2`), eqn(`${MINUS}3 ${LT} ${MINUS}2`)),
    `Here we divide by ${C(k)}, and that is a negative number. So the ${GT} turns, and it becomes a ${LT}.`,
    hintLines(`Now work out the right side. ${c > 0 ? "A negative number divided by a negative number is positive:" : "A positive number divided by a negative number is negative:"}`, eqn(frac(n, C(k))))]) },
  { layout: "grid2", ...tapPart("Which of these x-values can we put into g?", at(yes), no.map(at), [
    "The domain is all the x-values that we may use. So look for the x-value that fits your answer for the domain.",
    hintLines(`You can test an x-value. Put it into the bracket. For example, if x is ${C(far)}:`, put(far), "This is negative, and we cannot take the log of a negative number. So this x-value does not work."),
    hintLines(`Be careful with the number at the end of the domain. If x is ${C(e)}, then the bracket is 0:`, put(e), "No power gives 0. So this x-value does not work either.")]) },
]; };
const longMinus = (g) => { const { b, k, c, e, yes } = g; return longTap(CON_DOMAIN, `${bold(eqn(`g(x) = ${logOf(C(b), inT(g))}`))}<br>Write down the domain of g. Then choose an x-value that we can put into g.`, minusParts(g), { layout: "grid2", solution: [
  { s: eqn(`${inT(g)} ${GT} 0`), r: `a power of ${b} is always positive. So the bracket must be more than 0` },
  { s: eqn(`${kxT(k)} ${GT} ${C(-c)}`), r: `take the ${signed(c)} over: its sign changes` },
  { s: moreT("x", e, LT), r: `divide both sides by ${C(k)}. That is a negative number, so the sign turns. This is the domain of g` },
  { s: eqn(`x = ${C(yes)}`), r: `the only one of the four that is less than ${C(e)}. Then the bracket is ${C(c + k * yes)}, and that is positive` },
] }); };

/* ---------- 6. a sketch of a log graph with a point ----------
   [b, s, n, unit, ox, oy]: P = (bⁿ ; ±n). The last three numbers are a place where the drawing is clear: they were
   searched once, so that the curve goes on past P, and verifyExponentials() still checks every deal */
const SKETCH = [[2, 1, 2, 24, -2.79, .29], [2, 1, 4, 14, -8, -.07], [3, 1, 2, 25, -4.6, .2], [2, -1, 3, 22, -3.95, .23], [2, -1, 4, 14, -8.14, 2.36]];
let lastBase = 0;      // the whole base of the last sketch: problem 7 never has the same one
const sketchSeen = new Map();
function logSpec([b, s, n, unit, ox, oy]) {
  const key = [b, s, n, unit].join(); if (sketchSeen.has(key)) return sketchSeen.get(key);
  const spec = expSpecNear([{ of: "y", b, s, role: "f", name: "f" }], { w: 288, h: 150, unit, ox, oy, dots: [{ x: b ** n, y: s * n, text: "P", on: "f", role: "f" }], say: "A sketch to scale of the graph of f, a log graph, with a point P on it." });
  sketchSeen.set(key, spec); return spec;
}
function dealSketch() { for (;;) { const s = sign(), row = pick(SKETCH.filter((r) => r[1] === s)), [b, , n] = row, spec = logSpec(row); if (spec) { lastBase = s > 0 ? b : 0; return { b, s, n, y: s * n, A: b ** n, spec }; } } }
const SMALL = "because the base lies between 0 and 1", BIG = "because the base is bigger than 1", RIGHT = "because the graph lies to the right of the y-axis", COMES = "because x gets bigger from left to right";
const sketchParts = (g) => { const { b, s, n, y, A } = g, a = baseV(g), up = s > 0, x = C(A), one = (t) => eqn(`a = ${t}`), B = numT(g); return [
  { layout: "grid2", ...truePart("Put P into the equation of f, and turn it round with BAP. Which line is right?", eqn(`${pow("a", C(y))} = ${x}`), turnWrongs(A, y, a), turnHints("f", A, y)) },
  { layout: "grid2", ...truePart("What is a?", one(B), [[one(numT({ b, s: -s })), false], [one(`${MINUS}${B}`), false], [one(up ? C(A / n) : frac("1", A % n ? C(n) : C(A / n))), up ? same(A / n, b) : same(A % n ? n : A / n, b)], [one(C(A - n)), false], [one(`${MINUS}${numT({ b, s: -s })}`), false]], up ? [
    hintLines(undoRoot("a", n), one(rootT(n, A))),
    rootKeys(n, A),
    ...evenHint("a", n, LOG_BASE)] : [
    `${upHints(A, n)[0]}<br>${upHints(A, n)[1]}`,
    hintLines("Turn both sides upside down. Then the power stands on top:", eqn(`${pow("a", C(n))} = ${frac("1", x)}`)),
    fracRoot(A, n),
    ...evenHint("a", n, LOG_BASE)]) },
  backPart("f", g),
  tapPart("What are the domain and the range of f?", domRan(X_POS, Y_REAL), [domRan(X_REAL, Y_POS), domRan(eqn("x ≥ 0"), Y_REAL), domRan(X_POS, Y_POS)], [
    "First the domain. What is inside the bracket of a log must be more than 0, because a power of a positive base is always positive. Here, only x is inside the bracket.",
    "Check it on the sketch. The whole graph of f lies to the right of the y-axis. It gets closer and closer to the y-axis, but it never touches it, because x cannot be 0.",
    hintLines("Now the range. The y-value is the power that the log asks for. A power can be positive, 0 or negative. For example:", ...[2, 0, -2].map((p) => eqn(`${powT(g, C(p))} = ${p * s < 0 ? frac("1", C(b * b)) : p ? C(b * b) : 1}`))),
    "So is there any y-value that f cannot give?"]),
  tapPart("Is f increasing or decreasing, and why?", up ? `increasing, ${BIG}` : `decreasing, ${SMALL}`, up ? [`decreasing, ${SMALL}`, `increasing, ${RIGHT}`, `decreasing, ${RIGHT}`] : [`increasing, ${BIG}`, `decreasing, ${RIGHT}`, `increasing, ${COMES}`], [
    "Read the graph from left to right. If y gets bigger, then f is increasing. If y gets smaller, then f is decreasing.",
    `f cuts the x-axis at ${pointT(1, 0)}, because any base to the power 0 gives 1. P lies further to the right. Is the y-value of P bigger or smaller than 0?`,
    hintLines(`Now the reason. Look at the powers of ${s > 0 ? b : "your base"}. Do they get bigger or smaller?`, ...[1, 2, 3].map((p) => eqn(`${powT(g, C(p))} = ${s > 0 ? C(b ** p) : frac("1", C(b ** p))}`))),
    `These are y-values of ${INV}. ${up ? "On that graph, x and y get bigger together. For f we only swap x and y, so they still get bigger together." : "On that graph, y gets smaller if x gets bigger. For f we only swap x and y, so the one still gets smaller if the other one gets bigger."} What is special about the base?`]),
]; };
const longSketch = (g) => { const { b, s, n, y, A, spec } = g, B = numT(g), last = s > 0 ? `increasing, ${BIG}` : `decreasing, ${SMALL}`; return longTap(CON_BASE, `The sketch shows ${bold(eqn(`f(x) = ${logT("a")}`))}. The point ${eqn(`P${pointT(A, y)}`)} lies on f. Find a and ${FINV}. Then write down the domain and the range of f, and say if f is increasing or decreasing.<br>${renderRelation(spec)}`, sketchParts(g), { solution: [
  { s: eqn(`${pow("a", C(y))} = ${C(A)}`), r: `put P into f, and turn it round with BAP: B = a, A = ${C(A)} and P = ${C(y)}` },
  ...(s < 0 ? [{ s: eqn(`${pow("a", C(n))} = ${frac("1", C(A))}`), r: "a negative exponent means: one over the power" }] : []),
  { s: eqn(`a = ${B}`), r: `take the ${ROOTS[n][0]} of both sides${evenWhy("a", n)}` },
  { s: eqn(`${FINV} = ${powT(g)}`), r: `swap x and y: ${eqn(`x = ${logT(g, "y")}`)}. Then B = ${B}, A = y and P = x` },
  { s: domRan(X_POS, Y_REAL), r: "the bracket must be more than 0. The log itself can give any number" },
  { s: last, r: s > 0 ? `the powers of ${b} get bigger and bigger` : `the powers of ${B} get smaller and smaller` },
] }); };

/* ---------- 7. a sketch of aˣ + q with its asymptote ----------
   [a, n, q, unit, ox, oy]: P = (n ; aⁿ + q). Searched in the same way. A bigger base has no flat end that a learner can see */
const MIX = [[3, 2, -7, 17, -.24, 2.35], [3, 2, -5, 17, -.24, .35], [3, 2, -2, 17, -.24, -2.59], [2, 3, -10, 16, -.25, 5], [2, 3, -5, 18, -.22, .56], [2, 3, -4, 18, -.22, -.44], [2, 3, -3, 18, -.22, -1.44], [2, 3, 3, 14, -.29, -5.71]];
const mixSeen = new Map();
function mixSpec([a, n, q, unit, ox, oy]) {
  const key = [a, q].join(); if (mixSeen.has(key)) return mixSeen.get(key);
  const spec = expSpecNear([{ of: "x", b: a, s: 1, p: 0, q, role: "f", name: "g" }], { w: 288, h: 192, unit, ox, oy, dots: [{ x: n, y: a ** n + q, text: "P", on: "g", role: "f" }], say: "A sketch to scale of the graph of g, an exponential graph, with its dashed asymptote and a point P on it." });
  mixSeen.set(key, spec); return spec;
}
function dealMix() { for (;;) { const row = pick(MIX), [a, n, q] = row, spec = a !== lastBase && mixSpec(row); if (spec) return { b: a, s: 1, a, q, n, y: a ** n + q, V: a ** n, spec }; } }
const mixParts = (g) => { const { a, q, n, y, V } = g, X = lessP("x", q), N = GINV, inv = (x) => logV(a, x - q), at = [-1.5, -0.4, 0.3, 0.9, 1.7, 3.6, 9.2, 21.5].map((d) => Math.abs(q) + d), sq = pow("a", C(n)); return [
  calcPart("What is q?", "q", q, [
    "An asymptote is a line that the graph gets closer and closer to, but never touches.",
    `Follow the graph to the left. There x gets smaller and smaller, and the power ${pow("a", "x")} gets closer and closer to 0, but it never reaches 0. So the y-values get closer and closer to what is left if ${pow("a", "x")} is 0. That is the letter q in our equation.`,
    "So the number in the equation of the asymptote is the letter q in our equation."]),
  { layout: "grid2", ...truePart("Put q and the point P into g, and get the power alone. Which line is right?", eqn(`${sq} = ${C(V)}`), [[eqn(`${sq} = ${C(y + q)}`), false], [eqn(`${n}a = ${C(V)}`), same(n * a, V)], [eqn(`${pow("a", C(y))} = ${C(n - q)}`), same(a ** y, n - q)], [eqn(`${sq} = ${C(y)}`), false]], [
    hintLines("Put your value in the place of q:", eqn(`g(x) = ${pow("a", "x")}${tailNum(q)}`)),
    hintLines("P lies on g. So put its x-value in the place of x, and its y-value in the place of g(x):", eqn(`${C(y)} = ${sq}${tailNum(q)}`)),
    takeOver(q, "Behind the power"),
    hintLines("Now work out the left side:", eqn(`${C(y)}${tailNum(-q)}`))]) },
  calcPart("What is a?", "a", a, [
    hintLines(undoRoot("a", n), eqn(`a = ${rootT(n, V)}`)),
    rootKeys(n, V),
    ...evenHint("a", n, "the base of an exponential function")]),
  linePart(`What is ${N}?`, [eqn(`${N} = ${logT(g, X)}`), inv], [[eqn(`${N} = ${logT(g, lessP("x", -q))}`), (x) => logV(a, x + q)], [eqn(`${N} = ${logT(g)}${tailNum(-q)}`), (x) => logV(a, x) - q], [eqn(`${N} = ${logT(g)}${tailNum(q)}`), (x) => logV(a, x) + q]], [
    hintLines("Put your values into g. Then write y in the place of g(x), and swap x and y:", eqn(`x = ${powT(g, "y")}${tailNum(q)}`)),
    takeOver(q, "Behind the power"),
    hintLines("Now the power stands alone. So label the parts with BAP:", `B = ${C(a)}`, eqn(`A = ${X}`), "P = y"),
    `${hintLines("Now write the log form:", LOG_RULE)}<br>${WHOLE_BR} ${giveName("g")}`], at),
  { layout: "grid2", ...tapPart("What is the domain of g⁻¹?", moreT("x", q), [moreT("x", q, LT), moreT("x", -q), moreT("x", q, "≥")], [
    hintLines(`Look at the bracket of ${N}. What is inside the bracket of a log must be more than 0, because a power of ${a} is always positive:`, eqn(`${X} ${GT} 0`)),
    `We want x alone. Next to x stands ${signed(-q)}. ${OVER}`, STAYS]) },
]; };
const longMix = (g) => { const { a, q, n, y, V, spec } = g, X = lessP("x", q); return longTap(CON_DOMAIN, `The sketch shows ${bold(eqn(`g(x) = ${pow("a", "x")} + q`))}, with ${eqn(`a ${GT} 0`)}. Its asymptote is ${eqn(`y = ${C(q)}`)}, and ${eqn(`P${pointT(n, y)}`)} lies on g. Find q and a. Then find ${GINV} and its domain.<br>${renderRelation(spec)}`, mixParts(g), { layout: "grid2", solution: [
  { s: eqn(`q = ${C(q)}`), r: `the asymptote of g is the line ${eqn("y = q")}` },
  { s: eqn(`${pow("a", C(n))} = ${C(V)}`), r: `put q and P into g: ${eqn(`${C(y)} = ${pow("a", C(n))}${tailNum(q)}`)}. Then take the ${signed(q)} over` },
  { s: eqn(`a = ${C(a)}`), r: `take the ${ROOTS[n][0]} of both sides${evenWhy("a", n)}` },
  { s: eqn(`x = ${powT(g, "y")}${tailNum(q)}`), r: "write y in the place of g(x), and swap x and y" },
  { s: eqn(`${GINV} = ${logT(g, X)}`), r: `take the ${signed(q)} over. Then B = ${C(a)}, A = ${eqn(X)} and P = y` },
  { s: moreT("x", q), r: `this is the domain of g⁻¹: the bracket must be more than 0, so ${eqn(`${X} ${GT} 0`)}` },
] }); };

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["baseWhole", CON_BASE, dealWhole, longWhole, wholeParts],
  ["baseExp", CON_BASE, dealExp, longExp, expParts],
  ["baseFraction", CON_BASE, dealFrac, longFrac, fracParts],
  ["domainPlus", CON_DOMAIN, dealPlus, longPlus, plusParts],
  ["domainMinus", CON_DOMAIN, dealMinus, longMinus, minusParts],
  ["sketchFull", CON_BASE, dealSketch, longSketch, sketchParts],
  ["mix", CON_DOMAIN, dealMix, longMix, mixParts],
];

export const questInv9 = {
  id: "inv9",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => ({ id, concept, gen: () => guarded(() => { const g = deal(); return wholeQuestion(inSteps(long(g), parts(g))); }) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => wholeQuestion(long(deal()))) })),
};
