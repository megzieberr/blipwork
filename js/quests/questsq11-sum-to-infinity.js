/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq11 — Sum to infinity
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 11: does it converge, S∞, and the values of x that
   make it converge. Built 26 Dec 2026 (round worker, spec R11), in answered
   steps from the start (GR12-STEPS-SPEC.md).

   Megan's method (her Gr12 booklet, pages 47 to 50, and her IEB 2024 sheet):
     · converges: −1 < r < 1. S∞ = a/(1 − r), with no n in it.
     · S∞: a and r first, then the check, the bare formula, the values in, the
       answer. Dividing by a fraction is KFC: Keep, Flip, Change.
     · values of x: r = … alone, the bare −1 < r < 1, the expression in the
       place of r, then one operation per line on all three parts.

   What is never dealt, and why (verify-seq12.html checks each one):
     · an S∞ that cannot be typed: at most 2 decimals, always exact.
     · a first term that can be 0 outside the interval. If a = 0, then every term
       is 0 and the series converges for that x too. In problem 5 a = r, so a = 0
       lies in the middle of the interval. In 6 and 7 a is a number, or a number
       times r.
     · a negative number in front of x: the < signs would turn around, and that
       is not in her book.
     · her own examples.

   The help fades: 2 has five steps, 3 has four. 4 is the first Σ, so five again.
   5 has four, 6 and 7 have three. English only. Fresh numbers on every call.
   ============================================================ */
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { mc } from "./_shared.js";
import { C } from "../patternlib.js";
import {
  MINUS, guarded, withHints, hintLines, inSteps, tapPart, lin, tailNum, pow, wideFrac as frac, ratio, rText, rBase, ratioPow, makeGS, HER_GEO, INFTY,
  geoRPart, rHints, sumARPart, sumARHint, sumARStep, sigma, sigmaStartAt, sigmaNextTwo, sigmaAIs, sigmaDIs, sigmaDLine,
  SINF, CONV_RULE, CONVERGE_IS, M1, between, INF_FORMULA, infTerms, infSeriesText, infTyped, infLines,
  convergeSay, convergeWrongs, convergeHints, convergePart, infCheckPart, infPutPart, infBottomPart, infEndHints, infEndPart, infSteps,
  undoAll, undoShown, spanX,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_CONV = "sqConverge";
const CON_SUM = "sqSumInf";
const CON_X = "sqInfX";

const R = ratio, coin = () => pick([true, false]);
const cap = (t) => t[0].toUpperCase() + t.slice(1);
/* her series: 8 + 4 + 2, and the ones of sq6 */
const isHers = (a, r) => HER_GEO.has(`${a}|${rText(r)}`) || (a === 8 && rText(r) === "1/2");
const bold = (t) => `<b>${t}</b>`;

/* ============================================================
   1. does it converge?
   ============================================================ */
const SMALL = [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [2, 5], [3, 5]], BIG = [[2, 1], [3, 1], [4, 1], [3, 2], [4, 3], [5, 2]];
function dealConverge() {
  for (;;) {
    const yes = coin(), sign = coin() ? 1 : -1, [p, q] = pick(yes ? SMALL : BIG), r = R(sign * p, q);
    const a = q * q * randInt(1, q === 1 ? 12 : 8);
    // three whole terms, and T₂/T₁ still has to be simplified
    if (a < 2 || a > 120 || a * p * p > 200 * q * q || isHers(a, r)) continue;
    return { s: { ...makeGS(a, r), exact: infTerms(a, r) }, yes };
  }
}
const longConverge = ({ s, yes }) => {
  const right = convergeSay(yes, s.r), t = s.terms;
  const q = mc(CON_CONV, `Does this series converge?<br>${bold(infSeriesText(s.exact))}`, right, convergeWrongs(s.r), {
    solution: [
      { s: `r = ${C(t[1])}/${C(t[0])} = ${rText(s.r)}`, r: "r = T₂ ÷ T₁" },
      { s: CONV_RULE, r: "a geometric series converges only when this is true" },
      { s: right, r: yes ? "the terms get closer and closer to 0" : "the terms do not get closer and closer to 0. The series diverges" },
    ] });
  return withHints(q, [...rHints(s), ...convergeHints(s.r)]);
};
const stepsConverge = (g) => inSteps(longConverge(g), [geoRPart(g.s), convergePart(g.s)]);

/* ============================================================
   2, 3, 4. work out S∞
   ============================================================ */
/* a is at least 2q, so r = T₂/T₁ always has something to simplify */
function dealSum(rs, top) {
  for (;;) {
    const [p, q] = pick(rs), r = R(p, q), a = q * randInt(2, Math.floor(top / q));
    if (infTyped(a, r) == null || isHers(a, r)) continue;
    return { s: { ...makeGS(a, r), exact: infTerms(a, r) } };
  }
}
/* 1/2 is not here: 1 − 1/2 is 1/2 again, so the question would hold the answer */
const dealUnit = () => dealSum([[1, 3], [1, 4], [1, 5], [1, 6]], 72);
const dealHard = () => dealSum(coin() ? [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]] : [[-1, 2], [-1, 3], [-1, 4], [-2, 3], [-3, 5]], 80);

const longSum = (g) => {
  const { s, sig } = g, V = infTyped(s.a, s.r);
  const q = calcQ(CON_SUM, sig ? `Work out this sum to infinity:<br>${sig.text}` : `Find the sum to infinity, ${SINF}:<br>${bold(infSeriesText(s.exact))}`, V,
    { dp: 2, allowNeg: true, answerLabel: `${SINF} = ${C(V)}`, solution: [...(sig ? sigSteps(g) : [sumARStep(s)]), ...infSteps(s)] });
  return withHints(q, [
    ...(sig ? [...termHints(sig), hintLines(sigmaAIs(sig), `a = ${C(s.a)}`), hintLines(sigmaDIs(sig), `${sigmaDLine(sig)} = ${rText(s.r)}`)] : [sumARHint(s)]),
    CONVERGE_IS,
    hintLines(`That happens only when r lies between ${M1} and 1. This r does:`, infLines(s).check),
    ...infPutPart(s).hints, ...infEndHints(s),
  ]);
};
const stepsUnit = (g) => inSteps(longSum(g), [sumARPart(g.s), convergePart(g.s), infPutPart(g.s), infBottomPart(g.s), infEndPart(g.s, true)]);
const stepsHard = (g) => inSteps(longSum(g), [sumARPart(g.s), infCheckPart(g.s), infPutPart(g.s), infEndPart(g.s)]);

/* ---------- a Σ with ∞ on top ----------
   shape: [the exponent as text, its value, the first k's]. "down" is her own kind of
   exponent, 1 − k, with a whole number under it. */
const SHAPES = {
  less: { ex: (k) => `${k} ${MINUS} 1`, e: (k) => k - 1, from: [1, 1, 2] },
  same: { ex: (k) => `${k}`, e: (k) => k, from: [0, 1] },
  down: { ex: (k) => `1 ${MINUS} ${k}`, e: (k) => 1 - k, from: [1, 1, 2] },
};
function dealSigma() {
  for (;;) {
    const kind = pick(["less", "same", "down"]), sh = SHAPES[kind], [p, q] = pick(kind === "down" ? [[1, 2], [1, 3], [1, 4], [1, 5]] : [[1, 2], [1, 3], [1, 4], [2, 3], [3, 4]]);
    const r = R(p, q), from = pick(sh.from), v = pick(["k", "p"]), a = q * q * p * randInt(1, 12);
    const lead = Math.abs(sh.e(from)) === 1 ? (a * q) / p : a;      // the number in front of the power
    if (a > 100 || lead > 150 || infTyped(a, r) == null || isHers(a, r)) continue;
    const base = kind === "down" ? R(q) : r, s = { ...makeGS(a, r), exact: infTerms(a, r) };
    const put = (k) => `${C(lead)} · ${pow(rBase(base), sh.ex(k))}`;
    // "worked" = the power alone: (2/3)² = 4/9
    const worked = (k) => { const e = sh.e(k), P = e < 0 ? R(1, base.p ** -e) : ratioPow(base, e); return `${pow(rBase(base), C(e))} = ${rText(R(P.p, P.q))}`; };
    return { s, sig: { v, from, geo: true, put, worked, s, down: kind === "down", text: sigma(v, from, INFTY, put(v)) } };
  }
}
const ks = (g) => [g.from, g.from + 1, g.from + 2];
const termHints = (g) => [
  "The ∞ above the Σ means that we never stop adding. There is no last term.",
  hintLines(sigmaStartAt(g), g.put(g.from)),
  hintLines(sigmaNextTwo(g), g.put(g.from + 1), g.put(g.from + 2)),
  hintLines(`Work out the powers first.${g.down ? ` A minus in the exponent means 1 divided by the power.` : ""} Then multiply each one by the number in front:`, ...ks(g).map(g.worked)),
];
const sigSteps = ({ s, sig }) => [
  { s: sig.text, r: `the ${sig.v} is in the exponent, so the series is geometric` },
  ...ks(sig).map((k, i) => ({ s: `${sig.put(k)} = ${rText(s.exact[i])}`, r: `${["first", "second", "third"][i]} term: ${sig.v} = ${k}` })),
  { s: `a = ${C(s.a)} and ${sigmaDLine(sig)} = ${rText(s.r)}`, r: "a = the first term, r = second term ÷ first term" },
];
/* wrong ones: one k too far, one k too early, the fraction upside down */
const termsPart = ({ s, sig }) => {
  const at = (first, r) => infSeriesText([0, 1, 2].map((i) => { const x = ratioPow(r, i); return R(first.p * x.p, first.q * x.q); })), up = R(s.r.q, s.r.p);
  return tapPart("Which line shows the first 3 terms?", infSeriesText(s.exact),
    [at(s.exact[1], s.r), at(R(s.a * up.p, up.q), s.r), at(R(s.a), up)], termHints(sig));
};
const sigPairPart = ({ s, sig }) => ({ ...sumARPart(s), hints: [sigmaAIs(sig), hintLines(sigmaDIs(sig), sigmaDLine(sig))] });
const stepsSigma = (g) => inSteps(longSum(g), [termsPart(g), sigPairPart(g), infCheckPart(g.s), infPutPart(g.s), infEndPart(g.s)]);

/* ============================================================
   5, 6, 7. for which values of x does it converge?
   g = { m, c, d, rTxt, … }: r = (m·x + c)/d, and −1 < r < 1
   ============================================================ */
const someC = () => (coin() ? 1 : -1) * randInt(1, 9);
const ends = ({ m, c, d }) => [R(-d - c, m), R(d - c, m)];
const order = ([lo, hi]) => lo.p * hi.q < hi.p * lo.q;
const answerOf = (g) => spanX(...ends(g));

/* The slips when c is taken away from all three parts of −d < … < d: the sign the wrong way
   round, only one side done, one side with the wrong sign. All of them can be real intervals */
const undoSlips = ({ c, d }) => [[-d + c, d + c], [-d - c, d], [-d, d - c], c > 0 ? [-d - c, d + c] : [-d + c, d - c]]
  .filter(([lo, hi]) => lo < hi).map((x) => x.map((v) => R(v)));
/* and the slips when x still has a number in front: that number not used, or not used on c */
const wrongX = (g) => {
  const { m, c, d } = g;
  const all = m === 1 ? [...(d > 1 ? [[R(-1 - c), R(1 - c)]] : []), ...undoSlips(g)]
    : [[R(-d - c * m, m), R(d - c * m, m)], [R(-d + c, m), R(d + c, m)], [R(-d - c), R(d - c)]];
  return all.filter(order).slice(0, 3).map((e) => spanX(...e));
};

const WHY_RULE = hintLines("The series converges only when r lies between these two numbers:", CONV_RULE);
const rulePart = (g, wrongs) => tapPart("Now put your r into the rule for converging. Which line is right?", between(M1, g.rTxt, "1"), wrongs, [
  CONVERGE_IS, WHY_RULE,
  hintLines(`r stands in the middle. Take out the r, and write ${g.rTxt} where the dots are. The ${M1} and the 1 stay:`, between(M1, "( … )", "1")),
]);
const undoHint = (g, why) => hintLines(`${why} So ${undoAll(g.c)}:`, undoShown(-g.d, g.m, g.c, g.d));
const aloneLine = (g) => between(C(-g.d - g.c), lin(g.m, 0), C(g.d - g.c));
const WANT_X = (g) => (g.m === 1 ? "We want x alone in the middle." : `We want ${lin(g.m, 0)} alone in the middle.`);
const DIVIDE = (g) => `We want x alone. x is multiplied by ${g.m}. So divide all three parts by ${g.m}.`;
const KEEP_FRACTION = "If a part does not divide evenly, then write it as a fraction. Do not use a decimal.";
const ASK_X = "For which values of x does the series converge?";

const longX = (g) => {
  const q = mc(CON_X, `For which values of x does this series converge?<br>${g.sig ? g.text : bold(g.text)}`, answerOf(g), wrongX(g), {
    solution: [
      ...g.rSteps,
      { s: CONV_RULE, r: "the series converges only when this is true" },
      { s: between(M1, g.rTxt, "1"), r: "put the expression in the place of r" },
      ...(g.d > 1 ? [{ s: between(C(-g.d), lin(g.m, g.c), C(g.d)), r: `multiply all three parts by ${g.d}` }] : []),
      { s: aloneLine(g), r: undoAll(g.c) },
      ...(g.m > 1 ? [{ s: answerOf(g), r: `divide all three parts by ${g.m}` }] : []),
    ] });
  return withHints(q, [
    ...g.rHints, CONVERGE_IS, WHY_RULE,
    hintLines("Put the expression in the place of r:", between(M1, g.rTxt, "1")),
    ...(g.d > 1 ? [timesHint(g), hintLines("Now the fraction is gone:", between(C(-g.d), lin(g.m, g.c), C(g.d)))] : []),
    undoHint(g, WANT_X(g)),
    ...(g.m > 1 ? [hintLines("Work out the left and the right:", aloneLine(g)), DIVIDE(g), KEEP_FRACTION] : []),
  ]);
};
const rPart = (g) => tapPart("What is r?", `r = ${g.rTxt}`, g.rWrongs.map((w) => `r = ${w}`), g.rHints);

/* ---------- 5. (4x − 3) + (4x − 3)² + … : a and r are the same bracket ---------- */
const MULTIPLY = "In a geometric series you multiply by the same thing every time. That is r.";
function dealPowers() {
  let m, c; do { m = randInt(2, 5); c = someC(); } while (m === 4 && c === -3);
  const e = lin(m, c), b = `(${e})`;
  return { m, c, d: 1, rTxt: e, text: `${b} + ${pow(b, 2)} + ${pow(b, 3)} + …`,
    rWrongs: [pow(b, 2), lin(m, 0), C(c)],
    rHints: [MULTIPLY,
      hintLines("To find r, divide the second term by the first term:", `r = ${frac(pow(b, 2), b)}`),
      `The top is that bracket times itself. One of the two brackets cancels with the bracket at the bottom. What is left?`],
    rSteps: [{ s: `r = ${e}`, r: "r = T₂ ÷ T₁: one bracket cancels" }] };
}
const stepsPowers = (g) => {
  const b = g.rTxt;
  const alone = tapPart(`Get ${lin(g.m, 0)} alone in the middle. Which line is right?`, aloneLine(g), undoSlips(g).map((e) => spanX(...e, lin(g.m, 0))), [
    `There is a ${tailNum(g.c).trim()} next to the ${lin(g.m, 0)}. We want to get rid of it. So ${undoAll(g.c)}.`,
    hintLines("Do it on the left, in the middle and on the right:", undoShown(-1, g.m, g.c, 1)),
  ]);
  return inSteps(longX(g), [rPart(g), rulePart(g, [between("0", b, "1"), between(M1, "x", "1"), between("1", b, M1)]), alone,
    tapPart(ASK_X, answerOf(g), wrongX(g), [DIVIDE(g), `${g.m} is positive, so the &lt; signs stay as they are.`, KEEP_FRACTION])]);
};

/* ---------- 6. 5 + 5(x + 4) + 5(x + 4)² + … : a is a number ---------- */
function dealFront() {
  let m, c; do { m = pick([1, 1, 2, 3]); c = someC(); } while (m === 1 && c === 2);
  const a = randInt(2, 9), e = lin(m, c), b = `(${e})`;
  return { m, c, d: 1, a, rTxt: e, text: `${a} + ${a}${b} + ${a}${pow(b, 2)} + …`,
    rWrongs: [`${a}${b}`, C(a), pow(b, 2)],
    rHints: [MULTIPLY,
      hintLines("To find r, divide the second term by the first term:", `r = ${frac(`${a}${b}`, a)}`),
      `The ${a} at the top cancels with the ${a} at the bottom. What is left?`],
    rSteps: [{ s: `a = ${a} and r = ${e}`, r: `r = T₂ ÷ T₁: the ${a} cancels` }] };
}
const stepsFront = (g) => {
  const b = g.rTxt;
  return inSteps(longX(g), [rPart(g), rulePart(g, [between("0", b, "1"), between(M1, `${g.a}(${b})`, "1"), between(M1, "x", "1")]),
    tapPart(ASK_X, answerOf(g), wrongX(g), [undoHint(g, WANT_X(g)),
      ...(g.m > 1 ? [hintLines("Work out the left and the right:", aloneLine(g)), DIVIDE(g), KEEP_FRACTION] : ["Now work out the left, the middle and the right. The &lt; signs stay as they are."])])]);
};

/* ---------- 7. a Σ, and r is a fraction (x + c)/d ---------- */
const timesHint = (g) => hintLines(`We want to get rid of the fraction. ${lin(1, g.c)} stands above a ${g.d}. So multiply all three parts by ${g.d}:`, between(`${M1} × ${g.d}`, `${g.rTxt} × ${g.d}`, `1 × ${g.d}`));
function dealFraction() {
  let c, d; do { c = someC(); d = randInt(2, 6); } while (c === 2 && d === 2);
  const lead = coin() ? 1 : randInt(2, 9), v = pick(["k", "p"]), [from, sh] = pick([[0, "same"], [1, "same"], [1, "less"]]);
  const top = lin(1, c), f = frac(top, d), put = (k) => `${lead === 1 ? "" : `${lead} · `}${pow(`(${f})`, SHAPES[sh].ex(k))}`;
  return { m: 1, c, d, rTxt: f, sig: true, text: sigma(v, from, INFTY, put(v)),
    rWrongs: [top, `1/${d}`, lead === 1 ? frac(d, top) : `${lead} · ${f}`],
    rHints: [
      hintLines(`Write out the first 3 terms. Start at ${v} = ${from}:`, put(from), put(from + 1), put(from + 2)),
      "Look at the exponents. They go up by 1 every time. So every term has one more bracket than the term before it.",
      "r is what we multiply by to get from one term to the next term. So r is that one extra bracket.",
    ],
    rSteps: [{ s: `r = ${f}`, r: `when ${v} goes up by 1, there is one more bracket` }] };
}
const stepsFraction = (g) => {
  const mid = lin(1, g.c), D = C(g.d);
  return inSteps(longX(g), [rPart(g),
    tapPart(`Put r into the rule ${CONV_RULE}. Then get rid of the fraction. Which line is right?`, between(C(-g.d), mid, D),
      [between(M1, mid, "1"), between(M1, mid, D), between(`${MINUS}1/${g.d}`, mid, `1/${g.d}`)], [
        hintLines("Put the expression in the place of r:", between(M1, g.rTxt, "1")), timesHint(g),
      ]),
    tapPart(ASK_X, answerOf(g), wrongX(g), [undoHint(g, WANT_X(g)), "Now work out the left, the middle and the right. The &lt; signs stay as they are."])]);
};

/* [id, concept, deal, long question, step problem] */
const PROBLEMS = [
  ["converge", CON_CONV, dealConverge, longConverge, stepsConverge],
  ["sumUnit", CON_SUM, dealUnit, longSum, stepsUnit],
  ["sumHard", CON_SUM, dealHard, longSum, stepsHard],
  ["sumSigma", CON_SUM, dealSigma, longSum, stepsSigma],
  ["xPowers", CON_X, dealPowers, longX, stepsPowers],
  ["xFront", CON_X, dealFront, longX, stepsFront],
  ["xFraction", CON_X, dealFraction, longX, stepsFraction],
];

export const questSq11 = {
  id: "sq11",
  skills: PROBLEMS.map(([id, concept, deal, , steps]) => ({ id, concept, gen: () => guarded(() => steps(deal())) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => long(deal())) })),
};
