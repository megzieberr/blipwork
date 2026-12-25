/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq7 — Sums with a twist
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 7: Sₙ given as a formula; a sum and two
   terms given together. Built 23 Dec 2026 (round worker, spec R11). The
   shape and the wording follow sq5 and sq6 (both play-tested).

   Megan's method (her Gr12 booklet, and her own worked copies):
     (a) Sₙ given, e.g. Sₙ = 4n² + 3n: a term is Tₖ = Sₖ − Sₖ₋₁ (work out
         both sums first, then subtract); a = T₁ = S₁; then the value of a
         term goes into Tₙ = a + (n − 1)d and gives d; then build Tₙ. On
         her page that term is T₅₀, because the page asked for it just
         before. Here it is T₂: the same steps with small numbers.
     (b) a sum and two terms added: the sum into the Sₙ formula, divide the
         n/2 out: ① number = 2a + …d. Write the two terms out and add:
         ② number = 2a + …d. ① − ②: 2a goes away. Then substitute for a,
         build Tₙ, and answer the question. The number stays on the left.
     (c) geometric, r and a sum given, find a: work out the bottom, multiply
         both sides by it, then divide both sides by the whole bracket.

   An Sₙ formula never gets a constant term (then T₁ = S₁ would break the
   pattern). In (b) the two equations never have the same number of d's, so
   there is always exactly one a and one d. n is even there, so n/2 is whole.

   One small step per hint, no hint holds the answer (guarded()).
   Seven questions. English only. Fresh numbers on every call.

   24 Dec 2026 (GR12-STEPS-SPEC.md): all seven have more than 4 hints, so all
   seven are STEP problems. Each has a dealer (the numbers), longX() (the old
   one-answer question, kept for the exam quizzes) and stepsX(). In (a) the big
   idea, Tₖ = Sₖ − Sₖ₋₁, is a step of its own every time. mixFindTerm goes all the
   way from two facts to a term in 7 steps: lines that mixFindD asked for one by
   one are joined there.
   ============================================================ */
import { mc } from "./_shared.js";
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  T, S, P, ord, chain, guarded, MINUS, nTerm, tailNum, simplest, withHints, hintLines, undo,
  pow, ratio, rText, rBase, ratioPow, SUM_FORMULA, makeAS, quadN,
  frac, rFirst, geoSumRhs, geoMixedRhs, geoSumFormula, formWhy,
  inSteps, calcPart, tapPart, dividePart, bracketPart, simplestPart, sumCountPart, geoSumWhyPart,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_GIVEN = "sqSumGiven";
const CON_MIX = "sqSumTwoTerms";
const CON_GEO = "sqGeoSumFindA";

/* ============================================================
   (a) Sₙ is given as a formula: Sₙ = pn² + qn
   Then a = p + q and d = 2p.
   ============================================================ */
function randSn() {
  for (;;) {
    const up = pick([true, false]);
    const p = up ? randInt(1, 6) : -randInt(1, 5);
    const q = up ? pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) : randInt(6, 30);
    const a = p + q, d = 2 * p;
    if (a === 0 || a === d || (p === 1 && q === -2)) continue;   // a = 0: T₂ would be S₂; the last one is hers
    return { ...makeAS(a, d), p, q, rule: `Sₙ = ${quadN(p, q, 0)}` };
  }
}
/* every line of "work out Sₖ from the formula" */
function snLines(f, k) {
  const { p, q } = f, sn = S(k);
  const front = (inside) => (p === 1 ? inside : p === -1 ? `${MINUS}${inside}` : `${C(p)}${inside}`);
  const back = `${q < 0 ? ` ${MINUS} ` : " + "}${Math.abs(q)}(${k})`;
  return {
    sub: `${sn} = ${front(`(${k})²`)}${back}`,
    power: `${sn} = ${front(Math.abs(p) === 1 ? C(k * k) : `(${k * k})`)}${back}`,
    mult: `${sn} = ${C(p * k * k)}${tailNum(q * k)}`,
    value: `${sn} = ${C(f.Sn(k))}`,
    last: q * k < 0 ? "subtract" : "add",
  };
}
/* two hints: put k in, then work it out (1² needs no line of its own) */
const sumHints = (f, k, say, power = k !== 1) => {
  const L = snLines(f, k);
  return [
    hintLines(say, L.sub),
    hintLines(`Work it out. ${k === 1 ? "Multiply first" : "The power first, then multiply"}, then ${L.last}:`, ...(power ? [L.power] : []), L.mult, L.value),
  ];
};
const sumSteps = (f, k) => {
  const L = snLines(f, k);
  return [{ s: L.sub, r: `put n = ${k} into the Sₙ formula` }, { s: L.mult, r: k === 1 ? "multiply" : "the power first, then multiply" }, { s: L.value }];
};
const givenSn = (f) => `The sum of the first n terms of an arithmetic series is:<br><b>${f.rule}</b>`;
const minusLine = (f, k) => `${T(k)} = ${C(f.Sn(k))} ${MINUS} ${P(f.Sn(k - 1))}`;
const minusSay = (f, k) => (f.Sn(k - 1) < 0
  ? `Now put the two sums in. ${S(k - 1)} is negative, so put it in a bracket:`
  : "Now put the two sums in:");
const minusEnd = (f, k) => (f.Sn(k - 1) < 0
  ? `Now work it out. If you subtract a negative number, then you add. That gives you ${T(k)}.`
  : `Now subtract. That gives you ${T(k)}.`);


/* ---------- the steps when Sₙ is given ---------- */
/* wrong lines { label, value }: never one that is equal to the right value */
const notEqual = (value, list) => list.filter((o) => Math.abs(o.value - value) > 1e-9).map((o) => o.label);
/* k in the place of n. Wrong lines: the square forgotten, the sign of the second piece
   lost, the power over the number in front too, k put in only once as k − 1 */
const putKPart = (f, k) => {
  const { p, q } = f, line = (x, y = q, m = k) => `${S(k)} = ${x}${y < 0 ? ` ${MINUS} ` : " + "}${Math.abs(y)}(${m})`;
  const front = p === 1 ? "" : p === -1 ? MINUS : C(p);
  return tapPart(`Put n = ${k} into the Sₙ formula. Which line is right?`, snLines(f, k).sub, notEqual(f.Sn(k), [
    { label: line(`${front}(${k})`), value: p * k + q * k },
    ...(Math.abs(p) === 1 ? [] : [{ label: line(`(${C(p)} · ${k})²`), value: (p * k) ** 2 + q * k }]),
    { label: line(`${front}(${k})²`, -q), value: p * k * k - q * k },
    { label: line(`${front}(${k})²`, q, k - 1), value: p * k * k + q * (k - 1) },
  ]), [
    `n is in two places in the formula, so ${k} goes in twice.`,
    "Only n changes. The power stays, and the numbers in front of n² and n stay.",
  ]);
};
/* the n² piece alone. p = 1 has nothing to multiply by */
const squarePart = (f, k) => {
  const { p } = f, piece = `${p === 1 ? "" : p === -1 ? MINUS : C(p)}(${k})²`;
  return calcPart(`Work out the first piece. What is ${piece}?`, piece, p * k * k, p === 1 ? [`The power 2 means: write down ${k} two times, and multiply them.`] : [
    hintLines("Work out the power first. It belongs only to the number in the bracket:", `(${k})² = ${k * k}`),
    p === -1 ? "Now put the minus in front of it." : `Now multiply that by ${C(p)}.`,
  ]);
};
const lastWord = (f, k) => `Now ${snLines(f, k).last}.`;
/* Sₖ from the formula, in one step */
const sumPart = (f, k, say) => {
  const L = snLines(f, k);
  return calcPart(`${say} What is ${S(k)}?`, S(k), f.Sn(k), [
    hintLines(`Put ${k} in the place of n:`, L.sub),
    ...(k === 1 ? [] : [hintLines("Work out the power first. It belongs only to the number in the bracket:", L.power)]),
    hintLines(k === 1 ? "Multiply first:" : "Now multiply:", L.mult),
    lastWord(f, k),
  ]);
};
/* the big idea: Tₖ = Sₖ − Sₖ₋₁. Wrong lines for T₂: S₂ used as if it were T₂, the wrong
   way round, added. For a bigger term: only S₁ or only one term taken away, one term too far */
const ideaPart = (f, k, lead = "") => {
  const m = k - 1, t = T(k), line = (x, y, value) => ({ label: `${t} = ${x} ${MINUS} ${y}`, value }), { Sn, Tn } = f;
  const right = `${t} = ${S(k)} ${MINUS} ${S(m)}`, turned = line(S(m), S(k), -Tn(k));
  if (k === 2) return tapPart(`${lead}Which line leaves us with only T₂?`, right,
    notEqual(Tn(2), [{ label: "T₂ = S₂", value: Sn(2) }, turned, { label: "T₂ = S₂ + S₁", value: Sn(2) + Sn(1) }]), [
      hintLines("S₂ is not the second term. S₂ is the first two terms added:", "S₂ = T₁ + T₂"),
      hintLines("S₁ has only one term in it. So S₁ is the first term itself:", "S₁ = T₁"),
      "We want T₂ alone. Look at S₂. Which piece must go away?",
    ]);
  return tapPart(`${lead}What must we subtract to be left with only ${t}?`, right,
    notEqual(Tn(k), [line(S(k), S(1), Sn(k) - Sn(1)), line(S(k), T(m), Sn(k) - Tn(m)), line(S(k + 1), S(k), Tn(k + 1)), turned]), [
      hintLines(`${S(k)} is not the ${ord(k)} term. ${S(k)} is the first ${k} terms added:`, `${S(k)} = T₁ + T₂ + … + ${T(m)} + ${t}`),
      `We want ${t} alone. So all the terms before it must go away.`,
      `How many terms come before ${t}? We need the sum of exactly those terms.`,
    ]);
};
/* the two sums are known: subtract */
const minusPart = (f, k) => calcPart(`Now subtract. What is ${T(k)}?`, T(k), f.Tn(k), [hintLines(minusSay(f, k), minusLine(f, k)),
  f.Sn(k - 1) < 0 ? "Now work it out. If you subtract a negative number, then you add." : "Now work it out. Subtract the second number from the first one."]);

/* ---------- 1. a sum from the formula ---------- */
function dealSum() {
  let f, k;
  do { f = randSn(); k = randInt(4, 9); } while (f.Sn(k) === 0);
  return { f, k };
}
function longSum({ f, k }) {
  const L = snLines(f, k);
  const q = calcQ(CON_GIVEN,
    `${givenSn(f)}<br>Find the sum of the first ${k} terms, ${S(k)}.`,
    f.Sn(k),
    { dp: 0, allowNeg: true, answerLabel: L.value,
      solution: [
        { s: `n = ${k}`, r: `we add the first ${k} terms` },
        { s: L.sub, r: `put ${k} in the place of n, in both places` },
        { s: L.power, r: "the power first" },
        { s: L.mult, r: "then multiply" },
        { s: L.value, r: `then ${L.last}` },
      ] });
  return withHints(q, [
    "Sₙ means the sum of the first n terms. Here the formula for the sum is given to you. So you do not need a or d.",
    hintLines(`We add the first ${k} terms. So the number of terms is:`, `n = ${k}`),
    hintLines(`Put ${k} in the place of n. n is in two places, so ${k} goes in twice:`, L.sub),
    hintLines("Work out the power first. It belongs only to the number in the bracket:", L.power),
    hintLines("Now multiply:", L.mult),
    `Now ${L.last}. That gives you ${S(k)}.`,
  ]);
}
/* the first problem of its kind: every line gets its own step */
const stepsSum = ({ f, k }) => inSteps(longSum({ f, k }), [
  sumCountPart(k), putKPart(f, k), squarePart(f, k),
  calcPart(`What is ${S(k)}?`, S(k), f.Sn(k), [
    hintLines("Now the second piece. Work out:", `${Math.abs(f.q)}(${k})`),
    hintLines("Put the two numbers into your line:", snLines(f, k).mult),
    lastWord(f, k),
  ]),
]);

/* ---------- 2. the second term ---------- */
function dealSecond() {
  let f;
  do f = randSn(); while (f.Tn(2) === 0);
  return { f };
}
function longSecond({ f }) {
  const ans = f.Tn(2);
  const q = calcQ(CON_GIVEN,
    `${givenSn(f)}<br>Find the second term, T₂.`,
    ans,
    { dp: 0, allowNeg: true, answerLabel: `T₂ = ${C(ans)}`,
      solution: [
        { s: `T₂ = S₂ ${MINUS} S₁`, r: "S₂ = T₁ + T₂ and S₁ = T₁, so if we subtract, only T₂ is left" },
        ...sumSteps(f, 2), ...sumSteps(f, 1),
        { s: minusLine(f, 2), r: "put the two sums in" },
        { s: `T₂ = ${C(ans)}` },
      ] });
  return withHints(q, [
    hintLines("S₂ is not the second term. S₂ is the first two terms added:", "S₂ = T₁ + T₂"),
    hintLines("S₁ has only one term in it. So S₁ is the first term itself:", "S₁ = T₁"),
    hintLines("We want T₂ alone. So if we take S₁ away from S₂, then T₁ is gone and only T₂ is left:", `T₂ = S₂ ${MINUS} S₁`),
    ...sumHints(f, 2, "Find S₂ first. Put 2 in the place of n:"),
    ...sumHints(f, 1, "Now find S₁. Put 1 in the place of n:"),
    hintLines(minusSay(f, 2), minusLine(f, 2)),
    minusEnd(f, 2),
  ]);
}
const stepsSecond = ({ f }) => inSteps(longSecond({ f }), [
  ideaPart(f, 2), sumPart(f, 2, "Work out the first sum."), sumPart(f, 1, "Now the other sum."), minusPart(f, 2),
]);

/* ---------- 3. a bigger term ---------- */
function dealBig() {
  let f, k;
  do { f = randSn(); k = randInt(15, 45); } while (f.Tn(k) === 0 || f.Sn(k) === 0 || f.Sn(k - 1) === 0);
  return { f, k };
}
function longBig({ f, k }) {
  const ans = f.Tn(k), m = k - 1;
  const q = calcQ(CON_GIVEN,
    `${givenSn(f)}<br>Find the ${ord(k)} term, ${T(k)}.`,
    ans,
    { dp: 0, allowNeg: true, answerLabel: `${T(k)} = ${C(ans)}`,
      solution: [
        { s: `${T(k)} = ${S(k)} ${MINUS} ${S(m)}`, r: `take the first ${m} terms away from the first ${k} terms: only the ${ord(k)} term is left` },
        ...sumSteps(f, k), ...sumSteps(f, m),
        { s: minusLine(f, k), r: "put the two sums in" },
        { s: `${T(k)} = ${C(ans)}` },
      ] });
  return withHints(q, [
    hintLines(`${S(k)} is not the ${ord(k)} term. ${S(k)} is the first ${k} terms added:`, `${S(k)} = T₁ + T₂ + … + ${T(m)} + ${T(k)}`),
    hintLines(`${S(m)} stops one term earlier. It is the first ${m} terms added:`, `${S(m)} = T₁ + T₂ + … + ${T(m)}`),
    hintLines(`So if we take ${S(m)} away from ${S(k)}, then the first ${m} terms are gone. Only the ${ord(k)} term is left:`, `${T(k)} = ${S(k)} ${MINUS} ${S(m)}`),
    ...sumHints(f, k, `Find ${S(k)} first. Put ${k} in the place of n:`),
    ...sumHints(f, m, `Now find ${S(m)}. Put ${m} in the place of n:`),
    hintLines(minusSay(f, k), minusLine(f, k)),
    minusEnd(f, k),
  ]);
}
const stepsBig = ({ f, k }) => inSteps(longBig({ f, k }), [
  ideaPart(f, k), sumPart(f, k, "Work out the first sum."), sumPart(f, k - 1, "Now the other sum."), minusPart(f, k),
]);

/* ---------- 4. the general term ---------- */
function wrongRules(f) {
  const { a, d } = f, dBad = f.Sn(2) - a;
  return [
    `Tₙ = ${simplest(d, a)}`,                              // n in the place of n − 1
    dBad === 0 ? chain(f).simple : `Tₙ = ${simplest(dBad, a - dBad)}`,   // S₂ used as if it were T₂
    `Tₙ = ${simplest(a, d - a)}`,                          // a and d swapped
  ];
}
function dealTn() {
  let f;
  do f = randSn(); while (f.Tn(2) === 0 || new Set([chain(f).simple, ...wrongRules(f)]).size < 4);
  return { f };
}
/* from T₂ = a + (2 − 1)d to d, shared by both versions */
const dFromT2 = ({ a, Tn }) => ({ put: `${C(Tn(2))} = ${C(a)} + (2 ${MINUS} 1)d`, one: `${C(Tn(2))} = ${C(a)} + d` });
function longTn({ f }) {
  const ch = chain(f), { a, d } = f, A = C(a), t2 = f.Tn(2), right = ch.simple, wrongs = wrongRules(f), { put, one } = dFromT2(f);
  const q = mc(CON_GIVEN, `${givenSn(f)}<br>Which formula gives the general term, Tₙ?`, right, wrongs,
    { answerLabel: right,
      solution: [
        { s: "a = T₁ = S₁", r: "the first sum has only the first term in it" },
        ...sumSteps(f, 1).slice(0, 2),
        { s: `a = ${A}` },
        { s: `T₂ = S₂ ${MINUS} S₁`, r: "we need one more term to find d" },
        ...sumSteps(f, 2),
        { s: minusLine(f, 2), r: "put the two sums in" },
        { s: `T₂ = ${C(t2)}` },
        { s: put, r: "put a, n = 2 and T₂ into Tₙ = a + (n − 1)d" },
        { s: `d = ${C(d)}`, r: undo(a) },
        { s: ch.subst, r: "put a and d into the formula" },
        { s: ch.expanded, r: "multiply out the bracket" },
        { s: right, r: "simplest form" },
      ] });
  return withHints(q, [
    hintLines("The formula for a term needs a and d. So we find a first, and then d:", ch.formula),
    hintLines("The first sum has only one term in it. So S₁ is the first term, and the first term is a:", "a = T₁ = S₁"),
    hintLines("Put 1 in the place of n in the Sₙ formula:", snLines(f, 1).sub),
    hintLines(`Work it out. Multiply first, then ${snLines(f, 1).last}. Now you have a:`, snLines(f, 1).mult, `a = ${A}`),
    hintLines("To find d, we need one more term. T₂ is the easiest one. If we take S₁ away from S₂, then only T₂ is left:", `T₂ = S₂ ${MINUS} S₁`),
    ...sumHints(f, 2, "Put 2 in the place of n in the Sₙ formula:"),
    hintLines(`Put the two sums in, and work it out${a < 0 ? ". S₁ is negative, so put it in a bracket" : ""}:`, minusLine(f, 2), `T₂ = ${C(t2)}`),
    hintLines("Now use the formula for a term. T₂ is the second term, so put 2 in the place of n:", `T₂ = a + (2 ${MINUS} 1)d`),
    hintLines(`Put ${C(t2)} in the place of T₂, and ${A} in the place of a. Keep d unknown:`, put),
    hintLines("Work out the bracket. 1 times d is just d:", one),
    hintLines(`We want d alone. So ${undo(a)}:`, `${C(d)} = d`),
    hintLines("Now you have a and d. Put them into the formula:", ch.subst),
    "Now multiply out the bracket. Then add the plain numbers to get the simplest form.",
  ]);
}
/* a = S₁, and T₂ = S₂ − S₁ gives d. The two sums are known work now: one step each */
const stepsTn = ({ f }) => {
  const { a, d } = f, ch = chain(f), L = snLines(f, 1), { put, one } = dFromT2(f), open = bracketPart(f);
  return inSteps(longTn({ f }), [
    calcPart("What is a?", "a", a, [
      hintLines("The formula for a term needs a and d:", ch.formula),
      hintLines("The first sum has only one term in it. So S₁ is the first term, and the first term is a:", "a = T₁ = S₁"),
      hintLines("Put 1 in the place of n in the Sₙ formula:", L.sub),
      hintLines(`Work it out. Multiply first, then ${L.last}:`, L.mult),
    ]),
    ideaPart(f, 2, "To find d, we need one more term. "),
    calcPart("What is T₂?", "T₂", f.Tn(2), [
      ...sumHints(f, 2, "Find S₂ first. Put 2 in the place of n in the Sₙ formula:", false),
      hintLines(minusSay(f, 2), minusLine(f, 2)),
      ...(a < 0 ? ["Now work it out. If you subtract a negative number, then you add."] : []),
    ]),
    calcPart("Now use T₂ to find d. What is d?", "d", d, [
      hintLines("Use the formula for a term. T₂ is the second term, so put 2 in the place of n:", `T₂ = a + (2 ${MINUS} 1)d`),
      /* Janko, 25 Dec 2026: say where both sides come from */
      hintLines(`We calculated that a is ${C(a)}. So with n = 2, we know:`, `T₂ = ${C(a)} + (2 ${MINUS} 1)d`,
        `We also know that T₂ = ${C(f.Tn(2))}. So we can do the following, and only d is unknown:`, put),
      hintLines("Work out the bracket. 1 times d is just d:", one),
      `We want d alone. So ${undo(a)}.`,
    ]),
    { ...open, ask: "Put a and d into the formula, and multiply out the bracket. Which line is right?",
      hints: [hintLines("Now you have a and d. Put them into the formula:", ch.subst), ...open.hints] },
    simplestPart(f),
  ]);
};

/* ============================================================
   (b) a sum and two terms given together
   ============================================================ */
/* a half stays a fraction in the working: 5/2, never 2,5 (her pages) */
const H = (v) => (Number.isInteger(v) ? C(v) : `${C(2 * v)}/2`);
const tailH = (v) => (v === 0 ? "" : `${v < 0 ? ` ${MINUS} ` : " + "}${H(Math.abs(v))}`);
const ds = (k) => (k === 1 ? "d" : `${k}d`);          // "d", "5d"
const termOut = (k) => `a + ${ds(k - 1)}`;            // the k-th term, k > 1

function randMix() {
  for (;;) {
    const up = [3, 4, 5, 6, 7, 8, 9];
    const d = pick([...up, ...up, -2, -3, -4, -5, -6, -7]);   // same reason as in sq2: guarded() throws away more positives
    const a = pick([1, 1, 2]) === 2 ? randInt(-9, 15) + 0.5 : randInt(-15, 25);
    const n = 2 * randInt(4, 10), i = randInt(2, 5), j = i + randInt(2, 6);
    const c1 = n - 1, c2 = i + j - 2, gap = c1 - c2;
    const s = makeAS(a, d), V = s.Sn(n), W = s.Tn(i) + s.Tn(j), E = (2 * V) / n;
    if (gap < 2 || gap > 9 || a === 0 || V === 0 || W === 0 || E === 0) continue;
    return { ...s, n, i, j, c1, c2, gap, V, W, E, half: n / 2 };
  }
}
const givenMix = (s) => `In an arithmetic series:<br><b>${S(s.n)} = ${C(s.V)}</b> and <b>${T(s.i)} + ${T(s.j)} = ${C(s.W)}</b>`;

function mixLines(s) {
  const { n, i, j, c1, c2, V, W, E, half, gap, a, d } = s, br = `n/2 [2a + (n ${MINUS} 1)d]`.replace(/n/g, n);
  const right1 = `2a + ${c1}d`, right2 = `2a + ${c2}d`;
  return {
    putN: `${S(n)} = ${br}`,
    putV: `${C(V)} = ${br}`,
    half: `${C(V)} = ${half}(${right1})`,
    e1: `①  ${C(E)} = ${right1}`,
    ti: `${T(i)} = ${termOut(i)}`,
    tj: `${T(j)} = ${termOut(j)}`,
    add: `${C(W)} = ${termOut(i)} + ${termOut(j)}`,
    e2: `②  ${C(W)} = ${right2}`,
    minus: `${C(E)} ${MINUS} ${P(W)} = ${right1} ${MINUS} (${right2})`,
    open: `${C(E)}${tailNum(-W)} = ${right1} ${MINUS} 2a ${MINUS} ${c2}d`,
    left: `${C(E - W)} = ${gap}d`,
    dIs: `d = ${C(d)}`,
    put: `${C(W)} = 2a + ${c2}(${C(d)})`,
    mult: `${C(W)} = 2a${tailNum(c2 * d)}`,
    twoA: `${C(2 * a)} = 2a`,
    aIs: `a = ${H(a)}`,
    subst: `Tₙ = ${H(a)} + (n ${MINUS} 1)(${C(d)})`,
    expanded: `Tₙ = ${H(a)}${d < 0 ? ` ${MINUS} ` : " + "}${nTerm(Math.abs(d))}${tailNum(-d)}`,
    simple: `Tₙ = ${nTerm(d)}${tailH(a - d)}`,
  };
}
const TWO_FACTS = "There are two unknowns, a and d. So we need two equations. The question gives us two facts, and each fact gives us one equation.";
const WHY_2A = "We can only solve for one unknown at a time. So first we get rid of one of them. Both equations have 2a, so a is the easy one to get rid of.";
/* the hints up to "number = gap·d" */
function mixHints(s) {
  const L = mixLines(s), { n, i, j, half } = s;
  return [
    TWO_FACTS,
    hintLines("Start with the sum. Write down the sum formula:", SUM_FORMULA),
    hintLines(`${S(n)} is the sum of the first ${n} terms, so n = ${n}. Put ${n} in the place of n first. Then put ${C(s.V)} in the place of ${S(n)}:`, L.putN, L.putV),
    hintLines(`Work out ${n}/2 and the small bracket:`, L.half),
    hintLines(`We want the bracket alone. It is multiplied by ${half}, so divide both sides by ${half}. This is our first equation:`, L.e1),
    hintLines("Now the second fact. Write each term with a and d. The number of d's is always one less than the number of the term:", L.ti, L.tj),
    hintLines(`The question says that these two terms add up to ${C(s.W)}. So add them, and make the answer equal to ${C(s.W)}:`, L.add),
    hintLines("Add the like terms. This is our second equation:", L.e2),
    WHY_2A,
    hintLines("If we subtract equation ② from equation ①, then the 2a disappears. Put a bracket around the whole right side of equation ②:", L.minus),
    hintLines("Remove the bracket. The minus changes the sign of everything inside the bracket:", L.open),
    hintLines(`As we see above, we got 2a ${MINUS} 2a, which gives 0 (it cancels). So only d is left:`, L.left),
  ];
}
function mixSteps(s) {
  const L = mixLines(s), { n, i, j, half } = s;
  return [
    { s: L.putV, r: `the first fact: put n = ${n} and the sum into the sum formula` },
    { s: L.half, r: `work out ${n}/2 and the small bracket` },
    { s: L.e1, r: `divide both sides by ${half}` },
    { s: L.add, r: `the second fact: ${L.ti} and ${L.tj}` },
    { s: L.e2, r: "add the like terms" },
    { s: L.minus, r: "elimination: equation ① minus equation ②" },
    { s: L.left, r: "2a disappears" },
    { s: L.dIs, r: `divide both sides by ${s.gap}` },
  ];
}

/* ---------- the steps from two facts ---------- */
/* the value of xa + yd at the real a and d: a wrong line may never be true */
const adv = (s, x, y) => x * s.a + y * s.d;
/* the sum into the formula. Wrong lines: the sum used as if it were a term, a not
   multiplied by 2, n in the place of n − 1 */
const sumFactPart = (s) => {
  const { n, c1, V, half } = s, L = mixLines(s), line = (inside) => `${C(V)} = ${n}/2 [${inside}]`;
  return tapPart("Start with the sum. Put what we know into the sum formula. Which line is right?", L.putV, notEqual(V, [
    { label: `${C(V)} = a + (${n} ${MINUS} 1)d`, value: adv(s, 1, c1) },
    { label: line(`a + (${n} ${MINUS} 1)d`), value: half * adv(s, 1, c1) },
    { label: line(`2a + (${n})d`), value: half * adv(s, 2, n) },
  ]), [
    TWO_FACTS,
    hintLines("Write down the sum formula:", SUM_FORMULA),
    hintLines(`${S(n)} is the sum of the first ${n} terms, so n = ${n}. Put ${n} in the place of n:`, L.putN),
    `The sum is ${C(V)}. So put ${C(V)} in the place of ${S(n)}.`,
  ]);
};
/* equation ①. from: "line" = the sum is already in the formula; "fact" = from the start.
   Wrong lines from "line": the left side not divided, multiplied, half subtracted.
   From "fact": not divided, n in the place of n − 1, a not multiplied by 2 */
const e1Part = (s, from = "line") => {
  const { n, c1, V, E, half } = s, L = mixLines(s), eq = (v, x = 2, y = c1) => ({ label: `①  ${C(v)} = ${x === 1 ? "a" : `${x}a`} + ${y}d`, value: adv(s, x, y) - v });
  const start = from === "fact";
  const work = hintLines(`Work out ${n}/2 and the small bracket:`, L.half);
  const over = `We want the bracket alone. It is multiplied by ${half}, so divide both sides by ${half}`;
  return tapPart(start ? `First, let's write an equation with the information given about the sum (${S(n)} = ${C(V)}). Make it as simple as you can. Which equation do we get?` : "Now get the bracket alone. Which equation do we get?", L.e1,
    notEqual(0, start ? [eq(V), eq(E, 2, n), eq(E, 1)] : [eq(V), eq(V * half), eq(V - half)]), start ? [
      TWO_FACTS,
      hintLines(`Write down the sum formula. Then put in n = ${n} and the sum:`, SUM_FORMULA, L.putV),
      work, `${over}.`,
    ] : [work, `${over}.`, hintLines("On the left, work out:", `${C(V)} ÷ ${half}`)]);
};
/* equation ②. Wrong lines: n in the place of n − 1, only one a, the d's multiplied, one d too few */
const e2Part = (s) => {
  const { i, j, c2, W } = s, L = mixLines(s), eq = (x, y) => ({ label: `②  ${C(W)} = ${x === 1 ? "a" : `${x}a`} + ${y}d`, value: adv(s, x, y) });
  return tapPart(`Now the second fact. Write ${T(i)} + ${T(j)} with a and d. Which equation do we get?`, L.e2,
    notEqual(W, [eq(2, i + j), eq(1, c2), eq(2, (i - 1) * (j - 1)), eq(2, c2 - 1)]), [
      hintLines("Write each term with a and d. The number of d's is always one less than the number of the term:", L.ti, L.tj),
      hintLines(`The question says that these two terms add up to ${C(W)}. So add them, and make the answer equal to ${C(W)}:`, L.add),
      hintLines("Add the like terms. Work out:", "a + a", `${ds(i - 1)} + ${ds(j - 1)}`),
    ]);
};
/* wrong lines: no bracket, added (true, but a is still there), the two numbers the wrong way round */
const mixMinusPart = (s) => {
  const { c1, c2, W, E } = s, top = `2a + ${c1}d`, low = `2a + ${c2}d`;
  return tapPart("Now we get rid of 2a. Which line does that in the right way?", mixLines(s).minus, [
    `${C(E)} ${MINUS} ${P(W)} = ${top} ${MINUS} ${low}`,
    `${C(E)} + ${P(W)} = ${top} + (${low})`,
    `${C(W)} ${MINUS} ${P(E)} = ${top} ${MINUS} (${low})`,
  ], [
    WHY_2A,
    "If we subtract equation ② from equation ①, then the 2a disappears.",
    "Put a bracket around the whole right side of equation ②.",
  ]);
};
/* number = gap·d. from: "minus" = the subtraction is already there; "eqs" = the whole way.
   Wrong lines: 2a did not cancel, the d's added, the numbers added */
const mixLeftPart = (s, from = "minus") => {
  const { c1, c2, gap, W, E } = s, L = mixLines(s), D = C(E - W);
  const cancel = `As we see above, we got 2a ${MINUS} 2a, which gives 0 (it cancels). So only d is left.`;
  const open = hintLines("Remove the bracket. The minus changes the sign of everything inside the bracket:", L.open);
  return tapPart(from === "eqs" ? "Now we get rid of 2a. Which line is left?" : "Remove the bracket and add the like terms. Which line is right?", L.left, notEqual(0, [
    { label: `${D} = 2a + ${gap}d`, value: 2 * s.a },
    { label: `${D} = ${c1 + c2}d`, value: 2 * c2 * s.d },
    { label: `${C(E + W)} = ${gap}d`, value: 2 * W },
  ]), from === "eqs" ? [
    WHY_2A,
    hintLines("If we subtract equation ② from equation ①, then the 2a disappears. Put a bracket around the whole right side of equation ②:", L.minus),
    open, cancel,
  ] : [open, cancel, hintLines("Now work out each side:", `${C(E)}${tailNum(-W)}`, `${c1}d ${MINUS} ${c2}d`)]);
};
const mixDPart = (s) => dividePart("d", s.gap, s.E - s.W, s.d);
/* a. A whole a is typed. A half is tapped: it goes into the formula as a fraction.
   Wrong ones: 2a not divided, the sign lost, the d piece taken over without its sign change */
const mixAPart = (s) => {
  const { a, d, c2, W } = s, L = mixLines(s), whole = Number.isInteger(a), ask = "Now we need a. What is a?";
  const hints = [
    hintLines(`Put ${C(d)} in the place of d in equation ②, because it has fewer d's:`, L.put),
    hintLines("Multiply:", L.mult),
    `We want 2a alone. So ${undo(c2 * d)}.`,
    `Then divide both sides by 2.${whole ? "" : " The answer is a fraction, so keep it as a fraction."}`,
  ];
  return whole ? calcPart(ask, "a", a, hints)
    : tapPart(ask, L.aIs, [2 * a, -a, (W + c2 * d) / 2].filter((v) => v !== a).map((v) => `a = ${H(v)}`), hints);
};
/* the simplest form, with a half as a fraction. Wrong ones, by value: the −1 forgotten,
   the sign of the last number lost, the subtraction the wrong way round, unlike terms added */
const mixRulePart = (s) => {
  const { a, d } = s, L = mixLines(s), c = a - d, seen = new Set([`${d}|${c}`]), wrongs = [];
  for (const [x, y] of [[d, a], [d, a + d], [d, -c], ...(Number.isInteger(a) ? [[a + d, -d]] : [])]) {
    if (x === 0 || seen.has(`${x}|${y}`)) continue;
    seen.add(`${x}|${y}`); wrongs.push(`Tₙ = ${nTerm(x)}${tailH(y)}`);
  }
  return tapPart("What is Tₙ in its simplest form?", L.simple, wrongs, [
    hintLines("Now you have a and d. Put them into the formula for a term, Tₙ = a + (n − 1)d:", L.subst),
    hintLines("Multiply out the bracket:", L.expanded),
    "Now add the plain numbers together. Keep the n term in front.",
    hintLines(`The plain numbers are the ones without an n.${Number.isInteger(a) ? "" : " You can type them into your calculator with the fraction key."} Work out:`, `${H(a)}${tailNum(-d)}`),
  ]);
};

/* ---------- 5. find d ---------- */
const dealMixD = () => ({ s: randMix() });
function longMixD({ s }) {
  const q = calcQ(CON_MIX, `${givenMix(s)}<br>Find the constant difference, d.`, s.d,
    { dp: 0, allowNeg: true, answerLabel: `d = ${C(s.d)}`, solution: mixSteps(s) });
  return withHints(q, [...mixHints(s), `Now divide both sides by ${s.gap} to find d.`]);
}
/* the first problem of its kind: every line gets its own step */
const stepsMixD = ({ s }) => inSteps(longMixD({ s }), [
  sumFactPart(s), e1Part(s), e2Part(s), mixMinusPart(s), mixLeftPart(s), mixDPart(s),
]);

/* ---------- 6. all the way to a term ---------- */
function dealMixTerm() {
  let s, k;
  do { s = randMix(); k = randInt(15, 40); } while (k === s.n || s.Tn(k) === 0);
  return { s, k };
}
const putKLine = ({ s, k }) => `${T(k)} = ${C(s.d)}(${k})${tailH(s.a - s.d)}`;
function longMixTerm({ s, k }) {
  const L = mixLines(s), { a, d, c2 } = s, ans = s.Tn(k), whole = Number.isInteger(ans), putK = putKLine({ s, k });
  const q = calcQ(CON_MIX,
    `${givenMix(s)}<br>Find the ${ord(k)} term, ${T(k)}.<br>If your answer is a fraction, then type it as a decimal.`,
    ans,
    { dp: 1, allowNeg: true, answerLabel: `${T(k)} = ${C(ans)}`,
      solution: [
        ...mixSteps(s),
        { s: L.put, r: "substitution: put d into equation ②" },
        { s: L.mult, r: "multiply" },
        { s: L.twoA, r: undo(c2 * d) },
        { s: L.aIs, r: "divide both sides by 2" },
        { s: L.subst, r: "put a and d into Tₙ = a + (n − 1)d" },
        { s: L.expanded, r: "multiply out the bracket" },
        { s: L.simple, r: "simplest form" },
        { s: putK, r: `the ${ord(k)} term, so n = ${k}` },
        { s: `${T(k)} = ${whole ? "" : `${H(ans)} = `}${C(ans)}` },
      ] });
  return withHints(q, [
    ...mixHints(s),
    hintLines(`Divide both sides by ${s.gap}:`, L.dIs),
    hintLines(`Now we need a. Put ${C(d)} in the place of d in equation ②, because it has fewer d's:`, L.put),
    hintLines("Multiply:", L.mult),
    hintLines(`We want 2a alone. So ${undo(c2 * d)}:`, L.twoA),
    hintLines(`Divide both sides by 2${Number.isInteger(a) ? "" : ". The answer is a fraction, so keep it as a fraction"}:`, L.aIs),
    hintLines("Now you have a and d. Put them into the formula for a term, Tₙ = a + (n − 1)d:", L.subst),
    hintLines("Multiply out the bracket:", L.expanded),
    hintLines("Add the plain numbers to get the simplest form:", L.simple),
    `You want the ${ord(k)} term, so n = ${k}. Put ${k} in the place of n and work it out.`,
  ]);
}
/* lines that mixFindD asked for one by one are joined here */
const stepsMixTerm = ({ s, k }) => inSteps(longMixTerm({ s, k }), [
  e1Part(s, "fact"), e2Part(s), mixLeftPart(s, "eqs"), mixDPart(s), mixAPart(s), mixRulePart(s),
  calcPart(`What is ${T(k)}?`, T(k), s.Tn(k), [
    `You want the ${ord(k)} term, so n = ${k}. Put ${k} in the place of n.`,
    ...(s.a === s.d ? [] : [hintLines(`Multiply first. Then ${s.a < s.d ? "subtract" : "add"} the plain number:`, putKLine({ s, k }))]),
  ]),
]);

/* ============================================================
   (c) geometric: r and a sum given, find a
   r = 2 is never dealt: its bottom is 1, so there is nothing to multiply by.
   ============================================================ */
function dealGeoA() {
  const r = pick([() => ratio(pick([3, 4, 5])), () => ratio(pick([-2, -3])), () => ratio(1, pick([2, 3]))])();
  const n = Math.abs(r.p) > 3 ? 4 : pick([4, 5]);
  // a fraction r: a is a multiple of qⁿ, so the sum is a whole number, and so is
  // the sum times the bottom (no fraction on top of a fraction)
  const a = r.q > 1 ? randInt(1, r.q === 2 ? 6 : n === 4 ? 3 : 1) * r.q ** n : pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, -2, -3, -4, -5, -6, -7]);
  let V = 0; for (let k = 0; k < n; k++) V += (a * r.p ** k) / r.q ** k;
  return { r, n, a, V };
}
/* the lines of the working, shared by both versions */
function geoALines({ r, n, V }) {
  const whole = rFirst(r), sn = S(n), R = rText(r);
  const less1 = (x) => (whole ? ratio(x.p - x.q, x.q) : ratio(x.q - x.p, x.q));
  const pw = ratioPow(r, n), bottom = less1(r), top = less1(pw), B = rText(bottom), BB = bottom.p < 0 ? `(${B})` : B;
  const left = ratio(V * bottom.p, bottom.q), X = rText(left);
  const power = pow(rBase(r), n), brk = (x) => (whole ? `${x} ${MINUS} 1` : `1 ${MINUS} ${x}`);
  const rhs = geoSumRhs(r, "a", rBase(r), R, n);
  return {
    R, B, X, brk, power, bottom, top, left,
    putN: `${sn} = ${rhs}`,
    putV: `${C(V)} = ${rhs}`,
    bot: `${C(V)} = ${frac(`a(${brk(power)})`, B)}`,
    times: `${C(V)} · ${BB} = ${X}`,
    noFrac: `${X} = a(${brk(power)})`,
    div: `${frac(X, brk(power))} = a`,
    pw: `${power} = ${rText(pw)}`,
    mid: `${frac(X, brk(rText(pw)))} = a`,
    small: `${frac(X, rText(top))} = a`,
  };
}
function longGeoA(g) {
  const { r, n, a, V } = g, L = geoALines(g), { R, B } = L, whole = rFirst(r), sn = S(n);
  const q = calcQ(CON_GEO,
    `In a geometric series:<br><b>r = ${R}</b> and <b>${sn} = ${C(V)}</b><br>Find the first term, a.`,
    a,
    { dp: 0, allowNeg: true, answerLabel: `a = ${C(a)}`,
      solution: [
        { s: geoSumFormula(r), r: whole ? `r = ${R} is a whole number, so r comes first` : `r = ${R} is a fraction, so the 1 comes first` },
        { s: L.putV, r: `substitute r, n = ${n} and the sum. Keep a unknown` },
        { s: L.bot, r: "work out the bottom" },
        { s: L.noFrac, r: `multiply both sides by ${B}` },
        { s: L.div, r: "divide both sides by the whole bracket" },
        { s: L.small, r: `work out the bracket: ${L.pw}` },
        { s: `a = ${C(a)}`, r: "the top divided by the bottom" },
      ] });
  return withHints(q, [
    `We know r, and we know the sum of the first ${n} terms. The only unknown is a. So one equation is enough this time.`,
    hintLines(formWhy(r), geoSumFormula(r)),
    hintLines(`We add the first ${n} terms, so n = ${n}. Put r and n in first. Then put ${C(V)} in the place of ${sn}, and keep a unknown:`, L.putN, L.putV),
    hintLines("Work out the bottom first:", L.bot),
    hintLines(`We want to get rid of the fraction. The right side is divided by ${B}, so multiply both sides by ${B}:`, L.times, L.noFrac),
    hintLines("We want a alone. a is multiplied by the whole bracket. The whole bracket is just one number. So divide both sides by the whole bracket:", L.div),
    hintLines("Now work out the bracket. The power first:", L.pw, L.mid, L.small),
    "Now work out the fraction: the top divided by the bottom. You can type it into your calculator just like that, with the fraction key.",
  ]);
}
/* the values into the formula, a stays. Wrong lines: the sum in the place of a, the
   exponent of Tₙ, the two forms mixed up */
const geoPutPart = (g) => {
  const { r, n, V } = g, L = geoALines(g), v = C(V), args = [rBase(r), L.R];
  return tapPart("Put what we know into the sum formula. Which line is right?", L.putV, [
    `${S(n)} = ${geoSumRhs(r, v, ...args, n)}`, `${v} = ${geoSumRhs(r, "a", ...args, n - 1)}`, `${v} = ${geoMixedRhs(r, "a", ...args, n)}`,
  ], [
    hintLines("Write down the sum formula:", geoSumFormula(r)),
    hintLines(`We add the first ${n} terms, so n = ${n}. Put r and n in first. r is in two places, so it goes in twice:`, L.putN),
    `${v} is the sum. So put ${v} in the place of ${S(n)}, and keep a unknown.`,
  ]);
};
/* the bottom multiplied over. Wrong lines: a multiplied into the first piece only, the
   left side not multiplied, divided, multiplied by r in the place of the bottom */
const geoNoFracPart = (g) => {
  const { r, V } = g, { B, X, brk, power, bottom: b, left, noFrac, bot } = geoALines(g);
  const line = (l) => `${rText(l)} = a(${brk(power)})`, half = `${X} = ${rFirst(r) ? `a · ${power} ${MINUS} 1` : `a ${MINUS} ${power}`}`;
  const lefts = [ratio(V), ratio(V * b.q, b.p), ratio(V * r.p, r.q)].filter((l) => rText(l) !== rText(left));
  return tapPart("Get rid of the fraction. Which line is right?", noFrac, [half, ...lefts.map(line)], [
    hintLines("Work out the bottom first:", bot),
    `We want to get rid of the fraction. The right side is divided by ${B}, so multiply both sides by ${B}.`,
    hintLines("On the right the bottom cancels. On the left, work out:", `${C(V)} · ${b.p < 0 ? `(${B})` : B}`),
  ]);
};
/* a alone. Wrong lines: the bracket subtracted, multiplied, the fraction upside down */
const geoAlonePart = (g) => {
  const { X, brk, power, div } = geoALines(g), br = brk(power);
  return tapPart("Get a alone. Which line is right?", div, [`${X} ${MINUS} (${br}) = a`, `${X} · (${br}) = a`, `${frac(br, X)} = a`], [
    "a is multiplied by the whole bracket. The whole bracket is just one number.",
    "To undo a multiplication, we divide. So divide both sides by the whole bracket.",
  ]);
};
const signOf = (v) => (v < 0 ? "minus" : "plus");
const stepsGeoA = (g) => {
  const { r, a, V } = g, L = geoALines(g);
  return inSteps(longGeoA(g), [
    geoSumWhyPart(r, "exponent", V, "a"), geoPutPart(g), geoNoFracPart(g), geoAlonePart(g),
    calcPart("Now work out the fraction. What is a?", "a", a, [
      hintLines("Work out the bracket first. Start with the power:", L.pw),
      hintLines("Put that into the bracket, and work out the bracket:", L.mid, L.small),
      "Now divide the top by the bottom. You can type it into your calculator just like that, with the fraction key.",
      ...(L.left.p < 0 || L.top.p < 0 ? [`Look at the signs. A ${signOf(L.left.p)} divided by a ${signOf(L.top.p)} gives a ${signOf(a)}.`] : []),
    ]),
  ]);
};

/* [id, concept, deal, long question, step problem] */
const PROBLEMS = [
  ["findSum", CON_GIVEN, dealSum, longSum, stepsSum],
  ["secondTerm", CON_GIVEN, dealSecond, longSecond, stepsSecond],
  ["bigTerm", CON_GIVEN, dealBig, longBig, stepsBig],
  ["whichTn", CON_GIVEN, dealTn, longTn, stepsTn],
  ["mixFindD", CON_MIX, dealMixD, longMixD, stepsMixD],
  ["mixFindTerm", CON_MIX, dealMixTerm, longMixTerm, stepsMixTerm],
  ["geoFindA", CON_GEO, dealGeoA, longGeoA, stepsGeoA],
];

export const questSq7 = {
  id: "sq7",
  skills: PROBLEMS.map(([id, concept, deal, , steps]) => ({ id, concept, gen: () => guarded(() => steps(deal())) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => long(deal())) })),
};
