/* ============================================================
   GRADE 12 · TRIGONOMETRY · ct4: Double angles: expand and simplify
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the fourth round of the chapter. Built 1 Jan 2027 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  expandSin     sin 26° = sin(2 × 13°) = 2 sin 13° · cos 13°
     2  expandCosAll  cos 10θ = cos(2 × 5θ), and then all three forms of cos 2A, one at a time
     3  expandCosFit  cos 56° in terms of cos 28° only (or sin 28° only): choose the form that fits
     4  foldSin       2 sin 5x · cos 5x = sin 10x, half of them with cos first
     5  foldCos       1 − 2sin² 3x = cos 6x: which form is it, what is A, one trig ratio
     6  takeOut       8 sin x · cos x = 4 · (2 sin x · cos x) = 4 sin 2x
     7  valueEnd      one trig ratio with a special angle, reduced first when it is bigger than 90°, and then its value

   The one idea: a double angle is a compound angle with two equal angles. From left to right we write one trig ratio in terms of half
   its angle, from right to left we see a formula and write one trig ratio. Her way (booklet p.24 and 25): expanding always takes two lines,
   and an extra number comes out first. Her pages give no rule for the form of cos 2A, so the QUESTION says what it wants.
   All three forms of cos 2A are equal: a right form may never stand as a wrong option (trigPart throws it out by value).
   Left out on purpose: ½x and a missing 2 (ct6), fractions, a number taken out of a cos form and turning a bracket with −1 (ct5),
   (cos x − sin x)², cos 2x + 1, tan 2A, "in terms of p", proofs and equations.
   ============================================================ */
import { pick } from "../ui.js";
import { isSeeded } from "../rng.js";
import { guarded, inSteps, hintLines, tapPart } from "./_seq12.js";
import { bold, eqn, longTap, freshDeal } from "./_inv12.js";
import { angle, times2, ratioT, other, trigPart, trig, specialT, valuePart, valueWhy, reduced, quadWhy, reduceBigPart, bigValuePart,
  D2A, blueT, sinCos, DOUBLE, LEFT, doubleF, doublePlain, isNeverDouble, sq, LOOK, AT, ANY, twoPart, expandMeans, placeA, fillA, rightSide, EXPAND, doubleLine, formSteps, chain3, allOptions,
  formPart, LEFT_SIDE, swapWhy, blueA, NO_TWO, ALL_COS, WHICH, WHY_FORM, SAME_PIECES, SQUARE } from "./_trig12.js";

/* concept ids (js/concepts/trig12.js) */
const CON = { sin: "trigDouble", cos: "trigDoubleCos", value: "trigDoubleValue" };

const line = (s, r) => ({ s, r });
const grid = (p) => ({ layout: "grid2", ...p });
const R = (fn, a, k = 1) => ratioT(fn, a, k);
const LETTERS = ["A", "x", "θ"];

/* ============================================================
   WORDS that come back
   ============================================================ */
const GOAL = "We want to write this expression as one trig ratio. It looks like the right hand side of a double angle formula.";



const long = (concept, show, parts, lines, more = () => ({})) => (g) => longTap(concept, show(g), parts(g), { layout: "grid2", solution: lines(g), ...more(g) });

/* ============================================================
   THE DEAL
   Two problems of one round never share an angle: `taken` holds what every problem dealt last (never under a seed: the same seed must give the same question)
   ============================================================ */
const taken = {};
const draw = (id, list, name) => { const free = list.filter((g) => isSeeded() || !Object.entries(taken).some(([k, v]) => k !== id && v === name(g))), g = pick(free); taken[id] = name(g); return g; };
const HALF = [11, 13, 14, 26, 28, 31, 33, 34, 37, 41].map((n) => angle(n)), HALF_LETTER = LETTERS.flatMap((v) => [4, 5, 6, 7].map((n) => angle(n, v)));
/* numbers and letters, each half of the time */
const dealHalf = (id, fn) => { const h = draw(id, pick([HALF, HALF_LETTER]).filter((a) => !isNeverDouble(trig(fn, times2(a)))), (a) => times2(a).t); return { h, n: h.n }; };

/* ============================================================
   1, 2 and 3. EXPAND
   ============================================================ */
const dealSin = () => dealHalf("expandSin", "sin");
const sinParts = ({ h }) => [twoPart("sin", h),
  rightSide("Now expand with the double angle formula. Which line is right?", "sin2", h, [
    expandMeans(times2(h)),
    hintLines("Our ratio is sin. So we use the double angle formula of sin:", doubleF("sin2")),
    placeA(h), fillA("sin2", h)])];
const longSin = long(CON.sin, ({ h }) => EXPAND(R("sin", times2(h))), sinParts, ({ h }) => [...doubleLine("sin", h), line(eqn(`= ${DOUBLE.sin2(h).t}`), `the double angle formula of sin, with ${h.t} in the place of A`)]);

const allParts = ({ h }) => [twoPart("cos", h), ...formSteps(h)];
const dealAll = () => dealHalf("expandCosAll", "cos");
const longAll = long(CON.cos, ({ h }) => EXPAND(R("cos", times2(h)), " (all three forms)"), allParts, ({ h }) => [...doubleLine("cos", h),
  line(eqn(`= ${DOUBLE.both(h).t}`), "the form with both cos² and sin² in it"), line(eqn(`= ${DOUBLE.cos(h).t}`), "the form with only cos in it, because sin² = 1 − cos² for the same angle"), line(eqn(`= ${DOUBLE.sin(h).t}`), "the form with only sin in it, because cos² = 1 − sin² for the same angle"),
  line(`${eqn(R("cos", times2(h)).t)} ${eqn(`= ${DOUBLE.both(h).t}`)} ${eqn(`= ${DOUBLE.cos(h).t}`)} ${eqn(`= ${DOUBLE.sin(h).t}`)}`, "all three forms are equal")],
  ({ h }) => ({ options: allOptions(h), answerLabel: chain3(DOUBLE.both(h), DOUBLE.cos(h), DOUBLE.sin(h)), layout: "stack" }));

const dealFit = () => ({ ...dealHalf("expandCosFit", "cos"), only: pick(["cos", "sin"]) });
const fitParts = ({ h, only }) => { const o = other(only), q = eqn(R(only, h).t); return [
  twoPart("cos", h, `We can check it with the question. The question also names this half angle, after the words "in terms of".`),
  formPart(`cos 2A can be written in three forms. Which formula of cos 2A has only ${only} in it?`, only, [
    "cos 2A can be written in three ways. We call them the three forms of cos 2A. All three are equal, so each of them gives the right value. The question tells us which one it wants.",
    `The question says "in terms of ${q} only". That means that ${only} is the only trig ratio that may stand in our answer. So we need the form of cos 2A with no ${o} in it at all.`,
    `Look at the right hand side of every formula. If you see ${o} there, then that formula does not fit this question. Also look at the left hand side. It must be cos 2A, because our ratio is cos.`]),
  rightSide(`Now use this form to write ${eqn(R("cos", times2(h)).t)} in terms of ${q} only. Which line is right?`, only, h, [
    hintLines("This is the formula that you chose in Step 2:", doubleF(only)), placeA(h), fillA(only, h)])]; };
const longFit = long(CON.cos, ({ h, only }) => `Write ${bold(eqn(R("cos", times2(h)).t))} in terms of ${bold(eqn(R(only, h).t))} only.`, fitParts, ({ h, only }) => [...doubleLine("cos", h), line(eqn(`= ${DOUBLE[only](h).t}`), `the form of cos 2A with only ${only} in it, with ${h.t} in the place of A`)]);

/* ============================================================
   4, 5 and 6. BACK TO ONE TRIG RATIO
   ============================================================ */
const ONE_RATIO = (x) => `Write as one trig ratio:<br>${bold(x.t)}`;
/* the wrong ones: the angle already doubled, only the letter, and the 2 in front read as a part of the angle */
const aPart = (ask, h, hints) => grid(tapPart(ask, h.t, [times2(h).t, h.v, angle(2, h.v).t], hints));
const twiceA = (h, step) => hintLines(`In Step ${step} you found the angle that stands in the place of A. The angle of our one trig ratio is 2 times that angle:`, eqn(`2 × ${h.t}`));

const nameHalf = (g) => g.h.t;
const dealFoldSin = () => { const g = draw("foldSin", HALF_LETTER.map((h) => ({ h })), nameHalf); return { ...g, n: g.h.n, swap: pick([false, true]) }; };
const showFold = ({ h, swap }) => sinCos(2, h, swap);
const foldSinParts = ({ h, swap }) => { const b = times2(h); return [
  aPart("This expression looks like the right hand side of a double angle formula. What stands in the place of the A in that formula?", h, [
    `${GOAL} If we know which formula it is, then we can write the left hand side of that formula, and that is only one trig ratio.`,
    hintLines(`Look at the expression. It has a 2 in front, and then ${swap ? "cos and sin" : "sin and cos"} of the same angle are multiplied. So it looks like the double angle formula of sin:`, doubleF("sin2")),
    ...(swap ? [swapWhy] : []),
    `${ANY} On the right hand side of the formula, A stands after sin and after cos. So look at the angle after sin and the angle after cos in our expression. That one angle stands in the place of A. The 2 in front of the expression is not a part of the angle.`]),
  grid(trigPart("Now write the expression as one trig ratio. Which one is right?", R("sin", b), [R("sin", h), R("cos", b), pick([R("sin", b, 2), sq("sin", h)])], [
    LEFT_SIDE("sin"), twiceA(h, 1),
    NO_TWO]))]; };
const foldLines = (kind, show) => (g) => [line(eqn(doublePlain(kind(g))), "our expression looks like the right hand side of this formula"), line(show(g).t, `${g.h.t} stands in the place of A`), line(eqn(`= ${R(LEFT[kind(g)], times2(g.h)).t}`), `the left hand side of the formula, and 2 × ${g.h.t} = ${times2(g.h).t}`)];
const longFoldSin = long(CON.sin, (g) => ONE_RATIO(showFold(g)), foldSinParts, foldLines(() => "sin2", showFold));

const COS_FOLDS = ["both", "cos", "sin"].flatMap((kind) => LETTERS.flatMap((v) => [3, 4, 5, 6, 7].map((n) => ({ kind, h: angle(n, v) })))).filter(({ kind, h }) => !isNeverDouble(DOUBLE[kind](h)) && !(kind === "both" && h.n === 4));
const dealFoldCos = () => { const kind = pick(["both", "cos", "sin"]), g = draw("foldCos", COS_FOLDS.filter((x) => x.kind === kind), nameHalf); return { ...g, n: g.h.n }; };
const showCos = ({ kind, h }) => DOUBLE[kind](h);
const foldCosParts = ({ kind, h }) => { const b = times2(h); return [
  formPart(WHICH, kind, [
    WHY_FORM,
    `Look at what stands in our expression. ${LOOK[kind]}`,
    SAME_PIECES]),
  aPart("What stands in the place of the A in the formula from Step 1?", h, [
    hintLines("This is the formula that you found in Step 1:", doubleF(kind)),
    `${ANY} On the right hand side of the formula, A stands ${AT[kind]}. So look at the angle ${AT[kind]} in our expression. That angle stands in the place of A.`,
    SQUARE[kind]]),
  grid(trigPart("Now write the expression as one trig ratio. Which one is right?", R("cos", b), [R("sin", b), R("cos", h), pick([R("cos", b, 2), sq("cos", b)])], [
    LEFT_SIDE("cos"), twiceA(h, 2),
    ALL_COS(kind)]))]; };
const longFoldCos = long(CON.cos, (g) => ONE_RATIO(showCos(g)), foldCosParts, foldLines((g) => g.kind, showCos));

/* k sin h · cos h, with k = 4, 6, 8 or 10. Her own 4 sin x · cos x and 6 sin x · cos x: not with any letter */
const TAKE = [4, 6, 8, 10].flatMap((k) => LETTERS.flatMap((v) => [1, 2, 3, 4].map((n) => ({ k, h: angle(n, v) })))).filter(({ k, h }) => !(h.n === 1 && k < 8) && !isNeverDouble(sinCos(k, h)));
const dealTake = () => { const g = draw("takeOut", TAKE, nameHalf); return { ...g, n: g.h.n }; };
const showTake = ({ k, h }) => sinCos(k, h);
const outOf = (j, i, h) => eqn(`${j} · (${sinCos(i, h).t})`);
const takeParts = ({ k, h }) => { const j = k / 2, b = times2(h), sc = eqn(sinCos(1, h).t); return [
  tapPart("First take a number out, so that the bracket is exactly the right hand side of the formula of sin 2A. Which line is right?", outOf(j, 2, h), k === 4 ? [outOf(4, 2, h), outOf(4, 1, h), outOf(2, 4, h)] : [outOf(k, 2, h), outOf(2, j, h), outOf(k - 2, 2, h)], [
    hintLines("We want to write this expression as one trig ratio. sin and cos of the same angle are multiplied. So it looks like the right hand side of the double angle formula of sin:", doubleF("sin2")),
    `The formula needs exactly a 2 in front of sin and cos. In our expression, the number in front is ${k}. So we write ${k} as a number multiplied by 2. Then the 2 stays with ${sc} inside a bracket, and the other number comes out in front of the bracket.`,
    hintLines(`To get the number that comes out, divide ${k} by 2:`, eqn(`${k} ÷ 2`), `The number in front of the bracket and the 2 inside the bracket must give ${k} when we multiply them.`)]),
  grid(trigPart("Now write the bracket as one trig ratio. What is the whole expression equal to?", R("sin", b, j), [R("sin", b, k), R("sin", angle(j * b.n, b.v)), R("sin", h, j)], [
    hintLines("Look only at the bracket. It is now exactly the right hand side of the double angle formula of sin. So the bracket is equal to the left hand side of that formula:", eqn(`sin ${D2A.t}`)),
    hintLines("The angle after sin and after cos in the bracket stands in the place of A. The angle of our one trig ratio is 2 times that angle:", eqn(`2 × ${h.t}`)),
    `The ${j} in front of the bracket is not a part of the formula. It multiplies the whole bracket. So it stays in front of our one trig ratio, and it does not change the angle.`]))]; };
const longTake = long(CON.sin, (g) => ONE_RATIO(showTake(g)), takeParts, ({ k, h }) => [line(showTake({ k, h }).t, `the formula of sin 2A needs a 2 in front, and ${k} = ${k / 2} · 2`), line(eqn(`= ${outOf(k / 2, 2, h)}`), "now the bracket is the right hand side of the formula of sin 2A"), line(eqn(`= ${R("sin", times2(h), k / 2).t}`), `the bracket is equal to one sin, and its angle is 2 × ${h.t} = ${times2(h).t}`)]);

/* ============================================================
   7. ONE TRIG RATIO, AND THEN ITS VALUE.  The eight questions that are free in her books and in the papers
   ============================================================ */
const ENDS = [["sin", 15], ["cos", 22.5], ["sin", 22.5], ["sin2", 75], ["both", 75], ["cos", 75], ["sin2", 67.5], ["both", 67.5]].map(([kind, n], i) => ({ i, kind, h: angle(n) })).filter(({ kind, h }) => !isNeverDouble(DOUBLE[kind](h)));
const dealEnd = () => { const big = pick([true, false, true]); return pick(ENDS.filter(({ h }) => (h.n > 45) === big)); };
const endParts = ({ kind, h }) => { const fn = LEFT[kind], b = times2(h), d = b.n; return [
  grid(trigPart("Write the expression as one trig ratio, and work out its angle. Which one is right?", R(fn, b), [R(fn, h), R(other(fn), b), R(fn, b, 2), R(other(fn), h)], [
    hintLines(`${GOAL} ${LOOK[kind]} So we use this formula:`, doubleF(kind)),
    hintLines(`${ANY} On the right hand side of the formula, A stands ${AT[kind]}. In our expression, this angle stands there:`, eqn(blueT(h.t))),
    hintLines(`Our expression is equal to the left hand side of the formula, and that is ${fn} ${D2A.t}. So our one trig ratio is a ${fn}. Its angle is 2 times the angle in the place of A:`, eqn(`2 × ${h.t}`), ...(Number.isInteger(h.n) ? [] : ["To multiply by 2, we can add the angle to itself:", eqn(`${h.t} + ${h.t}`)]))])),
  ...(d > 90 ? [reduceBigPart(fn, d), blueA(bigValuePart(fn, reduced(fn, d), 2))] : [blueA(valuePart(`What is the exact value of ${eqn(R(fn, b).t)}?`, fn, d))])]; };
const endLines = ({ kind, h }) => { const fn = LEFT[kind], d = 2 * h.n, r = d > 90 ? reduced(fn, d) : { end: d, k: 1 }; return [line(DOUBLE[kind](h).t, `this looks like the right hand side of ${doublePlain(kind)}`), line(eqn(`= ${R(fn, times2(h)).t}`), "the angle is 2 times the angle in the place of A"),
  ...(d > 90 ? [line(eqn(`= ${r.t}`), quadWhy(r))] : []), line(eqn(`= ${specialT(fn, r.end, r.k).t}`), valueWhy(fn, r.end))]; };
const longEnd = long(CON.value, ({ kind, h }) => `Write as one trig ratio, and give the value. Do not use a calculator.<br>${bold(DOUBLE[kind](h).t)}`, endParts, endLines);

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["expandSin", CON.sin, dealSin, longSin, sinParts],
  ["expandCosAll", CON.cos, dealAll, longAll, allParts],
  ["expandCosFit", CON.cos, dealFit, longFit, fitParts],
  ["foldSin", CON.sin, dealFoldSin, longFoldSin, foldSinParts],
  ["foldCos", CON.cos, dealFoldCos, longFoldCos, foldCosParts],
  ["takeOut", CON.sin, dealTake, longTake, takeParts],
  ["valueEnd", CON.value, dealEnd, longEnd, endParts],
];

export const questCt4 = {
  id: "ct4",
  skills: PROBLEMS.map(([id, concept, deal, longQ, parts]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => { const g = next(); return inSteps(longQ(g), parts(g)); }) }; }),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, longQ]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => longQ(next())) }; }),
};
