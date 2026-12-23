/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq5 — Arithmetic: sums
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 5: n known; last term given; find n from
   the sum. Built 23 Dec 2026 (round worker, spec R11).

   Megan's method (her Gr12 booklet, pages 21 to 25, her worked "find
   the number of terms" page 42, and her 2027 lesson 3):
     (a) n known: a and d, then Sₙ = n/2 [2a + (n − 1)d].
     (b) last term given: a and d, the Tₙ formula, the last term in the
         place of Tₙ gives n, then Sₙ = n/2 (a + ℓ).
     (c) sum given: the sum in the place of Sₙ, simplify the bracket,
         multiply the 2 over, multiply n in, 0 on one side, divide by the
         common factor, type it into the calculator, keep the n that can
         count terms.

   One answer only in (c): the sum and d always have the SAME sign. Then
   the two roots multiply to −2S/d, which is negative, so exactly one n is
   positive. (30 + 26 + 22 + … = 120 has two right answers, n = 6 and
   n = 10: a falling series with a positive sum is never dealt.)

   One small step per hint, no hint holds the answer (guarded()).
   Seven questions. English only. Fresh numbers on every call.
   ============================================================ */
import { mc } from "./_shared.js";
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  T, S, P, ord, chain, guarded, MINUS, nTerm, tailNum, simplest, withHints, hintLines, lin, undo, ratio, rText,
  SUM_FORMULA, SUM_LAST_FORMULA, makeAS, seriesText, quadN, eqnKeys,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_N = "sqSumN";
const CON_LAST = "sqSumLast";
const CON_FIND = "sqSumFindN";

/* the series in her booklet and her 2027 question list, as "a|d": never dealt */
const HERS = new Set(["-1|4", "1|3", "3|2", "4|3", "34|6", "3|4", "40|-3", "4|5", "-5|4", "7|3", "2|2", "5|4", "5|6", "30|-4", "2|3", "10|-3"]);
/* a series from two pickers, never one of hers, no 0 among the terms shown */
function randSeries(pickA, pickD) {
  for (;;) {
    const s = makeAS(pickA(), pickD());
    if (s.a !== s.d && s.terms.every((t) => t !== 0) && !HERS.has(`${s.a}|${s.d}`)) return s;
  }
}
const UP_A = () => pick([-9, -8, -7, -6, -4, -3, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
const UP_D = () => randInt(2, 9);
const DOWN_A = () => randInt(20, 60);
const DOWN_D = () => -randInt(2, 7);
/* half of the series go up, half go down */
const anySeries = () => (pick([true, false]) ? randSeries(UP_A, UP_D) : randSeries(DOWN_A, DOWN_D));

const adHint = (ch) => hintLines("Find a and d:", `${ch.aLine} (the first term)`, ch.dLine);
const adStep = (ch) => ({ s: `${ch.aLine} and ${ch.dLine}`, r: `a = the first term, d = T₂ ${MINUS} T₁` });

/* ============================================================
   (a) n is known
   ============================================================ */
/* the right side with a, d and n in it */
const sumRhs = (a, d, n) => `${n}/2 [2(${C(a)}) + (${n} ${MINUS} 1)(${C(d)})]`;

/* ---------- 1. which line has the right values in it? ---------- */
function whichSub() {
  return guarded(() => {
    const s = anySeries(), ch = chain(s), n = randInt(12, 40), { a, d } = s;
    const line = (rhs) => `${S(n)} = ${rhs}`;
    const right = line(sumRhs(a, d, n));
    const q = mc(CON_N,
      `We want the sum of the first ${n} terms of the arithmetic series:<br><b>${seriesText(s.terms)}</b><br>Which line puts the right values into the sum formula?`,
      right,
      [
        line(`${n}/2 [${C(a)} + (${n} ${MINUS} 1)(${C(d)})]`),       // a not multiplied by 2
        line(`${n}/2 [2(${C(a)}) + (${n})(${C(d)})]`),              // n instead of n − 1
        line(sumRhs(d, a, n)),                                     // a and d swapped
      ],
      { answerLabel: right,
        solution: [
          { s: SUM_FORMULA, r: "write down the sum formula" },
          adStep(ch),
          { s: `n = ${n}`, r: `we add the first ${n} terms` },
          { s: right, r: "substitute a, d and n" },
        ] });
    return withHints(q, [
      hintLines("Sₙ means the sum of the first n terms. Write down the sum formula:", SUM_FORMULA),
      adHint(ch),
      hintLines(`We add the first ${n} terms. So the number of terms is:`, `n = ${n}`),
      `Now put the values into the formula. n is in two places, so ${n} goes in twice.`,
      "Then check the square bracket. a is multiplied by 2. d is multiplied by n − 1, and that is one less than the number of terms.",
    ]);
  });
}

/* ---------- 2. the sum of the first n terms ---------- */
function sumN() {
  return guarded(() => {
    let s, n, ans;
    do { s = anySeries(); n = randInt(12, 40); ans = s.Sn(n); } while (Math.abs(ans) < 20);
    const ch = chain(s), { a, d } = s, m = n - 1, sn = S(n);
    const sub = `${sn} = ${sumRhs(a, d, n)}`;
    const less = `${sn} = ${n}/2 [2(${C(a)}) + (${m})(${C(d)})]`;
    const mult = `${sn} = ${n}/2 [${C(2 * a)}${tailNum(m * d)}]`;
    const add = `${sn} = ${n}/2 · ${P(2 * a + m * d)}`;
    const q = calcQ(CON_N,
      `Find the sum of the first ${n} terms of the arithmetic series:<br><b>${seriesText(s.terms)}</b>`,
      ans,
      { dp: 0, allowNeg: true, answerLabel: `${sn} = ${C(ans)}`,
        solution: [
          { s: SUM_FORMULA, r: "write down the sum formula" },
          adStep(ch),
          { s: sub, r: `substitute a, d and n = ${n}` },
          { s: less, r: "the small bracket first" },
          { s: mult, r: "then multiply" },
          { s: add, r: `then ${m * d < 0 ? "subtract" : "add"} inside the square bracket` },
          { s: `${sn} = ${C(ans)}`, r: `work out ${n}/2 · ${P(2 * a + m * d)}` },
        ] });
    return withHints(q, [
      hintLines("Sₙ means the sum of the first n terms. Write down the sum formula:", SUM_FORMULA),
      adHint(ch),
      hintLines(`We add the first ${n} terms, so n = ${n}. Substitute a, d and n:`, sub),
      hintLines("Work inside the square bracket first. Start with the small bracket:", less),
      hintLines("Now multiply, still inside the square bracket:", `2(${C(a)}) = ${C(2 * a)}`, `(${m})(${C(d)}) = ${C(m * d)}`, mult),
      hintLines(`${m * d < 0 ? "Subtract" : "Add"} inside the square bracket:`, add),
      `Now multiply ${n}/2 by that number. You can type it into your calculator just like that.`,
    ]);
  });
}

/* ============================================================
   (b) the last term is given: find n first
   ============================================================ */
function randLast() {
  for (;;) {
    const s = anySeries(), n = randInt(12, 40), last = s.Tn(n), sum = s.Sn(n);
    // no "subtract 0" step, a last term that does not look like n, a real sum
    if (s.c === 0 || last === 0 || last === n || Math.abs(sum) < 20) continue;
    return { ...s, n, last, sum };
  }
}
const nTermAlone = (s) => `${nTerm(s.d)} = ${C(s.last - s.c)}`;
/* the hints up to "divide both sides" */
function nHints(s, why) {
  const ch = chain(s), L = C(s.last);
  return [
    why,
    hintLines("Write down the formula for a term:", ch.formula),
    adHint(ch),
    hintLines("Substitute a and d:", ch.subst),
    hintLines("Multiply out the bracket:", ch.expanded),
    hintLines("Add the plain numbers to get the simplest form:", ch.simple),
    hintLines(`The last term is ${L}. We want to find out what value of n will give us an answer (right hand side) of ${L}. So we set our equation equal to ${L} and keep n unknown:`, `${ch.simpleRhs} = ${L}`),
    hintLines(`We want the n term alone. So ${undo(s.c)}:`, nTermAlone(s)),
  ];
}
function nSteps(s) {
  const ch = chain(s);
  return [
    { s: ch.formula, r: "we need n first, so start with the formula for a term" },
    adStep(ch),
    { s: ch.subst, r: "substitute a and d" },
    { s: ch.expanded, r: "multiply out the bracket" },
    { s: ch.simple, r: "simplest form" },
    { s: `${ch.simpleRhs} = ${C(s.last)}`, r: `the last term is ${C(s.last)}` },
    { s: nTermAlone(s), r: undo(s.c) },
    { s: `n = ${s.n}`, r: `divide both sides by ${C(s.d)}: there are ${s.n} terms` },
  ];
}

/* ---------- 3. how many terms? ---------- */
function countTerms() {
  return guarded(() => {
    const s = randLast();
    const q = calcQ(CON_LAST,
      `Here is an arithmetic series:<br><b>${seriesText(s.terms, s.last)}</b><br>How many terms does it have? Give the value of n.`,
      s.n,
      { dp: 0, allowNeg: false, answerLabel: `n = ${s.n}: the series has ${s.n} terms.`, solution: nSteps(s) });
    return withHints(q, [
      ...nHints(s, `${C(s.last)} is the last term. It is not the number of terms. The number of terms is n, and we have to find it.`),
      `Now divide both sides by ${C(s.d)} to find n.`,
    ]);
  });
}

/* ---------- 4. the sum when the last term is given ---------- */
function sumLast() {
  return guarded(() => {
    const s = randLast(), { a, n, last, sum } = s, sn = S(n);
    const sub = `${sn} = ${n}/2 (${C(a)} + ${P(last)})`;
    const add = `${sn} = ${n}/2 · ${P(a + last)}`;
    const q = calcQ(CON_LAST,
      `Find the sum of the arithmetic series:<br><b>${seriesText(s.terms, last)}</b>`,
      sum,
      { dp: 0, allowNeg: true, answerLabel: `${sn} = ${C(sum)}`,
        solution: [
          ...nSteps(s),
          { s: SUM_LAST_FORMULA, r: "now the sum: we know the last term, ℓ, so use this formula" },
          { s: sub, r: `substitute n = ${n}, a = ${C(a)} and ℓ = ${C(last)}` },
          { s: add, r: "work out the bracket" },
          { s: `${sn} = ${C(sum)}`, r: "multiply" },
        ] });
    return withHints(q, [
      ...nHints(s, "To find a sum, we need to know how many terms we add. The question does not tell us. So we find n first, and then the sum."),
      hintLines(`Divide both sides by ${C(s.d)}. Now you know how many terms there are:`, `n = ${n}`),
      hintLines("Now we can find the sum. We know the last term, and we call it ℓ. So we can use the short sum formula:", SUM_LAST_FORMULA),
      hintLines("See what goes in:", `n = ${n}`, `a = ${C(a)}`, `ℓ = ${C(last)}`),
      hintLines("Substitute them:", sub),
      hintLines("Work out the bracket first:", add),
      `Now multiply ${n}/2 by that number. You can type it into your calculator just like that.`,
    ]);
  });
}

/* ============================================================
   (c) the sum is given: find n
   ============================================================ */
const gcd = (x, y) => (y ? gcd(y, x % y) : Math.abs(x));

/* everything the working needs. n is CHOSEN, the sum follows. */
function sumFacts(s, n) {
  const { a, d } = s, sum = s.Sn(n), B = 2 * a - d;
  // An² + Bn + K = 0 with A positive: the side that is taken over depends on d
  const up = d > 0, q = up ? [d, B, -2 * sum] : [-d, -B, 2 * sum];
  const g = gcd(gcd(q[0], q[1]), q[2]), [A, M, K] = q.map((v) => v / g);
  const other = ratio(-K / n, -A);                      // n · other = K/A
  return { ...s, n, sum, B, up, q, g, A, M, K, other };
}
const oneRoot = (s, n) => s.Sn(n) * s.d > 0 && 2 * s.a !== s.d;   // see the note at the top

function sumLines(f) {
  const { a, d, sum, B, up, q, g, A, M, K, n, other } = f;
  const V = C(sum), inside = simplest(d, B);
  const eq = (e) => (up ? `0 = ${e}` : `${e} = 0`);     // her page 42 keeps the 0 where the sum was
  return {
    sub: `Sₙ = n/2 [2(${C(a)}) + (n ${MINUS} 1)(${C(d)})]`,
    put: `${V} = n/2 [2(${C(a)}) + (n ${MINUS} 1)(${C(d)})]`,
    two: `${V} = n/2 [${C(2 * a)} + (n ${MINUS} 1)(${C(d)})]`,
    open: `${V} = n/2 [${C(2 * a)}${d < 0 ? ` ${MINUS} ` : " + "}${nTerm(Math.abs(d))}${tailNum(-d)}]`,
    tidy: `${V} = n/2 (${inside})`,
    times2: `${C(2 * sum)} = n(${inside})`,
    multIn: `${C(2 * sum)} = ${lin(d, 0, "n²")}${B < 0 ? ` ${MINUS} ` : " + "}${nTerm(Math.abs(B))}`,
    zero: eq(quadN(...q)),
    small: eq(quadN(A, M, K)),
    factors: eq(`(${lin(1, -n, "n")})(${lin(A, -K / n, "n")})`),
    other: rText(other),
    g,
  };
}
/* the hints from the formula to "2S = dn² + Bn" */
function startHints(f) {
  const ch = chain(f), W = sumLines(f), V = C(f.sum);
  return [
    hintLines("We know the sum, but we do not know how many terms we add. That number is n. So we use the sum formula and look for n:", SUM_FORMULA),
    adHint(ch),
    hintLines("Substitute a and d:", W.sub),
    hintLines(`We want to find out what value of n will give us a sum (left hand side) of ${V}. So we put ${V} in the place of Sₙ and keep n unknown:`, W.put),
    hintLines("Work inside the square bracket first. Start with 2 times a:", W.two),
    hintLines("Now multiply out the small bracket:", ch.bracket, W.open),
    hintLines("Add the plain numbers. Write the n term in front:", W.tidy),
    hintLines("We want to get rid of the fraction. The right side is divided by 2, so multiply both sides by 2:", W.times2),
    hintLines("Multiply the n into the bracket. n times n gives n²:", W.multIn),
  ];
}
function startSteps(f) {
  const ch = chain(f), W = sumLines(f);
  return [
    { s: SUM_FORMULA, r: "write down the sum formula" },
    adStep(ch),
    { s: W.put, r: `substitute a and d, and the sum is ${C(f.sum)}` },
    { s: W.open, r: "multiply out inside the square bracket" },
    { s: W.tidy, r: "add the plain numbers" },
    { s: W.times2, r: "multiply both sides by 2" },
    { s: W.multIn, r: "multiply the n into the bracket" },
  ];
}
const overStep = (f) => (f.up
  ? "take the left side over to the right: its sign changes, and 0 is left on the left"
  : "take the whole right side over to the left: every sign changes, and 0 is left on the right");

/* ---------- 5. which quadratic equation do we get? ----------
   d is odd and there is no common factor, so there is no "divide" step yet. */
function whichQuad() {
  return guarded(() => {
    let f;
    do {
      const s = randSeries(() => randInt(2, 15), () => pick([3, 5, 7]));
      f = sumFacts(s, randInt(8, 20));
    } while (f.g !== 1 || !oneRoot(f, f.n));
    const { a, d, sum, B } = f, W = sumLines(f);
    const right = W.zero;
    const q = mc(CON_FIND,
      `The first n terms of <b>${seriesText(f.terms)}</b> add up to <b>${C(sum)}</b>.<br>Which quadratic equation do we solve to find n?`,
      right,
      [
        `0 = ${quadN(d, B, -sum)}`,             // the left side was not multiplied by 2
        `0 = ${quadN(d, B, 2 * sum)}`,          // the sign did not change when it was taken over
        `0 = ${quadN(d, 2 * a - 1, -2 * sum)}`, // (n − 1)d multiplied out as dn − 1
      ],
      { answerLabel: right, solution: [...startSteps(f), { s: right, r: overStep(f) }] });
    return withHints(q, [
      ...startHints(f),
      `There is an n², so this is a quadratic equation. Take the ${C(2 * sum)} over to the right side of the =. Its sign changes. That leaves 0 on the left side.`,
    ]);
  });
}

/* ---------- 6 + 7. how many terms add up to the sum? ---------- */
function findN(down) {
  return () => guarded(() => {
    let f;
    for (;;) {
      const s = down ? randSeries(() => randInt(3, 20), () => -randInt(2, 6)) : randSeries(() => randInt(2, 15), () => randInt(2, 6));
      const n = randInt(9, 24);
      if (!oneRoot(s, n) || Math.abs(s.Sn(n)) < 30) continue;
      f = sumFacts(s, n);
      break;
    }
    const { n, sum, A, M, K, g, up } = f, W = sumLines(f), V = C(sum);
    const q = calcQ(CON_FIND,
      `How many terms of the arithmetic series <b>${seriesText(f.terms)}</b> add up to <b>${V}</b>?<br>Give the value of n.`,
      n,
      { dp: 0, allowNeg: false, answerLabel: `n = ${n}: the first ${n} terms add up to ${V}.`,
        solution: [
          ...startSteps(f),
          { s: W.zero, r: overStep(f) },
          ...(g > 1 ? [{ s: W.small, r: `divide every term by ${g}` }] : []),
          { s: W.factors, r: `factorise: type ${C(A)}, ${C(M)} and ${C(K)} into the calculator (MODE 5 3)` },
          { s: `n = ${n} or n = ${W.other}`, r: "make each bracket equal to 0" },
          { s: `n = ${W.other} does not fit`, r: "n counts the terms, so it must be a positive whole number" },
          { s: `n = ${n}`, r: `the first ${n} terms add up to ${V}` },
        ] });
    return withHints(q, [
      ...startHints(f),
      up
        ? hintLines(`There is an n², so this is a quadratic equation. Take the ${C(2 * sum)} over to the right side of the =. Its sign changes. That leaves 0 on the left side, and a quadratic equation on the right side:`, W.zero)
        : hintLines("There is an n², so this is a quadratic equation. The n² has a minus in front of it. So take the equation from above, and take the whole right side over to the left side of the =. Every sign you take over changes. That leaves 0 on the right side, and a quadratic equation on the left side:", W.zero),
      ...(g > 1 ? [hintLines(`We want smaller numbers. Every term can be divided by ${g}. So divide every term by ${g}:`, W.small)] : []),
      hintLines("Now solve the quadratic equation on your calculator. Go one key at a time:", ...eqnKeys(A, M, K)),
      "The calculator calls the unknown X. For us it is n. So X₁ and X₂ are two values of n.",
      "Only one of them fits. n counts the terms, so n must be a positive whole number. You cannot add a negative number of terms. So throw the negative value away, and keep the other one.",
    ]);
  });
}

export const questSq5 = {
  id: "sq5",
  skills: [
    { id: "whichSub", concept: CON_N, gen: whichSub },
    { id: "sumN", concept: CON_N, gen: sumN },
    { id: "countTerms", concept: CON_LAST, gen: countTerms },
    { id: "sumLast", concept: CON_LAST, gen: sumLast },
    { id: "whichQuad", concept: CON_FIND, gen: whichQuad },
    { id: "findN", concept: CON_FIND, gen: findN(false) },
    { id: "findNDown", concept: CON_FIND, gen: findN(true) },
  ],
};
