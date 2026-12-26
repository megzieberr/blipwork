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

   24 Dec 2026 (GR12-STEPS-SPEC.md): all seven have more than 4 hints, so all
   seven are STEP problems. Each has deal() (the numbers), longX() (the old
   one-answer question, kept for the exam quizzes) and stepsX(). The first
   problem of a kind asks for every line, a later one joins two easy lines.
   "Which formula, and why?" is a step of its own every time a formula is new.
   ============================================================ */
import { mc } from "./_shared.js";
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  S, P, chain, guarded, MINUS, nTerm, tailNum, simplest, withHints, hintLines, undo, SUM_FORMULA, SUM_LAST_FORMULA, makeAS, seriesText, quadN,
  inSteps, calcPart, tapPart, dPart, simplestPart, formulaWhyPart, S_OR_T, sumAPart, sumCountPart, adPart, sumRhs, wrongSubs, TWICE, CHECK_BR,
  subPart, sumWork, HALF_HINT, HER_ARITH as HERS, sumADHint as adHint, sumADStep as adStep, arithSumFacts as sumFacts, arithOneRoot as oneRoot,
  arithSumLines as sumLines, arithStartHints as startHints, arithStartSteps as startSteps, arithOverStep as overStep, arithPutPart as putPart,
  insidePart, times2Part, insideTimes2Part, multInPart, quadPart, valuesPart, keepPart, arithRootHints as rootHints, arithRootSteps as rootSteps,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_N = "sqSumN";
const CON_LAST = "sqSumLast";
const CON_FIND = "sqSumFindN";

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

/* ============================================================
   (a) n is known
   ============================================================ */
/* ---------- the steps when n is known ---------- */
/* wrong ones: the formula that needs the last term, the formula of one term, and
   the right one badly remembered (slip) */
const TERM_FORMULA = `Tₙ = a + (n ${MINUS} 1)d`;
const WHY_N = "we know n, but not the last term";
const whyLongPart = (slip) => formulaWhyPart("Which formula do we use, and why?", [SUM_FORMULA, WHY_N], [
  [SUM_LAST_FORMULA, "we know the last term"],
  [TERM_FORMULA, "we want only one term"],
  [slip, WHY_N],
], [
  S_OR_T,
  "Look at what the question gives you. Does it tell you how many terms we add? Does it show you the last term?",
  "ℓ is the last term. The formula with ℓ in it only works if you know the last term.",
]);
/* ---------- 1. which line has the right values in it? ---------- */
const dealSub = () => ({ s: anySeries(), n: randInt(12, 40) });
function longSub({ s, n }) {
  const ch = chain(s), right = `${S(n)} = ${sumRhs(s.a, s.d, n)}`;
  const q = mc(CON_N,
    `We want the sum of the first ${n} terms of the arithmetic series:<br><b>${seriesText(s.terms)}</b><br>Which line puts the right values into the sum formula?`,
    right, wrongSubs(s, n),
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
    TWICE(n),
    CHECK_BR,
  ]);
}
/* the first problem of its kind: every line gets its own step */
const stepsSub = (g) => inSteps(longSub(g), [
  whyLongPart(`Sₙ = n/2 [a + (n ${MINUS} 1)d]`), sumAPart(g.s), dPart(g.s), sumCountPart(g.n), subPart(g.s, g.n),
]);

/* ---------- 2. the sum of the first n terms ---------- */
function dealSum() {
  let s, n;
  do { s = anySeries(); n = randInt(12, 40); } while (Math.abs(s.Sn(n)) < 20);
  return { s, n };
}
function longSum(g) {
  const { s, n } = g, ch = chain(s), { a, d } = s, ans = s.Sn(n);
  const { sn, inside, less, mult, add, products, verb, Verb } = sumWork(g);
  const sub = `${sn} = ${sumRhs(a, d, n)}`;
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
        { s: add, r: `then ${verb} inside the square bracket` },
        { s: `${sn} = ${C(ans)}`, r: `work out ${n}/2 · ${P(inside)}` },
      ] });
  return withHints(q, [
    hintLines("Sₙ means the sum of the first n terms. Write down the sum formula:", SUM_FORMULA),
    adHint(ch),
    hintLines(`We add the first ${n} terms, so n = ${n}. Substitute a, d and n:`, sub),
    hintLines("Work inside the square bracket first. Start with the small bracket:", less),
    hintLines("Now multiply, still inside the square bracket:", ...products, mult),
    hintLines(`${Verb} inside the square bracket:`, add),
    HALF_HINT(n),
  ]);
}
/* a, d and n are known work now: one step */
const stepsSum = (g) => {
  const { s, n } = g, W = sumWork(g);
  return inSteps(longSum(g), [
    whyLongPart("Sₙ = n/2 [2a + nd]"), adPart(s, n), subPart(s, n),
    calcPart("Work out the square bracket first. What number do you get?", "[ … ]", W.inside, [
      hintLines("Start with the small bracket:", W.less),
      hintLines("Now multiply, still inside the square bracket:", ...W.products, W.mult),
      `${W.Verb} inside the square bracket.`,
    ]),
    calcPart(`What is ${W.sn}?`, W.sn, s.Sn(n), [
      hintLines("Put the value of the square bracket into your line:", W.add),
      HALF_HINT(n),
    ]),
  ]);
};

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

/* ---------- the steps to n ---------- */
const lastHint = (s) => `The last term is ${C(s.last)}. We want to find out what value of n will give us an answer (right hand side) of ${C(s.last)}.`;
const setHint = (s) => `So we set our equation equal to ${C(s.last)} and keep n unknown`;
const divideHints = (s) => [
  `Now divide both sides by ${C(s.d)} to find n.`,
  ...(s.d < 0 ? ["Look at the signs. A minus divided by a minus gives a plus."] : []),
];
/* why Tₙ: the last term is a term, not the number of terms and not the sum */
const whyTermPart = (s) => {
  const L = C(s.last);
  return formulaWhyPart("We want n. Which formula do we use, and why?", [TERM_FORMULA, `${L} is the last term`], [
    [TERM_FORMULA, `${L} is the number of terms`],
    [SUM_FORMULA, `${L} is the sum of the terms`],
    [SUM_LAST_FORMULA, `${L} is the sum of the terms`],
  ], [
    `Look at where ${L} is in the series. What does it tell you?`,
    S_OR_T,
  ]);
};
/* wrong equations: the last term in the place of n, the plain number left out, its sign lost */
const lastEqPart = (s) => {
  const eq = (c) => `${simplest(s.d, c)} = ${C(s.last)}`;
  return tapPart("Which equation do we solve to find n?", eq(s.c),
    [`Tₙ = ${C(s.d)}(${C(s.last)})${tailNum(s.c)}`, eq(0), eq(-s.c)], [lastHint(s), `${setHint(s)}.`]);
};

/* ---------- 3. how many terms? ---------- */
function longCount(s) {
  const q = calcQ(CON_LAST,
    `Here is an arithmetic series:<br><b>${seriesText(s.terms, s.last)}</b><br>How many terms does it have? Give the value of n.`,
    s.n,
    { dp: 0, allowNeg: false, answerLabel: `n = ${s.n}: the series has ${s.n} terms.`, solution: nSteps(s) });
  return withHints(q, [
    ...nHints(s, `${C(s.last)} is the last term. It is not the number of terms. The number of terms is n, and we have to find it.`),
    `Now divide both sides by ${C(s.d)} to find n.`,
  ]);
}
const stepsCount = (s) => inSteps(longCount(s), [
  whyTermPart(s), adPart(s), simplestPart(s, "formula"), lastEqPart(s),
  calcPart("What is n?", "n", s.n, [
    `We want the n term alone. So ${undo(s.c)}.`,
    ...divideHints(s),
    "n counts the terms, so it must be a whole number.",
  ], { allowNeg: false }),
]);

/* ---------- 4. the sum when the last term is given ---------- */
const lastWork = ({ a, n, last }) => ({
  sub: `${S(n)} = ${n}/2 (${C(a)} + ${P(last)})`,
  add: `${S(n)} = ${n}/2 · ${P(a + last)}`,
  goesIn: [`n = ${n}`, `a = ${C(a)}`, `ℓ = ${C(last)}`],
});
const SHORT_HINT = hintLines("Now we can find the sum. We know the last term, and we call it ℓ. So we can use the short sum formula:", SUM_LAST_FORMULA);
function longLast(s) {
  const { a, n, last, sum } = s, sn = S(n), { sub, add, goesIn } = lastWork(s);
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
    SHORT_HINT,
    hintLines("See what goes in:", ...goesIn),
    hintLines("Substitute them:", sub),
    hintLines("Work out the bracket first:", add),
    HALF_HINT(n),
  ]);
}
/* what is missing: asked, never told */
const missingPart = () => tapPart("We want to find the sum. What is still missing?",
  "n, because the question does not say how many terms there are", [
    "a, because the question does not show the first term",
    "ℓ, because the question does not show the last term",
  ], [
    hintLines("We know what the series ends with. So think of the short sum formula, and look at each letter in it:", SUM_LAST_FORMULA),
    "Now look at the series. Which of these letters can you read off, and which one can you not?",
  ]);
/* wrong lines: d in the place of ℓ, the two sum formulas mixed up, n − 1 in the place of n */
const subLastPart = (s) => {
  const { a, d, n, last } = s, line = (k, inside) => `${S(n)} = ${k}/2 ${inside}`;
  return tapPart("Now the sum. Which line puts the right values into the sum formula?", lastWork(s).sub, [
    line(n, `(${C(a)} + ${P(d)})`),
    line(n, `[2(${C(a)}) + ${P(last)}]`),
    line(n - 1, `(${C(a)} + ${P(last)})`),
  ], [SHORT_HINT, hintLines("See what goes in:", ...lastWork(s).goesIn)]);
};
const stepsLast = (s) => inSteps(longLast(s), [
  missingPart(), adPart(s, null, "So we find n first, and then the sum. "), simplestPart(s, "formula"),
  calcPart("What is n?", "n", s.n, [
    hintLines(`${lastHint(s)} ${setHint(s)}:`, `${chain(s).simpleRhs} = ${C(s.last)}`),
    hintLines(`We want the n term alone. So ${undo(s.c)}:`, nTermAlone(s)),
    ...divideHints(s),
  ], { allowNeg: false }),
  subLastPart(s),
  calcPart(`What is ${S(s.n)}?`, S(s.n), s.sum, [hintLines("Work out the bracket first:", lastWork(s).add), HALF_HINT(s.n)]),
]);

/* ============================================================
   (c) the sum is given: find n
   ============================================================ */
/* ---------- the steps to the quadratic ---------- */
const whySumPart = (f) => {
  const V = C(f.sum), why = `${V} is the sum, and we can find a and d`;
  return formulaWhyPart("We want n. Which formula do we use, and why?", [SUM_FORMULA, why], [
    [SUM_LAST_FORMULA, `${V} is the last term`],
    [TERM_FORMULA, `${V} is the last term`],
    [`Sₙ = n [2a + (n ${MINUS} 1)d]`, why],
  ], [
    `Read the question again. What does ${V} tell you?`,
    S_OR_T,
    "ℓ is the last term. The formula with ℓ in it only works if you know the last term.",
  ]);
};
/* ---------- 5. which quadratic equation do we get? ----------
   d is odd and there is no common factor, so there is no "divide" step yet. */
function dealQuad() {
  let f;
  do {
    const s = randSeries(() => randInt(2, 15), () => pick([3, 5, 7]));
    f = sumFacts(s, randInt(8, 20));
  } while (f.g !== 1 || !oneRoot(f, f.n));
  return f;
}
function longQuad(f) {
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
}
/* the first problem of its kind: every line gets its own step */
const stepsQuad = (f) => inSteps(longQuad(f), [
  whySumPart(f), putPart(f), insidePart(f), times2Part(f), multInPart(f), quadPart(f),
]);

/* ---------- 6 + 7. how many terms add up to the sum? ---------- */
function dealFind(down) {
  for (;;) {
    const s = down ? randSeries(() => randInt(3, 20), () => -randInt(2, 6)) : randSeries(() => randInt(2, 15), () => randInt(2, 6));
    const n = randInt(9, 24);
    if (!oneRoot(s, n) || Math.abs(s.Sn(n)) < 30) continue;
    return sumFacts(s, n);
  }
}
function longFind(f) {
  const { n, sum } = f, V = C(sum);
  const q = calcQ(CON_FIND,
    `How many terms of the arithmetic series <b>${seriesText(f.terms)}</b> add up to <b>${V}</b>?<br>Give the value of n.`,
    n,
    { dp: 0, allowNeg: false, answerLabel: `n = ${n}: the first ${n} terms add up to ${V}.`,
      solution: [
        ...startSteps(f),
        ...rootSteps(f),
      ] });
  return withHints(q, [
    ...startHints(f),
    ...rootHints(f),
  ]);
}
const stepsFind = (f) => inSteps(longFind(f), [
  putPart(f, "start"), insidePart(f), multInPart(f, "fraction"), quadPart(f), valuesPart(f), keepPart(f),
]);
/* the last problem of the round: the biggest steps */
const stepsFindDown = (f) => inSteps(longFind(f), [
  putPart(f, "start"), insideTimes2Part(f), quadPart(f, "bracket"), valuesPart(f), keepPart(f),
]);

/* [id, concept, deal, long question, step problem] */
const PROBLEMS = [
  ["whichSub", CON_N, dealSub, longSub, stepsSub],
  ["sumN", CON_N, dealSum, longSum, stepsSum],
  ["countTerms", CON_LAST, randLast, longCount, stepsCount],
  ["sumLast", CON_LAST, randLast, longLast, stepsLast],
  ["whichQuad", CON_FIND, dealQuad, longQuad, stepsQuad],
  ["findN", CON_FIND, () => dealFind(false), longFind, stepsFind],
  ["findNDown", CON_FIND, () => dealFind(true), longFind, stepsFindDown],
];

export const questSq5 = {
  id: "sq5",
  skills: PROBLEMS.map(([id, concept, deal, , steps]) => ({ id, concept, gen: () => guarded(() => steps(deal())) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => long(deal())) })),
};
