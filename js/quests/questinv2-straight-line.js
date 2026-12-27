/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv2: Inverse of a straight line
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the second round of the chapter. Built 27 Dec 2026 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  swapPoint       a point on f: which point lies on f⁻¹?   (one tap, no steps)
     2  inverseEq       f(x) = 3x + 6: find f⁻¹(x)
     3  inverseEqHard   the same with a negative gradient, or a fraction
     4  interceptsSwap  the intercepts of f, and then those of f⁻¹ by swapping
     5  whichLine       a sketch: which of the lines A, B and C is f⁻¹?
     6  domainRange     a restricted domain, positive gradient: the brackets stay on their sides
     7  bracketsSwitch  the same with a negative gradient: the brackets change ends. Megan
                        asked for this type by name (HER-RULINGS 188), with fresh numbers.

   Megan's method (booklet p.123, 124): write y = …, swap x and y, make y the subject, write
   f⁻¹(x) = … . Steps: 1 (no steps), 3, 2, 3, 2, 5, 6.
   What is never dealt: her own examples (HERS), gradients 1 and −1, c = 0, a point with
   x = y, a sketch without a clear place for every name (verifyLines).
   ============================================================ */
import { rng } from "../rng.js";
import { pick, randInt, shuffled } from "../ui.js";
import { C } from "../patternlib.js";
import { mc } from "./_shared.js";
import { guarded, inSteps, withHints, hintLines, tapPart, calcPart, undo, dividePart, ratio, frac, tidy, MINUS } from "./_seq12.js";
import {
  INV, bold, eqn, FINV, INV_SIGN, SWAP_LINE, mTerm, lineRhs, pointT, swapCutsPart, inverseCuts, intervalT, otherBrackets, bigToSmall, negated, sameInterval,
  domRangeT, restricted, pieceSpec, longTap, wholeQuestion,
} from "./_inv12.js";
import { renderRelation, verifyLines } from "../engine/relation-graph.js";

/* concept ids (js/concepts/inv12.js) */
const CON_LINE = "invLine";
const CON_CUTS = "invIntercepts";
const CON_DOM = "invDomainRange";

/* "m,c" of the lines in her own books and pages: never dealt */
const HERS = ["2,10", "3,-6", "-2,3", "-3,2", "2,1", "-2,4", "2,-8", "-3,6"];
const HER_POINTS = ["3,-2", "-4,1"];
const coin = () => rng() < 0.5;
const sign = () => (coin() ? 1 : -1);
const whole = (m) => ratio(m);

/* ---------- 1. a point ---------- */
function dealPoint() {
  for (;;) {
    const x = sign() * randInt(1, 9), y = sign() * randInt(1, 9);
    if (Math.abs(x) !== Math.abs(y) && !HER_POINTS.includes(`${x},${y}`)) return { x, y };
  }
}
const pointQ = ({ x, y }) => withHints(mc(CON_LINE, `The point ${bold(`P${pointT(x, y)}`)} lies on f.<br>Which point lies on ${INV}?`, pointT(y, x), [pointT(x, -y), pointT(-x, y), pointT(-y, -x)], { solution: [
  { s: pointT(x, y), r: "this point lies on f" },
  { s: SWAP_LINE, r: "for the inverse we swap x and y" },
  { s: pointT(y, x), r: "the two numbers change places, and their signs stay the same" },
] }), [
  INV_SIGN,
  hintLines("For the inverse, we swap x and y:", SWAP_LINE),
  "So the two numbers in the point change places. Their signs stay the same.",
]);

/* ---------- 2 and 3. the equation of the inverse ----------
   m = { p, q }, inv = { m, c } of the inverse */
const inverseOf = (m, c) => ({ m: ratio(m.q, m.p), c: tidy((-c * m.q) / m.p) });
const line = (m, c, first = false) => ({ m, c, first, inv: inverseOf(m, c) });
const signed = (t, v) => (v < 0 ? `(${t})` : t);
const fEq = (g) => eqn(`f(x) = ${lineRhs(g.m, g.c, "x", g.first)}`);
const yLine = (g) => eqn(`y = ${lineRhs(g.m, g.c, "x", g.first)}`), swapLine = (g) => eqn(`x = ${lineRhs(g.m, g.c, "y", g.first)}`);
const moved = (m, c) => eqn(`${lineRhs(whole(1), c)} = ${mTerm(m, "y")}`), invEq = (m, c) => eqn(`${FINV} = ${lineRhs(m, c)}`);
const flipM = (m) => ({ p: -m.p, q: m.q });

function dealEasy() {
  for (;;) {
    const m = pick([2, 3, 4, 5, 6, 8, 9]), k = sign() * randInt(1, 6), c = m * k;      // 7 is on the concept card
    if (k !== 1 && Math.abs(c) <= 36 && !HERS.includes(`${m},${c}`)) return line(whole(m), c, c > 0 && rng() < 0.3);
  }
}
/* a negative whole gradient (also as "6 − 2x"), or a fraction 1/q */
function dealHard() {
  for (;;) {
    if (coin()) { const m = -randInt(2, 6), k = sign() * randInt(1, 5), c = -m * k; if (Math.abs(k) !== 1 && !HERS.includes(`${m},${c}`)) return line(whole(m), c, c > 0 && coin()); }
    else { const q = randInt(2, 5), c = sign() * randInt(1, 6); if (c !== q) return line(ratio(1, q), c); }
  }
}
const WRITE_Y = (g) => hintLines("First write y in the place of f(x):", yLine(g));
const swapPart = (g) => tapPart("Swap x and y. Which line is right?", swapLine(g),
  [eqn(`x = ${lineRhs(g.m, -g.c, "y")}`), eqn(`${mTerm(g.m)} = ${lineRhs(whole(1), g.c, "y")}`), eqn(`x = ${lineRhs(whole(g.c), g.m.p, "y")}`)], [
    WRITE_Y(g),
    "Now swap x and y. Write x where you see y, and write y where you see x.",
    "Only the letters change places. The numbers and their signs stay where they are.",
  ]);
const ALONE = "Now we want to make y the subject. That means y must stand alone. So take the plain number over to the other side of the =.";
const SIGN_CHANGES = (g) => `The plain number is the one without a letter. Here it is ${C(g.c)}. When you take it over the =, its sign changes.`;
const movePart = (g) => tapPart("Take the plain number over to the other side. Which line is right?", moved(g.m, -g.c),
  [moved(g.m, g.c), eqn(`${lineRhs(whole(-1), g.c)} = ${mTerm(g.m, "y")}`), eqn(`${lineRhs(whole(1), -g.m.p)} = ${lineRhs(whole(1), g.c, "y")}`)], [ALONE, SIGN_CHANGES(g)]);
/* swap and take the number over, in one step */
const swapMovePart = (g) => tapPart("Swap x and y, and take the plain number over to the other side. Which line is right?", moved(g.m, -g.c),
  [moved(g.m, g.c), moved(g.m.q > 1 ? whole(g.m.q) : flipM(g.m), -g.c), eqn(`${lineRhs(whole(1), -g.c, "y")} = ${mTerm(g.m)}`)], [
    WRITE_Y(g),
    hintLines("Now swap x and y. Write x where you see y, and write y where you see x:", swapLine(g)),
    ALONE, SIGN_CHANGES(g),
  ]);
const THIS_Y = `The y that now stands alone is the inverse. So write ${FINV} in the place of y.`;
const SIGNS = (a, b) => `A ${a < 0 ? "minus" : "plus"} divided by a ${b < 0 ? "minus" : "plus"} gives a ${a * b < 0 ? "minus" : "plus"}`;
function subjectPart(g) {
  const { m, c, inv } = g, right = invEq(inv.m, inv.c), ask = `Get y alone. What is ${FINV}?`;
  if (m.q > 1) return tapPart(ask, right, [invEq(inv.m, -c), invEq(m, inv.c), invEq(inv.m, -inv.c)], [
    `Look at your line in Step 1. We want y alone. ${eqn(`${frac(1, m.q)}y`)} means that y is divided by ${m.q}. So multiply both sides by ${m.q}.`,
    hintLines("Start with the x:", eqn(`${m.q} × x = ${m.q}x`)),
    hintLines("Every term on that side gets multiplied. Now the plain number. Work out:", eqn(`${m.q} × ${signed(C(-c), -c)}`)),
    THIS_Y,
  ]);
  const by = signed(C(m.p), m.p);
  return tapPart(ask, right, [invEq(inv.m, -inv.c), invEq(inv.m, -c), m.p < 0 ? invEq(flipM(inv.m), -inv.c) : invEq(m, inv.c)], [
    `Look at your line in Step ${m.p < 0 ? 1 : 2}. We want y alone, but it is multiplied by ${C(m.p)}. So divide both sides by ${C(m.p)}.`,
    hintLines(`Start with the x${m.p < 0 ? `. ${SIGNS(1, m.p)}` : ""}:`, eqn(`x ÷ ${by} = ${mTerm(inv.m)}`)),
    hintLines(`Every term on that side gets divided. Now the plain number${m.p < 0 ? `. ${SIGNS(-c, m.p)}` : ""}. Work out:`, eqn(`${C(-c)} ÷ ${by}`)),
    THIS_Y,
  ]);
}
const easyParts = (g) => [swapPart(g), movePart(g), subjectPart(g)], hardParts = (g) => [swapMovePart(g), subjectPart(g)];
const longLine = (parts) => (g) => longTap(CON_LINE, `${bold(fEq(g))}<br>What is ${FINV}?`, parts(g), { solution: [
  { s: yLine(g), r: "write y in the place of f(x)" },
  { s: swapLine(g), r: "swap x and y" },
  { s: moved(g.m, -g.c), r: `take ${C(g.c)} over: its sign changes` },
  { s: invEq(g.inv.m, g.inv.c), r: g.m.q > 1 ? `multiply every term by ${g.m.q}` : `divide every term by ${C(g.m.p)}` },
] });

/* ---------- 4. the intercepts ---------- a = the x-intercept of f, c = its y-intercept */
function dealCuts() {
  for (;;) {
    const m = sign() * randInt(2, 5), a = sign() * randInt(1, 6), c = -m * a;
    if (Math.abs(c) <= 20 && !HERS.includes(`${m},${c}`)) return { m, a, c };
  }
}
const cutX = ({ m, a, c }) => calcPart("What is the x-intercept of f?", "x", a, [
  hintLines("At the x-intercept, y is 0. So put 0 in the place of y:", eqn(`0 = ${lineRhs(whole(m), c)}`)),
  hintLines(`We want the x term alone. So ${undo(c)}:`, eqn(`${C(-c)} = ${mTerm(whole(m))}`)),
  ...dividePart("x", m, -c, a).hints,
]);
/* given: this answer stands in the question, so it may show in a line of working */
const cutY = ({ m, c }) => ({ ...calcPart("What is the y-intercept of f?", "y", c, [
  hintLines("At the y-intercept, x is 0. So put 0 in the place of x:", eqn(`y = ${lineRhs(whole(m), c, "(0)")}`)),
  eqn(`${C(m)} × 0 = 0`) + ". So only the plain number is left.",
]), given: true });
const cutParts = (g) => [cutX(g), cutY(g), swapCutsPart(g.a, g.c)];
const longCuts = (g) => longTap(CON_CUTS, `${bold(eqn(`f(x) = ${lineRhs(whole(g.m), g.c)}`))}<br>Find the intercepts of f. Then write down the intercepts of ${INV}.`, cutParts(g), { solution: [
  { s: eqn(`0 = ${lineRhs(whole(g.m), g.c)}`), r: "x-intercept of f: put y = 0" },
  { s: `x = ${C(g.a)}, so ${pointT(g.a, 0)}`, r: "the x-intercept of f" },
  { s: `y = ${C(g.c)}, so ${pointT(0, g.c)}`, r: "y-intercept of f: put x = 0" },
  { s: inverseCuts(g.a, g.c), r: "swap x and y in both points: the intercepts swap" },
] });

/* ---------- 5. which line? ----------
   f cuts the axes at (a ; 0) and (0 ; c). The wrong lines: f reflected in the x-axis, f reflected
   in the y-axis, and a line parallel to f */
function dealSketch() {
  for (;;) {
    const a = sign() * randInt(1, 5), c = sign() * randInt(1, 5), big = Math.max(Math.abs(a), Math.abs(c)), small = Math.min(Math.abs(a), Math.abs(c));
    if (big / small < 1.6 || HERS.includes(`${-c / a},${c}`)) continue;
    const through = (x, y) => ({ m: -y / x, c: y }), others = shuffled([[a, -c], [-a, c], [-a, -c]]).slice(0, 2);
    const cuts = shuffled([[c, a], ...others]), names = ["A", "B", "C"];
    const spec = { type: "relation", kind: "lines", w: 288, h: 204, unit: 16, ox: randInt(-3, 3), oy: randInt(-1, 1), grid: true,      // O is not always in the middle
      lines: [{ m: 1, c: 0, role: "mirror", name: "y = x" }, ...cuts.map(([x, y], i) => ({ ...through(x, y), role: "pick", name: names[i] })), { ...through(a, c), role: "f", name: "f" }],
      dots: [{ x: a, y: 0, text: C(a) }, { x: 0, y: c, text: C(c) }],
      say: `A sketch to scale of the line f, the dashed line y = x, and three more lines A, B and C. f cuts the axes at (${C(a)} ; 0) and (0 ; ${C(c)}).` };
    if (verifyLines(spec).ok) return { a, c, spec, right: names[cuts.findIndex(([x, y]) => x === c && y === a)] };
  }
}
const linePart = (g) => ({ kind: "mc", ask: `Which line is ${INV}?`, options: ["A", "B", "C"].map((n) => ({ label: `Line ${n}`, correct: n === g.right })), hints: [
  `${INV} goes through both points that you found in Step 1.`,
  "Start with the point that has y = 0. It lies on the x-axis. Start at O and count the blocks to that point. A minus means that you count to the left.",
  "The other point has x = 0. It lies on the y-axis. Start at O and count the blocks again. A minus means that you count down.",
  "Which line goes through both of these points? Check your answer: f and its inverse are mirror images of each other in the dashed line y = x.",
] });
const sketchParts = (g) => [swapCutsPart(g.a, g.c), linePart(g)];
const longSketch = (g) => longTap(CON_CUTS, `One of the lines A, B and C is ${INV}. Which one? (1 block = 1 unit)<br>${renderRelation(g.spec)}`, sketchParts(g), { solution: [
  { s: `${pointT(g.a, 0)} and ${pointT(0, g.c)}`, r: "the intercepts of f, from the sketch" },
  { s: inverseCuts(g.a, g.c), r: `swap x and y: these two points lie on ${INV}` },
  { s: `Line ${g.right}`, r: "the only one of the three lines that goes through both points" },
] });

/* ---------- 6 and 7. a restricted domain ---------- */
function dealPiece(ms) {
  for (;;) {
    const m = pick(ms), c = (m < 0 && rng() < 0.5 ? 1 : sign()) * randInt(1, 9), loIn = coin(), dom = { lo: -randInt(1, 4), hi: randInt(1, 5), loIn, hiIn: !loIn };
    if (HERS.includes(`${m},${c}`)) continue;
    const g = restricted(m, c, dom), { lo, hi } = g.range;
    if (!lo || !hi || hi - lo > 16 || Math.max(-lo, hi) > 15 || lo === -hi || dom.lo === -dom.hi || (lo === dom.lo && hi === dom.hi)) continue;
    const spec = pieceSpec(g);
    if (spec) return { ...g, spec, first: m < 0 && c > 0 };      // "7 − 2x", the way she writes it
  }
}
const pieceEq = (g) => eqn(`f(x) = ${lineRhs(whole(g.m), g.c, "x", g.first)}`);
/* y at one end. The value that is put in stays in */
function endPart(g, x, y) {
  const { m, c, first } = g, mx = m * x, bx = `(${C(x)})`;
  return calcPart(`What is y when x = ${C(x)}?`, "y", y, [
    hintLines(`Put ${C(x)} in the place of x. Use brackets:`, eqn(`y = ${lineRhs(whole(m), c, bx, first)}`)),
    hintLines(`Multiply first${m < 0 ? ". The minus goes with the number" : ""}:`, eqn(`${C(m)} × ${signed(C(x), x)} = ${C(mx)}`)),
    hintLines("So now we have:", eqn(`y = ${first ? `${C(c)} ${mx < 0 ? MINUS : "+"} ${C(Math.abs(mx))}` : `${C(mx)} ${c < 0 ? MINUS : "+"} ${C(Math.abs(c))}`}`)),
  ]);
}
const ends = (g) => [endPart(g, g.dom.lo, g.yLo), endPart(g, g.dom.hi, g.yHi)];
const RANGE_IS = "The range is all the y-values of f. An interval always goes from small to big. So the smallest y-value goes on the left.";
const picHint = (g) => hintLines("Here is a sketch of f. An open dot is not included. A closed dot is included:", renderRelation(g.spec));
const rangeOf = (g, wrongs, hints) => tapPart("What is the range of f?", intervalT(g.range, "y"), wrongs.filter((w) => !sameInterval(w, g.range)).map((w) => intervalT(w, "y")), hints);
const pieceLong = (g, parts, why) => longTap(CON_DOM, `${bold(`${pieceEq(g)}, ${intervalT(g.dom, "x")}`)}<br>What are the domain and the range of ${INV}?`, parts, {
  options: domRangeOptions(g), solution: [
    ...[[g.dom.lo, g.yLo, g.dom.loIn], [g.dom.hi, g.yHi, g.dom.hiIn]].map(([x, y, inn]) => ({ s: eqn(`y = ${lineRhs(whole(g.m), g.c, `(${C(x)})`, g.first)} = ${C(y)}`), r: `x = ${C(x)} is ${inn ? "" : "not "}included, so y = ${C(y)} is ${inn ? "" : "not "}included` })),
    { s: `range of f: ${intervalT(g.range, "y")}`, r: why },
    { s: domRangeT(g.range, g.dom), r: "swap x and y: the domain and the range swap" },
  ] });
function domRangeOptions(g) {
  const right = domRangeT(g.range, g.dom), wrongs = [domRangeT(g.dom, g.range), domRangeT(otherBrackets(g.range), g.dom), domRangeT(bigToSmall(g.range), g.dom)];
  return shuffled([{ label: right, correct: true }, ...wrongs.map((label) => ({ label, correct: false }))]);
}

/* 6. positive gradient */
const upDomain = (g) => tapPart(`What is the domain of ${INV}?`, intervalT(g.range, "x"), [intervalT(g.dom, "x"), intervalT(otherBrackets(g.range), "x"), intervalT(negated(g.range), "x")], [
  `To get ${INV}, we swap x and y. So the y-values of f become the x-values of ${INV}.`,
  `The domain is all the x-values. So the domain of ${INV} is the same as the range of f.`,
  "Look at your range in Step 3. The numbers and the brackets stay the same. Only the letter changes: write x in the place of y.",
]);
const upRange = (g) => tapPart(`What is the range of ${INV}?`, intervalT(g.dom, "y"), [intervalT(g.range, "y"), intervalT(otherBrackets(g.dom), "y"), intervalT(negated(g.dom), "y")], [
  `We swap x and y. So the x-values of f become the y-values of ${INV}.`,
  `The range is all the y-values. So the range of ${INV} is the same as the domain of f.`,
  "The domain of f stands in the question. The numbers and the brackets stay the same. Only the letter changes: write y in the place of x.",
]);
const upParts = (g) => [...ends(g), rangeOf(g, [otherBrackets(g.range), bigToSmall(g.range), g.dom], [
  RANGE_IS,
  `x = ${C(g.open.x)} has a round bracket, so it is not included. Then the y-value that it gives is also not included. That y-value gets a round bracket too.`,
  `x = ${C(g.shut.x)} has a square bracket, so it is included. Then the y-value that it gives is also included. That y-value gets a square bracket too.`,
  picHint(g),
]), upDomain(g), upRange(g)];
const longUp = (g) => pieceLong(g, upParts(g), "from small to big: the gradient is positive, so the brackets stay on their sides");

/* 7. negative gradient: the brackets change ends */
const yIs = (v) => eqn(`y = ${C(v)}`), xIs = (v) => eqn(`x = ${C(v)}`);
const biggestPart = (g) => tapPart(`${xIs(g.dom.hi)} is the biggest x-value. Which y-value does it give?`, "the smallest y-value, because the gradient is negative",
  ["the biggest y-value, because the gradient is negative", "the biggest y-value, because the biggest x always gives the biggest y", "the smallest y-value, because the biggest x always gives the smallest y"], [
    `Look at your answers in Step 1 and Step 2. Is the y-value at ${xIs(g.dom.hi)} the smaller one or the bigger one?`,
    "Now the reason. The gradient is the number in front of x. Is there a plus or a minus in front of it?",
    "With a minus, the line goes down from left to right. So what happens to y when x gets bigger?",
  ]);
const openPart = (g) => tapPart("Which y-value is not included in the range of f?", `${yIs(g.open.y)}, because ${xIs(g.open.x)} is not included`, [
  `${yIs(g.shut.y)}, because ${xIs(g.shut.x)} is not included`,
  `${yIs(g.shut.y)}, because the round bracket always stays on the ${g.dom.loIn ? "right" : "left"}`,
  "None of them, both y-values are included"], [
    `Look at the domain in the question. A round bracket means that the number is not included. A square bracket means that it is included.`,
    "Which x-value has the round bracket?",
    "If an x-value is not included, then the y-value that it gives is also not included. Look in Step 1 and Step 2 which y-value it gives.",
  ]);
const downRange = (g) => rangeOf(g, [otherBrackets(g.range), bigToSmall(g.range), { ...g.range, loIn: true, hiIn: true }], [
  RANGE_IS,
  "Now the brackets. Look at your answer in Step 4. The y-value that is not included gets the round bracket. The other y-value gets the square bracket.",
  "Every y-value keeps its own bracket. The biggest x gives the smallest y. So the two ends change places, and their brackets go with them.",
  picHint(g),
]);
const downBoth = (g) => ({ kind: "mc", ask: `What are the domain and the range of ${INV}?`, options: domRangeOptions(g), hints: [
  `To get ${INV}, we swap x and y. So the domain and the range swap too.`,
  `The domain of ${INV} is the same as the range of f. That is your answer in Step 5. Write x in the place of y.`,
  `The range of ${INV} is the same as the domain of f. It stands in the question. Write y in the place of x.`,
] });
const downParts = (g) => [...ends(g), biggestPart(g), openPart(g), downRange(g), downBoth(g)];
const longDown = (g) => pieceLong(g, downParts(g), "from small to big: the gradient is negative, so the brackets change ends");

/* [id, concept, deal, long question, the parts (null: one tap, no steps)] */
const PROBLEMS = [
  ["swapPoint", CON_LINE, dealPoint, pointQ, null],
  ["inverseEq", CON_LINE, dealEasy, longLine(easyParts), easyParts],
  ["inverseEqHard", CON_LINE, dealHard, longLine(hardParts), hardParts],
  ["interceptsSwap", CON_CUTS, dealCuts, longCuts, cutParts],
  ["whichLine", CON_CUTS, dealSketch, longSketch, sketchParts],
  ["domainRange", CON_DOM, () => dealPiece([2, 3, 4]), longUp, upParts],
  ["bracketsSwitch", CON_DOM, () => dealPiece([-2, -3, -4]), longDown, downParts],
];

export const questInv2 = {
  id: "inv2",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => ({ id, concept, gen: () => guarded(() => { const g = deal(); return wholeQuestion(parts ? inSteps(long(g), parts(g)) : long(g)); }) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => wholeQuestion(long(deal()))) })),
};
