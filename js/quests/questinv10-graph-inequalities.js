/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv10: Inequalities from the graphs
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the tenth round of the chapter. Built 30 Dec 2026 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  aboveAxis  a sketch of bˣ − c with its x-intercept A: f(x) > 0, and then f(x) ≤ 0
     2  logUp      log_b(x) ≥ n, base over 1: the part on or above the line y = n
     3  logDown    log_b(x) < n, base over 1: the answer stops at 0 (the "0 <" trap)
     4  logFalls   base between 0 and 1 and a negative n: the graph falls, so the side turns round
     5  between    m < log_b(x) < n: between two lines, with a rising or a falling graph
     6  both       f(x) = bˣ and f⁻¹ in one sketch: one answer has no "0 <", the other two have it
     7  twoGraphs  f⁻¹(x) = x²/k and g(x) = m/x with their point A: f⁻¹(x) ≤ g(x), and x = 0

   Megan's method (2027 lesson 10, "Inequalities"): by drawing a sketch graph. Find the x where the two sides are EQUAL,
   then look on which side of it the graph lies where you want it. Never algebra on the inequality, and no log law: the learners
   have not done them. Her two mistakes: the "0 <" left off, and the sign turned the wrong way with a base under 1.
   The points on the log graphs are called C and D, because A, B and P are the letters of BAP.
   Equal goes with ≤ and ≥ only (`equalHint`, once in every answer step).
   What is never dealt: her own questions (HERS), and the numbers of the two concept cards (2ˣ > 2, log₂(x) < 1, log_½(x) > −1).
   An edge at 16 is not dealt: next to it the graph lies on top of the dashed line. The pool of (base, n) is too small to use every pair
   only once in a round, so problems 2 to 6 follow another rule: neighbours never share an edge or a pair (`used`).
   When the edge is the base itself (log₄(x) = 1), the leak guard would throw a typed 4 out: that step is a tap step (`edgePart`).
   Left out on purpose: products (f(x)·f⁻¹(x) ≤ 0) and an edge that is a fraction (log_½(x) > 2).
   ============================================================ */
import { pick } from "../ui.js";
import { isSeeded } from "../rng.js";
import { C } from "../patternlib.js";
import { guarded, inSteps, hintLines, tapPart, calcPart, frac, pow, wideFrac, MINUS, BAP_RULE } from "./_seq12.js";
import { bold, eqn, FINV, INV, pointT, longTap, wholeQuestion, powT, logT, curveSpec, expSpecNear, moreT, sqOver, rootK } from "./_inv12.js";
import { renderRelation } from "../engine/relation-graph.js";

/* concept ids (js/concepts/inv12.js) */
const CON_ASK = "invReadIneq";
const CON_LOG = "invLogIneq";

const GT = "&gt;", LT = "&lt;", GE = "≥", LE = "≤";
const OTHER = { [GT]: LE, [LE]: GT, [LT]: GE, [GE]: LT };       // the inequality for all the other x-values
const LOOSE = { [GT]: GE, [GE]: GT, [LT]: LE, [LE]: LT };       // the same way, with or without "equal"
const TURN = { [GT]: LT, [LT]: GT, [GE]: LE, [LE]: GE };          // the sign the other way round
const isUp = (w) => w === GT || w === GE, withEq = (w) => w === GE || w === LE;
const sign = () => pick([-1, 1]);
/* "4 < x ≤ 9" */
const within = (lo, v, w, hi) => eqn(`${C(lo)} ${v} x ${w} ${C(hi)}`);
const x = (w, n) => moreT("x", n, w);
const yLine = (n) => eqn(`y = ${C(n)}`);
const numT = ({ b, s = 1 }) => (s > 0 ? C(b) : frac("1", C(b)));
const baseV = ({ b, s = 1 }) => b ** s;
const line = (s, r) => ({ s, r });
/* "on or above" / "above" */
const above = (w) => `${withEq(w) ? "on or " : ""}${isUp(w) ? "above" : "below"}`;
const equalHint = (w, pt, more = "") => `The sign is ${w}. ${withEq(w) ? `Equal also counts here. So the point ${pt} itself is part of the answer.` : `Equal does not count here. So the point ${pt} itself is not part of the answer.`}${more}`;
const TWO_NUMBERS = "So x lies between two numbers. Write the smaller number first, then x, and then the bigger number.";
const noPower = (g) => `Which power of ${numT(g)} gives ${C(-g.b * g.b)}? A power of ${numT(g)} is always positive, so no power works.`;
/* the sketch of the question with the answer in green, under the last line of the worked solution. No clear place = no picture */
const shownSeen = new Map();
function answerPicture(spec, show) {
  const key = JSON.stringify([spec, show]);
  if (!shownSeen.has(key)) { const { type, kind, curves, ox, oy, unit, ...more } = spec, s = expSpecNear(curves, { ...more, unit, ox, oy, show, say: `${spec.say} The answer is drawn in green.` }); shownSeen.set(key, s ? `<br>${renderRelation(s)}` : ""); }
  return shownSeen.get(key);
}
/* a drawing is searched and checked once, and then kept */
const specSeen = new Map();
const kept = (key, make) => { if (!specSeen.has(key)) specSeen.set(key, make()); return specSeen.get(key); };

/* what the earlier problems of this round dealt: { b, s, n, e }, with e = the x-value on the edge */
const used = { up: null, down: null, falls: null, between: null };
const clash = (g, u) => !!u && (g.e === u.e || (g.b === u.b && g.s === u.s && g.n === u.n));
/* fall back on the whole pool when a problem is dealt out of its order */
const away = (pool, test) => { const left = pool.filter(test); return pick(left.length ? left : pool); };

/* ---------- 1. above or below the x-axis ----------  f(x) = b^(±x) − bⁿ, A = (±n ; 0)
   [b, n, unit, ox, oy] for a rising graph. The falling one is its mirror image. The numbers were searched once (all the rows in this file) */
const ABOVE = [[2, 1, 22, -.91, 1.55], [2, 2, 22, -.91, 1.73], [3, 1, 22, -.91, 1.55], [4, 1, 22, -.91, 1.73]];
function dealAbove() {
  for (;;) {
    const [b, n, unit, ox, oy] = pick(ABOVE), s = sign(), c = b ** n, a = s * n, w = pick([GT, GE]);
    const spec = kept(`above${[b, n, s]}`, () => expSpecNear([{ of: "x", b, s, p: 0, q: -c, role: "f", name: "f" }], { w: 288, h: 136, unit, ox: s * ox, oy, dots: [{ x: a, y: 0, text: "A", on: "f", role: "f" }], say: "A sketch to scale of the graph of f, an exponential graph, with its dashed asymptote. The point A is marked where the graph cuts the horizontal axis." }));
    if (spec) return { b, s, c, a, w, spec };
  }
}
const aboveT = (g) => `${powT(g)} ${MINUS} ${C(g.c)}`;
const aboveParts = (g) => { const { b, s, c, a, w } = g, up = s > 0, v = OTHER[w], ask = eqn(`f(x) ${w} 0`), ask2 = eqn(`f(x) ${v} 0`), R = up ? w : TURN[w], L = OTHER[R]; return [
  { layout: "grid2", ...tapPart(`${ask} is a question about the graph of f. Where must the graph lie?`, `${above(w)} the x-axis`, ["below the x-axis", "to the right of the y-axis", "above the asymptote"], [
    `f(x) is another name for y. So ${ask} asks: for which points on the graph of f is the y-value ${withEq(w) ? "0 or more" : "more than 0"}?`,
    "The y-value tells you how high a point lies. Where on a sketch is the y-value exactly 0? On the x-axis.",
    `So must the points that we want lie higher or lower than the x-axis?${withEq(w) ? " And may they lie on the x-axis itself?" : ""}`]) },
  tapPart("Which part of the graph of f lies above the x-axis?", `the part to the ${up ? "right" : "left"} of A`, [`the part to the ${up ? "left" : "right"} of A`, "the part to the right of the y-axis", "the whole graph, up to the asymptote"], [
    "At A, the graph of f cuts the x-axis. So the y-value of A is 0, and there the graph goes from the one side of the x-axis to the other side.",
    "Put your finger on A. Follow the graph in the one direction, and then in the other direction. In which direction does the graph go up?",
    "In the other direction, the graph gets closer and closer to its asymptote. The asymptote lies below the x-axis, so that part of the graph lies below the x-axis too."]),
  { layout: "grid2", ...tapPart(`So for which x-values is ${ask}?`, x(R, a), [x(L, a), x(LOOSE[R], a), x(R, 0)], [
    "The answer is about x-values. So look at your part of the graph, and read which x-values belong to it.",
    `The x-value of A is ${C(a)}. If you move to the right, the x-values get bigger. If you move to the left, they get smaller.`,
    equalHint(w, "A")]) },
  { layout: "grid2", ...tapPart(`And for which x-values is ${ask2}?`, x(L, a), [x(R, a), up ? within(0, LT, L, a) : within(a, L === GE ? LE : LT, LT, 0), x(LOOSE[L], a)], [
    `Now we want the other part: where does the graph of f lie ${above(v)} the x-axis?`,
    "That part lies on the other side of A. Read its x-values.",
    `Does the answer stop at x = 0? Any number may stand in the exponent of ${eqn(powT(g))}, also 0 and a negative number. So the graph of f goes on to both sides of the y-axis.`,
    equalHint(v, "A")]) },
]; };
const longAbove = (g) => { const { b, s, a, w, spec } = g, up = s > 0, v = OTHER[w], parts = aboveParts(g), R = up ? w : TURN[w], L = OTHER[R]; return longTap(CON_ASK, `The sketch shows ${bold(eqn(`f(x) = ${aboveT(g)}`))} and its dashed asymptote. f cuts the x-axis at ${eqn(`A${pointT(a, 0)}`)}. For which x-values is ${bold(eqn(`f(x) ${w} 0`))}? And for which x-values is ${bold(eqn(`f(x) ${v} 0`))}?<br>${renderRelation(spec)}`, parts, { layout: "grid2", solution: [
  line(eqn("f(x) = 0 at A"), `there x = ${C(a)}`),
  line(x(R, a), `for ${eqn(`f(x) ${w} 0`)}: the graph of f lies ${above(w)} the x-axis on the ${up ? "right" : "left"} side of A`),
  line(x(L, a), `for ${eqn(`f(x) ${v} 0`)}: the graph of f lies ${above(v)} the x-axis on the ${up ? "left" : "right"} side of A${answerPicture(spec, isUp(L) ? { from: a, openFrom: !withEq(L) } : { to: a, openTo: !withEq(L) })}`),
] }); };

/* ---------- a log graph and one or two dashed lines ----------
   rows: "b,n" or "b,n,n" for a base over 1 → [w, h, unit, ox, oy]. For 1/b the same drawing is turned upside down */
const LOG_ROWS = { "2,2": [288, 116, 18, -6.67, -.11], "2,3": [288, 116, 15, -8.13, -.53], "3,2": [288, 116, 17, -7.18, -1.12], "4,1": [288, 116, 19, -6.32, -1.05], "2,2,3": [288, 116, 15, -8, -.53], "3,1,2": [304, 116, 21, -6.19, -.48] };
const logSketch = ({ b, s }, ns) => kept(`log${[b, s, ...ns]}`, () => {
  const [w, h, unit, ox, oy] = LOG_ROWS[[b, ...ns.map(Math.abs)].join()];
  return expSpecNear([{ of: "y", b, s, role: "f", name: "" }], { w, h, unit, ox, oy: s * oy, test: ns.map((n) => ({ h: n, text: `y = ${C(n)}` })), dots: ns.map((n, i) => ({ x: b ** Math.abs(n), y: n, text: "CD"[i], role: "f" })),
    say: ns.length > 1 ? "A sketch to scale of a log graph and two dashed horizontal lines. The graph cuts the lines at the points C and D." : "A sketch to scale of a log graph and a dashed horizontal line. The graph cuts the line at the point C." });
});
const pairOf = (b, s, n) => ({ b, s, n: s * n, e: b ** n });
/* the x-value of the point pt, where log(x) = n. It is a power of the base */
const edgeHints = (g, n, pt) => { const { b, s } = g, m = Math.abs(n), B = numT(g); return [
  hintLines(`${pt} lies on the graph and also on the line ${yLine(n)}. So at ${pt}, the log is equal to ${C(n)}:`, eqn(`${logT(g)} = ${C(n)}`)),
  hintLines("To get x out of the log, turn this line round with BAP. Label the parts, and write them as a power:", `B = ${B}`, "A = x", eqn(`P = ${C(n)}`), BAP_RULE),
  ...(s > 0 ? [m === 1 ? hintLines("The power is 1. So that leaves only:", eqn(`x = ${C(b)}`)) : hintLines("So work out this power:", eqn(`x = ${powT(g, C(m))}`))] : [
    hintLines("A negative exponent means: one over the power.", eqn(`${pow("a", "−n")} = ${wideFrac("1", pow("a", "n"))}`), eqn(`${powT(g, C(n))} = 1 ÷ ${m === 1 ? B : powT(g, C(m))}`)),
    m === 1 ? `One divided by a fraction turns the fraction upside down. What do you get if you turn ${B} upside down?` : hintLines(`One divided by a fraction turns the fraction upside down. So the ${b} comes to the top, and the power is now ${m}:`, eqn(`x = ${pow(C(b), C(m))}`))])]; };
const edgePart = (g, n, pt, ask = `The graph meets the line ${yLine(n)} at ${pt}. What is the x-value of ${pt}?`, hints = edgeHints(g, n, pt)) => { const e = g.b ** Math.abs(n), is = (t) => eqn(`x = ${t}`); return Math.abs(n) === 1
  ? { layout: "grid2", ...tapPart(ask, is(C(e)), [is("1"), is(frac("1", C(e))), is(C(-e))], hints), ...(g.s > 0 ? { showsOwn: true } : {}) } : calcPart(ask, "x", e, hints); };
const edgeWhy = (g, n) => `turn ${eqn(`${logT(g)} = ${C(n)}`)} round with BAP`;
const edgeLine = (g, n) => eqn(`x = ${powT(g, C(n))} = ${C(g.b ** Math.abs(n))}`);
/* which side of C. up = we look for the part above the line */
const sidePart = (n, up, right, last) => { const L = "to the left of C", R = "to the right of C"; return { layout: "grid2", ...tapPart(`On which side of C does the graph lie ${up ? "above" : "below"} the line ${yLine(n)}?`, right ? R : L, [right ? L : R, "on both sides of C", "on neither side of C"], [
  `We want the points of the graph that lie ${up ? "higher" : "lower"} than the line ${yLine(n)}. ${n < 0 ? "Compare the graph only with this line, and not with the x-axis." : "Compare the graph with this line."}`,
  "At C, the graph cuts the line. Put your finger on C. Follow the graph in the one direction, and then in the other direction.", last]) }; };
/* the graph stops at the y-axis */
const stopHint = (g) => `Do these x-values go on to the left without end? No. ${noPower(g)} No power gives 0 either. So there is no graph at x = 0, or to the left of 0.`;

/* ---------- 2. log ≥ n, base over 1 ---------- */
const WHOLE = [pairOf(2, 1, 2), pairOf(2, 1, 3), pairOf(3, 1, 2), pairOf(4, 1, 1)];
const HERS = new Set([`2,1,3,${GE}`, `3,1,2,${LT}`]);
const notHers = (g) => !HERS.has([g.b, g.s, g.n, g.w].join());
const signed2 = (pool, ways) => pool.flatMap((g) => ways.map((w) => ({ ...g, w }))).filter(notHers);
const dealUp = () => { const g = pick(signed2(WHOLE, [GT, GE])); used.up = g; return { ...g, spec: logSketch(g, [g.n]) }; };
const logAsk = (g) => eqn(`${logT(g)} ${g.w} ${C(g.n)}`);
const meets = (g) => `The sketch shows the graph of ${eqn(`y = ${logT(g)}`)} and the line ${yLine(g.n)}. They meet at C.`;
const logQ = (g) => `For which x-values is ${bold(logAsk(g))}?<br>${meets(g)}<br>${renderRelation(g.spec)}`;
const upParts = (g) => { const { n, e, w } = g, Y = yLine(n); return [
  { layout: "grid2", ...tapPart(`${logAsk(g)} is a question about the log graph and the line. Where must the log graph lie?`, `${above(w)} the line ${Y}`, [`${above(TURN[w])} the line ${Y}`, "to the right of the y-axis", "above the x-axis"], [
    hintLines("Look at the two sides of the inequality. Each side is a graph on the sketch:", eqn(`y = ${logT(g)}`), Y),
    `The dashed line is flat. Every point on this line has a y-value of ${n}.`,
    `We want the points of the log graph with a y-value of ${withEq(w) ? `${n} or more` : `more than ${n}`}. The y-value tells you how high a point lies. So where are these points, if you compare them with the dashed line?`]) },
  edgePart(g, n, "C"),
  { layout: "grid2", ...tapPart(`So for which x-values is ${logAsk(g)}?`, x(w, e), [x(TURN[w], e), x(w, n), x(LOOSE[w], e)], [
    "Put your finger on C, and follow the graph in both directions. Which part of the graph lies above the line?",
    "Now read the x-values of that part. If you move to the right, the x-values get bigger. If you move to the left, they get smaller. Start at the x-value of C.",
    equalHint(w, "C")]) },
]; };
const longUp = (g) => { const { n, e, w, spec } = g; return longTap(CON_ASK, logQ(g), upParts(g), { layout: "grid2", solution: [
  line(eqn(`${logT(g)} = ${C(n)}`), "at C the two sides are equal"),
  line(edgeLine(g, n), edgeWhy(g, n)),
  line(x(w, e), `to the right of C, the graph lies above the line ${yLine(n)}${answerPicture(spec, { from: e, openFrom: !withEq(w) })}`),
] }); };

/* ---------- 3. log < n, base over 1: the answer stops at 0 ---------- */
const dealDown = () => { const g = away(signed2(WHOLE, [LT, LE]), (p) => !clash(p, used.up)); used.down = g; return { ...g, spec: logSketch(g, [g.n]) }; };
const downParts = (g) => { const { b, n, e, w } = g; return [
  edgePart(g, n, "C"),
  sidePart(n, false, false, "The graph rises from left to right, because the base is bigger than 1. So the one part goes up from C, and the other part goes down from C to the y-axis. Which of these two parts lies lower than the line?"),
  { layout: "grid2", ...tapPart(`Look at the whole graph of ${eqn(`y = ${logT(g)}`)}. For which x-values is there a graph at all?`, x(GT, 0), [x(GE, 0), x(LT, 0), eqn("x ∈ ℝ")], [
    "Look at the y-axis on the sketch. On which side of the y-axis does the whole graph lie?",
    `Why is there no graph on the other side? A log only asks a question. For example: ${noPower(g).charAt(0).toLowerCase()}${noPower(g).slice(1)}`,
    hintLines(`And at x = 0? Look at these powers of ${b}. They get closer and closer to 0, but no power gives 0:`, ...[1, 2, 3].map((k) => eqn(`${pow(C(b), C(-k))} = ${frac("1", C(b ** k))}`)))]) },
  { layout: "grid2", ...tapPart(`Now put everything together. For which x-values is ${logAsk(g)}?`, within(0, LT, w, e), [x(w, e), x(TURN[w], e), within(0, LT, LOOSE[w], e)], [
    `The graph lies below the line on the left side of C. So the x-values are smaller than the x-value of C.`,
    "But do these x-values go on to the left without end? No. There is no graph at x = 0, or to the left of 0. So the answer stops at 0, and 0 itself does not count.",
    TWO_NUMBERS,
    equalHint(w, "C")]) },
]; };
const longDown = (g) => { const { b, n, e, w, spec } = g; return longTap(CON_LOG, logQ(g), downParts(g), { layout: "grid2", solution: [
  line(edgeLine(g, n), `at C the two sides are equal: ${edgeWhy(g, n)}`),
  line(eqn("to the left of C"), `there the graph lies below the line ${yLine(n)}`),
  line(x(GT, 0), `the log graph exists only here: a power of ${b} is always positive`),
  line(within(0, LT, w, e), `to the left of C, but only as far as the graph goes${answerPicture(spec, { from: 0, to: e, openFrom: true, openTo: !withEq(w) })}`),
] }); };

/* ---------- 4. a base between 0 and 1 ---------- */
const SMALL = [pairOf(2, -1, 2), pairOf(2, -1, 3), pairOf(3, -1, 2), pairOf(4, -1, 1)];
function dealFalls() { const way = pick([[GT, GE], [LT, LE]]), g = away(signed2(SMALL, way), (p) => !clash(p, used.down)); used.falls = g; return { ...g, spec: logSketch(g, [g.n]) }; }
const FALLS = "The graph falls, because the base lies between 0 and 1";
const fallHints = (g) => { const { b, n } = g, ks = n === -2 ? [1, 3] : [1, 2]; return [      // never the power whose bottom is the x-value of C: that number is typed in the next step
  "Read the graph from left to right. If the y-values get smaller, then the graph falls. If the y-values get bigger, then the graph rises.",
  hintLines(`Now the reason. The y-value of a log graph is the power, and the x-value is the answer. Look at these powers of ${numT(g)}:`, ...ks.map((k) => eqn(`${powT(g, C(k))} = ${frac("1", C(b ** k))}`))),
  "The power gets bigger, and the answer gets smaller. So on the log graph, a bigger y belongs to a smaller x. For which bases does this happen?"]; };
const fallsParts = (g) => { const { n, e, w } = g, left = isUp(w); return [
  tapPart(`Does the graph of ${eqn(`y = ${logT(g)}`)} rise or fall from left to right, and why?`, FALLS, ["The graph rises, because the base is bigger than 1", "The graph falls, because all of the graph lies to the right of the y-axis", "The graph rises, because x gets bigger from left to right"], fallHints(g)),
  edgePart(g, n, "C"),
  sidePart(n, left, !left, "This graph falls from left to right. So the higher part comes first, before C, and the lower part comes after C. Which part do we want?"),
  { layout: "grid2", ...tapPart(`So for which x-values is ${logAsk(g)}?`, left ? within(0, LT, TURN[w], e) : x(TURN[w], e), left ? [x(w, e), x(TURN[w], e), within(0, LT, OTHER[w], e)] : [within(0, LT, w, e), x(w, e), x(OTHER[w], e)], [
    `Do not copy the ${w} from the question. That sign is about y-values: how high the graph lies. Your answer is about x-values, so read them on the sketch, on your side of C.`,
    left ? stopHint(g) : "All the x-values on this side of C are positive. The graph exists for all of them, and it goes on to the right without end. So one number is enough for the answer.",
    ...(left ? [TWO_NUMBERS] : []),
    equalHint(w, "C")]) },
]; };
const longFalls = (g) => { const { n, e, w, spec } = g, left = isUp(w), v = TURN[w]; return longTap(CON_LOG, logQ(g), fallsParts(g), { layout: "grid2", solution: [
  line(edgeLine(g, n), `at C the two sides are equal: ${edgeWhy(g, n)}`),
  line(eqn(`to the ${left ? "left" : "right"} of C`), `the graph falls. So this is the part ${left ? "above" : "below"} the line ${yLine(n)}`),
  line(left ? within(0, LT, v, e) : x(v, e), `${left ? "the log graph exists only for x-values bigger than 0, so the answer stops at 0" : "the graph exists for all these x-values"}${answerPicture(spec, left ? { from: 0, to: e, openFrom: true, openTo: !withEq(w) } : { from: e, openFrom: !withEq(w) })}`),
] }); };

/* ---------- 5. between two lines ----------  ns = the y-values at C and at D (C has the smaller x). lo and hi = the signs in the question */
const TWO = [[2, 2, 3], [3, 1, 2]];
function dealBetween() {
  for (;;) {
    const s = sign(), [b, p, q] = away(TWO, ([v, i, j]) => ![v ** i, v ** j].includes(used.falls && used.falls.e)), lo = pick([LT, LE]), hi = pick([LT, LE]);
    if (b === 3 && s < 0 && lo === LT && hi === LT) continue;      // her own question
    const g = { b, s, ns: [s * p, s * q], es: [b ** p, b ** q], lo, hi }; used.between = g; return { ...g, spec: logSketch(g, g.ns) };
  }
}
const twoSided = (g) => { const [m, n] = [...g.ns].sort((i, j) => i - j); return eqn(`${C(m)} ${g.lo} ${logT(g)} ${g.hi} ${C(n)}`); };
const endHint = (pt, n, w) => `${pt} lies on the line ${yLine(n)}. In the question, the sign next to ${C(n)} is ${w}. So ${pt} itself ${withEq(w) ? "counts" : "does not count"}.`;
const betweenParts = (g) => { const { s, ns, es, lo, hi } = g, up = s > 0, [c, d] = es, [vc, vd] = up ? [lo, hi] : [hi, lo], [m, n] = [...ns].sort((i, j) => i - j); return [
  { layout: "grid2", ...tapPart(`The inequality has a sign on both sides of the log. Where must the graph of ${eqn(`y = ${logT(g)}`)} lie?`, "between the two dashed lines", ["above both dashed lines", "below both dashed lines", "between the y-axis and C"], [
    "These are two questions in one. The y-values of the log graph must be bigger than the small number, and they must also be smaller than the big number.",
    "Each of the two numbers has its own dashed line on the sketch. Which points of the graph lie higher than the one line, and also lower than the other line?",
    ...(withEq(lo) || withEq(hi) ? ["If the sign next to a number is ≤, then equal also counts. So the point on that line counts too."] : [])]) },
  edgePart(g, ns[0], "C"),
  edgePart(g, ns[1], "D"),
  { layout: "grid2", ...tapPart(`So for which x-values is ${twoSided(g)}?`, within(c, vc, vd, d), [vc === vd ? within(c, LOOSE[vc], LOOSE[vd], d) : within(c, vd, vc, d), within(m, lo, hi, n), within(0, LT, vd, d)], [
    "Follow the graph from C to D. That is the part of the graph that we want. So x lies between the x-value of C and the x-value of D.",
    up ? "The answer is about x-values. So do not write the numbers of the dashed lines: they are y-values." : "The graph falls. So the big y-value belongs to the small x-value: C lies on the upper line, and D lies on the lower line. Look at each point on its own to choose its sign.",
    endHint("C", ns[0], vc), endHint("D", ns[1], vd)]) },
]; };
const longBetween = (g) => { const { s, ns, es, lo, hi, spec } = g, [c, d] = es, [vc, vd] = s > 0 ? [lo, hi] : [hi, lo]; return longTap(CON_LOG, `For which x-values is ${bold(twoSided(g))}?<br>The sketch shows the graph of ${eqn(`y = ${logT(g)}`)} and the lines ${yLine(ns[0])} and ${yLine(ns[1])}. The graph meets the lines at C and D.<br>${renderRelation(spec)}`, betweenParts(g), { layout: "grid2", solution: [
  line(edgeLine(g, ns[0]), `this is C: ${edgeWhy(g, ns[0])}`),
  line(edgeLine(g, ns[1]), `this is D: ${edgeWhy(g, ns[1])}`),
  line(within(c, vc, vd, d), `from C to D, the graph lies between the two lines. ${withEq(vc) ? "C counts" : "C does not count"}, and ${withEq(vd) ? "D counts" : "D does not count"}${answerPicture(spec, { from: c, to: d, openFrom: !withEq(vc), openTo: !withEq(vd) })}`),
] }); };

/* ---------- 6. f and f⁻¹ in one sketch ----------  f(x) ≤ V = bⁿ, f⁻¹(x) ≤ m, f⁻¹(x) < 0. [b, n, m, h, unit, ox, oy] */
const BOTH = [[2, 2, 3, 150, 18, -4.78, -.94], [3, 1, 2, 136, 20, -4.7, -1.1], [4, 1, 1, 150, 20, -4.7, -1.75]];
function dealBoth() {
  const [b, n, m, h, unit, ox, oy] = away(BOTH, ([v]) => !used.between || (used.between.b === 3 ? v !== 3 : v === 3));
  const spec = kept(`both${b}`, () => expSpecNear([{ of: "y", b, s: 1, role: "pick", name: INV }, { of: "x", b, s: 1, role: "f", name: "f" }], { inverse: INV, w: 288, h, unit, ox, oy, say: "A sketch to scale of the graph of f, an exponential graph, and the graph of its inverse, a log graph." }));
  // her own readings: f = 2ˣ with f⁻¹(x) < 0, and f = 4ˣ with f⁻¹(x) ≤ 0
  return { b, s: 1, n, m, V: b ** n, e: b ** m, w1: pick([LE, LT]), w2: pick([LE, LT]), w3: b === 2 ? LE : b === 4 ? LT : pick([LE, LT]), spec };
}
const bothParts = (g) => { const { b, n, m, V, e, w1, w2, w3 } = g, a1 = eqn(`f(x) ${w1} ${V}`), a2 = eqn(`${FINV} ${w2} ${m}`), a3 = eqn(`${FINV} ${w3} 0`), Y = yLine(V); return [
  { layout: "grid2", ...tapPart(`For which x-values is ${a1}?`, x(w1, n), [within(0, LT, w1, n), x(TURN[w1], n), x(w1, V)], [
    `Use the graph of f. ${a1} asks: where does the graph of f lie ${above(w1)} the line ${Y}? This line is not on the sketch, so think of a flat line at that height.`,
    hintLines(`We want to know at what x-value the graph of f cuts the line ${Y}. So we set them equal and get x:`, eqn(`${pow(C(b), "x")} = ${V}`)),
    `The graph of f rises, because the base ${b} is bigger than 1. So its lower part lies on the left side of that point. ${withEq(w1) ? "The sign is ≤, so the point itself counts too." : "The sign is &lt;, so the point itself does not count."}`,
    `Does the answer stop at 0? Any number may stand in the exponent of ${eqn(pow(C(b), "x"))}, also a negative number. So the graph of f goes on to the left of the y-axis, and there is no 0 in front of this answer.`]) },
  edgePart(g, m, "", `Now ${INV}. For which x-value is ${eqn(`${FINV} = ${m}`)}?`, [
    hintLines(`${FINV} is a log. So write the log in its place:`, eqn(`${logT(g)} = ${m}`)), ...edgeHints(g, m, "").slice(1)]),
  { layout: "grid2", ...tapPart(`So for which x-values is ${a2}?`, within(0, LT, w2, e), [x(w2, e), x(TURN[w2], e), within(0, LT, w2, m)], [
    `Now use the graph of ${INV}. The graph of ${INV} also rises, because the base is bigger than 1. So its lower part lies on the left side of the point that you found.`,
    `Do these x-values go on to the left without end? The graph of ${INV} is a log graph. ${noPower(g)} No power gives 0 either. So there is no graph at x = 0, or to the left of 0.`,
    `This is the difference. f takes every x-value, so the answer for f went on to the left without end. ${INV} takes only x-values bigger than 0, so this answer stops at 0.`,
    `The sign is ${w2}. ${withEq(w2) ? "So the number that you found counts too." : "So the number that you found does not count."} But 0 never counts, because the graph of ${INV} has no point there.`]) },
  { layout: "grid2", ...tapPart(`For which x-values is ${a3}?`, within(0, LT, w3, 1), [x(w3, 1), x(w3, 0), x(TURN[w3], 1)], [
    `${a3} asks: where does the graph of ${INV} lie ${above(w3)} the x-axis?`,
    hintLines(`We want to know at what x-value the graph of ${INV} cuts the x-axis. There the y-value is 0. Any base to the power 0 gives 1:`, eqn(`${pow(C(b), "0")} = 1`)),
    `The graph of ${INV} rises. So the part below the x-axis lies on the left side of that point. But that part stops at the y-axis: a log graph has no point at x = 0, or to the left of 0.`,
    `The sign is ${w3}. ${withEq(w3) ? "So the point on the x-axis counts too." : "So the point on the x-axis does not count."}`]) },
]; };
const longBoth = (g) => { const { b, n, m, V, e, w1, w2, w3, spec } = g; return longTap(CON_LOG, `The sketch shows ${bold(eqn(`f(x) = ${powT(g)}`))} and ${bold(eqn(`${FINV} = ${logT(g)}`))}. For which x-values is ${eqn(`f(x) ${w1} ${V}`)}, ${eqn(`${FINV} ${w2} ${m}`)} and ${eqn(`${FINV} ${w3} 0`)}?<br>${renderRelation(spec)}`, bothParts(g), { layout: "grid2", solution: [
  line(x(w1, n), `for ${eqn(`f(x) ${w1} ${V}`)}: ${eqn(`${pow(C(b), C(n))} = ${V}`)}, and the graph of f takes every x-value. So there is no 0 in front`),
  line(edgeLine(g, m), `here ${eqn(`${FINV} = ${m}`)}`),
  line(within(0, LT, w2, e), `for ${eqn(`${FINV} ${w2} ${m}`)}: the graph of ${INV} exists only for x-values bigger than 0`),
  line(within(0, LT, w3, 1), `for ${eqn(`${FINV} ${w3} 0`)}: the graph of ${INV} cuts the x-axis where x = 1${answerPicture(spec, { curve: INV, from: 0, to: 1, openFrom: true, openTo: !withEq(w3) })}`),
] }); };

/* ---------- 7. two graphs that meet ----------  A = (s ; t) on x²/k and on m/x: k = s²/t, m = s·t. [s, t, h, unit, ox, oy]
   These are the pairs of inv6 with x and y swapped. Left out: A close to an axis, and s = t (her own pair is one of them) */
const MEET = [[4, 2, 120, 28, -4.21, -1.43], [6, 2, 130, 25, -4.72, -1.8], [6, 3, 130, 21, -5.62, -2.14], [9, 3, 120, 15, -7.87, -2.67], [6, 4, 120, 14, -8.43, -2.86], [8, 4, 120, 14, -8.43, -2.86], [10, 4, 120, 12, -9.83, -3.33], [12, 4, 120, 11, -10.73, -3.64], [10, 5, 130, 11, -10.73, -3.64]];
function dealTwo() {
  for (;;) {
    const [s, t, h, unit, ox, oy] = pick(MEET), k = (s * s) / t, m = s * t, w = pick([LE, LT]);
    const spec = kept(`two${[s, t]}`, () => curveSpec([{ of: "x", a: 1 / k, side: 1, role: "f", name: INV }, { of: "xy", a: m, side: 1, role: "pick", name: "g" }], { w: 288, h, unit, ox, oy, dots: [{ x: s, y: t, text: "A", meet: true }], say: "A sketch to scale of the inverse of f, half a parabola that starts at O, and g, one branch of a hyperbola. They cut each other in the point A." }));
    if (spec) return { a: s, t, k, m, w, spec };
  }
}
const FX = FINV, GX = "g(x)";
const twoParts = (g) => { const { a, t, k, m, w } = g, v = OTHER[w], ask = eqn(`${FX} ${w} ${GX}`), ask2 = eqn(`${FX} ${v} ${GX}`), rel = `${above(w)} the graph of g`; return [
  { layout: "grid2", ...tapPart(`${ask} is a question about two graphs. Where must the graph of ${INV} lie?`, rel, [`${above(TURN[w])} the graph of g`, "below the x-axis", "to the left of the y-axis"], [
    `${eqn(FX)} is the y-value on the graph of ${INV}, and ${eqn(GX)} is the y-value on the graph of g. We compare these two y-values at the same x-value.`,
    `Read the inequality in words: the y-value on the graph of ${INV} must be ${withEq(w) ? "smaller than the y-value on the graph of g, or equal to it" : "smaller than the y-value on the graph of g"}. So which of the two graphs must be below the other one?`]) },
  { layout: "grid2", ...tapPart(`On which side of A does the graph of ${INV} lie below the graph of g?`, "to the left of A", ["to the right of A", "on both sides of A", "on neither side of A"], [
    "At A the two graphs meet. So at A, the two y-values are equal.",
    "Cover the right hand side of both graphs at point A. Which graph is below the other one?",
    "Now cover the left hand side of both graphs at point A. Which graph is below the other one?",
    `We want to know on which side of A the graph of ${INV} is below the graph of g. Which side is that?`]) },
  tapPart("Does x = 0 count as an answer?", `No, because ${eqn(`g(0)`)} means ${m} divided by 0`, [`Yes, because ${eqn(`${INV}(0) = 0`)}`, `Yes, because the graph of ${INV} starts at x = 0`, `No, because ${eqn(`${INV}(0)`)} does not exist`], [
    `The inequality compares two y-values. So at x = 0, both graphs must have a y-value. Test the two graphs one at a time.`,
    hintLines(`First ${INV}. Put 0 in the place of x:`, eqn(`${INV}(0) = ${sqOver(k, pow("0", "2"))} = 0`)),
    hintLines("Now g. Put 0 in the place of x. Can you work this out?", eqn(`g(0) = ${wideFrac(C(m), "0")}`))]),
  { layout: "grid2", ...tapPart(`So for which x-values is ${ask}?`, within(0, LT, w, a), [within(0, LE, w, a), x(w, a), x(TURN[w], a)], [
    `The answer is about x-values. In ${eqn(`A${pointT(a, t)}`)}, the first number is the x-value. On the left side of A, the x-values are smaller than that number.`,
    "How far do they go on to the left? Only up to the y-axis. The question gives g only for positive x-values, and you have just seen why x = 0 does not count.",
    TWO_NUMBERS,
    `The sign for the bigger number is ${w}, because both graphs have a y-value at point A, and there the two y-values are equal. In the question the sign is ${w}, so equal ${withEq(w) ? "counts" : "does not count"}.`]) },
  { layout: "grid2", ...tapPart(`And for which x-values is ${ask2}?`, x(v, a), [x(LOOSE[v], a), within(0, LT, w, a), x(v, t)], [
    `Now the graph of ${INV} must lie ${above(v)} the graph of g. That happens on the other side of A.`,
    "Use the x-value of A, and not its y-value, because the answer is about x-values. To the right, both graphs go on without end.",
    equalHint(v, "A")]) },
]; };
const longTwo = (g) => { const { a, k, m, w, spec } = g, v = OTHER[w]; return longTap(CON_ASK, `${bold(eqn(`f(x) = ${rootK(k)}`))} and ${bold(eqn(`g(x) = ${wideFrac(C(m), "x")}, x ${GT} 0`))}. The sketch shows g and ${eqn(`${FINV} = ${sqOver(k)}, x ≥ 0`)}. They meet at ${eqn(`A${pointT(a, g.t)}`)}. For which x-values is ${bold(eqn(`${FX} ${w} ${GX}`))}? And ${bold(eqn(`${FX} ${v} ${GX}`))}?<br>${renderRelation(spec)}`, twoParts(g), { layout: "grid2", solution: [
  line(eqn(`${FX} = ${GX} at A`), `there x = ${C(a)}`),
  line(within(0, LT, w, a), `for ${eqn(`${FX} ${w} ${GX}`)}: to the left of A, the graph of ${INV} lies below the graph of g. x = 0 does not count, because we cannot divide by 0`),
  line(x(v, a), `for ${eqn(`${FX} ${v} ${GX}`)}: to the right of A, the graph of ${INV} lies above the graph of g`),
] }); };

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["aboveAxis", CON_ASK, dealAbove, longAbove, aboveParts],
  ["logUp", CON_ASK, dealUp, longUp, upParts],
  ["logDown", CON_LOG, dealDown, longDown, downParts],
  ["logFalls", CON_LOG, dealFalls, longFalls, fallsParts],
  ["between", CON_LOG, dealBetween, longBetween, betweenParts],
  ["both", CON_LOG, dealBoth, longBoth, bothParts],
  ["twoGraphs", CON_ASK, dealTwo, longTwo, twoParts],
];

/* A retry gets other numbers than the try before it (foreman review, 31 Dec). Where a neighbour leaves only one graph, it gets at least
   other signs. Never under a seed: the same seed must always give the same question. */
const numbersOf = (g) => JSON.stringify(Object.entries(g).filter(([, v]) => typeof v === "number" || Array.isArray(v)));
const allOf = (g) => JSON.stringify({ ...g, spec: 0 });
const freshDeal = (deal) => { let last = null; return () => { let g = deal(); if (isSeeded()) return g; for (let i = 0; last && i < 24 && (i < 12 ? numbersOf(g) === numbersOf(last) : allOf(g) === allOf(last)); i++) g = deal(); last = g; return g; }; };

export const questInv10 = {
  id: "inv10",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => { const g = next(); return wholeQuestion(inSteps(long(g), parts(g))); }) }; }),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => wholeQuestion(long(next()))) }; }),
};
