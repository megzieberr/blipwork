/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq6 — Geometric: sums
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 6: n known; last term given; find n from
   the sum. Built 23 Dec 2026 (round worker, spec R11). The shape and the
   wording follow sq5, which the play-tester had no notes on.

   Megan's method (her Gr12 booklet, pages 21 and 28 to 31, and her own
   worked copies of those pages):
     (a) n known: a and r, then "r = whole number" or "r = fraction", and
         that chooses the form:
           whole number:  Sₙ = a(rⁿ − 1)/(r − 1)
           fraction:      Sₙ = a(1 − rⁿ)/(1 − r)
     (b) last term given: a and r, the Tₙ formula, the last term in the
         place of Tₙ, divide by a, BAP and a log give n, then Sₙ.
     (c) sum given: the sum in the place of Sₙ, work out the bottom, get rid
         of it, divide by a, take the 1 over, BAP and a log. The exponent is
         n here, not n − 1.

   A question that looks for n only gets r > 0 and r ≠ 1 (no log with a
   negative base). Then every term is positive, so the sum grows with every
   term and only one n can give it. n is CHOSEN first, the sum follows. A
   negative r comes up in (a) only.

   One small step per hint, no hint holds the answer (guarded()).
   Seven questions. English only. Fresh numbers on every call.

   24 Dec 2026 (GR12-STEPS-SPEC.md): all seven have more than 4 hints, so all
   seven are STEP problems. Each has a dealer (the numbers), longX() (the old
   one-answer question, kept for the exam quizzes) and stepsX(). The first
   problem of a kind asks for every line, a later one joins two easy lines.
   Choosing the form (whole r or fraction r), with the reason, is a step of its own.
   ============================================================ */
import { mc } from "./_shared.js";
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  S, MINUS, N1, GEO_FORMULA, guarded, withHints, hintLines, seriesText,
  pow, logOf, ratio, rText, rBase, rPow, ratioPow, makeGS, geoChain, expLine, expLineBAP, logLine, LOG_RULE, bapLines,
  frac, rFirst, geoSumRhs, geoMixedRhs, geoSumFormula, geoSn, formWhy, geoSumLines, logKeys,
  inSteps, calcPart, tapPart, formulaWhyPart, S_OR_T, sumCountPart, geoRPart, geoPowerPart, powerAlonePart, geoEqPart, logPart, logValuePart,
  geoSumAPart, sumARPart, geoSumWhyPart, geoSubLines, geoSumSubPart, TWICE_R, CHECK_POW,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_N = "sqGeoSumN";
const CON_LAST = "sqGeoSumLast";
const CON_FIND = "sqGeoSumFindN";

/* the series in her booklet and her 2027 question list, as "a|r": never dealt */
const HERS = new Set(["2|3", "2|2", "4|2", "5|2", "6|2", "1|3", "81|1/3", "20|4/5"]);
const isHers = (a, r) => HERS.has(`${a}|${rText(r)}`);

/* a series with a whole r, and how many terms */
function wholeGS(table) {
  for (;;) {
    const [k, lo, hi] = pick(table), r = ratio(k), a = randInt(2, 9), n = randInt(lo, hi);
    if (a === k || isHers(a, r)) continue;          // a = r would hide which number is which
    return { ...makeGS(a, r), n };
  }
}
/* 0 < r < 1: a = m·qⁿ⁻¹, so the first n terms are all whole numbers */
function fracGS(table) {
  for (;;) {
    const [p, q, lo, hi] = pick(table), r = ratio(p, q), n = randInt(lo, hi), m = randInt(2, 7);
    const a = m * q ** (n - 1);
    if (m === n - 1 || m === n || isHers(a, r)) continue;
    return { ...makeGS(a, r), n };
  }
}
const WHOLE = [[2, 6, 11], [3, 5, 8], [4, 5, 7], [5, 5, 6]];
const FRACS = [[1, 2, 6, 9], [1, 2, 6, 9], [1, 3, 5, 7], [1, 3, 5, 7], [1, 4, 5, 5], [2, 3, 5, 7]];
const NEG = [[-2, 6, 11], [-3, 5, 8], [-4, 5, 7]];

const arHint = (s, say = "Find a and r:") => { const ch = geoChain(s); return hintLines(say, `${ch.aLine} (the first term)`, ch.rLine); };
const arStep = (s) => { const ch = geoChain(s); return { s: `${ch.aLine} and ${ch.rLine}`, r: "a = the first term, r = T₂ ÷ T₁" }; };
const formStep = (r) => ({ s: geoSumFormula(r), r: rFirst(r) ? `r = ${rText(r)} is a whole number, so r comes first` : `r = ${rText(r)} is a fraction, so the 1 comes first` });
const AR_SAY = "Sₙ means the sum of the first n terms. This is a geometric series, so find a and r first:";

/* ============================================================
   (a) n is known
   ============================================================ */

/* ---------- 1. which line has the right values in it? ---------- */
const dealSub = () => pick([() => wholeGS([[2, 8, 15], [3, 8, 15], [4, 8, 15], [5, 8, 15]]), () => wholeGS([[-2, 8, 15], [-3, 8, 15]]), () => {
  const q = pick([2, 3]), r = ratio(1, q); let a; do a = randInt(2, 9) * q ** 2; while (isHers(a, r));
  return { ...makeGS(a, r), n: randInt(8, 15) };
}])();
function longSub(s) {
  const { r, n } = s, L = geoSubLines(s, n);
  const q = mc(CON_N,
    `We want the sum of the first ${n} terms of the geometric series:<br><b>${seriesText(s.terms)}</b><br>Which line puts the right values into the sum formula?`,
    L.right, [L.less, L.swapped, L.merged],
    { answerLabel: L.right,
      solution: [
        arStep(s),
        formStep(r),
        { s: `n = ${n}`, r: `we add the first ${n} terms` },
        { s: L.right, r: "substitute a, r and n" },
      ] });
  return withHints(q, [
    arHint(s, AR_SAY),
    hintLines(formWhy(r), geoSumFormula(r)),
    hintLines(`We add the first ${n} terms. So the number of terms is:`, `n = ${n}`),
    TWICE_R,
    CHECK_POW,
  ]);
}
const formulaHint = (r) => hintLines("Write down the sum formula:", geoSumFormula(r));
/* the first problem of its kind: every line gets its own step */
const stepsSub = (s) => inSteps(longSub(s), [
  geoSumAPart(s), geoRPart(s), geoSumWhyPart(s.r, "exponent"), sumCountPart(s.n), geoSumSubPart(s, s.n, [formulaHint(s.r)]),
]);

/* the hints and the steps from "substitute" to the last fraction */
function workOutHints(s, n, subSay) {
  const W = geoSumLines(s, n), neg = s.r.p < 0;
  return [
    hintLines(subSay, W.sub),
    hintLines(neg ? `Work out the power first. ${n} is an ${n % 2 ? "odd number, so the power stays negative" : "even number, so the power becomes positive"}:` : "Work out the power first:", W.pw, W.power),
    hintLines("Now work out the bracket at the top:", W.top),
    hintLines("Then work out the bottom:", W.bottom),
    "Now work out the fraction: the top divided by the bottom. You can type it into your calculator just like that, with the fraction key.",
  ];
}
function workOutSteps(s, n, ans) {
  const W = geoSumLines(s, n);
  return [
    { s: W.sub, r: `substitute a, r and n = ${n}` },
    { s: W.power, r: `the power first: ${W.pw}` },
    { s: W.top, r: "then the bracket at the top" },
    { s: W.bottom, r: "then the bottom" },
    { s: `${S(n)} = ${C(ans)}`, r: "the top divided by the bottom" },
  ];
}

/* ---------- 2. the sum of the first n terms ---------- */
const dealSum = () => pick([
  () => wholeGS(WHOLE),
  () => wholeGS(NEG),
  // r = 1/2: the last one or two terms may be a half or a quarter, the sum stays exact
  () => { const n = randInt(6, 9), r = ratio(1, 2); return { ...makeGS(randInt(2, 7) * 2 ** (n - 1 - randInt(0, 2)), r), n }; },
  () => fracGS([[1, 3, 5, 7]]),
])();
function longSum(s) {
  const { n, r } = s, ans = geoSn(s, n);
  const q = calcQ(CON_N,
    `Find the sum of the first ${n} terms of the geometric series:<br><b>${seriesText(s.terms)}</b>${rFirst(r) ? "" : "<br>Give the exact answer. Type a fraction as a decimal."}`,
    ans,
    { dp: rFirst(r) ? 0 : 2, allowNeg: true, answerLabel: `${S(n)} = ${C(ans)}`,
      solution: [arStep(s), formStep(r), ...workOutSteps(s, n, ans)] });
  return withHints(q, [
    arHint(s, AR_SAY),
    hintLines(formWhy(r), geoSumFormula(r)),
    ...workOutHints(s, n, `We add the first ${n} terms, so n = ${n}. Substitute a, r and n:`),
  ]);
}
/* Sₙ at last. from: "power" = the power is known; "line" = work it out here too */
const sumValuePart = (s, n, from = "power") => {
  const [, power, ...rest] = workOutHints(s, n, "");
  return calcPart(`What is ${S(n)}?`, S(n), geoSn(s, n), [
    from === "power" ? hintLines("Put the value of the power into your line:", geoSumLines(s, n).power) : power, ...rest]);
};
/* a, r and n are known work now: one step */
const stepsSum = (s) => inSteps(longSum(s), [
  sumARPart(s, s.n), geoSumWhyPart(s.r, "mixed"), geoSumSubPart(s, s.n, [formulaHint(s.r)]), geoPowerPart(s.r, s.n), sumValuePart(s, s.n),
]);

/* ============================================================
   (b) the last term is given: find n first
   ============================================================ */
function randLast() {
  for (;;) {
    const s = pick([true, false]) ? wholeGS(WHOLE) : fracGS(FRACS);
    const last = s.Tn(s.n);
    if (last !== s.n) return { ...s, last };
  }
}
const BAP_SAY = "Label the parts with BAP. B = Base, A = Answer, P = Power:";
const askLog = (b, ans) => `n is stuck in the exponent. A log gets it out. A log asks: which power of ${rText(b)} gives ${rText(ans)}?`;
const keysHint = (b, ans) => hintLines(`Work out the log on your calculator.${b.q === 1 ? "" : " Type each fraction with the fraction key."} Go one key at a time:`, ...logKeys(b, ans));

/* the lines of "last term → n − 1" */
function lastLines(s) {
  const ch = geoChain(s), ans = ratioPow(s.r, s.n - 1);
  return { ch, ans, isFrac: s.r.q !== 1, set: `${C(s.last)} = ${ch.rhs}`, raw: `${C(s.last)}/${C(s.a)} = ${rPow(s.r, N1)}`, alone: expLine(s.r, ans) };
}
/* the hints up to the calculator keys */
function nHints(s, why) {
  const L = lastLines(s), V = C(s.last), br = rBase(s.r) !== rText(s.r);
  return [
    why,
    hintLines("Write down the formula for a term:", GEO_FORMULA),
    arHint(s),
    hintLines(`Substitute a and r. ${br ? "Put r in a bracket. " : ""}Do not multiply a and r with each other, because the power belongs only to r:`, L.ch.subst),
    hintLines(`The last term is ${V}. We want to find out what value of n will give us an answer (left hand side) of ${V}. So we set our equation equal to ${V} and keep n unknown:`, L.set),
    hintLines(`We want the power alone. So divide both sides by ${C(s.a)}:`, L.isFrac ? L.raw : L.alone),
    ...(L.isFrac ? [hintLines("Simplify the fraction on the left:", L.alone)] : []),
    askLog(s.r, L.ans),
    hintLines(BAP_SAY, ...bapLines(s.r, L.ans, N1)),
    hintLines("Write it as a log. Put each part in the place of its letter:", LOG_RULE, logLine(s.r, L.ans)),
    keysHint(s.r, L.ans),
  ];
}
function nSteps(s) {
  const L = lastLines(s), A = C(s.a);
  return [
    { s: GEO_FORMULA, r: "we need n first, so start with the formula for a term" },
    arStep(s),
    { s: L.ch.subst, r: "substitute a and r (do not multiply them with each other)" },
    { s: L.set, r: `the last term is ${C(s.last)}` },
    ...(L.isFrac ? [{ s: L.raw, r: `divide both sides by ${A}` }] : []),
    { s: expLineBAP(s.r, L.ans), r: `${L.isFrac ? "simplify the fraction" : `divide both sides by ${A}`}, then label B (Base), A (Answer), P (Power)` },
    { s: logLine(s.r, L.ans), r: "write it as a log" },
    { s: `${s.n - 1} = ${N1}`, r: "work out the log on your calculator (the log□ key)" },
    { s: `n = ${s.n}`, r: `add 1 to both sides: there are ${s.n} terms` },
  ];
}

/* ---------- 3. how many terms? ---------- */
function longCount(s) {
  const q = calcQ(CON_LAST,
    `Here is a geometric series:<br><b>${seriesText(s.terms, s.last)}</b><br>How many terms does it have? Give the value of n.`,
    s.n,
    { dp: 0, allowNeg: false, answerLabel: `n = ${s.n}: the series has ${s.n} terms.`, solution: nSteps(s) });
  return withHints(q, [
    ...nHints(s, `${C(s.last)} is the last term. It is not the number of terms. The number of terms is n, and we have to find it.`),
    ADD_ONE,
  ]);
}
const ADD_ONE = `Your calculator now shows the value of ${N1}, not of n. So add 1 to both sides to find n.`;
/* why Tₙ: the last term is a term, not the number of terms and not the sum. Fourth:
   the formula of an arithmetic sequence */
const whyTermPart = (s) => {
  const L = C(s.last);
  return formulaWhyPart("We want n. Which formula do we use, and why?", [GEO_FORMULA, `${L} is the last term`], [
    [GEO_FORMULA, `${L} is the number of terms`],
    [geoSumFormula(s.r), `${L} is the sum of the terms`],
    [`Tₙ = a + (${N1})d`, `${L} is the last term`],
  ], [
    `Look at where ${L} is in the series. What does it tell you?`,
    S_OR_T,
    "This is a geometric series. You multiply by r every time, and you do not add d.",
  ]);
};
const stepsCount = (s) => {
  const ans = ratioPow(s.r, s.n - 1);
  return inSteps(longCount(s), [
    whyTermPart(s), sumARPart(s), geoEqPart(s, s.last, `The last term is ${C(s.last)}. `), powerAlonePart(s.last, s.a, s.r, ans), logPart(s.r, ans),
    calcPart("Now use your calculator. What is n?", "n", s.n, [
      `The log is equal to ${N1}. So the calculator's answer is the value of ${N1}.`, keysHint(s.r, ans), ADD_ONE,
    ], { allowNeg: false }),
  ]);
};

/* ---------- 4. the sum when the last term is given ---------- */
function longLast(s) {
  const { n, r } = s, sum = geoSn(s, n);
  const q = calcQ(CON_LAST,
    `Find the sum of the geometric series:<br><b>${seriesText(s.terms, s.last)}</b>`,
    sum,
    { dp: 0, allowNeg: true, answerLabel: `${S(n)} = ${C(sum)}`,
      solution: [...nSteps(s), { ...formStep(r), r: `now the sum: ${formStep(r).r}` }, ...workOutSteps(s, n, sum)] });
  return withHints(q, [
    ...nHints(s, "To find a sum, we need to know how many terms we add. The question does not tell us. So we find n first, and then the sum."),
    hintLines(`Your calculator now shows the value of ${N1}, not of n. So add 1 to both sides. Now you know how many terms there are:`, `${n - 1} = ${N1}`, `n = ${n}`),
    hintLines(`Now we can find the sum. ${formWhy(r)}`, geoSumFormula(r)),
    ...workOutHints(s, n, `Substitute a, r and n = ${n}:`),
  ]);
}
/* what is missing: asked, never told */
const missingPart = () => tapPart("We want to find the sum. What is still missing?",
  "n, because the question does not say how many terms there are", [
    "a, because the question does not show the first term",
    "r, because we cannot work it out from the terms",
  ], [
    "For the sum formula we need three letters: a, r and n.",
    "Now look at the series. Which of these letters can you read off or work out, and which one can you not?",
  ]);
/* the last term put into the formula, and a divided away. Wrong lines: the exponent n,
   a subtracted, a ÷ the last term */
const lastPowerPart = (s) => {
  const { ch, ans, set } = lastLines(s), V = C(s.last), A = C(s.a), line = (left, ex = N1) => `${left} = ${rPow(s.r, ex)}`;
  return tapPart("Put the last term into the formula for a term, and get the power alone. Which line is right?", line(rText(ans)),
    [line(rText(ans), "n"), line(C(s.last - s.a)), line(rText(ratio(ans.q, ans.p)))], [
      hintLines("Write down the formula for a term. Then substitute a and r:", GEO_FORMULA, ch.subst),
      hintLines(`The last term is ${V}. We want to find out what value of n will give us an answer (left hand side) of ${V}. So we set our equation equal to ${V} and keep n unknown:`, set),
      `${A} is multiplied with the power. We want the power alone. So divide both sides by ${A}.`,
      hintLines("On the left you get a fraction. Simplify it:", `${V}/${A}`),
    ]);
};
/* the log and n are known work now: one step */
const stepsLast = (s) => {
  const { n, r } = s, ans = ratioPow(r, n - 1);
  return inSteps(longLast(s), [
    missingPart(), sumARPart(s, null, "So we find n first, and then the sum. "), lastPowerPart(s),
    calcPart("Now use a log. What is n?", "n", n, [
      hintLines("n is stuck in the exponent. A log gets it out. Label the parts with BAP. B = Base, A = Answer, P = Power:", ...bapLines(r, ans)),
      hintLines("Write it as a log. Put each part in the place of its letter:", LOG_RULE, logLine(r, ans)),
      keysHint(r, ans), ADD_ONE,
    ], { allowNeg: false }),
    geoSumSubPart(s, n, [hintLines(`Now we can find the sum. ${formWhy(r)}`, geoSumFormula(r))], ["mixed", "less", "swapped"], "Now the sum. Which line puts the right values into the sum formula?"),
    sumValuePart(s, n, "line"),
  ]);
};

/* ============================================================
   (c) the sum is given: find n
   ============================================================ */
function sumLines(s) {
  const { a, r, n } = s, A = C(a), V = geoSn(s, n), whole = rFirst(r);
  const bottom = whole ? ratio(r.p - 1) : ratio(r.q - r.p, r.q);
  const left = ratio(V * bottom.p, bottom.q);                 // V times the bottom
  const pw = ratioPow(r, n);                                  // rⁿ
  const Y = whole ? ratio(pw.p - 1) : ratio(pw.q - pw.p, pw.q);  // what is left after "divide by a"
  const rn = rPow(r, "n"), bracket = whole ? `${rn} ${MINUS} 1` : `1 ${MINUS} ${rn}`;
  const B = rText(bottom);
  return {
    V, whole, bottom, left, bracket, Y, pw, B,
    sub: `Sₙ = ${geoSumRhs(r, A, rBase(r), rText(r), "n")}`,
    put: `${C(V)} = ${geoSumRhs(r, A, rBase(r), rText(r), "n")}`,
    bot: bottom.p === 1 && bottom.q === 1 ? null : `${C(V)} = ${frac(`${A}(${bracket})`, B)}`,
    times: `${C(V)} · ${B} = ${rText(left)}`,
    noFrac: `${rText(left)} = ${A}(${bracket})`,
    div: `${rText(left)} ÷ ${A} = ${rText(Y)}`,
    alone: `${rText(Y)} = ${bracket}`,
    over: `${rn} + ${rText(Y)} = 1`,
    minus: `${rn} = 1 ${MINUS} ${rText(Y)}`,
    power: whole ? expLine(r, pw, "n") : `${rn} = ${rText(pw)}`,
  };
}
/* the hints from the formula to "Y = rⁿ − 1" (or 1 − rⁿ).
   Hint 1 shows where r comes from: r = T₂/T₁ = 16/8 = 2 (play-test, 23 Dec) */
function startHints(s, W) {
  const V = C(W.V), A = C(s.a), ch = geoChain(s);
  return [
    hintLines("We know the sum, but we do not know how many terms we add. That number is n. We will use the sum formula to look for n. So find a and r first. For r, divide the second term by the first term:",
      `${ch.aLine} (the first term)`, ch.rLine.replace("r = ", "r = T₂/T₁ = ")),
    hintLines(formWhy(s.r), geoSumFormula(s.r)),
    hintLines("Substitute a and r:", W.sub),
    hintLines(`We want to find out what value of n will give us a sum (left hand side) of ${V}. So we put ${V} in the place of Sₙ and keep n unknown:`, W.put),
    ...(W.bot
      ? [hintLines("Work out the bottom first:", W.bot),
        hintLines(`We want to get rid of the fraction. The right side is divided by ${W.B}, so multiply both sides by ${W.B}:`, W.times, W.noFrac)]
      : [hintLines(`Work out the bottom first. ${rText(s.r)} ${MINUS} 1 = 1, and if you divide by 1, nothing changes. So the fraction is gone:`, W.noFrac)]),
    hintLines(`The bracket is multiplied by ${A}. So divide both sides by ${A}:`, W.div, W.alone),
  ];
}
function startSteps(s, W) {
  return [
    arStep(s),
    formStep(s.r),
    { s: W.put, r: `substitute a and r, and the sum is ${C(W.V)}` },
    ...(W.bot ? [{ s: W.bot, r: "work out the bottom" }, { s: W.noFrac, r: `multiply both sides by ${W.B}` }]
      : [{ s: W.noFrac, r: `the bottom is ${rText(s.r)} ${MINUS} 1 = 1, so the fraction is gone` }]),
    { s: W.alone, r: `divide both sides by ${C(s.a)}` },
  ];
}

/* ---------- the steps from the sum to the power ---------- */
/* the sum in the place of Sₙ. Wrong lines: the sum in the place of n, the exponent of
   Tₙ, the two forms mixed up. whole = from the start: a, r and the form too */
const putPart = (s, whole = false) => {
  const { r } = s, A = C(s.a), W = sumLines(s), V = C(W.V), start = startHints(s, W), args = [r, A, rBase(r), rText(r)];
  return tapPart("Put what we know into the sum formula. Which line is right?", W.put, [
    `Sₙ = ${geoSumRhs(...args, V)}`, `${V} = ${geoSumRhs(...args, N1)}`, `${V} = ${geoMixedRhs(...args, "n")}`,
  ], [
    ...(whole ? start.slice(0, 2) : [formulaHint(r)]),
    start[2],
    `We want to find out what value of n will give us a sum (left hand side) of ${V}. So we put ${V} in the place of Sₙ and keep n unknown.`,
  ]);
};
/* the bottom worked out and multiplied over. Wrong lines: the left side not multiplied,
   divided in the place of multiplied, a multiplied into the first piece only, r in the
   place of the bottom, a and r multiplied together. Only those with another left side than the right one. */
const noFractionPart = (s) => {
  const { r } = s, A = C(s.a), W = sumLines(s), { bottom: b, left, V } = W, rn = rPow(r, "n");
  const line = (l) => `${rText(l)} = ${A}(${W.bracket})`, same = (x, y) => x.p === y.p && x.q === y.q;
  const lefts = [ratio(V), ratio(V * b.q, b.p), ratio(V * r.p, r.q)].filter((l) => !same(l, left));
  const half = `${rText(left)} = ${W.whole ? `${A} · ${rn} ${MINUS} 1` : `${A} ${MINUS} ${rn}`}`;
  const merged = `${rText(left)} = ${pow(C(s.a * r.p), "n")} ${MINUS} 1`;     // r = 2: the bottom is 1, so fewer lines are left
  const [first, ...rest] = [...lefts.map(line), ...(W.bot ? [] : [merged])];
  return tapPart("Get rid of the fraction. Which line is right?", W.noFrac, [first, half, ...rest], W.bot ? [
    hintLines("Work out the bottom first:", W.bot),
    `We want to get rid of the fraction. The right side is divided by ${W.B}, so multiply both sides by ${W.B}.`,
    hintLines("On the right the bottom cancels. On the left, work out:", `${C(V)} · ${W.B}`),
  ] : [
    hintLines("Work out the bottom first:", `${rText(r)} ${MINUS} 1 = 1`),
    "If you divide by 1, nothing changes. So you can leave the bottom out.",
  ]);
};
const DIVIDE_A = (s) => `The bracket is multiplied by ${C(s.a)}. So divide both sides by ${C(s.a)}`;
/* whole r: a divided away and the 1 taken over. Wrong lines: the 1 forgotten, the 1
   subtracted, a not divided away */
const powerUpPart = (s) => {
  const W = sumLines(s), Y = W.Y.p, line = (v) => `${C(v)} = ${rPow(s.r, "n")}`;
  return tapPart("Get the power alone. Which line is right?", W.power, [line(Y), line(Y - 1), line(W.left.p + 1)], [
    hintLines(`${DIVIDE_A(s)}:`, W.alone),
    `We want the power alone. There is still a ${MINUS} 1 next to it. So add 1 to both sides.`,
  ]);
};
/* fraction r: first only a. Wrong lines: a subtracted, a ÷ the left side, a dropped */
const bracketAlonePart = (s) => {
  const W = sumLines(s), { left, Y } = W, line = (l) => `${rText(l)} = ${W.bracket}`;
  return tapPart("Get the bracket alone. Which line is right?", W.alone,
    [line(ratio(left.p - s.a * left.q, left.q)), line(ratio(Y.q, Y.p)), line(left)], [
      `${DIVIDE_A(s)}.`,
      hintLines("On the left, work out:", `${rText(left)} ÷ ${C(s.a)}`),
    ]);
};
/* …and then the power, which has a minus in front of it. Here the signs flip, so it is
   a step of its own. Wrong lines: the minus lost, the 1 forgotten, added for subtracted */
const powerDownPart = (s) => {
  const W = sumLines(s), { p, q } = W.Y, line = (x) => `${rPow(s.r, "n")} = ${rText(x)}`;
  return tapPart("Get the power alone, without the minus in front of it. Which line is right?", W.power,
    [line(ratio(p - q, q)), line(W.Y), line(ratio(p + q, q))], [
      hintLines("Take the power over to the left side of the =. Its sign changes:", W.over),
      hintLines(`Now subtract ${rText(W.Y)} from both sides:`, W.minus),
      "Work out the right side. You can type it into your calculator with the fraction key.",
    ]);
};

/* ---------- 5. which log form gives n? ---------- */
const wrongForms = (s, W) => [
  logOf(rText(s.r), rText(W.Y), " = n"),     // the 1 was not taken over
  logOf(rText(s.r), rText(W.pw), ` = ${N1}`),   // the exponent of Tₙ, not of Sₙ
  logOf(rText(W.pw), rText(s.r), " = n"),    // base and answer swapped
];
function longLog(s) {
  const { r } = s, W = sumLines(s), right = logLine(r, W.pw, "n");
  const q = mc(CON_FIND,
    `The first n terms of <b>${seriesText(s.terms)}</b> add up to <b>${C(W.V)}</b>.<br>Which log form do we use to find n?`,
    right, wrongForms(s, W),
    { answerLabel: right,
      solution: [
        ...startSteps(s, W),
        { s: expLineBAP(r, W.pw, "n"), r: "add 1 to both sides, then label B (Base), A (Answer), P (Power)" },
        { s: right, r: "write it as a log: the exponent in the sum formula is n" },
      ] });
  return withHints(q, [
    ...startHints(s, W),
    `The power must be alone before you use a log. There is still a ${MINUS} 1 next to it. So add 1 to both sides.`,
    hintLines("n is stuck in the exponent. A log gets it out. Think of BAP. B = Base, A = Answer, P = Power:", `${pow("Base", "Power")} = Answer`),
    hintLines("The log form is:", LOG_RULE),
    "Put each part in the place of its letter. For P, look at the exponent in your own equation, and write down exactly what you see there.",
  ]);
}
/* the first problem of its kind: every line gets its own step */
const stepsLog = (s) => {
  const W = sumLines(s);
  return inSteps(longLog(s), [
    sumARPart(s), geoSumWhyPart(s.r, "exponent", W.V), putPart(s), noFractionPart(s), powerUpPart(s), logPart(s.r, W.pw, { ex: "n", wrongs: wrongForms(s, W) }),
  ]);
};

/* ---------- 6 + 7. how many terms add up to the sum? ---------- */
function longFind(s) {
  const { n, r } = s, W = sumLines(s), V = C(W.V), down = !W.whole;
  const q = calcQ(CON_FIND,
    `How many terms of the geometric series <b>${seriesText(s.terms)}</b> add up to <b>${V}</b>?<br>Give the value of n.`,
    n,
    { dp: 0, allowNeg: false, answerLabel: `n = ${n}: the first ${n} terms add up to ${V}.`,
      solution: [
        ...startSteps(s, W),
        ...(down ? [{ s: W.over, r: "take the power over to the left side: its sign changes" }, { s: W.minus, r: `subtract ${rText(W.Y)} from both sides` }] : []),
        { s: expLineBAP(r, W.pw, "n"), r: `${down ? "work out the right side" : "add 1 to both sides"}, then label B (Base), A (Answer), P (Power)` },
        { s: logLine(r, W.pw, "n"), r: "write it as a log: the exponent in the sum formula is n" },
        { s: `n = ${n}`, r: "work out the log on your calculator (the log□ key)" },
        { s: `n counts the terms, so it must be a whole number. ${n} is a whole number, so the first ${n} terms add up to ${V}.` },
      ] });
  return withHints(q, [
    ...startHints(s, W),
    ...(down
      ? [hintLines("We want the power alone, and without the minus in front of it. So take the power over to the left side of the =. Its sign changes:", W.over),
        hintLines(`Now subtract ${rText(W.Y)} from both sides:`, W.minus),
        hintLines("Work out the right side:", W.power)]
      : [hintLines(`We want the power alone. There is still a ${MINUS} 1 next to it. So add 1 to both sides:`, W.power)]),
    askLog(r, W.pw),
    hintLines(`${BAP_SAY.slice(0, -1)}. Here the power is n, not ${N1}:`, ...bapLines(r, W.pw, "n")),
    hintLines("Write it as a log. Put each part in the place of its letter:", LOG_RULE, logLine(r, W.pw, "n")),
    keysHint(r, W.pw),
    `The log is equal to n. So the number on your calculator is n itself, and you do not have to add 1 this time.`,
  ]);
}
const stepsFind = (s) => {
  const { r, n } = s, { pw, whole } = sumLines(s);
  return inSteps(longFind(s), [
    putPart(s, true), noFractionPart(s), ...(whole ? [powerUpPart(s)] : [bracketAlonePart(s), powerDownPart(s)]),
    logPart(r, pw, { ex: "n" }), logValuePart(r, pw, n, "n"),
  ]);
};

/* [id, concept, deal, long question, step problem] */
const PROBLEMS = [
  ["whichSub", CON_N, dealSub, longSub, stepsSub],
  ["sumN", CON_N, dealSum, longSum, stepsSum],
  ["countTerms", CON_LAST, randLast, longCount, stepsCount],
  ["sumLast", CON_LAST, randLast, longLast, stepsLast],
  ["whichLog", CON_FIND, () => wholeGS(WHOLE), longLog, stepsLog],
  ["findN", CON_FIND, () => wholeGS(WHOLE), longFind, stepsFind],
  ["findNDown", CON_FIND, () => fracGS(FRACS), longFind, stepsFind],
];

export const questSq6 = {
  id: "sq6",
  skills: PROBLEMS.map(([id, concept, deal, , steps]) => ({ id, concept, gen: () => guarded(() => steps(deal())) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => long(deal())) })),
};
