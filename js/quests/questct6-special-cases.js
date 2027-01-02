/* ============================================================
   GRADE 12 · TRIGONOMETRY · ct6: Special cases
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the sixth round of the chapter. Built 2 Jan 2027 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  evenSin          sin 6θ = sin(2 × 3θ) = 2 sin 3θ · cos 3θ
     2  halfSin          sin θ = sin(2 × ½θ) = 2 sin ½θ · cos ½θ
     3  halfCosAll       cos θ = cos(2 × ½θ), and then all three forms, one at a time
     4  foldHalf         2cos² ½x − 1 = cos x: which formula is it, what is A, one trig ratio
     5  missingTwo       sin 3x · cos 3x = (2 sin 3x · cos 3x)/2 = (sin 6x)/2
     6  missingTwoValue  sin 75° · cos 75° = (sin 150°)/2 = (sin 30°)/2 = 1/4
     7  halfMissing      sin ½θ · cos ½θ = (2 sin ½θ · cos ½θ)/2 = (sin θ)/2

   Two ideas: every angle is 2 times its own half, so the double angle formulas also work for sin x and cos x. And a missing 2 comes in with 2/2.
   Her way (GR12-CT6-DIGEST.md): always two moves, first 2 × (half of it) and then the formula. The half is ½x, never x/2. The answer with a missing 2
   is one fraction, (sin 2x)/2, never ½ sin 2x. One old page of hers has the misprint 2 sin 3x · cos x: here that is a WRONG option.
   Left out on purpose: an odd multiple or an odd number of degrees cut in half, "in terms of cos ½θ only", a number in front with a missing 2,
   a missing 2 for cos or inside a fraction, "in terms of p" (ct7), proofs (ct9), equations (ct11).
   ============================================================ */
import { pick } from "../ui.js";
import { isSeeded } from "../rng.js";
import { guarded, inSteps, hintLines, tapPart } from "./_seq12.js";
import { bold, eqn, longTap, freshDeal } from "./_inv12.js";
import { angle, times2, trig, times, ratioT, other, trigPart, exact, specialT, valuePart, valueWhy, reduced, quadWhy, reduceBigPart, r1,
  D2A, blueT, sqr, front, two, sinCos, ONE, DOUBLE, LEFT, doubleF, doublePlain, inTwo, AT, ANY, TWO_ASK, twoPart, twoInside, expandMeans, placeA, fillA, rightSide, EXPAND, doubleLine,
  formSteps, chain3, allOptions, formPart, LEFT_SIDE, swapWhy, blueA, NO_TWO, ALL_COS, WHICH, SQUARE, halfOf, quarterOf, overTwo, overT, TWO_TWO, isNeverHalf } from "./_trig12.js";

/* concept ids (js/concepts/trig12.js) */
const CON = { half: "trigSpecial", two: "trigMissingTwo", value: "trigMissingTwoValue" };

const line = (s, r) => ({ s, r });
const grid = (p) => ({ layout: "grid2", ...p });
const R = ratioT;
const long = (concept, show, parts, lines, more = () => ({})) => (g) => longTap(concept, show(g), parts(g), { layout: "grid2", solution: lines(g), ...more(g) });

/* ============================================================
   THE DEAL
   `taken` holds what every problem dealt last: an angle or a letter that two problems of one round may not share
   (never under a seed: the same seed must give the same question)
   ============================================================ */
const taken = {};
/* the values of `list` that none of the problems in `not` has at the moment */
const freeOf = (list, not, name) => (isSeeded() ? list : list.filter((x) => !not.some((id) => taken[id] === name(x))));
const LETTERS = ["θ", "y", "α", "β"];
const dealLetter = (id, not, list = LETTERS) => { const v = pick(freeOf(list, not, (x) => x)); taken[id] = v; return v; };

/* ============================================================
   1. A MULTIPLE OF A LETTER.  Halves 3, 8 and 9: ct4 has 4 to 7
   ============================================================ */
const EVEN = [3, 8, 9].map((n) => ["θ", "A", "x"].map((v) => angle(n, v)).filter((h) => !isNeverHalf(trig("sin", times2(h)))));
const dealEven = () => { const h = pick(freeOf(pick(EVEN), ["missingTwo"], (x) => x.t)); taken.evenSin = h.t; return { h, n: h.n }; };
const SIN_ASK = "Now expand with the double angle formula. Which line is right?";
const sinFormula = hintLines("Our ratio is sin. So we use the double angle formula of sin:", doubleF("sin2"));
const evenParts = ({ h }) => { const b = times2(h); return [twoPart("sin", h),
  rightSide(SIN_ASK, "sin2", h, [expandMeans(b), sinFormula, placeA(h),
    `The formula has the same angle A after sin and after cos. So ${h.t} stands after sin and also after cos. This is the single angle, and not ${b.t}, the angle in the question. The 2 in front of sin stays where it is.`],
  /* the second one is the misprint of the old page */
  [sinCos(2, b), { ...front(2, times(trig("sin", h), trig("cos", angle(1, h.v)))), t: eqn(`2 sin ${h.t} · cos ${h.v}`) }, sinCos(1, h)])]; };
const sinLines = ({ h }) => [...doubleLine("sin", h), line(eqn(`= ${DOUBLE.sin2(h).t}`), `the double angle formula of sin, with ${h.t} in the place of A`)];
const longEven = long(CON.half, ({ h }) => EXPAND(R("sin", times2(h))), evenParts, sinLines);

/* ============================================================
   2 and 3. ONE LETTER: the single angle is half of it
   ============================================================ */
const EVERY = (fn, h) => hintLines(`A double angle formula works for every angle, because every angle is 2 times its own half. Here the angle after ${fn} is ${h.v}. Half of ${h.v} is:`, eqn(h.t));
const CHECK = (h) => hintLines(`We can check this half. If we multiply it by 2, we must get ${h.v} again:`, eqn(`2 × ${h.t} = ${h.v}`), "2 times a half is 1, so only the letter is left.");
const halfTwoPart = (fn, h, why) => { const b = times2(h); return grid(trigPart(TWO_ASK, inTwo(fn, h), [inTwo(fn, times2(b)), inTwo(fn, b), R(fn, h, 2)], [why, EVERY(fn, h), CHECK(h), twoInside(fn)])); };
const placeHalf = (h) => hintLines("In the formula, A is the single angle. Here the single angle is:", eqn(blueT(h.t)), `${h.v} is the double angle. So ${h.v} does not stand in the place of A.`);
/* the slips: the angle not halved stands there every time */
const halfSlips = (kind, h) => { const b = times2(h), d = times2(b), D = DOUBLE[kind], some = (...x) => { const i = pick(x), j = pick(x.filter((z) => z !== i)); return [D(b), i, j]; }, S = sqr("sin", h), K = sqr("cos", h);
  return { sin2: () => some(D(d), sinCos(1, h), { t: eqn(`2 sin ${h.t} · cos ${h.v}`), f: (e) => 2 * trig("sin", h).f(e) * trig("cos", b).f(e) }, { t: eqn(`${halfOf("").t} sin ${h.v} · cos ${h.v}`), f: (e) => sinCos(1, b).f(e) / 2 }),
    both: () => some(D(d), two(S, -1, K), two(K, 1, S)),
    cos: () => some(D(d), two(ONE, -1, front(2, K)), two(front(2, trig("cos", h)), -1, ONE)),
    sin: () => some(D(d), two(front(2, S), -1, ONE), two(ONE, 1, front(2, S))) }[kind](); };

const dealHalfSin = () => ({ h: halfOf(dealLetter("halfSin", ["halfCosAll", "halfMissing"])) });
const halfSinParts = ({ h }) => [
  halfTwoPart("sin", h, `sin ${h.v} looks finished. But if we write it with half of ${h.v}, then it can cancel or combine with other trig ratios that also have half of ${h.v} in them. So we write ${h.v} as 2 times another angle.`),
  rightSide(SIN_ASK, "sin2", h, [expandMeans(times2(h)), sinFormula, placeHalf(h), fillA("sin2", h)], halfSlips("sin2", h))];
const longHalfSin = long(CON.half, ({ h }) => EXPAND(R("sin", times2(h))), halfSinParts, sinLines);

const dealHalfCos = () => ({ h: halfOf(dealLetter("halfCosAll", ["halfSin", "halfMissing"])) });
const halfCosParts = ({ h }) => [
  halfTwoPart("cos", h, `The double angle formulas work on an angle that is written as 2 times another angle. So we write ${h.v} as 2 times another angle. The angle stays the same size. We only write it in another way.`),
  ...formSteps(h, { place: placeHalf, wrongs: (kind) => halfSlips(kind, h) })];
const longHalfCos = long(CON.half, ({ h }) => EXPAND(R("cos", times2(h)), " (all three forms)"), halfCosParts, ({ h }) => [...doubleLine("cos", h),
  line(eqn(`= ${DOUBLE.both(h).t}`), "the form with both cos² and sin² in it"), line(eqn(`= ${DOUBLE.cos(h).t}`), "the form with only cos in it, because sin² = 1 − cos² for the same angle"), line(eqn(`= ${DOUBLE.sin(h).t}`), "the form with only sin in it, because cos² = 1 − sin² for the same angle"),
  line(`${eqn(R("cos", times2(h)).t)} ${eqn(`= ${DOUBLE.both(h).t}`)} ${eqn(`= ${DOUBLE.cos(h).t}`)} ${eqn(`= ${DOUBLE.sin(h).t}`)}`, "all three forms are equal")],
  ({ h }) => ({ options: allOptions(h), answerLabel: chain3(DOUBLE.both(h), DOUBLE.cos(h), DOUBLE.sin(h)), layout: "stack" }));

/* ============================================================
   4. BACK TO ONE TRIG RATIO
   ============================================================ */
const FOLDS = Object.fromEntries(["sin2", "both", "cos", "sin"].map((kind) => [kind, ["x", ...LETTERS].filter((v) => !isNeverHalf(DOUBLE[kind](halfOf(v))))]));
const dealFold = () => { const kind = pick(["sin2", "both", "cos", "sin"]), v = dealLetter("foldHalf", ["halfSin", "halfCosAll"], FOLDS[kind]); return { kind, h: halfOf(v), swap: kind === "sin2" && pick([false, true]) }; };
const showFold = ({ kind, h, swap }) => (kind === "sin2" ? sinCos(2, h, swap) : DOUBLE[kind](h));
const order = (swap) => (swap ? "cos and sin" : "sin and cos");
const WHOLE_ANGLE = "The angle is everything that stands after the trig ratio: the letter, and also the fraction in front of the letter.";
const foldParts = ({ kind, h, swap }) => { const b = times2(h), fn = LEFT[kind]; return [
  formPart(WHICH, kind, [
    "Every double angle formula has its own pieces on the right hand side. So we look at the pieces of our expression: the trig ratios, the squares, and the numbers.",
    /* Janko, 2 Jan 2027: this hint recaps the formulas of sin and of cos; it no longer describes the expression */
    "Here is a recap of the double angle formulas. The formula of sin has a 2 in front of sin and cos of the same angle, which are multiplied, and it has no squares. The formula of cos has three forms, and each form has a square in it: both cos² and sin², or only cos², or only sin².",
    ...(swap ? [swapWhy] : []),
    `Now look for the formula with the same pieces on its right hand side${kind === "sin2" ? "" : ", in the same order and with the same signs"}. Only the angle is different, because the formula is written with the letter A.`]),
  grid(tapPart("What stands in the place of the A in the formula from Step 1?", eqn(h.t), [b.t, times2(b).t, eqn(quarterOf(h.v).t)], [
    hintLines("This is the formula that you found in Step 1:", doubleF(kind)),
    `${ANY} On the right hand side of the formula, A stands ${AT[kind]}. So look at the angle ${AT[kind]} in our expression. That angle stands in the place of A.`,
    `${WHOLE_ANGLE} ${kind === "sin2" ? "The 2 in front of our expression is not a part of the angle." : SQUARE[kind]}`])),
  grid(trigPart("Now write the expression as one trig ratio. Which one is right?", R(fn, b), [R(fn, h), R(other(fn), b), pick([R(fn, quarterOf(h.v)), R(fn, b, 2), R(fn, times2(b))])], [
    LEFT_SIDE(fn),
    hintLines("In Step 2 you found the angle that stands in the place of A. The angle of our one trig ratio is 2 times that angle. 2 times a half is 1, so only the letter is left:", eqn(`2 × ${h.t} = ${b.t}`)),
    kind === "sin2" ? NO_TWO : ALL_COS(kind)]))]; };
const longFold = long(CON.half, (g) => `Write as one trig ratio:<br>${bold(showFold(g).t)}`, foldParts, (g) => [line(eqn(doublePlain(g.kind)), "our expression looks like the right hand side of this formula"), line(showFold(g).t, `${g.h.t} stands in the place of A`), line(eqn(`= ${R(LEFT[g.kind], times2(g.h)).t}`), `the left hand side of the formula, and ${eqn(`2 × ${g.h.t} = ${g.h.v}`)}`)]);

/* ============================================================
   5, 6 and 7. THE MISSING 2
   ============================================================ */
const ONLY_ONE = (x) => `Write this with only one trig ratio:<br>${bold(x.t)}`;
const showMissing = ({ h, swap }) => sinCos(1, h, swap);
/* the 2 on top and the 2 at the bottom */
const withTwo = ({ h, swap }) => overTwo(sinCos(2, h, swap));
const twoTwoPart = ({ h, swap }) => { const [p, q] = swap ? ["cos", "sin"] : ["sin", "cos"], b = times2(h), each = { t: `2 ${trig(p, h).t} · 2 ${trig(q, h).t}`, f: (e) => 4 * sinCos(1, h).f(e) };
  const first = pick([overTwo(each), overTwo(sinCos(1, h, swap))]);
  return trigPart("We want a 2 in front of the trig ratios, but the value of the expression may not change. Which line is right?", withTwo({ h, swap }), [sinCos(2, h, swap), first, sinCos(1, b, swap)], [
    hintLines("The double angle formula of sin writes sin and cos of the same angle as only one trig ratio. But it has a 2 in front of sin and cos:", doubleF("sin2"), "Our expression has no 2 in front:", sinCos(1, h, swap).t, "So the 2 that the formula needs is missing."),
    "We may not just write a 2 in front of our expression. That would make the expression 2 times as big.",
    hintLines("So we multiply our expression by this fraction:", eqn(blueT(TWO_TWO)), "It is equal to 1, because 2 divided by 2 is 1. A number that is multiplied by 1 stays the same. So the value of our expression does not change."),
    `The 2 on top goes in front of ${order(swap)}. We multiply by it only once, so only one 2 goes on top. The 2 at the bottom goes under the whole expression. The angles do not change.`]); };
const topIs = (swap, ...more) => hintLines(`Look at the top of our fraction. It ${swap ? "has the same pieces as" : "is now exactly"} the right hand side of the double angle formula of sin:`, doubleF("sin2"), ...more);
const TOP_LEFT = (...more) => hintLines("The top is equal to the left hand side of the formula, and that is only one trig ratio:", eqn(`sin ${D2A.t}`), ...more);
const BOTTOM = "The 2 at the bottom of our fraction is not a part of the formula. It stays where it is, under our one trig ratio.";
const ONE_ASK = "Now write the top as one trig ratio. Which line is right?";
/* whole angles: the one trig ratio over 2 */
const oneOverPart = ({ h, swap }, num) => { const b = times2(h), comma = !Number.isInteger(h.n);
  return grid(trigPart(ONE_ASK, overTwo(R("sin", b)), [R("sin", b), overTwo(R("sin", h)), ...(pick([0, 1]) ? [R("sin", b, 2), overTwo(R("cos", b))] : [overTwo(R("cos", b)), R("sin", b, 2)])], [
    topIs(swap, "The angle after sin and after cos stands in the place of A:", eqn(blueT(h.t))),
    ...(swap ? [swapWhy] : []),
    TOP_LEFT("Its angle is 2 times the angle in the place of A:", eqn(`2 × ${h.t}`), ...(comma ? ["To multiply by 2, we can add the angle to itself:", eqn(`${h.t} + ${h.t}`)] : [])),
    BOTTOM])); };
const missLines = (g) => [line(eqn(`${showMissing(g).t} × ${TWO_TWO}`), `the formula of sin 2A needs a 2 in front, and ${TWO_TWO} is equal to 1`), line(eqn(`= ${withTwo(g).t}`), "the 2 on top goes in front, and the 2 at the bottom goes under the whole expression"),
  line(eqn(`= ${overTwo(R("sin", times2(g.h))).t}`), `the top is the right hand side of the formula of sin 2A, and ${eqn(`2 × ${g.h.t} = ${times2(g.h).t}`)}. The 2 at the bottom stays`)];

const HALF_NUMBERS = [10, 11, 13, 14, 18, 19, 23, 26, 28, 29, 31, 33, 34, 37, 38, 41].map((n) => angle(n)).filter((h) => !isNeverHalf(sinCos(1, h)));
/* A and 2A are never the single angle: a hint would say "2A stands in the place of A" */
const HALF_LETTERS = [2, 3, 4, 5, 6, 7].flatMap((n) => ["x", "θ", "A"].map((v) => angle(n, v))).filter((h) => !(h.v === "A" && h.n === 2) && !isNeverHalf(sinCos(1, h)));
const dealMissing = () => { const h = pick(freeOf(pick([HALF_NUMBERS, HALF_LETTERS]), ["evenSin"], (x) => x.t)); taken.missingTwo = h.t; return { h, n: h.n, swap: pick([false, true]) }; };
const missingParts = (g) => [twoTwoPart(g), oneOverPart(g)];
const longMissing = long(CON.two, (g) => ONLY_ONE(showMissing(g)), missingParts, missLines);

/* ---------- 6. and then its value ---------- */
const VALUE_HALVES = [75, 22.5, 67.5, 105, 165, 112.5, 157.5].map((n) => angle(n)).filter((h) => !isNeverHalf(sinCos(1, h)));
const dealValue = () => { const h = pick(VALUE_HALVES); return { h, n: h.n }; };
/* the special angle at the end, and the sign in front of the whole fraction */
const endOf = (h) => { const d = 2 * h.n; return d > 90 ? reduced("sin", d) : { end: d, k: 1, n: d }; };
const reducePart = (r) => { const d = (n, k, fn = "sin") => overTwo(R(fn, angle(n)), k), hs = reduceBigPart("sin", r.n).hints;
  return grid(trigPart(`${r.n}° is bigger than 90°. Which line has the same value, but with an angle that is smaller than 90°?`, d(r.end, r.k), [d(r.end, -r.k), d(r.end, r.k, "cos"), d(r.end, -r.k, "cos"), ...[30, 60].map((n) => d(n, r.k))], [
    `${hs[0]} The 2 at the bottom stays where it is.`, hs[1], `${hs[2]} Our ratio is the top of a fraction. So if there is a −, we write it in front of the whole fraction.`, hs[3]])); };
/* 1/2 ÷ 2 = 1/4 and 1/√2 ÷ 2 = 1/(2√2) */
const halfOfValue = (end, k = 1) => ({ t: eqn(`${k < 0 ? "−" : ""}${end === 45 ? overT({ t: "1" }, { t: "2√2" }).t : overT({ t: "1" }, { t: "4" }).t}`), f: () => k * specialT("sin", end).f() / 2 });
const twiceValue = (end, k) => (end === 45 ? exact("2", "√2", k) : exact("1", "1", k));
const ONE_HALF = exact("1", "2");
const valueParts = ({ h }) => { const r = endOf(h), big = 2 * h.n > 90, s = big ? 3 : 2, v = specialT("sin", r.end), q = r1("sin", r.end); return [
  twoTwoPart({ h, swap: false }), oneOverPart({ h, swap: false }),
  ...(big ? [reducePart(r)] : []),
  blueA(valuePart(`Look only at ${q}. What is its exact value?`, "sin", r.end)),
  grid(trigPart(`Put your value from Step ${s + 1} in the place of ${q} in your line from Step ${s}. What is the exact value of the whole expression?`, halfOfValue(r.end, r.k), [halfOfValue(r.end, -r.k), specialT("sin", r.end, r.k), twiceValue(r.end, r.k)], [
    hintLines(`In your line from Step ${s}, ${q} stands on top and 2 stands at the bottom. So we write the value of ${q} on top, and we divide it by 2:`, eqn(`${v.t} ÷ 2`)),
    hintLines("Dividing by 2 is the same as multiplying by:", ONE_HALF.t, "So now we have:", eqn(`${v.t} · ${ONE_HALF.t}`)),
    r.end === 45 ? hintLines("To multiply two fractions, multiply top with top, and bottom with bottom. At the bottom, √2 is multiplied by 2. We write the 2 in front of the root:", "2√2") : hintLines("To multiply two fractions, multiply top with top, and bottom with bottom. At the bottom we get:", eqn("2 · 2")),
    ...(r.k < 0 ? [`In your line from Step ${s} there is a − in front of the whole fraction. So we also write a − in front of our answer.`] : [])]))]; };
const valueLines = ({ h }) => { const r = endOf(h), v = specialT("sin", r.end), m = r.k < 0 ? "−" : ""; return [...missLines({ h, swap: false }),
  ...(2 * h.n > 90 ? [line(eqn(`= ${overTwo(R("sin", angle(r.end)), r.k).t}`), quadWhy(r))] : []),
  line(eqn(`= ${m}${v.t} · ${ONE_HALF.t}`), `${valueWhy("sin", r.end)}. Dividing by 2 is the same as multiplying by ${ONE_HALF.t}`), line(eqn(`= ${halfOfValue(r.end, r.k).t}`), "multiply top with top, and bottom with bottom")]; };
const longValue = long(CON.value, (g) => `Without a calculator, calculate:<br>${bold(showMissing(g).t)}`, valueParts, valueLines);

/* ---------- 7. both ideas in one ---------- */
const dealBoth = () => ({ h: halfOf(dealLetter("halfMissing", ["halfSin", "halfCosAll"])), swap: pick([false, true]) });
const bothParts = (g) => { const { h, swap } = g, b = times2(h); return [twoTwoPart(g),
  /* given: the whole line stands in the question of this step, and the angle stands in it */
  { given: true, ...grid(tapPart(`So now our expression is:<br>${withTwo(g).t}<br>What stands in the place of the A in the double angle formula of sin?`, eqn(h.t), [b.t, times2(b).t, eqn(quarterOf(h.v).t)], [
    topIs(swap), ...(swap ? [swapWhy] : []),
    `${ANY} On the right hand side of the formula, A stands ${AT.sin2}. So look at the angle ${AT.sin2} in the top of our fraction. That angle stands in the place of A.`,
    `${WHOLE_ANGLE} The 2 in front and the 2 at the bottom are not parts of the angle.`])) },
  grid(trigPart(ONE_ASK, overTwo(R("sin", b)), [overTwo(R("sin", h)), R("sin", b), pick([overTwo(R("sin", quarterOf(h.v))), overTwo(R("sin", times2(b)))])], [
    TOP_LEFT(), hintLines("In Step 2 you found the angle that stands in the place of A. The angle of our one trig ratio is 2 times that angle. 2 times a half is 1, so only the letter is left:", eqn(`2 × ${h.t} = ${b.t}`)), BOTTOM]))]; };
const longBoth = long(CON.two, (g) => ONLY_ONE(showMissing(g)), bothParts, missLines);

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["evenSin", CON.half, dealEven, longEven, evenParts],
  ["halfSin", CON.half, dealHalfSin, longHalfSin, halfSinParts],
  ["halfCosAll", CON.half, dealHalfCos, longHalfCos, halfCosParts],
  ["foldHalf", CON.half, dealFold, longFold, foldParts],
  ["missingTwo", CON.two, dealMissing, longMissing, missingParts],
  ["missingTwoValue", CON.value, dealValue, longValue, valueParts],
  ["halfMissing", CON.two, dealBoth, longBoth, bothParts],
];

export const questCt6 = {
  id: "ct6",
  skills: PROBLEMS.map(([id, concept, deal, longQ, parts]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => { const g = next(); return inSteps(longQ(g), parts(g)); }) }; }),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, longQ]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => longQ(next())) }; }),
};
