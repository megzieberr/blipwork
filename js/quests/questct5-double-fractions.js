/* ============================================================
   GRADE 12 · TRIGONOMETRY · ct5: Double angles in fractions
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the fifth round of the chapter. Built 2 Jan 2027 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  sinOver180    10 sin θ · cos θ over sin(180° + 2θ) = 5 sin 2θ over −sin 2θ = −5
     2  sinOver90     8 sin 2θ · cos 2θ over cos(90° + 4θ): the same in bigger steps
     3  cosOver       6cos²x − 3 over cos(180° + 2x): the three forms of cos 2A on top
     4  expandBottom  8cos²θ − 4 over sin(180° + 4θ): the bottom has double the angle of the top, so it is expanded
     5  turnBracket   5 − 10cos²θ over sin(180° + 4θ): the bracket is the wrong way round
     6  twoMinus      sin 54° over sin 18° − cos 54° over cos 18° = 2: one fraction first, then × 2/2
     7  twoPlus       sin 6x over sin 2x + cos 6x over cos 2x = 4 cos 4x

   The one idea: a fraction becomes simple when its top and its bottom are products of trig ratios of the same angle, because then equal
   factors cancel. So a number comes out on top, the bottom is reduced, the top becomes one trig ratio, and then we cancel. Her way: eg.3 to eg.5
   (GR12-CT5-DIGEST.md). Top and bottom move together, so every step shows the whole fraction as it stands.
   A final number is a tap step, never a typed one: a plus answer already stands in the fraction, and a keypad for the minus answers only would tell the sign.
   Left out on purpose: fractions that are upside down, negative angles and sin(90° ± ...), ½x and a missing 2 in a single fraction (ct6), "in terms of p" (ct7),
   1 + cos 2x, a difference of squares and proofs (ct9), equations (ct11).
   ============================================================ */
import { pick } from "../ui.js";
import { isSeeded } from "../rng.js";
import { guarded, inSteps, hintLines, tapPart, frac, MINUS } from "./_seq12.js";
import { bold, eqn, longTap, freshDeal } from "./_inv12.js";
import { angle, times2, trig, times, both, inOne, ratioT, other, sg, trigPart, termOne, termTwo, expanded, kindHint, signHint, LA, LB, pinkT, greenT,
  D2A, blueT, sqr, front, two, sinCos, ONE, DOUBLE, LEFT, doubleF, overT, signed, bracketT, plainN, withLetter, letterHints, letterWhy, isNeverFraction } from "./_trig12.js";

/* concept ids (js/concepts/trig12.js) */
const CON = { one: "trigFraction", double: "trigFractionDouble", two: "trigFractionTwo" };

const line = (s, r) => ({ s, r });
const grid = (p) => ({ layout: "grid2", ...p });
const given = (p) => ({ given: true, ...p });
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/* ============================================================
   THE DEAL
   ------------------------------------------------------------
   One fraction: { kind, j, h, base, in, … }. kind = the formula on top (sin2, both, cos, sin), j = the number that comes out, h = the single angle,
   d = the double angle 2h, turn = the bracket is the wrong way round. Two problems of one round never share a top or a bottom:
   `taken` holds what every problem dealt last (never under a seed: the same seed must give the same question).
   ============================================================ */
const taken = {};
const free = (id, keys) => isSeeded() || !Object.entries(taken).some(([k, v]) => k !== id && keys.some((x) => v.includes(x)));
const keep = (id, g) => { taken[id] = g.keys; return g; };
const NUMBERS = [2, 3, 4, 5, 6, 7];
/* the letter first, so each of them comes up equally often. A and 2A are never the single angle: they already stand in the formulas,
   and then a hint would say "2A stands in the place of A" */
const singles = (max) => ["x", "θ", "A"].map((v) => Array.from({ length: max }, (_, i) => angle(i + 1, v)).filter((h) => v !== "A" || h.n > 2));
const ONES = singles(5), THREES = singles(3);

/* what stands in the bracket: the formula, or the formula with both signs the other way round */
const inside = (kind, h, turn) => (!turn ? DOUBLE[kind](h) : kind === "cos" ? two(ONE, -1, front(2, sqr("cos", h))) : two(front(2, sqr("sin", h)), -1, ONE));
/* the top of the question: every number of the bracket times j */
const topOf = (kind, j, h, turn) => { const c = sqr("cos", h), s = sqr("sin", h), n = plainN(j);
  return kind === "sin2" ? sinCos(2 * j, h) : kind === "both" ? two(front(j, c), -1, front(j, s)) : kind === "cos" ? (turn ? two(n, -1, front(2 * j, c)) : two(front(2 * j, c), -1, n)) : turn ? two(front(2 * j, s), -1, n) : two(n, -1, front(2 * j, s)); };
/* kinds and bottoms first, so each of them comes up equally often. bottoms = [ratio, 90 or 180 or 360, sign] */
function dealFraction(id, { kinds, bottoms, hs, four = false, turn = false }) {
  for (;;) {
    const kind = pick(kinds), [fn, from, s] = pick(bottoms), j = pick(NUMBERS), h = pick(pick(hs)), d = times2(h), low = withLetter(fn, from, s, four ? times2(d) : d);
    const top = topOf(kind, j, h, turn), q = overT(top, low), keys = [top.t, low.t, ...(kind === "sin2" ? [`front ${j}`] : [])];
    if (isNeverFraction(q) || !free(id, keys)) continue;
    return keep(id, { kind, j, n: h.n, s, from, h, d, low, top, q, turn, keys });
  }
}

/* ============================================================
   WORDS that come back
   ============================================================ */
const PLAN = "We want to write the top and the bottom as products of trig ratios with the same angle. A product is made of pieces that are multiplied. We call those pieces factors. Then equal factors on top and at the bottom cancel.";
const now = (x, ask) => `So now our fraction is:<br>${x.t}<br>${ask}`;
const SIMPLIFY = (x) => `Simplify:<br>${bold(x.t)}`;
const NAME = { sin2: "the double angle formula of sin", both: "the form of cos 2A with both cos² and sin² in it", cos: "the form of cos 2A with only cos in it", sin: "the form of cos 2A with only sin in it" };
const AT = { sin2: "after sin and after cos", both: "after cos² and after sin²", cos: "after cos²", sin: "after sin²" };

/* ---------- the number comes out ---------- */
const OUT_ASK = "Look at the top. First take a number out, so that the bracket is exactly the right hand side of a double angle formula. Which line is right?";
const OUT_TURN = "Look at the top. First take a number out, so that the numbers in the bracket are the same as the numbers in a double angle formula. Do not change the order or the signs yet. Which line is right?";
const SIN_START = "We start with the top. In the top, sin and cos of the same angle are multiplied. So it looks almost like the right hand side of the double angle formula of sin. The formula needs exactly a 2 in front, so we take a number out.";
const COS_START = "We start with the top. It looks almost like the right hand side of a double angle formula of cos, but the numbers in it are too big. So we take a number out.";
const half = (j, h) => [
  hintLines(`This is the double angle formula of sin:`, doubleF("sin2"), `It has a 2 in front of sin and cos. In our top, the number in front is ${2 * j}. So we write ${2 * j} as a number multiplied by 2.`),
  hintLines(`To get the number that comes out, divide ${2 * j} by 2:`, eqn(`${2 * j} ÷ 2`), `Write your answer in front of a bracket. The 2 stays inside the bracket, in front of ${eqn(sinCos(1, h).t)}.`)];
/* which formula the top looks like */
const LOOKS = { both: "The top has both cos² and sin² in it, and there is no plain number. So it looks like this form of cos 2A:", cos: "The top has cos² in it and a plain number, and there is no sin. So it looks like the form of cos 2A with only cos in it:", sin: "The top has sin² in it and a plain number, and there is no cos. So it looks like the form of cos 2A with only sin in it:" };
/* how we choose the number */
const chooseJ = (kind, j, turn) => (turn ? `The plain number in the formula is 1. The plain number in our top is ${j}. So we take out ${j}.`
  : { both: `In the formula, there is no number in front of cos² and no number in front of sin². In our top, there is a ${j} in front of both of them. So we take out ${j}.`,
    cos: `The formula ends on ${eqn("− 1")}, and our top ends on ${eqn(`− ${j}`)}. So we take out ${j}.`, sin: `The formula starts with 1, and our top starts with ${j}. So we take out ${j}.` }[kind]);
const termsOf = (kind, j, h, turn) => { const c = front(kind === "both" ? j : 2 * j, sqr("cos", h)).t, s = front(kind === "both" ? j : 2 * j, sqr("sin", h)).t; return kind === "both" ? [c, s] : kind === "cos" ? (turn ? [j, c] : [c, j]) : turn ? [s, j] : [j, s]; };
const divideBoth = ({ kind, j, h, turn }) => { const [a, b] = termsOf(kind, j, h, turn); return hintLines(`To take out ${j} means that we write ${j} in front of a bracket, and that we divide both terms of the top by ${j}. This is the first term:`, eqn(`${a} ÷ ${j}`), "This is the second term:", eqn(`${b} ÷ ${j}`), `Write the two answers in the bracket, with the ${MINUS} between them.`); };
/* the believable slips: the number out of one term only, the wrong number, a sign */
const outSlips = ({ kind, j, h, turn, d }) => { const c = sqr("cos", h), s = sqr("sin", h), n = plainN(j);
  if (kind === "sin2") return [bracketT(2 * j, sinCos(2, h)), bracketT(j, sinCos(1, h)), bracketT(j, sinCos(2, d))];
  const one = kind === "both" ? two(c, -1, front(j, s)) : kind === "cos" ? (turn ? two(ONE, -1, front(2 * j, c)) : two(front(2, c), -1, n)) : turn ? two(front(2, s), -1, n) : two(ONE, -1, front(2 * j, s));
  return [bracketT(j, one), bracketT(2 * j, inside(kind, h, turn)), kind === "both" ? bracketT(j, two(c, 1, s)) : bracketT(j, inside(kind, h, !turn))]; };
const outPart = (g) => trigPart(g.turn ? OUT_TURN : OUT_ASK, bracketT(g.j, inside(g.kind, g.h, g.turn)), outSlips(g), g.kind === "sin2" ? [`${PLAN} ${SIN_START}`, ...half(g.j, g.h)]
  : [`${PLAN} ${COS_START}`, hintLines(LOOKS[g.kind], doubleF(g.kind)), `${g.turn ? "In our top, the order and the signs are not the same as in the formula. That is fine for now, because we work on that in Step 2. In this step we only look at the numbers. " : ""}${chooseJ(g.kind, g.j, g.turn)}`, divideBoth(g)]);

/* ---------- the bracket is turned round ---------- */
const WRONG_WAY = {
  cos: (h) => `The formula is ${DOUBLE.cos(LA_BLUE).t}. In the formula, 2cos² is positive and the 1 is negative. But in our bracket, the 1 is positive and the ${eqn(front(2, sqr("cos", h)).t)} is negative. So every sign in our bracket is the opposite of the sign that we need.`,
  sin: (h) => `The formula is ${DOUBLE.sin(LA_BLUE).t}. In the formula, the 1 is positive and 2sin² is negative. But in our bracket, the ${eqn(front(2, sqr("sin", h)).t)} is positive and the 1 is negative. So every sign in our bracket is the opposite of the sign that we need.`,
};
const LA_BLUE = { t: blueT("A"), f: (e) => e.A, tight: true };
const turnPart = ({ kind, j, h, top, low }) => { const right = bracketT(-j, inside(kind, h, false)), sq = sqr(kind, h);
  return trigPart(now(overT(bracketT(j, inside(kind, h, true)), low), "The signs in the bracket are the wrong way round. Turn the bracket round. Which line is right for the top?"), right,
    [bracketT(j, inside(kind, h, false)), bracketT(-j, inside(kind, h, true)), kind === "cos" ? bracketT(-j, two(front(2, sq), 1, ONE)) : bracketT(-j, two(ONE, 1, front(2, sq)))], [
      WRONG_WAY[kind](h),
      hintLines(`So we take ${MINUS}1 out of the bracket. That means that we divide both terms in the bracket by ${MINUS}1, and then every sign in the bracket changes. For example:`, eqn(`3 ${MINUS} y = ${MINUS}(y ${MINUS} 3)`)),
      `The ${MINUS}1 that comes out is multiplied by the number in front of the bracket. So the ${j} in front of our bracket gets a ${MINUS}.`,
      `Now write the two terms in the same order as in the formula. ${kind === "cos" ? "The formula starts with 2cos², so the term with cos² stands first in our bracket." : "The formula starts with 1, so the 1 stands first in our bracket."}`]); };

/* ---------- the bottom is reduced ---------- */
const reducePart = ({ low, d }, whole) => { const { fn, from, a, k, to, out } = low, same = a.t === d.t;
  return grid(trigPart(now(whole, `Look at the bottom. We want an angle with no ${from}° in it. What is ${low.t} equal to?`), out, [signed(-k, trig(to, a)), signed(k, trig(other(to), a)), signed(-k, trig(other(to), a))], [
    same ? `The bottom has ${from}° in its angle. We want only ${a.t} in it, so that the top and the bottom can cancel later. To take the ${from}° away, we use a reduction formula.`
      : `The bottom has ${from}° in its angle. We want only ${a.t} in it, so that we can write the bottom as a product in a later step. To take the ${from}° away, we use a reduction formula.`,
    ...letterHints(low)])); };

/* ---------- the bracket becomes one trig ratio ---------- */
const foldTop = (g, whole) => { const { kind, j, h, d, turn } = g, k = turn ? -j : j, fn = LEFT[kind], kT = plainN(k).t;
  return grid(trigPart(now(whole, "Look at the bracket on top. It is now the right hand side of a double angle formula. What is the whole top equal to, with only one trig ratio in it?"), signed(k, trig(fn, d)), [turn ? signed(-k, trig(fn, d)) : signed(2 * k, trig(fn, d)), signed(k, trig(fn, h)), signed(k, trig(other(fn), d))], [
    hintLines(`The bracket is exactly the right hand side of ${NAME[kind]}:`, doubleF(kind), "So the bracket is equal to the left hand side of that formula. The left hand side is only one trig ratio."),
    hintLines(`The A in the formula stands for any angle. Look at the angle ${AT[kind]} in our bracket. This angle stands in the place of A:`, eqn(blueT(h.t)), "The angle of our one trig ratio is 2 times that angle:", eqn(`2 × ${h.t}`)),
    `The ${kT} in front of the bracket is not a part of the formula. It multiplies the whole bracket. So the ${kT} stays in front of our one trig ratio, and it does not change the angle.`])); };

/* ---------- the number at the end ---------- */
const signWords = (top, bottom) => (bottom > 0 ? "There is no − on top and no − at the bottom. So our answer is positive." : top < 0 ? "There is a − on top and a − at the bottom. A minus divided by a minus gives a plus. So our answer is positive." : "There is a − at the bottom, but there is no − on top. A plus divided by a minus gives a minus. So our answer is negative.");
const numberPart = ({ kind, j, d, low }) => { const r = eqn(trig(LEFT[kind], d).t), k = low.k, right = plainN(k * j), p = grid(tapPart(now(overT(signed(j, trig(LEFT[kind], d)), low.out), "Now simplify. What is the fraction equal to?"), right.t, [plainN(-k * j), plainN(k), plainN(2 * k * j)].map((x) => x.t), [
    hintLines(`${r} is multiplied on top, and it is multiplied at the bottom. So it is a factor of both of them, and it cancels. We may cancel it because anything divided by itself is 1:`, eqn(`${frac(r, r)} = 1`)),
    `After ${r} has cancelled, only the number ${j} is left on top. At the bottom, only ${k < 0 ? `${MINUS}1` : "1"} is left.`,
    signWords(1, k)]));
  return k > 0 ? given(p) : p; };
/* the one-answer version: its hints hold the numbers, so its options are sentences */
const numberOptions = (p) => p.options.map((o) => ({ ...o, label: `The answer is ${o.label}` }));

const long = (concept, prompt, parts, lines, more = () => ({})) => (g) => longTap(concept, prompt(g), parts(g), { solution: lines(g), ...more(g) });
const numberEnd = (parts) => (g) => { const P = parts(g), last = P[P.length - 1]; return { options: numberOptions(last), answerLabel: last.options.find((o) => o.correct).label }; };

/* ============================================================
   1, 2 and 3. THE SAME ANGLE ON TOP AND AT THE BOTTOM
   ============================================================ */
const B180 = [["sin", 180, -1], ["sin", 180, 1]], B90 = [["cos", 90, -1], ["cos", 90, 1]], BCOS = [["cos", 180, -1], ["cos", 180, 1], ["cos", 360, -1]];
const outOf = (g) => bracketT(g.j, inside(g.kind, g.h, false));
const fourParts = (g) => [outPart(g), reducePart(g, overT(outOf(g), g.low)), foldTop(g, overT(outOf(g), g.low.out)), numberPart(g)];
const fourLines = (g) => { const { kind, j, h, d, low } = g, r = trig(LEFT[kind], d); return [
  line(g.q.t, kind === "sin2" ? `${2 * j} = ${j} · 2, so ${j} comes out on top, and the bottom must be reduced` : `${j} comes out on top, and the bottom must be reduced`),
  line(eqn(`= ${overT(outOf(g), low.out).t}`), `the bracket is the right hand side of ${NAME[kind]}. ${letterWhy(low)}`),
  line(eqn(`= ${overT(signed(j, r), low.out).t}`), `the bracket is equal to one ${LEFT[kind]}, and its angle is 2 × ${h.t} = ${d.t}`),
  line(eqn(`= ${plainN(low.k * j).t}`), `${eqn(r.t)} cancels, because it is multiplied on top and at the bottom`)]; };
const showQ = (g) => SIMPLIFY(g.q);

const dealOne = () => dealFraction("sinOver180", { kinds: ["sin2"], bottoms: B180, hs: ONES });
const longOne = long(CON.one, showQ, fourParts, fourLines, numberEnd(fourParts));

const dealTwo = () => dealFraction("sinOver90", { kinds: ["sin2"], bottoms: B90, hs: ONES });
const twoStep = (g) => { const { j, h, d, low } = g, top = signed(j, trig("sin", d)), red = reducePart(g, overT(top, low)); return [
  grid(trigPart("Look at the top. Write it as a number multiplied by one trig ratio. What is the top equal to?", top, [signed(2 * j, trig("sin", d)), signed(j, trig("sin", h)), signed(j, trig("cos", d))], [
    `${PLAN} ${SIN_START}`, ...half(j, h),
    hintLines(`Now the bracket is exactly the right hand side of the formula. So it is equal to the left hand side, ${eqn(`sin ${D2A.t}`)}. In our bracket, ${eqn(blueT(h.t))} stands in the place of A. So the angle of our one trig ratio is:`, eqn(`2 × ${h.t}`), "The number in front of the bracket stays in front of our one trig ratio.")])),
  /* sin 4θ already stands in the top */
  low.k > 0 ? given(red) : red, numberPart(g)]; };
const longTwo = long(CON.one, showQ, twoStep, fourLines, numberEnd(twoStep));

const dealThree = () => dealFraction("cosOver", { kinds: ["cos", "sin", "both"], bottoms: BCOS, hs: ONES });
const longThree = long(CON.one, showQ, fourParts, fourLines, numberEnd(fourParts));

/* ============================================================
   4 and 5. THE BOTTOM HAS DOUBLE THE ANGLE OF THE TOP
   ============================================================ */
const BFOUR = [...B180, ...B90];
/* the − of a reduction stays in front of the product */
const opened = ({ d, low }) => signed(low.k, sinCos(2, d));
const expandPart = (g, top) => { const { d, low } = g, a = low.a, sin4 = eqn(trig("sin", a).t);
  return trigPart(now(overT(top, low.out), `Look at the bottom. Write it with the angle ${d.t}. What is ${low.out.t} equal to?`), opened(g), [signed(low.k, sinCos(2, a)), signed(low.k, sinCos(1, d)), signed(-low.k, sinCos(2, d))], [
    `The top has ${eqn(trig("cos", d).t)} in it, but the bottom has ${sin4} in it. Different angles cannot cancel. ${a.t} is 2 times ${d.t}. So we use the double angle formula of sin to write ${sin4} with the angle ${d.t}.`,
    hintLines("This is the double angle formula of sin:", doubleF("sin2")),
    hintLines(`${a.t} stands in the place of 2A. So half of it stands in the place of A:`, eqn(blueT(d.t)), `On the right hand side of the formula, A stands after sin and after cos. Write ${d.t} in both of these places. The 2 in front of sin stays where it is.`),
    low.k < 0 ? `There is a ${MINUS} in front of ${sin4}. That ${MINUS} is not a part of the formula. So it stays in front of our answer.` : `There is no ${MINUS} in front of ${sin4}. So there is also no ${MINUS} in front of our answer.`]); };
/* K over (b · ratio), in its simplest form, with the sign in front of the whole fraction */
const simple = (K, b, r) => { const k = Math.abs(K), c = gcd(k, b), B = b / c; return { t: eqn(`${K < 0 ? MINUS : ""}${overT(plainN(k / c), signed(B, r)).t}`), f: (e) => K / (b * r.f(e)) }; };
const answerPart = (g) => { const { j, d, low, turn } = g, k = turn ? -j : j, K = k * low.k, S = trig("sin", d), c = eqn(trig("cos", d).t), s2 = eqn(`2 ${S.t}`), even = j % 2 === 0;
  return grid(trigPart(now(overT(signed(k, trig("cos", d)), opened(g)), "Now simplify. What is the fraction equal to?"), simple(K, 2, S), [simple(-K, 2, S), simple(K, 1, S), simple(K, 2, trig("cos", d))], [
    hintLines(`${c} is multiplied on top, and it is multiplied at the bottom. So it is a factor of both of them, and it cancels. We may cancel it because anything divided by itself is 1:`, eqn(`${frac(c, c)} = 1`)),
    `After ${c} has cancelled, only the number ${plainN(k).t} is left on top. At the bottom, ${low.k < 0 ? `${MINUS}${s2}` : s2} is left.`,
    `${low.k > 0 && k < 0 ? `There is a ${MINUS} on top, but there is no ${MINUS} at the bottom. A minus divided by a plus gives a minus. So our answer is negative.` : signWords(k, low.k)}${K < 0 ? ` We write the ${MINUS} in front of the whole fraction.` : ""}`,
    even ? hintLines(`Now look at the number on top and the number in front of sin at the bottom. Both of them can be divided by 2:`, eqn(`${j} ÷ 2`), eqn("2 ÷ 2"), "When the number in front of sin is 1, we do not write it.")
      : `Now look at the number on top and the number in front of sin at the bottom. ${j} is odd, so we cannot divide both of them by 2. So these two numbers stay as they are.`])); };
const fiveParts = (g) => { const top = signed(g.j, trig("cos", g.d)); return [outPart(g), reducePart(g, overT(outOf(g), g.low)), foldTop(g, overT(outOf(g), g.low.out)), expandPart(g, top), answerPart(g)]; };
const sixParts = (g) => { const { j, kind, h, d, low } = g, top = signed(-j, trig("cos", d)), turned = bracketT(-j, inside(kind, h, false));
  return [outPart(g), turnPart(g), foldTop(g, overT(turned, low)), reducePart(g, overT(top, low)), expandPart(g, top), answerPart(g)]; };
const deepLines = (g) => { const { kind, j, h, d, low, turn } = g, k = turn ? -j : j, c = trig("cos", d); return [
  line(g.q.t, `${j} comes out on top, and the bottom must be reduced`),
  line(eqn(`= ${overT(bracketT(j, inside(kind, h, turn)), low.out).t}`), `${turn ? "every sign in the bracket is the opposite of the sign in the formula" : `the bracket is the right hand side of ${NAME[kind]}`}. ${letterWhy(low)}`),
  ...(turn ? [line(eqn(`= ${overT(bracketT(k, inside(kind, h, false)), opened(g)).t}`), `${MINUS}1 comes out of the bracket, so every sign in it changes. ${eqn(trig("sin", low.a).t)} is written with the angle ${d.t}`),
    line(eqn(`= ${overT(signed(k, c), opened(g)).t}`), `the bracket is equal to one cos, and its angle is 2 × ${h.t} = ${d.t}`)]
    : [line(eqn(`= ${overT(signed(k, c), opened(g)).t}`), `the bracket is equal to one cos, and its angle is 2 × ${h.t} = ${d.t}. ${eqn(trig("sin", low.a).t)} is written with the angle ${d.t}`)]),
  line(eqn(`= ${simple(k * low.k, 2, trig("sin", d)).t}`), `${eqn(c.t)} cancels, because it is multiplied on top and at the bottom${k < 0 && low.k < 0 ? ", and a minus divided by a minus gives a plus" : ""}${j % 2 ? "" : ". Then divide both numbers by 2"}`)]; };

const dealFour = () => dealFraction("expandBottom", { kinds: ["cos", "sin"], bottoms: BFOUR, hs: THREES, four: true });
const longFour = long(CON.double, showQ, fiveParts, deepLines);
const dealFive = () => dealFraction("turnBracket", { kinds: ["cos", "sin"], bottoms: BFOUR, hs: THREES, four: true, turn: true });
const longFive = long(CON.double, showQ, sixParts, deepLines);

/* ============================================================
   6 and 7. TWO FRACTIONS BECOME ONE.  a = the small angle, b = 3a, s = the sign between the two fractions
   ============================================================ */
const SMALL = [11, 13, 14, 16, 17, 18, 19, 21, 22, 23, 24, 26, 27, 28, 29].map((n) => angle(n)), SMALL_LETTER = ["x", "θ", "A"].flatMap((v) => (v === "A" ? [3, 4] : [2, 3, 4]).map((n) => angle(n, v)));
function dealPair(id, list, s) {
  for (;;) {
    const a = pick(list), b = angle(3 * a.n, a.v), F = ["sin", "cos"].map((fn) => overT(trig(fn, b), trig(fn, a))), q = both(F[0], s, F[1]), keys = [q.t];
    if (isNeverFraction(q) || !free(id, keys)) continue;
    return keep(id, { a, b, n: a.n, s, F, q, sum: angle((3 + s) * a.n, a.v), low: times(trig("sin", a), trig("cos", a)), top: expanded("sin", b, s, a), keys });
  }
}
const PLAN_TWO = (s) => `We want to have one fraction, with a top and a bottom that are products of trig ratios with the same angle. A product is made of pieces that are multiplied. We call those pieces factors. Then equal factors on top and at the bottom cancel. But now we have two fractions with a ${sg(s)} between them. So we first write them as one fraction.`;
const bottomHints = ({ a, s }) => [
  `To ${s < 0 ? "subtract" : "add"} two fractions, they need the same bottom. The bottom of the first fraction is ${eqn(trig("sin", a).t)}. The bottom of the second fraction is ${eqn(trig("cos", a).t)}. They are different.`,
  hintLines(`It works in the same way as with numbers. The bottoms of these two fractions are 3 and 5:`, eqn(`${frac("1", "3")} ${sg(s)} ${frac("1", "5")}`), "We multiply the two bottoms with each other. That gives the bottom that both fractions can have:", eqn("3 · 5"), "So multiply our two bottoms with each other, and do not add them. Write the sin first.")];
const times1 = (F, r) => eqn(`${F.t} · ${frac(r.t, r.t)}`);
const overHints = ({ a, b, s, F }) => { const S = trig("sin", a), C = trig("cos", a); return [
  hintLines(`The first fraction has only ${eqn(S.t)} at the bottom. It still needs ${eqn(C.t)} there. So we multiply it by ${eqn(C.t)} on top and at the bottom:`, times1(F[0], C), `${eqn(C.t)} divided by ${eqn(C.t)} is 1, and a number that is multiplied by 1 does not change. So the value of the fraction stays the same.`),
  hintLines(`The second fraction has only ${eqn(C.t)} at the bottom. It still needs ${eqn(S.t)} there. So we multiply it by ${eqn(S.t)} on top and at the bottom:`, times1(F[1], S)),
  `Now both fractions have the same bottom. So we write the two new tops over that one bottom, with the ${sg(s)} between them. In each of the two terms, write the trig ratio of ${b.t} first.`]; };
const overPart = (g, ask, before = []) => { const { a, b, s } = g, t = (x, y) => times(trig(x, b), trig(y, a));
  return trigPart(ask, g.top, [both(termOne("sin", b, a), -s, termTwo("sin", b, a)), both(t("sin", "sin"), s, t("cos", "cos")), both(trig("sin", b), s, trig("cos", b))], [...before, ...overHints(g)]); };
/* the top is a compound angle. slip = the angle of the believable slip 54 ÷ 18 or 6 · 2 */
const sumPart = ({ a, b, s, sum, top, low }) => { const word = s < 0 ? "difference" : "sum";
  return grid(trigPart(now(overT(top, low), "Look at the top. What is the top equal to, written as one trig ratio?"), trig("sin", sum), [trig("sin", angle((3 - s) * a.n, a.v)), trig("cos", sum), trig("sin", s < 0 ? angle(3) : angle(b.n * a.n, a.v))].map((x) => ({ ...x, t: eqn(x.t) })), [
    kindHint("sin", "In the top of our fraction"), signHint("sin", s, "The top"),
    hintLines(`In the first term of the formula, A stands after sin and B stands after cos. In the top of our fraction, this angle stands in the place of ${LA.t}:`, eqn(pinkT(b.t)), `And this angle stands in the place of ${LB.t}:`, eqn(greenT(a.t))),
    hintLines(`So these two angles go inside the one bracket of the formula. Work out their ${word}, and write it after sin:`, eqn(`${b.t} ${sg(s)} ${a.t}`))])); };
const MISSING = ({ a }) => hintLines("The bottom looks almost like the right hand side of the double angle formula of sin:", doubleF("sin2"), `The formula has a 2 in front. Our bottom, ${eqn(sinCos(1, a).t)}, has no 2 in front.`);
const BY_ONE = hintLines("So we give the bottom a 2. To keep the value of the fraction the same, we must multiply the top by 2 as well. That means that we multiply the fraction by:", frac("2", "2"), "This is equal to 1, so the value of the fraction does not change.");
const twoS = (g) => signed(2, trig("sin", g.sum));

const minusParts = (g) => { const { a, b, s, sum, low, top } = g, S = trig("sin", a), C = trig("cos", a), one = eqn(trig("sin", sum).t), full = overT(twoS(g), sinCos(2, a)); return [
  trigPart("First we write the two fractions as one fraction. Which bottom can both fractions have?", { ...low, t: eqn(low.t) }, [both(S, 1, C), times(trig("sin", b), trig("cos", b)), both(S, -1, C)].map((x) => ({ ...x, t: eqn(x.t) })), [PLAN_TWO(s), ...bottomHints(g)]),
  overPart(g, `So the bottom of our one fraction is ${eqn(low.t)}. What is the top of our one fraction?`),
  sumPart(g),
  trigPart(now(overT(trig("sin", sum), low), `Multiply this fraction by ${frac("2", "2")}. Which fraction is right?`), full, [overT(trig("sin", sum), sinCos(2, a)), overT(twoS(g), low), overT(trig("sin", times2(sum)), sinCos(2, a))], [
    MISSING(g), BY_ONE,
    `To multiply a fraction by ${frac("2", "2")}, multiply the top by 2, and multiply the bottom by 2. The 2 goes in front of the trig ratios. The angles do not change.`]),
  /* the answer already stands in the top */
  given(grid(trigPart(now(full, "Look at the bottom. What is the bottom equal to, written as one trig ratio?"), { ...trig("sin", sum), t: one }, [twoS(g), trig("cos", sum), S].map((x) => ({ ...x, t: eqn(x.t) })), [
    hintLines("The bottom is now exactly the right hand side of the double angle formula of sin:", doubleF("sin2"), "So the bottom is equal to the left hand side of the formula. The left hand side is only one trig ratio, with no number in front of it."),
    hintLines("In our bottom, this angle stands in the place of A:", eqn(blueT(a.t)), "The angle of our one trig ratio is 2 times that angle:", eqn(`2 × ${a.t}`))]))),
  given(grid(trigPart(now(overT(twoS(g), trig("sin", sum)), "Now simplify. What is the fraction equal to?"), plainN(2), [plainN(1), { t: eqn(frac("1", "2")), f: () => .5 }, twoS(g)], [
    hintLines(`${one} is multiplied on top, and the bottom is also ${one}. So it is a factor of both of them, and it cancels. We may cancel it because anything divided by itself is 1:`, eqn(`${frac(one, one)} = 1`)),
    `The whole trig ratio cancels, together with its angle. So there is no sin and no angle in our answer. Only the number that is multiplied by ${one} on top is left.`])))]; };
const oneLines = (g) => { const { a, b, s, sum, low, top } = g; return [
  line(g.q.t, `to ${s < 0 ? "subtract" : "add"} the fractions, they need the same bottom: ${eqn(low.t)}`),
  line(eqn(`= ${overT(top, low).t}`), `the first fraction is multiplied by ${eqn(trig("cos", a).t)} on top and at the bottom, and the second one by ${eqn(trig("sin", a).t)}`),
  line(eqn(`= ${overT(inOne("sin", b, s, a), low).t}`), "the top is a compound angle formula of sin, and in a sin formula the signs are the same"),
  line(eqn(`= ${overT(trig("sin", sum), low).t}`), `work out the ${s < 0 ? "difference" : "sum"} inside the bracket`),
  line(eqn(`= ${overT(twoS(g), sinCos(2, a)).t}`), `multiply by ${frac("2", "2")}, which is equal to 1, to give the bottom its 2`)]; };
const minusLines = (g) => [...oneLines(g), line(eqn(`= ${overT(twoS(g), trig("sin", g.sum)).t}`), `the bottom is the right hand side of the double angle formula of sin, and 2 × ${g.a.t} = ${g.sum.t}`), line(eqn("= 2"), `${eqn(trig("sin", g.sum).t)} cancels, because it is a factor of the top and of the bottom`)];
const dealSix = () => dealPair("twoMinus", SMALL, -1);
const longSix = long(CON.two, (g) => `Without a calculator, calculate:<br>${bold(g.q.t)}`, minusParts, minusLines, numberEnd(minusParts));

const plusParts = (g) => { const { a, sum, low } = g, d = times2(a), D = trig("sin", d), C = trig("cos", d), dT = eqn(D.t), sT = eqn(trig("sin", sum).t); return [
  overPart(g, `First we write the two fractions as one fraction. Its bottom is the product of the two bottoms, ${eqn(low.t)}. What is the top of our one fraction?`, [PLAN_TWO(1)]),
  sumPart(g),
  grid(trigPart(now(overT(trig("sin", sum), low), `Multiply this fraction by ${frac("2", "2")}, and write the new bottom as one trig ratio. Which fraction is right?`), overT(twoS(g), D), [overT(trig("sin", sum), D), overT(twoS(g), trig("sin", a)), overT(twoS(g), C)], [
    MISSING(g), BY_ONE,
    "Now the bottom is exactly the right hand side of the formula. So we write the left hand side of the formula in its place. That is only one sin, with no number in front of it. On top, the 2 goes in front of our one trig ratio.",
    hintLines("In our bottom, this angle stands in the place of A:", eqn(blueT(a.t)), "The angle of the new bottom is 2 times that angle:", eqn(`2 × ${a.t}`))])),
  trigPart(now(overT(twoS(g), D), `Look at the top. Write ${sT} with the angle ${d.t}. What is ${sT} equal to?`), sinCos(2, d), [sinCos(1, d), sinCos(2, sum), signed(2, D)], [
    `The top has ${sT} in it, but the bottom has ${dT} in it. Different angles cannot cancel. ${sum.t} is 2 times ${d.t}. So we use the double angle formula of sin again, to write ${sT} with the angle ${d.t}.`,
    hintLines("This is the double angle formula of sin:", doubleF("sin2")),
    hintLines(`${sum.t} stands in the place of 2A. So half of it stands in the place of A:`, eqn(blueT(d.t)), `On the right hand side of the formula, A stands after sin and after cos. Write ${d.t} in both of these places. The 2 in front of sin stays where it is.`)]),
  grid(trigPart(now(overT(bracketT(2, sinCos(2, d)), D), "Now simplify. What is the fraction equal to?"), signed(4, C), [signed(2, C), signed(4, D), signed(4, trig("cos", sum))], [
    hintLines(`Everything on top is multiplied, so ${dT} is a factor of the top. The bottom is also ${dT}. So it cancels. We may cancel it because anything divided by itself is 1:`, eqn(`${frac(dT, dT)} = 1`)),
    hintLines("Two numbers are left on top. They are multiplied with each other:", eqn("2 · 2")),
    `${eqn(C.t)} is also left on top, because there is no cos at the bottom that it can cancel with. Write your number in front of it.`]))]; };
const plusLines = (g) => { const d = times2(g.a), D = trig("sin", d); return [...oneLines(g),
  line(eqn(`= ${overT(twoS(g), D).t}`), `the bottom is the right hand side of the double angle formula of sin, and 2 × ${g.a.t} = ${d.t}`),
  line(eqn(`= ${overT(bracketT(2, sinCos(2, d)), D).t}`), `${g.sum.t} is 2 times ${d.t}, so the double angle formula of sin writes the top with the angle ${d.t}`),
  line(eqn(`= ${signed(4, trig("cos", d)).t}`), `${eqn(D.t)} cancels, and 2 · 2 = 4`)]; };
const dealSeven = () => dealPair("twoPlus", SMALL_LETTER, 1);
const longSeven = long(CON.two, showQ, plusParts, plusLines);

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["sinOver180", CON.one, dealOne, longOne, fourParts],
  ["sinOver90", CON.one, dealTwo, longTwo, twoStep],
  ["cosOver", CON.one, dealThree, longThree, fourParts],
  ["expandBottom", CON.double, dealFour, longFour, fiveParts],
  ["turnBracket", CON.double, dealFive, longFive, sixParts],
  ["twoMinus", CON.two, dealSix, longSix, minusParts],
  ["twoPlus", CON.two, dealSeven, longSeven, plusParts],
];

export const questCt5 = {
  id: "ct5",
  skills: PROBLEMS.map(([id, concept, deal, longQ, parts]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => { const g = next(); return inSteps(longQ(g), parts(g)); }) }; }),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, longQ]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => longQ(next())) }; }),
};
