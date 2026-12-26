/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq8 — Sigma: read it
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 8: count the terms, find a and d or r, work
   out the sum. Built 25 Dec 2026 (round worker, spec R11), in answered steps
   from the start (GR12-STEPS-SPEC.md).

   Megan's method (her Gr12 booklet, pages 37 to 39, and her own worked copy
   of page 39). Five steps, always in this order:
     1. Type: is the unknown letter in the exponent? Yes: geometric. No: arithmetic.
     2. Write out the first 3 terms. Start at the number UNDER the Σ, not always at 1.
     3. a = the first term she just wrote out. d or r from those terms.
     4. Number of terms: n = top − bottom + 1, the subtraction written out.
     5. Put it into the sum formula and work it out.
   The terms are called "first term, second term, third term" and never T₁, T₂,
   T₃: when the bottom number is not 1, the first term is not T₁ of the formula.
   (Her printed page 37 writes d = T₂ − T₁ for what are really T₅ and T₄.)

   The help fades: problem 3 and 5 have six steps, 4 and 6 have five, 7 has three.
   Problem 1 has only 3 hints, so it stays a plain question.

   Wording from Janko's play-test (26 Dec 2026): the numbers under and above the Σ are
   "the value of k that gives the first / last term". Never say that the bottom number
   is "not 1": say "not always 1, in this question it is …".

   Letters: k, p, m (r is the ratio, n counts the terms). r is a positive whole
   number here. Never one of her own examples. The keypad takes 6 digits, so
   no sum is longer than that. English only. Fresh numbers on every call.
   ============================================================ */
import { mc } from "./_shared.js";
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  S, P, MINUS, guarded, withHints, hintLines, lin, seriesText, pow, ratio, makeAS, makeGS, geoSn,
  SUM_FORMULA, sumRhs, sumWork, HALF_HINT, subPart, geoSumFormula, formWhy, formStep, geoSumLines, workOutHints, workOutSteps, geoSumSubPart,
  inSteps, calcPart, tapPart, sigma,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_READ = "sqSigmaRead";
const CON_ARITH = "sqSigmaArith";
const CON_GEO = "sqSigmaGeo";

const LETTERS = ["k", "p", "m"];

/* ============================================================
   the numbers. g = { v, from, to, n, geo, expr, put(k), val(k), s, … }
     put(k) = the formula with k filled in, not worked out: "5(3) − 3"
     val(k) = its value, s = the series that is added (makeAS or makeGS)
   ============================================================ */
/* m·k + c. A falling one is written her way, the plain number first: 7 − 2k */
function arithSigma(from, n, down = false) {
  for (;;) {
    const m = down ? -randInt(2, 7) : randInt(2, 9), c = down ? randInt(3, 30) : pick([-1, 1]) * randInt(1, 12);
    if (Math.abs(c) === Math.abs(m) || (m === 5 && c === -3) || (m === -2 && c === 7)) continue;   // 5k − 3 and 7 − 2m are hers
    const v = pick(LETTERS), val = (k) => m * k + c, s = makeAS(val(from), m);
    if (s.terms.includes(0) || s.a === m || Math.abs(s.Sn(n)) < 20) continue;
    const put = (k) => (down ? `${C(c)} ${MINUS} ${-m}(${k})` : `${m}(${k})${lin(1, c, "")}`);
    return { v, from, to: from + n - 1, n, geo: false, m, c, val, put, s, expr: `(${down ? `${C(c)} ${MINUS} ${-m}${v}` : lin(m, c, v)})` };
  }
}
/* c · b^(k + e), e = −1, 0 or 1. Never b = 2 with 3 in front (her two geometric examples). */
const LENGTHS = { 2: [6, 11], 3: [5, 8], 4: [5, 7], 5: [5, 6] };
function geoSigma(from, e, maxA = 150) {
  for (;;) {
    const b = pick([2, 3, 4, 5]), c = randInt(2, 9) * (from + e < 0 ? b : 1), n = randInt(...LENGTHS[b]);
    const v = pick(LETTERS), val = (k) => Math.round(c * b ** (k + e)), s = makeGS(val(from), ratio(b));
    if ((b === 2 && c === 3) || c === b || s.a === b || s.a > maxA) continue;
    const ex = (k) => (e === 0 ? `${k}` : e < 0 ? `${k} ${MINUS} 1` : `${k} + 1`);
    return { v, from, to: from + n - 1, n, geo: true, b, c, e, val, s, put: (k) => `${C(c)} · ${pow(b, ex(k))}`, expr: `${C(c)} · ${pow(b, ex(v))}` };
  }
}
const SIG = (g) => sigma(g.v, g.from, g.to, g.expr);
/* the bottom number, when it is not 1 */
const START = () => pick([0, 2, 3, 4, 5, 6]);
/* where the number in front of the power is NOT the first term: [bottom number, e] */
const GEO_STARTS = [[0, -1], [0, 1], [2, -1], [2, 0]];
const sumOf = (g) => (g.geo ? geoSn(g.s, g.n) : g.s.Sn(g.n));

/* ============================================================
   the lines and the hints that the problems share
   ============================================================ */
const ds = (g) => (g.geo ? "r" : "d");
const dOf = (g) => (g.geo ? g.b : g.m);
const pair = (g, a, d, letter = ds(g)) => `a = ${C(a)} and ${letter} = ${C(d)}`;
const [NAME1, NAME2, NAME3] = ["first term", "second term", "third term"];

/* step 1: the type */
const LOOK = (g) => `The letter under the Σ is ${g.v}. Look for that ${g.v} in the formula next to the Σ.`;
const TYPE_RULE = (g) => `If the ${g.v} is in the exponent, then the series is geometric. If the ${g.v} is not in the exponent, then the series is arithmetic.`;
const typeText = (g) => `The ${g.v} is ${g.geo ? "" : "not "}in the exponent, so the series is ${g.geo ? "geometric" : "arithmetic"}.`;

/* step 2: the first three terms */
const START_AT = (g) => `Write out the first 3 terms. Start at the number under the Σ.${g.from === 1 ? "" : ` That number is not always 1. In this question it is ${g.from}.`} So put ${g.from} in the place of ${g.v}:`;
const NEXT_TWO = (g) => `Then ${g.v} goes up by 1 every time. So put in ${g.from + 1}, and then ${g.from + 2}:`;
const ORDER = (g) => (g.geo ? "Work out the power before you multiply." : `Multiply before you ${g.m > 0 && g.c > 0 ? "add" : "subtract"}.`);
/* only when the exponent starts at 0 or at −1 */
const smallPower = (g) => {
  const x = g.geo ? g.from + g.e : 9;
  return x === 0 ? [hintLines("The first exponent works out to 0. A power of 0 always gives 1:", `${pow(g.b, 0)} = 1`)]
    : x < 0 ? [hintLines(`The first exponent works out to ${C(-1)}. A power of ${C(-1)} means 1 divided by the base:`, `${pow(g.b, C(-1))} = 1/${g.b}`)] : [];
};
const worked = (g, k) => `${g.put(k)} = ${C(g.val(k))}`;

/* step 3: a, and d or r */
const A_IS = (g) => `a is the first term that you wrote out.${g.from === 1 ? "" : ` It is not always the term for ${g.v} = 1. Read in the sigma notation which value of ${g.v} gives the first term. In this question it is ${g.v} = ${g.from}.`}`;
const D_IS = (g) => (g.geo ? "r is the constant ratio. Divide the second term by the first term:" : "d is the constant difference. Subtract the first term from the second term:");
const dLine = (g) => (g.geo ? `r = ${C(g.s.terms[1])}/${C(g.s.a)}` : `d = ${C(g.s.terms[1])} ${MINUS} ${P(g.s.a)}`);

/* step 4: how many terms */
const WHERE = (g) => `The number under the Σ is the value of ${g.v} that gives the first term. The number above the Σ is the value of ${g.v} that gives the last term.`;
const COUNT_RULE = hintLines("Subtract the bottom number from the top number. Then add 1:", `n = top number ${MINUS} bottom number + 1`);
const nLine = (g) => `n = ${g.to} ${MINUS} ${g.from} + 1`;

/* step 5: the sum, from the filled-in formula to the answer */
function sumHints(g) {
  const { s, n } = g;
  if (g.geo) return [hintLines(formWhy(s.r), geoSumFormula(s.r)), ...workOutHints(s, n, "Substitute a, r and n:")];
  const W = sumWork(g);
  return [
    hintLines("Write down the sum formula:", SUM_FORMULA),
    hintLines("Substitute a, d and n:", `${W.sn} = ${sumRhs(s.a, s.d, n)}`),
    hintLines("Work inside the square bracket first. Start with the small bracket:", W.less),
    hintLines("Now multiply, still inside the square bracket:", ...W.products, W.mult),
    hintLines(`${W.Verb} inside the square bracket:`, W.add),
    HALF_HINT(n),
  ];
}
function sumSteps(g) {
  const { s, n } = g, ans = sumOf(g);
  if (g.geo) return [formStep(s.r), ...workOutSteps(s, n, ans)];
  const W = sumWork(g);
  return [
    { s: SUM_FORMULA, r: "write down the sum formula" },
    { s: `${W.sn} = ${sumRhs(s.a, s.d, n)}`, r: `substitute a, d and n = ${n}` },
    { s: W.less, r: "the small bracket first" },
    { s: W.mult, r: "then multiply" },
    { s: W.add, r: `then ${W.verb} inside the square bracket` },
    { s: `${W.sn} = ${C(ans)}`, r: `work out ${n}/2 · ${P(W.inside)}` },
  ];
}
/* the worked solution of her steps 1 to 3 */
const readSteps = (g) => [
  { s: SIG(g), r: typeText(g) },
  { s: worked(g, g.from), r: `first term: start at the bottom number, ${g.v} = ${g.from}` },
  { s: worked(g, g.from + 1), r: `second term: ${g.v} = ${g.from + 1}` },
  { s: worked(g, g.from + 2), r: `third term: ${g.v} = ${g.from + 2}` },
  { s: `a = ${C(g.s.a)} and ${dLine(g)} = ${C(dOf(g))}`, r: `a = the first term, ${ds(g)} = second term ${g.geo ? "÷" : MINUS} first term` },
];
const countSteps = (g) => [
  { s: nLine(g), r: `top number ${MINUS} bottom number + 1` },
  { s: `n = ${g.n}`, r: `so we add ${g.n} terms` },
];

/* ============================================================
   the steps
   ============================================================ */
/* Wrong ones: a reason that is not true here, or a true fact that says nothing about the type */
const typePart = (g) => {
  const { v } = g, inEx = `because the ${v} is in the exponent`, notEx = `because the ${v} is not in the exponent`;
  return tapPart("What type of series is it, and why?", g.geo ? `geometric, ${inEx}` : `arithmetic, ${notEx}`, g.geo
    ? [`arithmetic, ${notEx}`, `arithmetic, because the ${v} goes up by 1 every time`, `geometric, ${notEx}`]
    : [`geometric, ${inEx}`, `geometric, because the ${v} is multiplied by a number`, `arithmetic, ${inEx}`], [LOOK(g), TYPE_RULE(g)]);
};
/* the first three terms as a line. Wrong ones: starts at 1 (or at 0 when it should be 1),
   the plain number forgotten or with its sign lost; geometric: the exponent one too
   big, the front number multiplied into the base, adding in the place of multiplying */
const termsPart = (g) => {
  const ks = [0, 1, 2], line = (f) => seriesText(ks.map(f)), { from } = g;
  const wrongs = g.geo
    ? [line((i) => g.val(from + i + 1)), line((i) => (g.c * g.b) ** i), line((i) => g.s.a + i * g.b)]
    : [line((i) => g.val((from === 1 ? 0 : 1) + i)), line((i) => g.m * (from + i)), line((i) => g.m * (from + i) - g.c), line((i) => g.val(from + 1 + i))];
  return tapPart("Write out the first 3 terms. Which line is right?", line((i) => g.val(from + i)), wrongs, [
    hintLines(START_AT(g), g.put(from)), hintLines(NEXT_TWO(g), g.put(from + 1), g.put(from + 2)), ORDER(g), ...smallPower(g),
  ]);
};
/* the believable wrong pairs [a, d or r]: the term for k = 1, the number in front of
   the power, the plain number as d, the sign of d lost, the difference as r */
const slips = (g) => {
  const { a, terms } = g.s, d = dOf(g), at1 = g.val(1);
  const all = g.geo ? [[g.c, d], [a, terms[1] - a], [at1, d], [terms[1], d], [d, a]] : [[at1, d], [a, g.c], [a, -d], [g.c, d]];
  return all.filter(([x, y]) => x !== a || y !== d);
};
/* a and d (or r) in one step. whole = the terms are not written out yet */
const pairPartOf = (g, whole = false) => tapPart(`What are a and ${ds(g)}?`, pair(g, g.s.a, dOf(g)), slips(g).map(([a, d]) => pair(g, a, d)), [
  ...(whole ? [hintLines(START_AT(g), g.put(g.from)), hintLines(NEXT_TWO(g), g.put(g.from + 1), g.put(g.from + 2))] : []),
  whole ? [ORDER(g), ...smallPower(g), A_IS(g)].join("<br>") : A_IS(g),
  hintLines(D_IS(g), dLine(g)),
]);
/* n. When the bottom number is 1, n is the top number itself: then the line with the
   numbers in it would give the answer away */
const countPart = (g) => calcPart("How many terms do we add?", "n", g.n, [WHERE(g), COUNT_RULE, ...(g.from === 1 ? [] : [hintLines("Put in the two numbers:", nLine(g))])], { allowNeg: false });
const substitutePart = (g) => (g.geo
  ? geoSumSubPart(g.s, g.n, [hintLines(formWhy(g.s.r), geoSumFormula(g.s.r))])
  : subPart(g.s, g.n));
/* the sum at last. filled = the filled-in line is known from the step before */
const sumPart = (g, filled = true) => {
  const h = sumHints(g), W = g.geo ? geoSumLines(g.s, g.n) : sumWork(g), sn = S(g.n);
  const first = g.geo ? hintLines(formWhy(g.s.r), geoSumFormula(g.s.r), W.sub)
    : hintLines("Write down the sum formula. Then substitute a, d and n:", SUM_FORMULA, `${sn} = ${sumRhs(g.s.a, g.s.d, g.n)}`);
  return calcPart(`${filled ? "Now work it out." : "Use the sum formula."} What is ${sn}?`, sn, sumOf(g), filled ? h.slice(2) : g.geo
    ? [first, h[2], hintLines("Now work out the bracket at the top, and then the bottom:", W.top, W.bottom), h[5]]
    : [first, hintLines("Work inside the square bracket first. Start with the small bracket, and then multiply:", W.less, W.mult), h[4], h[5]]);
};

/* ============================================================
   the problems
   ============================================================ */
/* ---------- 1. how many terms? (3 hints: a plain question) ---------- */
function countTerms() {
  const from = START(), n = randInt(9, 60);
  const g = { ...(pick([true, false]) ? arithSigma(from, 10) : geoSigma(from, pick([-1, 0, 1]), Infinity)), n, to: from + n - 1 };
  const q = calcQ(CON_READ, `How many terms do we add here?<br>${SIG(g)}`, n,
    { dp: 0, allowNeg: false, answerLabel: `n = ${n}: we add ${n} terms.`,
      solution: [
        { s: SIG(g), r: `the top number is ${g.to}, the bottom number is ${from}` },
        ...countSteps(g),
      ] });
  return withHints(q, [
    WHERE(g),
    COUNT_RULE + "<br>Why do we add 1? Count the numbers 3, 4, 5. There are three of them, but if you only subtract, you get 2. The first one got lost, so you add it back.",
    hintLines("Put in the two numbers:", nLine(g)),
  ]);
}

/* ---------- 2. the first term and d ---------- */
const dealRead = () => arithSigma(START(), 10, pick([true, false, false]));
/* the fourth wrong one: the right numbers, but d is called r */
const readWrongs = (g) => { const [x, y] = slips(g); return [pair(g, ...x), pair(g, ...y), pair(g, g.s.a, g.m, "r")]; };
function longRead(g) {
  const right = pair(g, g.s.a, g.m);
  const q = mc(CON_READ, `Read this sigma:<br>${SIG(g)}<br>What is the first term a, and what is d or r?`, right, readWrongs(g),
    { answerLabel: right, solution: [...readSteps(g), { s: right, r: "the two numbers that go into the sum formula" }] });
  return withHints(q, [
    LOOK(g), TYPE_RULE(g),
    hintLines(START_AT(g), worked(g, g.from)),
    hintLines(NEXT_TWO(g), worked(g, g.from + 1), worked(g, g.from + 2)),
    A_IS(g),
    hintLines(D_IS(g), dLine(g)),
  ]);
}
/* the first problem of its kind: every term gets its own step */
const stepsRead = (g) => inSteps(longRead(g), [
  typePart(g),
  calcPart("Now write out the terms. What is the first term?", NAME1, g.val(g.from), [
    `The number under the Σ tells you where to start. That is not always 1. In this question it is ${g.from}.`,
    hintLines(`So put ${g.from} in the place of ${g.v}:`, g.put(g.from)), ORDER(g)]),
  calcPart("What is the second term?", NAME2, g.val(g.from + 1), [
    hintLines(`We used ${g.v} = ${g.from} for our previous term (the first term). So now we use ${g.v} = ${g.from + 1}:`, g.put(g.from + 1)), ORDER(g)]),
  calcPart("What is the third term?", NAME3, g.val(g.from + 2), [
    hintLines(`We used ${g.v} = ${g.from + 1} for our previous term (the second term). So now we use ${g.v} = ${g.from + 2}:`, g.put(g.from + 2)), ORDER(g)]),
  tapPart("What is the first term a, and what is d or r?", pair(g, g.s.a, g.m), readWrongs(g), [
    A_IS(g),
    "In an arithmetic series you add the same number every time. We call that number d.",
    hintLines("To find it, subtract the first term from the second term:", dLine(g))]),
]);

/* ---------- 3 to 7. work out the sum ---------- */
const longSum = (con) => (g) => {
  const ans = sumOf(g);
  const q = calcQ(con, `Work out the sum:<br>${SIG(g)}`, ans,
    { dp: 0, allowNeg: true, answerLabel: `${S(g.n)} = ${C(ans)}`, solution: [...readSteps(g), ...countSteps(g), ...sumSteps(g)] });
  return withHints(q, [
    LOOK(g), TYPE_RULE(g),
    hintLines(START_AT(g), worked(g, g.from)),
    ...smallPower(g),
    hintLines(NEXT_TWO(g), worked(g, g.from + 1), worked(g, g.from + 2)),
    hintLines(A_IS(g), `a = ${C(g.s.a)}`),
    hintLines(D_IS(g), `${dLine(g)} = ${C(dOf(g))}`),
    hintLines(`Now count the terms: top number ${MINUS} bottom number + 1.`, nLine(g), `n = ${g.n}`),
    ...sumHints(g),
  ]);
};
/* 3 and 5: the first sum of its kind, all five of her steps, the last one in two */
const stepsAll = (con) => (g) => inSteps(longSum(con)(g), [typePart(g), termsPart(g), pairPartOf(g), countPart(g), substitutePart(g), sumPart(g)]);
/* 4 and 6: the terms and a and d (or r) are one step now */
const stepsMid = (con) => (g) => inSteps(longSum(con)(g), [typePart(g), pairPartOf(g, true), countPart(g), substitutePart(g), sumPart(g)]);
/* 7: three big steps. The type comes with a and d (or r). Wrong ones: the other type
   with the same numbers, then the slips */
const whatPart = (g) => {
  const name = (geo, a, d) => `${geo ? "geometric" : "arithmetic"}, a = ${C(a)} and ${geo ? "r" : "d"} = ${C(d)}`, d = dOf(g);
  return tapPart(`What type of series is it, and what are a and d or r?`, name(g.geo, g.s.a, d),
    [name(!g.geo, g.s.a, d), ...slips(g).map(([x, y]) => name(g.geo, x, y))], [
      `${LOOK(g)} ${TYPE_RULE(g)}`,
      hintLines(START_AT(g), g.put(g.from)),
      hintLines(NEXT_TWO(g), g.put(g.from + 1), g.put(g.from + 2)),
      [ORDER(g), ...smallPower(g), A_IS(g), D_IS(g), dLine(g)].join("<br>"),
    ]);
};
const stepsMixed = (g) => inSteps(longSum(CON_READ)(g), [whatPart(g), countPart(g), sumPart(g, false)]);

/* [id, concept, deal, long question, step problem] */
const PROBLEMS = [
  ["readAD", CON_READ, dealRead, longRead, stepsRead],
  ["arithOne", CON_ARITH, () => arithSigma(1, randInt(12, 30)), longSum(CON_ARITH), stepsAll(CON_ARITH)],
  ["arithStart", CON_ARITH, () => arithSigma(START(), randInt(12, 40), pick([true, false])), longSum(CON_ARITH), stepsMid(CON_ARITH)],
  ["geoOne", CON_GEO, () => geoSigma(1, -1), longSum(CON_GEO), stepsAll(CON_GEO)],
  ["geoStart", CON_GEO, () => geoSigma(...pick(GEO_STARTS)), longSum(CON_GEO), stepsMid(CON_GEO)],
  ["mixed", CON_READ, () => (pick([true, false]) ? geoSigma(...pick(GEO_STARTS)) : arithSigma(START(), randInt(12, 40), pick([true, false]))), longSum(CON_READ), stepsMixed],
];

export const questSq8 = {
  id: "sq8",
  skills: [
    { id: "countTerms", concept: CON_READ, gen: () => guarded(countTerms) },
    ...PROBLEMS.map(([id, concept, deal, , steps]) => ({ id, concept, gen: () => guarded(() => steps(deal())) })),
  ],
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => long(deal())) })),
};
