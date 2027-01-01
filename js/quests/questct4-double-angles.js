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
import { mult, LA, trig, ratioT, other, trigPart, specialT, valuePart, valueWhy, reduced, quadWhy, reduceBigPart, bigValuePart,
  DA, D2A, blueT, sqr, front, two, sinCos, ONE, DOUBLE, LEFT, doubleF, doublePlain, isNeverDouble } from "./_trig12.js";

/* concept ids (js/concepts/trig12.js) */
const CON = { sin: "trigDouble", cos: "trigDoubleCos", value: "trigDoubleValue" };

const line = (s, r) => ({ s, r });
const grid = (p) => ({ layout: "grid2", ...p });
const comma = (n) => String(n).replace(".", ",");
/* an angle of this round: a number of degrees (v empty) or a multiple of a letter. times2(a) = the double angle */
const angle = (n, v = "") => ({ ...(v ? mult(n, v) : { t: `${comma(n)}°`, f: () => n }), n, v });
const times2 = (a) => angle(2 * a.n, a.v);
const inTwo = (fn, a) => ({ t: eqn(`${fn}(2 × ${a.t})`), f: (e) => trig(fn, { f: (z) => 2 * a.f(z) }).f(e) });
const R = (fn, a, k = 1) => ratioT(fn, a, k);
const sq = (fn, a) => { const x = sqr(fn, a); return { ...x, t: eqn(x.t) }; };
const LETTERS = ["A", "x", "θ"];

/* ============================================================
   WORDS that come back
   ============================================================ */
const GOAL = "We want to write this expression as one trig ratio. It looks like the right hand side of a double angle formula.";
/* what we see in each right hand side, and where A stands in it */
const LOOK = {
  sin2: "The expression has a 2 in front, and then sin and cos of the same angle are multiplied.",
  both: "The expression starts with cos², and then comes a − with sin² of the same angle. There is no 1 in it.",
  cos: `The expression starts with 2cos², and then comes ${eqn("− 1")}. There is no sin in it.`,
  sin: `The expression starts with 1, and then comes ${eqn("− 2sin²")}. There is no cos in it.`,
};
const AT = { sin2: "after sin and after cos", both: "after cos² and after sin²", cos: "after cos²", sin: "after sin²" };
const STAYS = { sin2: "The 2 in front of sin stays where it is.", both: "The two squares (²) and the − between the two terms stay where they are.", cos: "The 2, the square (²) and the − 1 stay where they are.", sin: "The 1, the −, the 2 and the square (²) stay where they are." };
const ANY = "The A in the formula stands for any angle.";

/* ---------- the line with 2 × (something) ---------- */
const TWO_ASK = "First write the angle as 2 × (something). Which line is right?";
const twoPart = (fn, h, more = "") => { const b = times2(h), less = angle(b.n - 2, b.v); return grid(trigPart(TWO_ASK, inTwo(fn, h), [inTwo(fn, b), R(fn, h, 2), inTwo(fn, less)], [
  `The double angle formulas work on an angle that is written as 2 times another angle. So we first write ${b.t} as 2 times an angle. The angle stays the same size. We only write it in another way.`,
  hintLines(b.v ? `To get that other angle, we need half of ${b.t}. Divide the number in front of ${b.v} by 2, and keep the ${b.v}:` : `To get that other angle, we need half of ${b.t}. So divide ${b.t} by 2:`, eqn(b.v ? `${b.n} ÷ 2` : `${b.t} ÷ 2`), ...(more ? [more] : [])),
  hintLines(`Write 2 × and then your angle inside a bracket. ${fn} stays in front of the bracket:`, eqn(`${fn}(2 × …)`), `The 2 belongs to the angle, so it stays inside the bracket. It does not go in front of ${fn}.`)])); };

/* ---------- from 2A to A ---------- */
const expandMeans = (b) => `To expand means that we write one trig ratio of a double angle in terms of the single angle. Here the double angle is ${b.t}. The single angle is half of it, and you found it in Step 1.`;
const placeA = (h) => hintLines(`${ANY} In our question, the single angle stands in the place of A. It is half of ${times2(h).t}:`, eqn(blueT(h.t)));
const fillA = (kind, h) => `On the right hand side of the formula, A stands in ${/sin2|both/.test(kind) ? `two places: ${AT[kind]}. Both of them become` : `one place: ${AT[kind]}. That A becomes`} ${h.t}. This is the single angle, and not ${times2(h).t}, the angle in the question. ${STAYS[kind]}`;
/* the slips of every right hand side. The first two always stand there, and one of the others */
const slips = (kind, h) => { const b = times2(h), S = (a) => sqr("sin", a), K = (a) => sqr("cos", a), rest = {
  sin2: [[sinCos(2, b), sinCos(1, h)], [R("sin", h, 2), two(K(h), 1, S(h)), DOUBLE.both(h)]],
  both: [[two(S(h), -1, K(h)), DOUBLE.both(b)], [two(K(h), 1, S(h)), two(trig("cos", h), -1, trig("sin", h))]],
  cos: [[two(ONE, -1, front(2, K(h))), two(front(2, trig("cos", h)), -1, ONE)], [DOUBLE.cos(b), two(K(h), -1, ONE)]],
  sin: [[two(front(2, S(h)), -1, ONE), two(ONE, -1, front(2, trig("sin", h)))], [DOUBLE.sin(b), two(ONE, 1, front(2, S(h)))]],
}[kind]; return [...rest[0], pick(rest[1]), ...rest[1]]; };
/* the long right hand sides do not fit two next to each other on a phone */
const rightSide = (ask, kind, h, hints) => ({ ...trigPart(ask, DOUBLE[kind](h), slips(kind, h), hints), ...(/sin2|both/.test(kind) ? {} : { layout: "grid2" }) });

const long = (concept, show, parts, lines, more = () => ({})) => (g) => longTap(concept, show(g), parts(g), { layout: "grid2", solution: lines(g), ...more(g) });
const EXPAND = (x, all = "") => `Write the angle as 2 × (something), then expand${all}:<br>${bold(x.t)}`;
const doubleLine = (fn, h) => [line(R(fn, times2(h)).t, `the angle is ${times2(h).t}, and half of it is ${h.t}`), line(eqn(`= ${inTwo(fn, h).t}`), `${times2(h).t} is 2 times ${h.t}`)];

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

const dealAll = () => dealHalf("expandCosAll", "cos");
const THREE = "sin 2A has only one formula, but cos 2A can be written in three ways. We call them the three forms of cos 2A. All three are equal.";
const ONE_SUM = "For any angle A, sin² and cos² of that angle add up to 1:";
const allParts = ({ h }) => [twoPart("cos", h),
  rightSide("Now expand. First write the form with both cos² and sin² in it. Which line is right?", "both", h, [
    `${expandMeans(times2(h))} ${THREE}`,
    hintLines("In this step we want the form with both cos² and sin² in it. This is the formula:", doubleF("both"), `${eqn(`cos²${DA.t}`)} is a short way to write cos ${DA.t} multiplied by cos ${DA.t}.`),
    placeA(h), fillA("both", h)]),
  rightSide("Now write the form with only cos in it. Which line is right?", "cos", h, [
    hintLines(`Now we want the form with only cos in it. So there may be no sin in our answer. ${ONE_SUM}`, eqn(`sin²${DA.t} + cos²${DA.t} = 1`), `So sin²${DA.t} is equal to:`, eqn(`1 − cos²${DA.t}`)),
    hintLines(`Take the formula with both cos² and sin² in it, and write ${eqn(`1 − cos²${DA.t}`)} in the place of sin²${DA.t}. It goes in a bracket, because the − in front of it belongs to all of it:`, eqn(`cos²${DA.t} − (1 − cos²${DA.t})`), "The − changes both signs in the bracket:", eqn(`cos²${DA.t} − 1 + cos²${DA.t}`)),
    hintLines(`Now cos²${DA.t} stands there two times. Together they give 2cos²${DA.t}. So this is the form with only cos in it:`, doubleF("cos")),
    fillA("cos", h)]),
  rightSide("Now write the form with only sin in it. Which line is right?", "sin", h, [
    hintLines(`Now we want the form with only sin in it. So there may be no cos in our answer. ${ONE_SUM}`, eqn(`sin²${DA.t} + cos²${DA.t} = 1`), `So cos²${DA.t} is equal to:`, eqn(`1 − sin²${DA.t}`)),
    hintLines(`Take the formula with both cos² and sin² in it, and write ${eqn(`1 − sin²${DA.t}`)} in the place of cos²${DA.t}:`, eqn(`1 − sin²${DA.t} − sin²${DA.t}`)),
    hintLines(`Now − sin²${DA.t} stands there two times. Together they give − 2sin²${DA.t}. So this is the form with only sin in it:`, doubleF("sin")),
    fillA("sin", h)])];
const chain3 = (...x) => x.map((z, i) => (i ? eqn(`= ${z.t}`) : z.t)).join(" ");
/* the one-answer version asks for the whole line */
const allOptions = (h) => { const b = times2(h), K = sqr("cos", h), S = sqr("sin", h), D = DOUBLE, right = chain3(D.both(h), D.cos(h), D.sin(h));
  return [right, chain3(D.both(b), D.cos(b), D.sin(b)), chain3(D.both(h), two(ONE, -1, front(2, K)), two(front(2, S), -1, ONE)), chain3(two(S, -1, K), D.cos(h), D.sin(h))].map((label, i) => ({ label, correct: !i })); };
const longAll = long(CON.cos, ({ h }) => EXPAND(R("cos", times2(h)), " (all three forms)"), allParts, ({ h }) => [...doubleLine("cos", h),
  line(eqn(`= ${DOUBLE.both(h).t}`), "the form with both cos² and sin² in it"), line(eqn(`= ${DOUBLE.cos(h).t}`), "the form with only cos in it, because sin² = 1 − cos² for the same angle"), line(eqn(`= ${DOUBLE.sin(h).t}`), "the form with only sin in it, because cos² = 1 − sin² for the same angle"),
  line(`${eqn(R("cos", times2(h)).t)} ${eqn(`= ${DOUBLE.both(h).t}`)} ${eqn(`= ${DOUBLE.cos(h).t}`)} ${eqn(`= ${DOUBLE.sin(h).t}`)}`, "all three forms are equal")],
  ({ h }) => ({ options: allOptions(h), answerLabel: chain3(DOUBLE.both(h), DOUBLE.cos(h), DOUBLE.sin(h)), layout: "stack" }));

const dealFit = () => ({ ...dealHalf("expandCosFit", "cos"), only: pick(["cos", "sin"]) });
const KINDS = ["both", "cos", "sin", "sin2"];
const formPart = (ask, right, hints) => tapPart(ask, doublePlain(right), KINDS.filter((k) => k !== right).map(doublePlain), hints);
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
const LEFT_SIDE = (fn) => hintLines("Our expression is the right hand side of the formula. So it is equal to the left hand side of the formula. The left hand side is only one trig ratio:", eqn(`${fn} ${D2A.t}`));
const twiceA = (h, step) => hintLines(`In Step ${step} you found the angle that stands in the place of A. The angle of our one trig ratio is 2 times that angle:`, eqn(`2 × ${h.t}`));
const swapWhy = hintLines("In our expression, cos stands first and then sin. In the formula, sin stands first and then cos. That does not matter, because the order of a multiplication does not change the answer. For example:", eqn("2 · 3 = 3 · 2"));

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
    "The 2 in front of our expression belongs to the right hand side of the formula. The left hand side, sin 2A, has no number in front of sin. So our answer also has no number in front of sin."]))]; };
const foldLines = (kind, show) => (g) => [line(eqn(doublePlain(kind(g))), "our expression looks like the right hand side of this formula"), line(show(g).t, `${g.h.t} stands in the place of A`), line(eqn(`= ${R(LEFT[kind(g)], times2(g.h)).t}`), `the left hand side of the formula, and 2 × ${g.h.t} = ${times2(g.h).t}`)];
const longFoldSin = long(CON.sin, (g) => ONE_RATIO(showFold(g)), foldSinParts, foldLines(() => "sin2", showFold));

const COS_FOLDS = ["both", "cos", "sin"].flatMap((kind) => LETTERS.flatMap((v) => [3, 4, 5, 6, 7].map((n) => ({ kind, h: angle(n, v) })))).filter(({ kind, h }) => !isNeverDouble(DOUBLE[kind](h)) && !(kind === "both" && h.n === 4));
const dealFoldCos = () => { const kind = pick(["both", "cos", "sin"]), g = draw("foldCos", COS_FOLDS.filter((x) => x.kind === kind), nameHalf); return { ...g, n: g.h.n }; };
const showCos = ({ kind, h }) => DOUBLE[kind](h);
const SQUARE = { both: "The squares belong to cos and to sin. They are not a part of the angle.", cos: "The square belongs to cos, and the 2 stands in front of cos². They are not a part of the angle.", sin: "The square belongs to sin, and the 2 stands in front of sin². They are not a part of the angle." };
const foldCosParts = ({ kind, h }) => { const b = times2(h); return [
  formPart("This expression looks like the right hand side of a double angle formula. Which formula is it?", kind, [
    "We want to write this expression as one trig ratio. If we find the formula with a right hand side that looks like our expression, then we can write the left hand side of that formula. The left hand side is only one trig ratio.",
    `Look at what stands in our expression. ${LOOK[kind]}`,
    "Now look for the formula with the same pieces on its right hand side, in the same order and with the same signs. Only the angle is different, because the formula is written with the letter A."]),
  aPart("What stands in the place of the A in the formula from Step 1?", h, [
    hintLines("This is the formula that you found in Step 1:", doubleF(kind)),
    `${ANY} On the right hand side of the formula, A stands ${AT[kind]}. So look at the angle ${AT[kind]} in our expression. That angle stands in the place of A.`,
    SQUARE[kind]]),
  grid(trigPart("Now write the expression as one trig ratio. Which one is right?", R("cos", b), [R("sin", b), R("cos", h), pick([R("cos", b, 2), sq("cos", b)])], [
    LEFT_SIDE("cos"), twiceA(h, 2),
    `cos 2A has three forms, and the left hand side of all three is cos 2A. So our one trig ratio is a cos${kind === "sin" ? `, even though only sin stands in the expression` : ""}. There is no number in front of it, and there is no square.`]))]; };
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
/* the value hints say "this A is a side": here the A of the formula is blue */
const blueA = (p) => ({ ...p, hints: p.hints.map((x) => x.split(LA.t).join(DA.t)) });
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
