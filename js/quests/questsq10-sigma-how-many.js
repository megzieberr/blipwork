/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq10 — Sigma: how many terms
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 10: the sum is given and the top number of the Σ
   is unknown. Built 26 Dec 2026 (round worker, spec R11), in answered steps
   from the start (GR12-STEPS-SPEC.md).

   Megan's method (her Gr12 booklet, pages 43 to 46): the same five steps as
   sq8, but now Sₙ is given and n is unknown.
     1. Type: is the letter in the exponent?
     2. The first 3 terms, starting at the number under the Σ.
     3. a, and d or r.
     4. a, d (or r) and the sum go into the sum formula. Arithmetic: times 2, a
        quadratic equation in n, throw away the value that cannot count terms.
        Geometric: get the power alone, then BAP and a log (as in sq6).
     5. The n that comes out is the NUMBER OF TERMS. When the sum does not start
        at 1, that is not the top number: n = top − bottom + 1 gives the top.

   Letters (foreman, 26 Dec 2026). Her booklet writes n above every Σ, and on
   page 46 that n is not the n of the sum formula. So here:
     · the sum starts at 1: n above the Σ, and the question asks for n;
     · it starts somewhere else: m above the Σ, and the question asks for m. n
       always means the number of terms. Under the Σ is k or p, never m or n.

   One answer only. n and the bottom number are chosen first, the sum follows.
   Arithmetic: the sum and d have the same sign, so only one of the two roots is
   positive (arithOneRoot, the note at the top of sq5). Geometric: r is a positive
   whole number, so the sum grows with every term. verify-seq12.html tries every
   top number.

   The help fades: problem 2 and 4 have seven steps, 3 has five, 5 has six, 6 has
   seven (the log is in it), 7 has four. Problem 1 has 4 hints, so it stays a plain
   question. Never one of her own examples. No answer or sum is longer than 6
   digits. English only. Fresh numbers on every call.
   ============================================================ */
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  MINUS, guarded, withHints, hintLines, tailNum, undo, eqnKeys, SUM_FORMULA, geoSumFormula, formWhy, logLine, inSteps, calcPart,
  HER_ARITH, arithSumFacts, arithOneRoot, arithSumLines, arithStartHints, arithStartSteps, arithRootHints, arithRootSteps,
  arithPutPart, insideTimes2Part, zeroHint, quadPart, valuesPart, keepPart, X_IS_N,
  HER_GEO, geoSumFindLines, geoStartHints, geoStartSteps, geoLogHints, geoLogSteps, geoPutPart, noFractionPart, DIVIDE_A, powerUpPart, logPart, logValuePart,
  arithSigma, geoSigma, sigmaText, sigmaStart, GEO_STARTS, sigmaReadHints, sigmaReadSteps, sigmaTypePart, sigmaPairPart, sigmaWhatPart,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_TOP = "sqSigmaTop";
const CON_ARITH = "sqSigmaTopArith";
const CON_GEO = "sqSigmaTopGeo";

/* ============================================================
   the numbers. g = the g of arithSigma() / geoSigma(), and
     top = the letter above the Σ, V = the sum,
     f = arithSumFacts(), or the geometric series with its n
   ============================================================ */
const LETTERS = ["k", "p"];
const MAX_A = 60;                                  // a geometric series starts with a small number
const isHers = ({ geo, s, b, m, c }) => (geo ? HER_GEO.has(`${s.a}|${b}`) : HER_ARITH.has(`${s.a}|${m}`) || (m === 6 && c === -1) || (m === -3 && c === 22));
const bad = (g) => isHers(g) || (!g.geo && (!arithOneRoot(g.s, g.n) || Math.abs(g.s.Sn(g.n)) < 30));
function deal(make) {
  let g; do g = make(); while (bad(g));
  const f = g.geo ? { ...g.s, n: g.n } : arithSumFacts(g.s, g.n);
  return { ...g, f, V: g.geo ? geoSumFindLines(f).V : f.sum, top: g.from === 1 ? "n" : "m" };
}
const dealArith = (from, down) => deal(() => arithSigma(from(), randInt(9, 24), down(), LETTERS));
const dealGeo = (start) => deal(() => geoSigma(...start(), MAX_A, LETTERS));
const ONE = () => 1, UP = () => false, DOWN = () => true, EITHER = () => pick([true, false]);
const arithAnyStart = () => dealArith(sigmaStart, EITHER);
const geoAnyStart = () => dealGeo(() => pick(GEO_STARTS));

/* ============================================================
   from the number of terms to the top number
   ============================================================ */
const RULE = `n = top number ${MINUS} bottom number + 1`;
/* 12 = m − 3 + 1, then 12 = m − 2 */
const topPut = (g) => `${g.n} = m ${MINUS} ${g.from} + 1`;
const topSmall = (g) => `${g.n} = m${tailNum(1 - g.from)}`;
const topHints = (g, say) => [
  hintLines(say, RULE),
  hintLines(`Put in the numbers. The number of terms is ${g.n}, the bottom number is ${g.from}, and the top number is m:`, topPut(g)),
  hintLines("Add the plain numbers on the right:", topSmall(g)),
  `We want m alone. So ${undo(1 - g.from)}.`,
];
const topSteps = (g) => [
  { s: topPut(g), r: RULE },
  { s: topSmall(g), r: "add the plain numbers" },
  { s: `m = ${g.to}`, r: `${undo(1 - g.from)}: this is the top number` },
];
const NOT_YET = (g) => `n is the number of terms. If a sum starts at 1, then n is also the top number. This sum starts at ${g.from}. So we still have to find the top number, m. Use this rule:`;
const topPart = (g) => calcPart("What is the top number, m?", "m", g.to, topHints(g, NOT_YET(g)), { allowNeg: false });

/* ---------- 1. the number of terms is given (4 hints: a plain question) ---------- */
function topFromCount() {
  const from = sigmaStart(), n = randInt(9, 60);
  let s; do s = EITHER() ? arithSigma(from, 10, EITHER(), LETTERS) : geoSigma(from, pick([-1, 0, 1]), Infinity, LETTERS); while (isHers(s));
  const g = { ...s, n, to: from + n - 1, top: "m" };
  const q = calcQ(CON_TOP, `This sum has ${n} terms. What is m?<br>${sigmaText(g)}`, g.to,
    { dp: 0, allowNeg: false, answerLabel: `m = ${g.to}: the top number is ${g.to}.`,
      solution: [{ s: sigmaText(g), r: `the bottom number is ${from}, and the top number is m` }, ...topSteps(g)] });
  return withHints(q, topHints(g, "n is the number of terms, and the question tells us what it is. The top number is m, and we do not know it yet. Start with this rule:"));
}

/* ============================================================
   the long question: the sum is given, find the top number
   ============================================================ */
const longFind = (con) => (g) => {
  const { f, n, V, top } = g, W = g.geo ? geoSumFindLines(f) : null, isN = top === "n";
  const q = calcQ(con, `Find the value of ${top}:<br><span class="nowrap">${sigmaText(g)} = ${C(V)}</span>`, isN ? n : g.to,
    { dp: 0, allowNeg: false, answerLabel: isN ? `n = ${n}: the sum has ${n} terms.` : `m = ${g.to}: the sum has ${n} terms, and the top number is ${g.to}.`,
      solution: [
        ...sigmaReadSteps(g),
        ...(g.geo ? [...geoStartSteps(f, W).slice(1), ...geoLogSteps(f, W)] : [...arithStartSteps(f).filter((_, i) => i !== 1), ...arithRootSteps(f)]),
        ...(isN ? [] : topSteps(g)),
      ] });
  return withHints(q, [
    ...sigmaReadHints(g),
    ...(g.geo ? [KNOW_GEO(g), ...geoStartHints(f, W).slice(1), ...geoLogHints(f, W)]
      : [hintLines(KNOW_ARITH(g), SUM_FORMULA), ...arithStartHints(f).slice(2), ...arithRootHints(f)]),
    ...(isN ? [] : topHints(g, NOT_YET(g))),
  ]);
};

/* ============================================================
   the steps
   ============================================================ */
/* why there is an n in the sum formula */
const WHAT_IS_N = (g) => (g.from === 1 ? "This sum starts at 1. So the top number, n, is also the number of terms. We know the sum."
  : "We know the sum, but we do not know how many terms we add. That number is n.");
const KNOW_ARITH = (g) => `${WHAT_IS_N(g)} So we use the sum formula and look for n:`;
const KNOW_GEO = (g) => `${WHAT_IS_N(g)} We will use the sum formula to look for n.`;
const putPart = (g) => (g.geo ? geoPutPart(g.f, [KNOW_GEO(g), hintLines(formWhy(g.f.r), geoSumFormula(g.f.r))]) : arithPutPart(g.f, "ad", KNOW_ARITH(g)));

const COUNT = "How many terms are there? What is n?";
const ask = (g) => (g.from === 1 ? "What is n?" : COUNT);
/* the quadratic equation is known. The ± key is on: without it the keypad would tell
   which of the two values to keep */
const solvePart = (g) => calcPart(`Solve the quadratic equation on your calculator. ${ask(g)}`, "n", g.n, [
  hintLines("Go one key at a time:", ...eqnKeys(g.f.A, g.f.M, g.f.K)),
  X_IS_N,
  "n counts the terms that we add. You cannot add a negative number of terms.",
  "So n must be a positive whole number. Throw the other value away.",
]);
const pwOf = (g) => geoSumFindLines(g.f).pw;
const logForm = (g) => logPart(g.f.r, pwOf(g), { ex: "n" });
const logN = (g) => ({ ...logValuePart(g.f.r, pwOf(g), g.n, "n"), ask: `Now use your calculator. ${ask(g)}` });
/* problem 7: the whole way from the filled-in formula to n */
function bigNPart(g) {
  const { f } = g;
  if (g.geo) {
    const W = geoSumFindLines(f);
    return calcPart(COUNT, "n", g.n, [
      ...(W.bot ? [hintLines(`Work out the bottom first. Then multiply both sides by ${W.B}:`, W.bot, W.noFrac)] : [geoStartHints(f, W)[4]]),
      hintLines(`${DIVIDE_A(f)}:`, W.alone),
      hintLines(`We want the power alone. There is still a ${MINUS} 1 next to it. So add 1 to both sides:`, W.power),
      hintLines("n is stuck in the exponent. A log gets it out. Work it out on your calculator:", logLine(f.r, W.pw, "n")),
    ], { allowNeg: false });
  }
  const W = arithSumLines(f);
  return calcPart(COUNT, "n", g.n, [
    hintLines("Simplify inside the square bracket:", W.tidy, "Then multiply both sides by 2, to get rid of the fraction:", W.times2),
    hintLines("Multiply the n into the bracket. n times n gives n²:", W.multIn),
    hintLines(zeroHint(f, true), ...(f.g > 1 ? [`Now divide every term by ${f.g}:`, W.small] : [])),
    "Solve the quadratic equation on your calculator (MODE, then 5, then 3). You get two values of n. n counts the terms, so it must be a positive whole number. Throw the other value away.",
  ]);
}

/* 2. the first of its kind: every line gets its own step */
const stepsArithUp = (g) => inSteps(longFind(CON_ARITH)(g), [
  sigmaTypePart(g), sigmaPairPart(g, true), putPart(g), insideTimes2Part(g.f), quadPart(g.f, "bracket"), valuesPart(g.f), keepPart(g.f),
]);
/* 3 and 5: the type comes with a and d. When the sum does not start at 1, m is one step more */
const stepsArith = (g) => inSteps(longFind(CON_ARITH)(g), [
  sigmaWhatPart(g), putPart(g), insideTimes2Part(g.f), quadPart(g.f, "bracket"), solvePart(g), ...(g.top === "m" ? [topPart(g)] : []),
]);
/* 4. the first geometric one: every line gets its own step */
const stepsGeoUp = (g) => inSteps(longFind(CON_GEO)(g), [
  sigmaTypePart(g), sigmaPairPart(g, true), putPart(g), noFractionPart(g.f), powerUpPart(g.f), logForm(g), logN(g),
]);
/* 6. geometric, does not start at 1 */
const stepsGeoStart = (g) => inSteps(longFind(CON_GEO)(g), [
  sigmaWhatPart(g), putPart(g), noFractionPart(g.f), powerUpPart(g.f), logForm(g), logN(g), topPart(g),
]);
/* 7. four big steps */
const stepsMixed = (g) => inSteps(longFind(CON_TOP)(g), [sigmaWhatPart(g), putPart(g), bigNPart(g), topPart(g)]);

/* [id, concept, deal, step problem]. longFind() is the long question of all six */
const PROBLEMS = [
  ["arithUp", CON_ARITH, () => dealArith(ONE, UP), stepsArithUp],
  ["arithDown", CON_ARITH, () => dealArith(ONE, DOWN), stepsArith],
  ["geoUp", CON_GEO, () => dealGeo(() => [1, -1]), stepsGeoUp],
  ["arithStart", CON_ARITH, arithAnyStart, stepsArith],
  ["geoStart", CON_GEO, geoAnyStart, stepsGeoStart],
  ["mixed", CON_TOP, () => (EITHER() ? geoAnyStart() : arithAnyStart()), stepsMixed],
];

export const questSq10 = {
  id: "sq10",
  skills: [
    { id: "topFromCount", concept: CON_TOP, gen: () => guarded(topFromCount) },
    ...PROBLEMS.map(([id, concept, dealer, steps]) => ({ id, concept, gen: () => guarded(() => steps(dealer())) })),
  ],
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, dealer]) => ({ id, concept, gen: () => guarded(() => longFind(concept)(dealer())) })),
};
