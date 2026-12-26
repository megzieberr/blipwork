/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq9 — Sigma: write it
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 9: turn a series into sigma notation. Built
   26 Dec 2026 (round worker, spec R11), in answered steps from the start
   (GR12-STEPS-SPEC.md).

   Megan's method (her Gr12 booklet, pages 40 to 42). Four steps, always in
   this order:
     1. Type of series, with a and d, or a and r (r = T₂/T₁, as a fraction first).
     2. Build the Tₙ formula completely. Arithmetic: simplify it (Tₙ = 3n + 2).
        Geometric: it stays a · r^(n − 1), a and r are never multiplied.
     3. Number of terms: last term = Tₙ formula, solve for n. If the question
        says "to 12 terms", then this step is already done.
     4. Write the Σ: 1 below, the number of terms above, the Tₙ formula next to
        it with ANOTHER letter in the place of n (never n itself).
   The sum starts at 1, so the top number is the number of terms.

   The help fades: problem 2 has seven steps, 3 has five, 4 has four, 7 has
   three. Problem 5 has seven, because the log is in it. Problems 1 and 6 have
   4 hints or fewer, so they stay plain questions.

   A series can be written in more than one right way (start at 0, and change the
   formula and the top number to match). So a wrong option here is only ever ONE
   slip away from the right one, and pickWrongs() throws out every option that
   gives the same list of terms. verify-seq12.html proves it for every option.

   geoLast only gets r > 0 (foreman, 26 Dec 2026): a log cannot have a negative
   base. Never one of her own examples (HERS). English only. Fresh numbers on
   every call.
   ============================================================ */
import { mc } from "./_shared.js";
import { randInt, pick, shuffled } from "../ui.js";
import { C } from "../patternlib.js";
import {
  P, MINUS, guarded, withHints, hintLines, lin, tailNum, simplest, seriesText, makeAS, makeGS, chain,
  ratio, rText, rBase, rPow, ratioPow, N1, GEO_FORMULA, geoRules, sameRule, geoSubstPart, geoEqPart,
  expLine, expLineBAP, logLine, logKeys, bapLines, LOG_RULE, powerAlonePart, logPart,
  inSteps, calcPart, tapPart, adPart, substPart, simplestPart, sigma, placeAR,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_W = "sqSigmaWrite";
const CON_WG = "sqSigmaWriteGeo";

const LETTERS = ["k", "p", "m"];
/* the first three terms of her own examples, of the foreman's samples, and of the series in
   her booklet and question list that sq5 and sq6 keep out too */
const HERS = ["2,5,8", "5,8,11", "4,9,14", "3,-6,12", "-18,6,-2", "-1,3,7", "1,4,7", "3,5,7", "4,7,10", "34,40,46", "3,7,11", "40,37,34",
  "-5,-1,3", "7,10,13", "2,4,6", "5,9,13", "5,11,17", "30,26,22", "10,7,4", "2,6,18", "2,4,8", "4,8,16", "5,10,20", "81,27,9", "1,3,9", "6,12,24", "-1,2,-4"];
const isHers = (s) => HERS.includes(s.terms.join(","));

/* ============================================================
   the numbers. g = { v, n, geo, s, V }
     v = the letter of the sigma, n = the number of terms, V = the last term,
     s = the series (makeAS or makeGS)
   ============================================================ */
/* c is never 0 or ±d: then "d and the plain number swapped" is the same formula */
function dealArith(down = false) {
  for (;;) {
    const s = makeAS(down ? randInt(5, 40) : pick([-1, 1, 1]) * randInt(1, 15), down ? -randInt(2, 8) : randInt(2, 9));
    const n = randInt(9, 30), V = s.Tn(n);
    if (s.terms.includes(0) || s.c === 0 || Math.abs(s.c) === Math.abs(s.d) || V === 0 || V === n || V === n - 1 || isHers(s)) continue;
    return { v: pick(LETTERS), n, geo: false, s, V };
  }
}
/* "to 12 terms": r is negative, or a fraction, or both */
function dealGeoCount() {
  for (;;) {
    const r = pick([ratio(-2), ratio(-3), ratio(-4), ratio(-5), ratio(-1, 2), ratio(-1, 3), ratio(-1, 4), ratio(1, 2), ratio(1, 3), ratio(2, 3), ratio(-2, 3)]);
    const s = makeGS(pick([-1, 1, 1]) * randInt(1, 9) * r.q ** 2, r), n = randInt(8, 20);
    if (Math.abs(s.a) < 2 || s.a === r.p || isHers(s)) continue;
    return { v: pick(LETTERS), n, geo: true, s, V: null };
  }
}
/* the last term is given: r > 0. n is chosen first, so it is always whole */
function dealGeoLast() {
  for (;;) {
    const [p, q, lo, hi] = pick([[2, 1, 7, 11], [3, 1, 6, 8], [4, 1, 5, 7], [5, 1, 5, 6], [1, 2, 7, 10], [1, 3, 5, 7], [1, 4, 5, 6], [2, 3, 5, 6]]);
    const n = randInt(lo, hi), r = ratio(p, q), m = randInt(2, 9), s = makeGS(m * q ** (n - 1), r);
    // m is not n − 1, and a is not r: then two different things would show the same number
    if (m === n - 1 || s.a === p || s.Tn(n) === n || s.Tn(n) === n - 1 || isHers(s)) continue;
    return { v: pick(LETTERS), n, geo: true, s, V: s.Tn(n), ans: ratioPow(r, n - 1) };
  }
}
const seriesOf = (g) => `<b>${seriesText(g.s.terms, g.V)}</b>${g.V == null ? ` (to ${g.n} terms)` : ""}`;

/* ============================================================
   the sigma, right and wrong. One option = { from, to, expr, val(k) }
   ============================================================ */
const SIG = (g, o) => sigma(g.v, o.from, o.to, o.expr);
/* m·k + c in a bracket next to the Σ */
const linear = (g, m, c) => ({ expr: `(${lin(m, c, g.v)})`, val: (k) => m * k + c });
/* a · r^(k + e). a = null: the a is left out */
const power = (g, a, r, e = -1) => ({
  expr: `${a == null ? "" : `${C(a)} · `}${rPow(r, e ? `${g.v} ${MINUS} 1` : g.v)}`,
  val: (k) => (a == null ? 1 : a) * (r.p / r.q) ** (k + e),
});
const formulaOf = (g) => (g.geo ? power(g, g.s.a, g.s.r) : linear(g, g.s.d, g.s.c));
const rightOf = (g) => ({ from: 1, to: g.n, ...formulaOf(g) });
/* do two sigmas give the same list of terms? */
function sameTerms(x, y) {
  if (x.to - x.from !== y.to - y.from) return false;
  for (let i = 0; i <= x.to - x.from; i++) {
    const a = x.val(x.from + i), b = y.val(y.from + i);
    if (Math.abs(a - b) > 1e-9 * Math.max(Math.abs(a), Math.abs(b))) return false;
  }
  return true;
}
/* the believable slips, each ONE step away from the right sigma */
function slipsOf(g) {
  const R = rightOf(g), { s, n, V } = g;
  const all = [{ ...R, from: 0 }, { ...R, to: n - 1 }, ...(V == null ? [] : [{ ...R, to: V }])];   // starts at 0; one too small; the last TERM on top
  if (g.geo) return [...all, { ...R, ...power(g, s.a, s.r, 0) }, { ...R, ...power(g, null, s.r) }];   // exponent k; a left out
  // d and the plain number swapped (each keeps its place, so 4k − 7 becomes 7k − 4); the − d forgotten
  const swap = s.d > 0 && s.c < 0 ? linear(g, -s.c, -s.d) : linear(g, s.c, s.d);
  return [...all, { ...R, ...swap }, { ...R, ...linear(g, s.d, s.a) }];
}
/* three wrong ones, dealt at random, so no place in the sigma is always the odd one out */
function pickWrongs(g) {
  const keep = [rightOf(g)];
  for (const o of shuffled(slipsOf(g))) if (!keep.some((k) => sameTerms(k, o))) keep.push(o);
  return keep.slice(1, 4).map((o) => SIG(g, o));
}

const UNDER = (g) => `Under the Σ we write the value of ${g.v} that gives the first term. Tₙ gives the first term when n is 1. So we start at 1.`;
const ABOVE = (g) => `Above the Σ we write the value of ${g.v} that gives the last term. We start at 1, so the top number is the same as the number of terms.${g.V == null ? " The question tells you how many terms there are." : ""}`;
const NEXT_TO = (g) => `Next to the Σ we write the Tₙ formula. But n is already the number of terms, so we use another letter. Write ${g.v} in the place of n.`;
const sigmaHints = (g) => [UNDER(g), ABOVE(g), NEXT_TO(g)];
const sigmaPart = (g) => tapPart("Now write it with a Σ. Which one is right?", SIG(g, rightOf(g)), pickWrongs(g), sigmaHints(g));

/* ============================================================
   the lines and the hints that the problems share
   ============================================================ */
const WHY_A = "we add the same number every time", WHY_G = "we multiply by the same number every time";
const t = (g) => g.s.terms;
/* step 1: test the terms */
const TEST_ADD = (g) => hintLines("Subtract the first term from the second term. Then subtract the second term from the third term:", `${C(t(g)[1])} ${MINUS} ${P(t(g)[0])}`, `${C(t(g)[2])} ${MINUS} ${P(t(g)[1])}`);
const IF_ADD = `If you get the same number both times, then ${WHY_A}, and the series is arithmetic.`;
const over = (x, y) => `${C(x)}/${P(y)}`;
const TEST_MULT = (g) => hintLines("If the two numbers are not the same, then divide. Second term by first term, and third term by second term:", over(t(g)[1], t(g)[0]), over(t(g)[2], t(g)[1]));
const IF_MULT = `If you get the same number both times, then ${WHY_G}, and the series is geometric.`;
const typeHints = (g) => (g.geo ? [TEST_ADD(g), IF_ADD, TEST_MULT(g), IF_MULT] : [TEST_ADD(g), IF_ADD]);
/* the same in one hint, for later in the round */
const TYPE_RULE = "If we add the same number every time, then the series is arithmetic. If we multiply by the same number every time, then the series is geometric.";
const A_IS = "a is the first term of the series.";
const rRaw = (g) => `r = T₂/T₁ = ${over(t(g)[1], t(g)[0])}`;
const dRaw = (g) => `d = ${C(t(g)[1])} ${MINUS} ${P(t(g)[0])}`;
const D_HINT = (g) => (g.geo ? hintLines("r is the constant ratio. Divide the second term by the first term:", rRaw(g))
  : hintLines("d is the constant difference. Subtract the first term from the second term:", dRaw(g)));

/* step 3: the last term = the Tₙ formula */
const rhsOf = (g) => (g.geo ? `${C(g.s.a)} · ${rPow(g.s.r, N1)}` : simplest(g.s.d, g.s.c));
const tnOf = (g) => `Tₙ = ${rhsOf(g)}`;
const setEq = (g) => `${C(g.V)} = ${rhsOf(g)}`;
const WANT = (g) => `The last term is ${C(g.V)}. We want to find out what value of n will give us an answer (left hand side) of ${C(g.V)}.`;
const SET = (g) => `So we set our equation equal to ${C(g.V)} and keep n unknown`;
/* 64 = 5n − 1 → 64 + 1 = 5n */
const moved = (g) => `${C(g.V)}${tailNum(-g.s.c)} = ${lin(g.s.d, 0, "n")}`;
const MOVE = (g) => hintLines(`We want the n term alone. So take the ${g.s.c < 0 ? MINUS : "+"} ${C(Math.abs(g.s.c))} over to the left side of the =. Its sign changes:`, moved(g));
const DIVIDE = (g) => `Now divide both sides by ${C(g.s.d)} to find n.${g.s.d < 0 ? " A minus divided by a minus gives a plus." : ""}`;
const WHOLE = "n counts the terms, so it must be a whole number.";
const KEYS = (g) => hintLines(`Work out the log on your calculator.${g.s.r.q === 1 ? "" : " Type each fraction with the fraction key."} Go one key at a time:`, ...logKeys(g.s.r, g.ans));
const ADD_ONE = `Your calculator shows the value of ${N1}, not of n. So add 1 to both sides to find n.`;

/* ============================================================
   the worked solutions and the long hint lists: her four steps
   ============================================================ */
const lastStep = (g) => ({ s: SIG(g, rightOf(g)), r: `1 below, the number of terms (${g.n}) above, and Tₙ with ${g.v} in the place of n` });
function solutionOf(g) {
  const { s, n, V } = g;
  if (!g.geo) {
    const ch = chain(s);
    return [
      { s: `${C(t(g)[1])} ${MINUS} ${P(s.a)} = ${C(s.d)} and ${C(t(g)[2])} ${MINUS} ${P(t(g)[1])} = ${C(s.d)}`, r: `${WHY_A}, so the series is arithmetic` },
      { s: `a = ${C(s.a)} and d = ${C(s.d)}`, r: "a = the first term, d = the constant difference" },
      { s: ch.subst, r: "substitute a and d into Tₙ = a + (n − 1)d" },
      { s: ch.expanded, r: "multiply out the bracket" },
      { s: ch.simple, r: "simplest form" },
      { s: setEq(g), r: `the last term is ${C(V)}` },
      { s: moved(g), r: `take the ${s.c < 0 ? MINUS : "+"} ${C(Math.abs(s.c))} over to the left side: its sign changes` },
      { s: `n = ${n}`, r: `divide both sides by ${C(s.d)}: there are ${n} terms` },
      lastStep(g),
    ];
  }
  return [
    { s: `${rRaw(g)} = ${rText(s.r)}`, r: `${WHY_G}, so the series is geometric` },
    { s: `a = ${C(s.a)} and r = ${rText(s.r)}`, r: "a = the first term, r = the constant ratio" },
    { s: tnOf(g), r: "substitute a and r (do not multiply them with each other)" },
    ...(V == null ? [{ s: `n = ${n}`, r: "the question says how many terms there are" }] : [
      { s: setEq(g), r: `the last term is ${C(V)}` },
      { s: expLineBAP(s.r, g.ans), r: `divide both sides by ${C(s.a)}, then label B (Base), A (Answer), P (Power)` },
      { s: logLine(s.r, g.ans), r: "write it as a log" },
      { s: `${n - 1} = ${N1}`, r: "work out the log on your calculator (the log□ key)" },
      { s: `n = ${n}`, r: `add 1 to both sides: there are ${n} terms` },
    ]),
    lastStep(g),
  ];
}
function longHints(g) {
  const { s } = g, ch = g.geo ? null : chain(s);
  return [
    ...typeHints(g),
    A_IS, D_HINT(g),
    ...(g.geo ? [
      hintLines("Write down the formula:", GEO_FORMULA),
      hintLines("Substitute a and r. Do not multiply a and r with each other, because the power belongs only to r:", tnOf(g)),
    ] : [
      hintLines("Write down the formula:", ch.formula),
      hintLines("Substitute a and d:", ch.subst),
      hintLines("Multiply out the bracket:", ch.expanded),
      hintLines("Add the plain numbers to get the simplest form:", ch.simple),
    ]),
    ...(g.V == null ? [] : [hintLines(`${WANT(g)} ${SET(g)}:`, setEq(g)), ...(g.geo ? [
      hintLines(`We want the power alone. So divide both sides by ${C(s.a)}:`, expLine(s.r, g.ans)),
      hintLines("n is stuck in the exponent. A log gets it out. Label the parts with BAP. B = Base, A = Answer, P = Power:", ...bapLines(s.r, g.ans)),
      hintLines("Write it as a log. Put each part in the place of its letter:", LOG_RULE, logLine(s.r, g.ans)),
      KEYS(g), ADD_ONE,
    ] : [MOVE(g), DIVIDE(g)])]),
    ...sigmaHints(g),
  ];
}
const longWrite = (con) => (g) => {
  const right = SIG(g, rightOf(g));
  return withHints(mc(con, `Write this series in sigma notation:<br>${seriesOf(g)}`, right, pickWrongs(g), { answerLabel: right, solution: solutionOf(g) }), longHints(g));
};

/* ============================================================
   the steps
   ============================================================ */
/* Wrong ones: a reason that is not true here, or a true fact that says nothing about the type */
const typePart = (g) => {
  const seen = g.geo && g.s.r.p < 0 ? "the signs change every time" : `the terms get ${t(g)[1] < t(g)[0] ? "smaller" : "bigger"} every time`;
  return tapPart("What type of series is it, and why?", g.geo ? `geometric, because ${WHY_G}` : `arithmetic, because ${WHY_A}`, g.geo
    ? [`arithmetic, because ${WHY_A}`, `geometric, because ${seen}`, `arithmetic, because ${seen}`]
    : [`geometric, because ${WHY_G}`, `arithmetic, because ${seen}`, `geometric, because ${seen}`], typeHints(g));
};
/* the type with a and d (or r). Wrong ones: the sign of d lost or r upside down, the
   difference and the ratio mixed up, the other type */
const whatPart = (g) => {
  const { a, terms } = g.s, diff = terms[1] - a;
  const ari = (x, d) => `arithmetic, a = ${C(x)} and d = ${C(d)}`, geo = (x, r) => `geometric, a = ${C(x)} and r = ${r}`;
  const [right, wrongs] = g.geo
    ? [geo(a, rText(g.s.r)), [geo(a, rText(ratio(g.s.r.q, g.s.r.p))), geo(a, C(diff)), ari(a, diff)]]
    : [ari(a, g.s.d), [ari(a, -g.s.d), geo(a, C(g.s.d)), ari(terms[1], g.s.d)]];
  return tapPart("What type of series is it, and what are a and d or r?", right, wrongs, [TYPE_RULE, A_IS, D_HINT(g)]);
};
/* a and r, r as a fraction first. Wrong ones: T₁ ÷ T₂, the sign of r lost (or a minus
   that is not there), T₂ − T₁ */
const arPart = (g) => {
  const { a, r, terms } = g.s, lab = (x) => `a = ${C(a)} and r = ${x}`;
  return tapPart("What are a and r?", lab(rText(r)), [lab(rText(ratio(r.q, r.p))), lab(rText(ratio(-r.p, r.q))), lab(C(terms[1] - a))], [
    A_IS,
    hintLines("r is the constant ratio. Divide the second term by the first term. Write it as a fraction first:", rRaw(g)),
    "Now simplify the fraction. Look at the signs too. If the two signs are different, then the answer is negative. If they are the same, then it is positive.",
  ]);
};
/* the last term in the place of Tₙ. Wrong ones: the last term in the place of n, the plain
   number left out, its sign lost */
const eqPart = (g) => {
  const { d, c } = g.s, hints = [WANT(g), `${SET(g)}.`];
  if (g.geo) return { ...geoEqPart(g.s, g.V), hints };
  return tapPart("Which equation do we solve to find n?", setEq(g),
    [`Tₙ = ${C(d)}(${C(g.V)})${tailNum(c)}`, `${C(g.V)} = ${simplest(d, 0)}`, `${C(g.V)} = ${simplest(d, -c)}`], hints);
};
const COUNT = "How many terms are there? What is n?";
const nPart = (g) => calcPart(COUNT, "n", g.n, [MOVE(g), DIVIDE(g), WHOLE], { allowNeg: false });
const nLogPart = (g) => calcPart("Now use your calculator. What is n?", "n", g.n, [KEYS(g), ADD_ONE, WHOLE], { allowNeg: false });

/* ============================================================
   the problems
   ============================================================ */
/* ---------- 1. Tₙ and the number of terms are given (3 hints: a plain question) ---------- */
function pickSigma() {
  const g = { ...dealArith(), V: null }, right = SIG(g, rightOf(g));
  const q = mc(CON_W, `The general term of a series is <b>${tnOf(g)}</b><br>We add ${g.n} terms. Which sigma is right?`, right, pickWrongs(g),
    { answerLabel: right, solution: [
      { s: `${g.v} = 1`, r: "below the Σ: the value that gives the first term" },
      { s: C(g.n), r: "above the Σ: the value that gives the last term. We start at 1, so it is the number of terms" },
      { s: formulaOf(g).expr, r: `next to the Σ: the Tₙ formula, with ${g.v} in the place of n` },
      { s: right },
    ] });
  return withHints(q, sigmaHints(g));
}

/* ---------- 2. rising, last term given: every line gets its own step ---------- */
const stepsArith = (g) => inSteps(longWrite(CON_W)(g), [typePart(g), adPart(g.s), substPart(g.s, { place: true }), simplestPart(g.s, "subst"), eqPart(g), nPart(g), sigmaPart(g)]);
/* ---------- 3. falling, last term given ---------- */
const stepsDown = (g) => inSteps(longWrite(CON_W)(g), [whatPart(g), simplestPart(g.s, "formula"), eqPart(g), nPart(g), sigmaPart(g)]);
/* ---------- 4. geometric, "to 12 terms" ---------- */
const TN_ASK = "Substitute a and r into the formula. What is Tₙ?";
const stepsCount = (g) => inSteps(longWrite(CON_WG)(g), [typePart(g), arPart(g), geoSubstPart(g.s, TN_ASK, { place: true }), sigmaPart(g)]);
/* ---------- 5. geometric, last term given: n with a log ---------- */
const stepsGeoLast = (g) => inSteps(longWrite(CON_WG)(g), [
  whatPart(g), geoSubstPart(g.s, TN_ASK, { place: true }), eqPart(g), powerAlonePart(g.V, g.s.a, g.s.r, g.ans, N1, { simplified: true }), logPart(g.s.r, g.ans), nLogPart(g), sigmaPart(g),
]);

/* ---------- 6. every term is the same number (3 hints: a plain question) ---------- */
function constant() {
  let c; do c = randInt(2, 40); while (c === 7);          // 7 is hers
  const v = pick(LETTERS), sg = (from, to, expr) => sigma(v, from, to, expr), right = sg(1, "n", C(c));
  const q = mc(CON_W, `Write this series in sigma notation:<br><b>${[c, c, c, c].map(C).join(" + ")} + …</b> (to n terms)`, right,
    shuffled([sg(1, "n", lin(c, 0, v)), sg(0, "n", C(c)), sg(1, c, C(c)), sg(1, "n", `(${lin(1, c, v)})`)]).slice(0, 3),
    { answerLabel: right, solution: [
      { s: C(c), r: `every term is ${C(c)}, so the formula next to the Σ is just that number` },
      { s: `${v} = 1`, r: "below the Σ: we start at 1" },
      { s: "n", r: "above the Σ: we add n terms, and n stays a letter" },
      { s: right },
    ] });
  return withHints(q, [
    `Next to the Σ we write the formula for a term. Here every term is the same number. It does not change when ${v} changes. So the formula is just that number, without the letter ${v}.`,
    `Under the Σ we write the value of ${v} that gives the first term. We start at 1.`,
    `Above the Σ we write the value of ${v} that gives the last term. We start at 1, so it is the same as the number of terms. Read the question again: how many terms are there?`,
  ]);
}

/* ---------- 7. arithmetic or geometric: three big steps ---------- */
/* Wrong ones: arithmetic: the − d forgotten, the sign of the last number lost, the other
   type. Geometric: the exponent n, a and r multiplied, the other type */
const tnPart = (g) => {
  const { s } = g, ch = g.geo ? null : chain(s), ari = (d, c) => `arithmetic, Tₙ = ${simplest(d, c)}`, geo = (label) => `geometric, ${label}`;
  let right, wrongs;
  if (g.geo) {
    const R = geoRules(s), diff = t(g)[1] - s.a;
    right = geo(R.right.label);
    wrongs = [ari(diff, s.a - diff), ...[R.expN, R.merged].filter((o) => !sameRule(o, R.right)).map((o) => geo(o.label))];
  } else {
    right = ari(s.d, s.c);
    wrongs = [ari(s.d, s.a), ari(s.d, s.a + s.d), geo(geoRules(makeGS(s.a, ratio(s.d))).right.label)];
  }
  return tapPart("What type of series is it, and what is Tₙ?", right, wrongs, [
    TYPE_RULE,
    hintLines(`${A_IS} ${g.geo ? "To find r, divide the second term by the first term" : "To find d, subtract the first term from the second term"}:`, g.geo ? rRaw(g) : dRaw(g)),
    ...(g.geo ? [hintLines("Write down the formula. Do not multiply a and r with each other, because the power belongs only to r:", GEO_FORMULA), placeAR(s)]
      : [hintLines("Substitute a and d into the formula:", ch.formula, ch.subst), hintLines("Multiply out the bracket. Then add the plain numbers:", ch.expanded)]),
  ]);
};
const bigCountPart = (g) => (g.geo ? calcPart(COUNT, "n", g.n, [
  hintLines(`${WANT(g)} ${SET(g)}:`, setEq(g)),
  hintLines(`We want the power alone. So divide both sides by ${C(g.s.a)}:`, expLine(g.s.r, g.ans)),
  hintLines("n is stuck in the exponent. A log gets it out:", logLine(g.s.r, g.ans)),
  `Work out the log on your calculator. ${ADD_ONE}`,
], { allowNeg: false }) : calcPart(COUNT, "n", g.n, [hintLines(`${WANT(g)} ${SET(g)}:`, setEq(g)), MOVE(g), DIVIDE(g), WHOLE], { allowNeg: false }));
const stepsMixed = (g) => inSteps(longWrite(CON_W)(g), [tnPart(g), bigCountPart(g), sigmaPart(g)]);

/* id: [concept, deal, step problem]. longWrite() is the long question of all five */
const PROBLEMS = {
  arithLast: [CON_W, () => dealArith(), stepsArith],
  arithDown: [CON_W, () => dealArith(true), stepsDown],
  geoCount: [CON_WG, dealGeoCount, stepsCount],
  geoLast: [CON_WG, dealGeoLast, stepsGeoLast],
  mixed: [CON_W, () => (pick([true, false]) ? dealGeoLast() : dealArith(pick([true, false]))), stepsMixed],
};
const stepSkill = (id) => { const [concept, deal, steps] = PROBLEMS[id]; return { id, concept, gen: () => guarded(() => steps(deal())) }; };

export const questSq9 = {
  id: "sq9",
  skills: [
    { id: "pickSigma", concept: CON_W, gen: () => guarded(pickSigma) },
    ...["arithLast", "arithDown", "geoCount", "geoLast"].map(stepSkill),
    { id: "constant", concept: CON_W, gen: () => guarded(constant) },
    stepSkill("mixed"),
  ],
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: Object.entries(PROBLEMS).map(([id, [concept, deal]]) => ({ id, concept, gen: () => guarded(() => longWrite(concept)(deal())) })),
};
