/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq12 — IEB mix
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 12, the last of the chapter: the ways the IEB dresses
   a sequence up. Built 27 Dec 2026 (round worker, spec R11), in answered steps from
   the start (GR12-STEPS-SPEC.md).

     1, 2  an arithmetic sequence in logs. The log laws are a later chapter, so they
           are never used or named: log₃x is ONE thing, like a letter, and like terms
           are collected. BAP (sq3) gets x out at the end.
     3, 4  circles that halve and touch in a row. The two traps: from A you cross only
           one radius of the first circle, and the areas go to a QUARTER.
     5, 6  one Σ with an arithmetic and a geometric part.
     7     two Σ's added: one goes to ∞, the other stops.

   Megan's method (her worked IEB pages): for AC she adds the diameters and takes the
   first radius away, and she reads r off the real areas, never off the radii.

   What is never dealt, and why (verify-seq12.html checks each one):
     · an answer, or a sum on the way there, that is not exact with at most 2 decimals.
       So nothing in this round is ever rounded.
     · the IEB's own numbers.
     · a term in logs that is just log₃x, or a d that is also one of the terms shown.

   Steps: 4, 3, 5, 4, 6, 6, 5 (r, and a with d, got steps of their own after Janko's
   play-test, 27 Dec).
   English only. Fresh numbers on every call.
   ============================================================ */
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  MINUS, T, S, P, ord, guarded, withHints, hintLines, inSteps, calcPart, tapPart, tailNum, tailVar, lin, pow, over, frac, ratio, ratioPow, rText, rBase,
  makeAS, makeGS, sumWork, HALF_HINT, adPart, sumARPart, formWhy, geoSn, geoSumFormula, geoSumLines, geoSumSubPart, formStep,
  sigma, INFTY, sigmaStartAt, sigmaNextTwo, sigmaAIs, sigmaDIs, sigmaDLine, sigmaWhere, COUNT_RULE, sigmaNLine,
  INF_FORMULA, SINF, infTerms, infSeriesText, infTyped, infLines, infPutPart, infEndPart, infSteps, infEq, SUM_FORMULA, BAP_RULE, LOG_RULE,
  placeSumAD, placeSumAR, flatHints,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_LOG = "sqLogSeq";
const CON_CIRC = "sqCircles";
const CON_SPLIT = "sqSigmaSplit";
const CON_TWO = "sqSigmaTwo";

const bold = (t) => `<b>${t}</b>`;
const HALF = ratio(1, 2);
const exact2 = (v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-9;
/* the long one-answer question from the parts. o = calcQ's options */
const longOf = (concept, prompt, V, parts, o) => withHints(calcQ(concept, prompt, V, { dp: 2, allowNeg: true, ...o }), flatHints(parts));

/* ============================================================
   1, 2. an arithmetic sequence in logs
   g = { b, a, d, k, c, P, V, x }: T₁ = a·log_b x, T_k = c·log_b x = V, log_b x = P
   ============================================================ */
const lx = (b) => `<span class="nowrap">log<sub>${b}</sub>x</span>`;
/* 5log₃x, log₃x, −log₃x. A little air after the number: without it 7log reads as 71og */
const lt = (m, b) => (m === 1 ? lx(b) : `<span class="nowrap">${m === -1 ? MINUS : C(m)}<span style="margin-left:.16em">log</span><sub>${b}</sub>x</span>`);
const POWERS = { 2: [3, 6], 3: [2, 5], 4: [2, 4], 5: [2, 4], 6: [2, 3] };
/* x = 0,5 and so on: an exact decimal of at most 2 places */
const SMALL = [[2, -1], [2, -2], [4, -1], [5, -1], [5, -2]];
function dealLog(neg) {
  for (;;) {
    const [b, p] = neg && randInt(1, 4) === 1 ? pick(SMALL) : (() => { const q = randInt(2, 6); return [q, randInt(...POWERS[q])]; })();
    const a = neg ? -randInt(1, 6) : randInt(2, 9), d = randInt(2, 9), k = randInt(5, 14), c = a + (k - 1) * d;
    if (a === d || c < 2 || (b === 3 && p === 3)) continue;      // x = 27 is the IEB's own
    return { neg, b, a, d, k, c, p, V: c * p, x: p < 0 ? 1 / b ** -p : b ** p };
  }
}
const logSeq = (g) => [0, 1, 2].map((i) => lt(g.a + i * g.d, g.b)).join(" ; ") + " ; …";

const logDPart = ({ a, d, b }) => ({ ...tapPart("What is d?", lt(d, b), [C(d), lt(-d, b), lt(2 * a + d, b)], [
  `Treat ${lx(b)} as one thing, like a letter. You do not have to work it out now.`,
  "In an arithmetic sequence you add the same thing every time. That is d. Use the first two terms: d = T₂ − T₁.",
  hintLines("Put in the two terms:", `d = ${lt(a + d, b)} ${MINUS} ${lt(a, b)}`),
  `Both pieces have ${lx(b)}. So subtract only the numbers in front, and keep the ${lx(b)}.`,
]), found: `d = ${lt(d, b)}` });

/* T_k in logs. Wrong ones: k in the place of k − 1, d not multiplied, one step too few, a and d added first */
const logTermPart = ({ a, d, b, k, c, neg }) => {
  const line = (m) => `${T(k)} = ${lt(m, b)}`, wrongs = [a + k * d, ...(neg ? [(k - 1) * d - a] : []), a + k - 1, (a + d) * (k - 1), a + (k - 2) * d];
  return tapPart(`What is ${T(k)} in terms of ${lx(b)}?`, line(c), wrongs.filter((m) => m !== c && m !== 0).map(line), [
    hintLines("Write down the formula:", "Tₙ = a + (n − 1)d", `We want the ${ord(k)} term. So put ${k} in the place of n:`, `${T(k)} = a + (${k} ${MINUS} 1)d`),
    neg ? hintLines("Put your value in the place of a:", `${T(k)} = ${lt(a, b)} + (${k} ${MINUS} 1)d`, "In the same way, put your value in the place of d. d goes in a bracket:", `${T(k)} = ${lt(a, b)} + (${k} ${MINUS} 1)(${lt(d, b)})`)
      : hintLines("Substitute a and d. We read a from the given sequence, and we found d in the previous step:", `${T(k)} = ${lt(a, b)} + (${k} ${MINUS} 1)(${lt(d, b)})`),
    hintLines("Multiply d by the number in the first bracket:", `(${k - 1})(${lt(d, b)}) = ${lt((k - 1) * d, b)}`),
    hintLines(`Both pieces now have ${lx(b)}. It is one thing, like a letter. So add only the numbers in front of it:${a === -1 ? ` (${lt(-1, b)} has a ${C(-1)} in front)` : ""}`, `${C(a)} + ${(k - 1) * d}`),
  ]);
};
const logValuePart = ({ b, k, c, p, V }) => calcPart(`What is ${lx(b)}?`, lx(b), p, [
  hintLines(`The question tells us what ${T(k)} is. You also found ${T(k)} in logs. So these two are equal:`, `${lt(c, b)} = ${C(V)}`),
  `${lx(b)} is multiplied by ${c}. We want ${lx(b)} alone. So divide both sides by ${c}.`,
]);
const logXPart = ({ b, p, x }) => calcPart("Now find x. What is x?", "x", x, [
  hintLines("x is stuck inside the log. Think of BAP. B = Base, A = Answer, P = Power:", LOG_RULE),
  hintLines("Look at your log. Which part is which?", `B = ${b}`, "A = x", `P = ${C(p)}`),
  hintLines("The same three parts without a log:", BAP_RULE, "Put your value in the place of the base:", `${pow(b, "Power")} = Answer`, "In the same way, put your value in the place of the power:", `${pow(b, C(p))} = Answer`, "The Answer is x."),
  ...(p < 0 ? [hintLines("A minus in the exponent means 1 divided by the power. Then type your answer as a decimal:", `${pow(b, C(p))} = ${frac("1", pow(b, -p))}`)] : []),
]);
const logParts = (g) => [...(g.neg ? [] : [logDPart(g)]), logTermPart(g), logValuePart(g), logXPart(g)];
const longLog = (g) => {
  const { neg, b, a, d, k, c, p, V, x } = g, Tk = T(k);
  const prompt = neg
    ? `The first term of an arithmetic sequence is ${bold(lt(a, b))} and the constant difference is ${bold(lt(d, b))}.<br>${bold(`${Tk} = ${C(V)}`)}<br>Find x.`
    : `This sequence is arithmetic:<br>${bold(logSeq(g))}<br>${bold(`${Tk} = ${C(V)}`)}<br>Find x.`;
  return longOf(CON_LOG, prompt, x, logParts(g), { answerLabel: `x = ${C(x)}`, solution: [
    neg ? { s: `a = ${lt(a, b)} and d = ${lt(d, b)}`, r: "both are in the question" } : { s: `d = ${lt(a + d, b)} ${MINUS} ${lt(a, b)} = ${lt(d, b)}`, r: `d = T₂ − T₁. ${lx(b)} is one thing, like a letter` },
    { s: "Tₙ = a + (n − 1)d", r: "write down the formula" },
    { s: `${Tk} = ${lt(a, b)} + (${k} ${MINUS} 1)(${lt(d, b)})`, r: `substitute a, d and n = ${k}` },
    { s: `${Tk} = ${lt(a, b)} + ${lt((k - 1) * d, b)}`, r: "multiply out" },
    { s: `${Tk} = ${lt(c, b)}`, r: `add the numbers in front of ${lx(b)}` },
    { s: `${lt(c, b)} = ${C(V)}`, r: `the question says ${Tk} is ${C(V)}` },
    { s: `${lx(b)} = ${C(p)}`, r: `divide both sides by ${c}` },
    { s: `<span class="nowrap">${over("B", b)}<sup>${over("P", C(p))}</sup> = ${over("A", "x")}</span>`, r: "BAP: the Base to the Power gives the Answer" },
    { s: `x = ${C(x)}`, r: "work out the power" },
  ] });
};

/* ============================================================
   3, 4. circles that halve
   ============================================================ */
const UNITS = ["cm", "mm", "m"];
const dealLength = () => ({ R: 4 * randInt(2, 15), u: pick(UNITS) });      // three whole diameters and three whole radii
const seriesOf = (a, r) => infSeriesText(infTerms(a, r));
const inUnit = (part, unit) => ({ ...part, unit });
const CONVERGES = (s) => hintLines("First check that the series converges. r lies between −1 and 1, so it does:", infLines(s).check);

const lengthParts = ({ R, u }) => {
  const s = makeGS(2 * R, HALF), dia = seriesOf(2 * R, HALF), rad = seriesOf(R, HALF), put = infPutPart(s, true);
  return [
    { ...tapPart("Walk along the line from A to C. Which sum gives the length of AC?", `(${dia}) ${MINUS} ${R}`, [dia, rad, `(${rad}) ${MINUS} ${R}`], [
      "Walk from A to C along the line. How much of the first circle do you cross? And how much of every other circle?",
      "The line goes through the centre of every circle. So you cross the whole diameter of every circle after the first one. A diameter is 2 times the radius.",
      hintLines("Write down the first three diameters:", `2 · ${R} = ${2 * R}`, `2 · ${R / 2} = ${R}`, `2 · ${R / 4} = ${R / 2}`),
      "If you add all the diameters, then the whole first circle is in your sum. But you start at A, in the middle of it. So your sum is one radius of the first circle too long.",
      "So add all the diameters. Then subtract one radius of the biggest circle. One radius is half of its diameter.",
    ]), found: `AC = (${dia}) ${MINUS} ${R}` },
    sumARPart(s, null, "Look at the sum in the bracket. "),
    { ...put, hints: [CONVERGES(s), ...put.hints] },
    infEndPart(s),
    inUnit(calcPart("How long is AC?", "AC", 3 * R, [
      `${SINF} is the sum of all the diameters. But we started at A, not at the edge of the first circle.`,
      hintLines("So take the first radius away:", `AC = ${4 * R} ${MINUS} ${R}`),
    ], { allowNeg: false }), u),
  ];
};
const longLength = (g) => {
  const { R, u } = g, s = makeGS(2 * R, HALF);
  return longOf(CON_CIRC, `Circles touch each other in a row, with their centres on the line AC. Each radius is half of the one before it. The pattern never ends, and closes in on C. The largest circle has centre A and radius ${bold(`${R} ${u}`)}.<br>Find the length of AC.`, 3 * R, lengthParts(g), {
    unit: u, allowNeg: false, answerLabel: `AC = ${3 * R} ${u}`, graph: { type: "circles", radius: R, unit: u, ends: true }, solution: [
      { s: `AC = (${seriesOf(2 * R, HALF)}) ${MINUS} ${R}`, r: "add all the diameters, and take the first radius away, because A is the centre" },
      { s: `a = ${2 * R} and r = ${R}/${2 * R} = 1/2`, r: "a = the first diameter, r = T₂ ÷ T₁" },
      ...infSteps(s),
      { s: `AC = ${4 * R} ${MINUS} ${R}`, r: "take the first radius away" },
      { s: `AC = ${3 * R} ${u}`, r: "the length from A to C" },
    ] });
};

const dealArea = () => ({ R: 6 * randInt(1, 12), u: pick(UNITS) });       // R² and the next two areas can be written exactly, and 4R²/3 is whole
const QUARTER = ratio(1, 4);
const PI = "π";
const areaParts = ({ R, u }) => {
  const s = makeGS(R * R, QUARTER), sq = `${PI} ${u}²`, h = R / 2, put = infPutPart(s, true);
  return [
    inUnit(calcPart(`a is the area of the largest circle. Type only the number in front of ${PI}. What is a?`, "a", R * R, [
      hintLines("Write down the area of a circle:", `area = ${PI} · ${pow("radius", 2)}`),
      hintLines(`The radius of the largest circle is ${R}. Put it in the place of the radius:`, `area = ${PI} · ${pow(R, 2)}`),
      `Work out the square. That is the number in front of ${PI}.`,
    ], { allowNeg: false }), sq),
    { ...tapPart("Now look at the areas, from one circle to the next. What is r?", "1/4", ["1/2", "4", "3/4"], [
      "We add areas, not radii. So r is the second area divided by the first area.",
      hintLines("The second radius is half of the first radius:", `radius = ${R}/2 = ${h}`, `area = ${PI} · ${pow(h, 2)} = ${h * h}${PI}`),
      hintLines(`Divide the second area by the first area. The ${PI} cancels:`, `r = ${frac(`${h * h}${PI}`, `${R * R}${PI}`)} = ${h * h}/${R * R}`),
      `Simplify it. The top and the bottom can both be divided by ${h * h}.`,
    ]), found: "r = 1/4" },
    { ...put, hints: [`Every area has a ${PI} in it. So we add only the numbers in front of ${PI}. The ${PI} comes back at the end.`, CONVERGES(s), ...put.hints] },
    inUnit({ ...infEndPart(s), allowNeg: false, ask: `${SINF} is the total area. Type only the number in front of ${PI}. What is ${SINF}?` }, sq),
  ];
};
const longArea = (g) => {
  const { R, u } = g, s = makeGS(R * R, QUARTER), V = infTyped(s.a, s.r), h = R / 2;
  return longOf(CON_CIRC, `The shaded circles touch each other in a row. Each radius is half of the one before it, and the pattern never ends. The largest radius is ${bold(`${R} ${u}`)}.<br>Find the total area of all the circles. Type only the number in front of ${PI}.`, V, areaParts(g), {
    unit: `${PI} ${u}²`, allowNeg: false, answerLabel: `total area = ${C(V)}${PI} ${u}²`, graph: { type: "circles", radius: R, unit: u, shaded: true }, solution: [
      { s: `first area = ${PI} · ${pow(R, 2)} = ${R * R}${PI}`, r: `the area of a circle is ${PI} times the radius squared` },
      { s: `second area = ${PI} · ${pow(h, 2)} = ${h * h}${PI}`, r: `the second radius is half of ${R}` },
      { s: `a = ${R * R} and r = ${h * h}/${R * R} = 1/4`, r: "r = T₂ ÷ T₁. The radius halves, but the area becomes a quarter" },
      ...infSteps(s),
      { s: `total area = ${C(V)}${PI} ${u}²`, r: `put the ${PI} back` },
    ] });
};

/* ============================================================
   5, 6. one Σ with an arithmetic and a geometric part: (bᵏ + mk + c)
   A = the arithmetic part, G = the geometric part, in the shape that the sigma helpers of _seq12.js read
   ============================================================ */
const LETTERS = ["k", "p"];
const TERMS = { 2: [5, 9], 3: [4, 6], 4: [4, 5], 5: [4, 5] };
function dealSplit(start) {
  for (;;) {
    const from = start ? pick([0, 2, 3, 4]) : 1, b = randInt(2, 5), n = randInt(...TERMS[b]), to = from + n - 1, v = pick(LETTERS);
    // a falling part is written her way, the plain number first: 20 − 3k (sq8)
    const down = start && randInt(1, 2) === 1, m = down ? -randInt(2, 7) : randInt(2, 9), c = down ? randInt(5, 30) : pick([-1, 1]) * randInt(1, 9);
    const val = (k) => m * k + c, s = makeAS(val(from), m), gs = makeGS(b ** from, ratio(b)), VA = s.Sn(n), VG = geoSn(gs, n);
    if (Math.abs(c) === Math.abs(m) || s.a === m || [0, 1, 2].some((i) => s.Tn(i + 1) === 0) || Math.abs(VA) < 10 || VG > 20000 || (b === 2 && m === 3 && c === -1)) continue;
    if (n === from || n === from + 1) continue;      // then bⁿ is also one of the first two terms, and a hint would show that line twice
    const text = (k) => (down ? `${c} ${MINUS} ${-m}${k}` : `${lin(m, c, k)}`);
    const A = { v, from, to, n, geo: false, m, c, val, s, expr: `(${text(v)})`, put: (k) => text(`(${k})`) };
    const G = { v, from, to, n, geo: true, b, val: (k) => b ** k, s: gs, expr: pow(b, v), put: (k) => pow(b, k) };
    const whole = `(${pow(b, v)}${down ? ` + ${c}${tailVar(m, v)}` : tailVar(m, v) + tailNum(c)})`;
    return { v, from, to, n, A, G, down, VA, VG, V: VA + VG, text: sigma(v, from, to, whole) };
  }
}
const sg = (g, expr) => sigma(g.v, g.from, g.to, expr);
const worked = (g, k) => `${g.put(k)} = ${C(g.val(k))}`;
/* the two Σ's: wrong ones multiply them, take the plain number out of the Σ, or lose its sign */
const splitPart = (g) => {
  const { A, G } = g, geo = sg(g, G.expr), sum = (x) => `${geo} + ${x}`;
  return tapPart("Split it into two sums. Which line is right?", sum(sg(g, A.expr)),
    [`${geo} × ${sg(g, A.expr)}`, sum(`${sg(g, lin(A.m, 0, g.v))}${tailNum(A.c)}`), sum(sg(g, `(${lin(A.m, -A.c, g.v)})`))], [
      `Look at the exponents. The piece with ${g.v} in the exponent is geometric. The other pieces are arithmetic, and they stay together.`,
      "Σ means add. We may add in any order. So we first add all the geometric pieces, and then all the arithmetic pieces.",
      `The plain number ${C(A.c)} is inside the Σ. So it is in every term, not only once. It must stay inside a Σ.`,
    ]);
};
const splitCountPart = (g) => calcPart("How many terms does this Σ have?", "n", g.n, [sigmaWhere(g), COUNT_RULE, hintLines("Put in the two numbers:", sigmaNLine(g))], { allowNeg: false });
const adHints = (g) => [
  hintLines(sigmaStartAt(g.A), g.A.put(g.from)), hintLines(sigmaNextTwo(g.A), g.A.put(g.from + 1), g.A.put(g.from + 2)),
  hintLines(`${sigmaAIs(g.A)} ${sigmaDIs(g.A)}`, sigmaDLine(g.A)),
  hintLines(COUNT_RULE, sigmaNLine(g)),
];
const splitADPart = (g) => ({ ...adPart(g.A.s, g.n, "Start with the arithmetic part. "), hints: adHints(g) });
const insideHint = (g) => {
  const w = sumWork({ s: g.A.s, n: g.n });
  return hintLines("Work inside the square bracket first:", ...w.products, w.add, HALF_HINT(g.n));
};
const splitArithPart = (g) => calcPart("What is the sum of the arithmetic part?", S(g.n), g.VA,
  [hintLines("This sum is arithmetic, and we know a, d and n. So use:", SUM_FORMULA), placeSumAD(g.A.s, g.n), insideHint(g)]);
/* problem 6: a and d without the split as a step of its own */
const splitADLess = (g) => ({ ...adPart(g.A.s, null, "Take only the arithmetic part. "), hints: [
  hintLines(`Split the Σ into two sums. The piece with ${g.v} in the exponent is geometric. The rest is arithmetic:`, sg(g, g.A.expr)),
  hintLines(`Start at ${g.v} = ${g.from}, and write out the first two terms:`, worked(g.A, g.from), worked(g.A, g.from + 1)),
  "The first one is a.",
  hintLines("To find d, subtract the first term from the second term:", sigmaDLine(g.A)),
] });
const zeroPower = (g) => (g.from === 0 ? ["A power of 0 always gives 1."] : []);
const geoTwoHint = (g) => hintLines("This is the geometric part. Write out its first two terms:", sg(g, g.G.expr), worked(g.G, g.from), worked(g.G, g.from + 1), ...zeroPower(g));
const geoRHint = (g) => hintLines("To find r, divide the second term by the first term:", sigmaDLine(g.G));
/* problem 5: r alone. A tap step, because r also stands in the question. Wrong: upside down, T₂, T₂ − T₁, −r */
const splitRPart = (g) => {
  const { b } = g.G, [t1, t2] = g.G.s.terms, lab = (r) => `r = ${r}`;
  return tapPart("Now take only the geometric part. What is r?", lab(b), [`1/${b}`, C(t2), C(t2 - t1), C(-b)].map(lab), [geoTwoHint(g), geoRHint(g)]);
};
const splitARPart = (g) => ({ ...sumARPart(g.G.s, null, "Now take only the geometric part. "), hints: [geoTwoHint(g), "The first one is a.", geoRHint(g)] });
/* aFirst = a was not a step, so the first hint says what it is */
const splitGeoPart = (g, aFirst) => {
  const { G, n } = g, W = geoSumLines(G.s, n);
  return calcPart("What is the sum of the geometric part?", S(n), g.VG, [
    ...(aFirst ? [hintLines("We know r. a is the first term that you wrote out:", `a = ${C(G.s.a)}`)] : []),
    hintLines(formWhy(G.s.r), geoSumFormula(G.s.r)),
    placeSumAR(G.s, n),
    hintLines("Work out the power first, then the bracket at the top, and then the bottom:", W.pw, W.bottom, "Now divide the top by the bottom."),
  ]);
};
const totalPart = (x, y, V, say) => calcPart("What is the total?", "total", V, [say, hintLines("Add your two answers:", `${C(x)} + ${P(y)}`)]);
const splitTotal = (g) => totalPart(g.VG, g.VA, g.V, "We split one Σ into two sums. So now put them together again: the geometric sum plus the arithmetic sum.");
const splitParts = (g) => [splitPart(g), splitADPart(g), splitArithPart(g), splitRPart(g), splitGeoPart(g, true), splitTotal(g)];
const splitLess = (g) => [splitCountPart(g), splitADLess(g), splitArithPart(g), splitARPart(g), splitGeoPart(g), splitTotal(g)];
const longSplit = (build) => (g) => {
  const { A, G, n } = g, wa = sumWork({ s: A.s, n }), wg = geoSumLines(G.s, n);
  return longOf(CON_SPLIT, `Work out this sum:<br>${g.text}`, g.V, build(g), { answerLabel: `total = ${C(g.V)}`, solution: [
    { s: `${sg(g, G.expr)} + ${sg(g, A.expr)}`, r: `split it: the piece with ${g.v} in the exponent is geometric, the rest is arithmetic` },
    { s: sigmaNLine(g).concat(` = ${n}`), r: "top number − bottom number + 1. It is the same for both parts" },
    { s: `a = ${C(A.s.a)} and ${sigmaDLine(A)} = ${C(A.m)}`, r: "the arithmetic part" },
    { s: `${S(n)} = ${n}/2 [2(${C(A.s.a)}) + (${n} ${MINUS} 1)(${C(A.m)})]`, r: "substitute into the sum formula" },
    { s: `${wa.add} = ${C(g.VA)}`, r: "the sum of the arithmetic part" },
    { s: `a = ${C(G.s.a)} and ${sigmaDLine(G)} = ${G.b}`, r: "the geometric part" },
    { s: wg.sub, r: `r = ${G.b} is a whole number, so r comes first in the formula` },
    { s: `${wg.bottom} = ${C(g.VG)}`, r: "the sum of the geometric part" },
    { s: `total = ${C(g.VG)} + ${P(g.VA)} = ${C(g.V)}`, r: "add the two parts" },
  ] });
};

/* ============================================================
   7. two Σ's added: Σ A·rᵏ to ∞, and Σ A·rᵏ that stops
   ============================================================ */
/* every way with whole first terms and three exact answers, per r. 3/5 is the IEB's own r */
const RATIOS = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [4, 5]];
const found = new Map();
function choices(p, q) {
  const key = `${p}/${q}`;
  if (!found.has(key)) {
    const out = [], r = ratio(p, q);
    for (let A = q; A <= 900; A += q) for (const f1 of [0, 1]) for (const f2 of [2, 3]) for (let n = 4; n <= 8; n++) {
      const a1 = (A * p ** f1) / q ** f1, a2 = (A * p ** f2) / q ** f2;
      if (!Number.isInteger(a2) || a2 < 2) continue;
      const V1 = infTyped(a1, r), V2 = geoSn({ a: a2, r }, n);
      // the second term is shown too, so it must also be exact
      if (V1 != null && exact2(V2) && exact2((a2 * p) / q)) out.push({ A, f1, f2, n, a1, a2, r, V1, V2: Math.round(V2 * 100) / 100 });
    }
    found.set(key, out);
  }
  return found.get(key);
}
function dealTwo() {
  // the number of terms first: most of the exact ones have only 4
  const list = choices(...pick(RATIOS)), n = pick([...new Set(list.map((x) => x.n))]), g = pick(list.filter((x) => x.n === n)), v = pick(LETTERS), put = (k) => `${g.A} · ${pow(rBase(g.r), k)}`;
  const one = { v, from: g.f1, geo: true, put }, two = { v, from: g.f2, to: g.f2 + g.n - 1, geo: true, put };
  return { ...g, v, put, s1: makeGS(g.a1, g.r), s2: makeGS(g.a2, g.r), one, two, V: Math.round((g.V1 + g.V2) * 100) / 100,
    sig1: sigma(v, g.f1, INFTY, put(v)), sig2: sigma(v, g.f2, two.to, put(v)) };
}
const firstTwo = (g, s, from) => [`${g.put(from)} = ${C(s.terms[0])}`, `${g.put(from + 1)} = ${C(s.terms[1])}`];
const infOnePart = (g) => {
  const { s1, one } = g, L = infLines(s1), A = C(s1.a);
  return { ...calcPart("Start with the first Σ. What is its sum?", SINF, g.V1, [
    hintLines(`The ∞ above the first Σ means that we never stop adding. So find a and r for ${SINF}. Start at ${g.v} = ${one.from}, and write out the first two terms:`, ...firstTwo(g, s1, one.from), ...(one.from === 0 ? ["A power of 0 always gives 1."] : []),
      "The first one is a. To find r, divide the second term by the first term:", `r = ${C(s1.terms[1])}/${A} = ${rText(s1.r)}`),
    hintLines("r lies between −1 and 1, so the series converges. Write down the formula:", INF_FORMULA),
    hintLines("Put your value in the place of a:", infEq(A, `1 ${MINUS} r`), "In the same way, put your value in the place of r:", infEq(A, `1 ${MINUS} ${L.R}`)),
    hintLines("Work out the bottom:", L.bottomLine, "Then use KFC. Keep the top, Flip the bottom, and Change ÷ to ×:", L.kfc),
  ]) };
};
/* wrong ones: the top number as n, the + 1 forgotten, a of the first Σ */
const twoFactsPart = (g) => {
  const { s2, two, n } = g, r = rText(g.r), lab = (a, k) => `a = ${C(a)}, r = ${r} and n = ${k}`;
  return tapPart("Now the second Σ. What are a, r and n?", lab(s2.a, n), [lab(s2.a, two.to), lab(s2.a, n - 1), lab(g.a1, n)], [
    hintLines(sigmaStartAt(two), g.put(two.from)),
    hintLines(`${sigmaAIs(two)} Then find r. It is what we multiply by when ${g.v} goes up by 1:`, g.put(two.from + 1), g.put(two.from + 2)),
    "This Σ stops, so it has a number of terms, n. The top number is not always the number of terms.",
    hintLines(COUNT_RULE, sigmaNLine(two)),
  ]);
};
const twoPutPart = (g) => {
  const p = geoSumSubPart(g.s2, g.n, [], ["less", "mixed", "swapped"]);
  return { ...p, showsOwn: true, hints: [hintLines(formWhy(g.r), geoSumFormula(g.r)), "The power n belongs only to r. So do not multiply a and r with each other. The exponent is the number of terms itself, not one less.", placeSumAR(g.s2, g.n)] };
};
const twoSumPart = (g) => {
  const W = geoSumLines(g.s2, g.n);
  return calcPart("What is the sum of the second Σ?", S(g.n), g.V2, [
    hintLines("Work out the power first:", W.pw, W.power), hintLines("Now work out the bracket at the top:", W.top), hintLines("Then work out the bottom:", W.bottom),
    "Now work out the fraction: the top divided by the bottom. You can type it into your calculator just like that, with the fraction key.",
  ]);
};
const twoParts = (g) => [infOnePart(g), twoFactsPart(g), twoPutPart(g), twoSumPart(g), totalPart(g.V1, g.V2, g.V, "There is a + between the two Σ's. So add the two sums.")];
const longTwo = (g) => {
  const { s1, s2, n } = g, L = infLines(s1), W = geoSumLines(s2, n), r = rText(g.r);
  return longOf(CON_TWO, `Work out:<br>${g.sig1} + ${g.sig2}`, g.V, twoParts(g), { answerLabel: `total = ${C(g.V)}`, solution: [
    { s: `a = ${C(s1.a)} and r = ${r}`, r: `the first Σ: put in ${g.v} = ${g.f1}` },
    { s: L.check, r: "so the first Σ converges, and we use the sum to infinity" },
    { s: L.put, r: "substitute a and r" },
    { s: L.ans, r: "the sum of the first Σ" },
    { s: `a = ${C(s2.a)}, r = ${r} and ${sigmaNLine(g.two)} = ${n}`, r: `the second Σ: put in ${g.v} = ${g.f2}, then top number − bottom number + 1` },
    formStep(g.r),
    { s: W.sub, r: `substitute a, r and n = ${n}` },
    { s: W.bottom, r: "work out the top and the bottom" },
    { s: `${S(n)} = ${C(g.V2)}`, r: "the sum of the second Σ" },
    { s: `total = ${C(g.V1)} + ${C(g.V2)} = ${C(g.V)}`, r: "add the two sums" },
  ] });
};

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["logTerms", CON_LOG, () => dealLog(false), longLog, logParts],
  ["logWords", CON_LOG, () => dealLog(true), longLog, logParts],
  ["circleLength", CON_CIRC, dealLength, longLength, lengthParts],
  ["circleArea", CON_CIRC, dealArea, longArea, areaParts],
  ["sigmaSplit", CON_SPLIT, () => dealSplit(false), longSplit(splitParts), splitParts],
  ["sigmaSplitStart", CON_SPLIT, () => dealSplit(true), longSplit(splitLess), splitLess],
  ["sigmaTwo", CON_TWO, dealTwo, longTwo, twoParts],
];

export const questSq12 = {
  id: "sq12",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => ({ id, concept, gen: () => guarded(() => { const g = deal(); return inSteps(long(g), parts(g)); }) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => long(deal())) })),
};
