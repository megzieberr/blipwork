/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq4 — Geometric: unknowns
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 4: x in three terms; two terms given,
   divide to get r. Built 23 Dec 2026 (round worker, spec R11).

   Megan's method (her Gr12 booklet, pages 16 to 20):
     · x in three terms: T₂/T₁ = T₃/T₂. First an equation where the x²
       cancels (one value of x), then a real quadratic (two values,
       "possible sequences").
     · two terms given (her worked page 18):
       1. write both terms with the formula,
       2. elimination: DIVIDE the later term by the earlier one, so a
          cancels, then take the root to get r,
       3. substitution: r goes back into the earlier (smaller) equation,
          which gives a,
       4. then the Tₙ formula.
     Equation ① is the earlier term, ② the later one, so it is always
     ② ÷ ①. (Circled numbers: with "(2)" a hint would hold the answer
     r = 2, and the guard would never deal it.)

   One answer only:
     · the gap between the two given terms is always ODD, so the root has
       one answer, for a negative r too.
     · the quadratic question says that all the terms are positive, and
       exactly one of its two roots does that.
     · no value of x ever makes a term 0.

   One small step per hint, no hint holds the answer (guarded()).
   Seven questions. English only. Fresh numbers on every call.
   ============================================================ */
import { mc } from "./_shared.js";
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  T, ord, guarded, MINUS, tailNum, withHints, hintLines, lin, tailVar, undo,
  N1, GEO_FORMULA, pow, ratio, rText, rPow, ratioPow, makeGS,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_X = "sqGeoX";
const CON_TWO = "sqGeoTwo";

/* ============================================================
   A. x in three terms
   ============================================================ */
const RATIO_IDEA = "T₂/T₁ = T₃/T₂";
const CROSS_LIN = "T₁ · T₃ = T₂ · T₂";
const CROSS_SQ = "T₂ · T₂ = T₁ · T₃";
const seqLine = (s) => s.t.join(" ; ");
const valsLine = (v) => v.map(C).join(" ; ");
const names = (s) => s.t.map((t, i) => `${T(i + 1)} = ${t}`);
const over = (top, bot) => `(${top})/(${bot})`;
const ratioEq = (t) => `${over(t[1], t[0])} = ${over(t[2], t[1])}`;

/* Ax² + Bx + C as text; a B or C of 0 is left out */
const quad = (A, B, K) => lin(A, 0, "x²") + (B ? tailVar(B) : "") + tailNum(K);

/* (p₁x + q₁)(p₂x + q₂): the bracket form, multiplied out, and tidied */
function product(p1, q1, p2, q2) {
  const A = p1 * p2, B = p1 * q2 + q1 * p2, K = q1 * q2;
  return {
    A, B, K,
    brackets: `(${lin(p1, q1)})(${lin(p2, q2)})`,
    open: `${lin(A, 0, "x²")}${tailVar(p1 * q2)}${tailVar(q1 * p2)}${tailNum(K)}`,
    tidy: quad(A, B, K),
  };
}

/* ---------- three terms x + q where the x² cancels ----------
   T₁·T₃ = T₂·T₂ becomes kx = K₂ − K₁, with k = T₁(r − 1)², so k is never 0
   (one value of x) and it is positive because T₁ is. k = 1 is left out: then
   there would be no "divide" step. */
const TRIPLES = [
  [8, 12, 18], [2, 4, 8], [3, 6, 12], [4, 8, 16], [5, 10, 20], [1, 3, 9], [2, 6, 18], [12, 18, 27], [18, 24, 32],
  [18, 12, 8], [8, 4, 2], [12, 6, 3], [16, 8, 4], [20, 10, 5], [9, 3, 1], [18, 6, 2], [27, 18, 12], [32, 24, 18],
  [1, -2, 4], [4, -2, 1], [2, -4, 8], [8, -4, 2],
];
const XS = [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

function randLinear() {
  for (;;) {
    const vals = pick(TRIPLES), x = pick(XS);
    const q = vals.map((v) => v - x);
    if (q.some((c) => c === 0 || Math.abs(c) > 20)) continue;
    const L = product(1, q[0], 1, q[2]), R = product(1, q[1], 1, q[1]);
    if (!L.B || !R.B) continue;
    return { x, q, vals, L, R, k: L.B - R.B, t: q.map((c) => lin(1, c)) };
  }
}

/* the lines of the working, shared by the hints and the worked solution */
const crossLines = (s) => ({
  eq: ratioEq(s.t),
  cross: `${s.L.brackets} = ${s.R.brackets}`,
  open: `${s.L.open} = ${s.R.open}`,
  tidy: `${s.L.tidy} = ${s.R.tidy}`,
});
/* the first hints and steps are the same for both kinds of equation */
function startHints(s, crossIdea) {
  const W = crossLines(s);
  return [
    hintLines("In a geometric sequence the ratio stays the same. So the first ratio is equal to the second ratio:", RATIO_IDEA),
    hintLines("See which term is which:", ...names(s)),
    hintLines("Put the terms into the equation. The WHOLE term goes above or below the line:", W.eq),
    hintLines("We want to get rid of the fractions. So cross multiply:", crossIdea),
    hintLines("Put the terms in. Put a bracket around each whole term:", W.cross),
    hintLines("Multiply out the brackets. Multiply each piece in the first bracket by each piece in the second bracket:", W.open),
    hintLines("Add the like terms on each side:", W.tidy),
  ];
}
function startSteps(s, crossIdea) {
  const W = crossLines(s);
  return [
    { s: RATIO_IDEA, r: "the ratio stays the same in a geometric sequence" },
    { s: W.eq, r: "substitute the terms" },
    { s: W.cross, r: `cross multiply: ${crossIdea}, with a bracket around each term` },
    { s: W.open, r: "multiply out the brackets" },
    { s: W.tidy, r: "add the like terms on each side" },
  ];
}

/* ---------- 1. which equation do we solve? ---------- */
function whichEq() {
  return guarded(() => {
    for (;;) {
      const vals = pick(TRIPLES), x = pick([-4, -3, -2, 2, 3, 4, 5, 6]);
      const p = [randInt(1, 3), randInt(1, 3), randInt(1, 4)];
      const q = vals.map((v, i) => v - p[i] * x);
      if (q.some((c) => c === 0 || Math.abs(c) > 20)) continue;
      // the ratios may not be the same for EVERY x (then nothing is left to solve)
      if (p[0] * q[1] === p[1] * q[0] || p[1] * q[2] === p[2] * q[1]) continue;
      const t = p.map((c, i) => lin(c, q[i]));
      const s = { t };
      const right = ratioEq(t);
      // each decoy is false at the real x, because r is never 1 or −1
      const wrongs = [
        `${t[1]} ${MINUS} (${t[0]}) = ${t[2]} ${MINUS} (${t[1]})`,   // the arithmetic rule
        `${over(t[0], t[1])} = ${over(t[2], t[1])}`,                 // one ratio upside down
        `${over(t[1], t[0])} = ${over(t[2], t[0])}`,                 // T₃/T₁ is two steps, not one
      ];
      const qn = mc(CON_X,
        `These are the first three terms of a geometric sequence:<br><b>${seqLine(s)}</b><br>Which equation do we solve to find x?`,
        right, wrongs,
        { answerLabel: right,
          solution: [
            { s: RATIO_IDEA, r: "the ratio stays the same in a geometric sequence" },
            { s: `T₂/T₁ = ${over(t[1], t[0])}`, r: "the first ratio: the second term divided by the first term" },
            { s: `T₃/T₂ = ${over(t[2], t[1])}`, r: "the second ratio: the third term divided by the second term" },
            { s: right, r: "make the two ratios equal" },
          ] });
      return withHints(qn, [
        "In a geometric sequence you multiply by the same number, r, every time. So a term divided by the term just before it always gives the same answer.",
        hintLines("So the first ratio is equal to the second ratio:", RATIO_IDEA),
        hintLines("See which term is which:", ...names(s)),
        "Now put each term in its place. In each fraction, the later term goes on top and the term just before it goes below the line.",
      ]);
    }
  });
}

/* ---------- 2. find x (the x² cancels, one value) ---------- */
function findX() {
  return guarded(() => {
    const s = randLinear();
    const { L, R, k, x, vals } = s;
    const noSq = `${lin(L.B, L.K)} = ${lin(R.B, R.K)}`;
    const left = `${lin(k, L.K)} = ${C(R.K)}`;
    const alone = `${lin(k, 0)} = ${C(R.K - L.K)}`;
    const q = calcQ(CON_X,
      `The first three terms of a geometric sequence are:<br><b>${seqLine(s)}</b><br>Find the value of x.`,
      x,
      { dp: 0, allowNeg: true, answerLabel: `x = ${C(x)}`,
        solution: [
          ...startSteps(s, CROSS_LIN),
          { s: noSq, r: "take one x² over to the other side: the two x² cancel" },
          { s: left, r: undo(R.B, "x") },
          { s: alone, r: undo(L.K) },
          { s: `x = ${C(x)}`, r: `divide both sides by ${C(k)}` },
          { s: `Check: the terms are ${valsLine(vals)}`, r: `put x = ${C(x)} into each term: the ratio is ${rText(ratio(vals[1], vals[0]))} both times` },
        ] });
    return withHints(q, [
      ...startHints(s, CROSS_LIN),
      hintLines("There is one x² on each side. Take one x² over to the other side of the =. It becomes −x², so the two x² cancel:", noSq),
      hintLines(`We want all the x terms on one side. So ${undo(R.B, "x")}:`, left),
      hintLines(`We want the x term alone. So ${undo(L.K)}:`, alone),
      `Now divide both sides by ${C(k)} to find x.`,
    ]);
  });
}

/* ---------- 3. find x (a quadratic, two values, one fits) ----------
   Every set of three terms px + q where the equation tidies to x² + Bx + K = 0
   with two whole roots, no term 0 at either root, r never 1 or −1, and
   exactly ONE root that makes all three terms positive. Listed once. */
let QUADS = null;
function quadList() {
  if (QUADS) return QUADS;
  QUADS = [];
  for (const p of [[1, 1, 2], [2, 1, 1], [1, 2, 3], [3, 2, 1], [2, 3, 4], [4, 3, 2], [1, 2, 5], [5, 2, 1]]) {
    for (let a = -15; a <= 15; a++) for (let b = -15; b <= 15; b++) for (let c = -15; c <= 15; c++) {
      if (!a || !b || !c) continue;
      const ends = product(p[0], a, p[2], c), mid = product(p[1], b, p[1], b);
      // the side with more x² goes on the left, so the x² stays positive
      const [L, R] = ends.A > mid.A ? [ends, mid] : [mid, ends];
      const B = L.B - R.B, K = L.K - R.K, disc = B * B - 4 * K, root = Math.sqrt(disc);
      if (!B || !K || !L.B || !R.B || disc <= 0 || !Number.isInteger(root)) continue;
      const q = [a, b, c];
      const at = (x) => p.map((m, i) => m * x + q[i]);
      const xs = [(-B + root) / 2, (-B - root) / 2];
      const vs = xs.map(at);
      if (vs.some((v) => v.includes(0) || Math.abs(v[0]) === Math.abs(v[1]) || v.some((n) => Math.abs(n) > 60))) continue;
      if (xs.some((x) => Math.abs(x) > 10)) continue;   // factors a learner can find in their head
      const good = vs.map((v) => v.every((n) => n > 0));
      if (good[0] === good[1]) continue;
      const g = good[0] ? 0 : 1;
      QUADS.push({ p, q, L, R, B, K, ends: L === ends, x: xs[g], vals: vs[g], bad: xs[1 - g], badVals: vs[1 - g] });
    }
  }
  return QUADS;
}

function findXQuad() {
  return guarded(() => {
    // x first, then a question with that x: otherwise a third of them have x = 7
    const all = quadList(), want = pick([...new Set(all.map((c) => c.x))].filter((x) => all.filter((c) => c.x === x).length >= 4));
    const e = pick(all.filter((c) => c.x === want));
    const s = { ...e, t: e.p.map((m, i) => lin(m, e.q[i])) };
    const { L, R, B, K, x, vals, bad, badVals } = s;
    const crossIdea = s.ends ? CROSS_LIN : CROSS_SQ;
    const zero = `${L.tidy}${tailVar(-R.A, "x²")}${tailVar(-R.B)}${tailNum(-R.K)} = 0`;
    const std = `${quad(1, B, K)} = 0`;
    const allNeg = badVals.every((v) => v < 0);
    const q = calcQ(CON_X,
      `The first three terms of a geometric sequence are:<br><b>${seqLine(s)}</b><br>All the terms are positive. Find the value of x.`,
      x,
      { dp: 0, allowNeg: true, answerLabel: `x = ${C(x)}`,
        solution: [
          ...startSteps(s, crossIdea),
          { s: zero, r: "the x² does not cancel, so take the whole right side over to the left: every sign changes, and 0 is left on the right" },
          { s: std, r: "add the like terms" },
          { s: `(${lin(1, -x)})(${lin(1, -bad)}) = 0`, r: "factorise" },
          { s: `x = ${C(x)} or x = ${C(bad)}`, r: "make each bracket equal to 0" },
          { s: `x = ${C(bad)} gives ${valsLine(badVals)}`, r: `${allNeg ? "these terms are negative" : "not all of these terms are positive"}, so x = ${C(bad)} does not fit` },
          { s: `x = ${C(x)} gives ${valsLine(vals)}`, r: "all the terms are positive, so this value fits" },
          { s: `x = ${C(x)}` },
        ] });
    return withHints(q, [
      ...startHints(s, crossIdea),
      // Janko's play-test (23 Dec): "make one side 0" meant nothing to him; say what moves and what is left
      hintLines("This time the x² does not cancel. So take the equation from above, and take the whole right side over to the left side of the =. Every sign you take over changes. That leaves 0 on the right side, and a quadratic equation on the left side:", zero),
      hintLines("Add the like terms:", std),
      // the factors themselves would show the answer, so the hint says how to find them
      `Factorise. Look for two numbers that multiply to give ${C(K)} and add to give ${C(B)}. Each number goes into a bracket with x.`,
      "Two brackets multiplied give 0. So one of the brackets must be 0. Make each bracket equal to 0. You get two values of x.",
      "Put each value of x into the three terms. The question says all the terms are positive. Keep the value of x that does that.",
    ]);
  });
}

/* ============================================================
   B. Two terms given
   ============================================================ */
/* a·r^k: no exponent when it is 1 */
const rk = (k) => (k === 1 ? "r" : pow("r", k));
/* the same below a fraction line: the power sits lower, clear of the line (css sup.den) */
const rkLow = (k) => rk(k).replace("<sup>", '<sup class="den">');
const arEq = (k, V) => `a·${rk(k - 1)} = ${C(V)}`;
/* a value that is multiplied: a negative one gets a bracket */
const times = (r) => (r.p < 0 ? `(${rText(r)})` : rText(r));

/* ---------- 4. one term given: which equation in a and r? ---------- */
function termToEq() {
  return guarded(() => {
    let s, k, V;
    do {
      s = makeGS(randInt(2, 9), pick([ratio(2), ratio(3), ratio(4), ratio(5), ratio(-2), ratio(-3)]));
      k = randInt(5, 10); V = s.Tn(k);
    } while (Math.abs(V) > 20000);
    const correct = arEq(k, V);
    const q = mc(CON_TWO,
      `In a geometric sequence:<br><b>${T(k)} = ${C(V)}</b><br>Which equation in a and r does this give?`,
      correct,
      [
        `a·${pow("r", k)} = ${C(V)}`,                  // n instead of n − 1
        `a + ${k - 1}r = ${C(V)}`,                     // the arithmetic formula
        `${pow("(a·r)", k - 1)} = ${C(V)}`,            // the power on a as well
      ],
      { answerLabel: correct,
        solution: [
          { s: GEO_FORMULA, r: "write down the formula" },
          { s: `${T(k)} = a·${pow("r", `${k} ${MINUS} 1`)}`, r: `the ${ord(k)} term, so n = ${k}` },
          { s: `${T(k)} = a·${pow("r", k - 1)}`, r: "work out the exponent" },
          { s: correct, r: `the value of ${T(k)} is ${C(V)}` },
        ] });
    return withHints(q, [
      hintLines("Write down the formula:", GEO_FORMULA),
      hintLines("Look at how the terms grow. Compare the number of the term with the power of r:", "T₁ = a", "T₂ = a·r", `T₃ = a·${pow("r", 2)}`, `T₄ = a·${pow("r", 3)}`),
      hintLines("The small number tells you which term it is:", `n = ${k}`),
      // Janko's play-test (23 Dec): show T₇ = a·r⁶ first, then only the value still has to go in
      hintLines(`Put ${k} in the place of n. That means we use:`, `${T(k)} = a·${pow("r", `${k} ${MINUS} 1`)}`, `${T(k)} = a·${pow("r", k - 1)}`),
      hintLines("The number after the equals sign is the value of that term:", `${T(k)} = ${C(V)}`),
      `Go back to the equation from above, ${T(k)} = a·${pow("r", k - 1)}. Put ${C(V)} in the place of ${T(k)}.`,
    ]);
  });
}

/* Two terms of a real geometric sequence, the earlier one first. The gap is
   odd, so r has one value. Every given term is a whole number. A negative r
   only gets the gap 3: the app's calculator does ³√ of a negative number, but
   shows Math ERROR for a 5th root of one (js/calculator.js, vXroot). */
function randTwo(ratios) {
  for (;;) {
    const r = pick(ratios), gap = r.p < 0 ? 3 : pick([3, 5]), k1 = randInt(2, 4), k2 = k1 + gap;
    const a = r.q === 1 ? randInt(2, 12) : randInt(1, 9) * r.q ** (k2 - 1);
    const s = makeGS(a, r);
    const V1 = s.Tn(k1), V2 = s.Tn(k2);
    // a and r never show the same number: "2 · 2" would hide which one is which
    if (a === Math.abs(r.p) || a > 600 || Math.max(Math.abs(V1), Math.abs(V2)) > 20000) continue;
    return { ...s, k1, k2, gap, V1, V2, m1: k1 - 1, m2: k2 - 1, R: ratioPow(r, gap) };
  }
}
const WHOLE_R = [ratio(2), ratio(3), ratio(4), ratio(5), ratio(-2), ratio(-3), ratio(-4)];

const rootOf = (gap, x) => `${gap === 3 ? "³" : "⁵"}√(${x})`;
const rootName = (gap) => (gap === 3 ? "cube root" : "5th root");
function twoLines(s) {
  const { k1, k2, V1, V2, m1, m2, gap, r } = s;
  const pr = ratioPow(r, m1);
  return {
    e1: `①  ${arEq(k1, V1)}`,
    e2: `②  ${arEq(k2, V2)}`,
    divide: `(a·${rk(m2)})/(a·${rkLow(m1)}) = ${C(V2)}/${C(V1)}`,
    cancel: `(${rk(m2)})/(${rkLow(m1)}) = ${C(V2)}/${C(V1)}`,
    minus: `${pow("r", `${m2} ${MINUS} ${m1}`)} = ${C(V2)}/${C(V1)}`,
    power: `${pow("r", gap)} = ${rText(s.R)}`,
    root: `r = ${rootOf(gap, rText(s.R))}`,
    rIs: `r = ${rText(r)}`,
    put: `a · ${m1 === 1 ? times(r) : rPow(r, m1)} = ${C(V1)}`,
    mult: `a · ${times(pr)} = ${C(V1)}`,
    by: rText(pr),
    aIs: `a = ${C(s.a)}`,
  };
}
const givenText = (s) => `In a geometric sequence:<br><b>${T(s.k1)} = ${C(s.V1)}</b> and <b>${T(s.k2)} = ${C(s.V2)}</b>`;

/* hints up to r = the root, and how to type it */
function rHints(s) {
  const L = twoLines(s), { gap, R } = s;
  const how = R.q !== 1 ? "Type the fraction with the fraction key" : R.p < 0 ? `Type ${rText(R)} (the minus is the (${MINUS}) key)` : `Type ${rText(R)}`;
  return [
    hintLines("Write down the formula:", GEO_FORMULA),
    hintLines(`Use the formula for both terms. First n = ${s.k1}, then n = ${s.k2}:`, L.e1, L.e2),
    "There are two unknowns, a and r. We can only solve for one at a time. So we want to eliminate a or r. But r has an exponent, so let's first try to get rid of a. The next hint shows how we do this.",
    hintLines("In both equations, a is multiplied by a power of r. So if we divide equation ② by equation ①, a disappears:", L.divide),
    hintLines("As we see above, we got a/a, which gives 1 (it cancels). So only r is left on that side:", L.cancel),
    hintLines(`We divide powers with the same base, so subtract the exponents${s.m1 === 1 ? `. Remember, r is the same as ${pow("r", 1)}` : ""}:`, L.minus),
    hintLines("Work out the exponent, and work out the fraction:", L.power),
    hintLines(`We want r alone. The ${rootName(gap)} undoes the power ${gap}. So take the ${rootName(gap)} of both sides:`, L.root),
    gap === 3
      ? hintLines("Work out the root on your calculator. Go one key at a time:", "Press SHIFT", "Press the √□ key (it now gives ³√□)", how, "Press the = key")
      : hintLines("Work out the root on your calculator. Go one key at a time:", "Press SHIFT", "Press the x^□ key (it now gives □√□)", "In the small box, type 5", "Press ▶ to go to the big box", how, "Press the = key"),
  ];
}
function rSteps(s) {
  const L = twoLines(s);
  return [
    { s: L.e1, r: `${T(s.k1)} = ${C(s.V1)}, so n = ${s.k1} in the formula ${GEO_FORMULA}` },
    { s: L.e2, r: `${T(s.k2)} = ${C(s.V2)}, so n = ${s.k2}` },
    { s: L.divide, r: "elimination: equation ② divided by equation ①" },
    { s: L.cancel, r: "a cancels" },
    { s: L.minus, r: "same base, so subtract the exponents" },
    { s: L.power, r: "work out both sides" },
    { s: L.root, r: `take the ${rootName(s.gap)} of both sides` },
    { s: L.rIs, r: `${s.gap} is an odd number, so there is only one answer` },
  ];
}
/* from r to "a · number = value" */
function aHints(s) {
  const L = twoLines(s);
  return [
    hintLines("Your calculator gives you r:", L.rIs),
    hintLines(`Now we need a. Put ${rText(s.r)} in the place of r in equation ①, because it has the smaller power:`, L.put),
    ...(s.m1 === 1 ? [] : [hintLines("Work out the power:", L.mult)]),
  ];
}
function aSteps(s) {
  const L = twoLines(s);
  return [
    { s: L.put, r: "substitution: put r into equation ①" },
    ...(s.m1 === 1 ? [] : [{ s: L.mult, r: "work out the power" }]),
    { s: L.aIs, r: `divide both sides by ${L.by}` },
  ];
}

/* ---------- 5. find r ---------- */
function twoFindR() {
  return guarded(() => {
    const s = randTwo([...WHOLE_R, ratio(1, 2), ratio(3, 2)]);
    const val = s.r.p / s.r.q;
    const steps = rSteps(s);
    if (s.r.q !== 1) steps.push({ s: `r = ${C(val)}`, r: "as a decimal" });
    const q = calcQ(CON_TWO,
      `${givenText(s)}<br>Find the constant ratio, r. Type a fraction as a decimal.`,
      val,
      { dp: 2, allowNeg: true, answerLabel: `r = ${C(val)}`, solution: steps });
    return withHints(q, rHints(s));
  });
}

/* ---------- 6. find a (r first) ---------- */
function twoFindA() {
  return guarded(() => {
    const s = randTwo([...WHOLE_R, ratio(1, 2)]);
    const L = twoLines(s);
    const q = calcQ(CON_TWO,
      `${givenText(s)}<br>Find the first term, a.`,
      s.a,
      { dp: 0, allowNeg: true, answerLabel: L.aIs, solution: [...rSteps(s), ...aSteps(s)] });
    return withHints(q, [...rHints(s), ...aHints(s), `We want a alone. So divide both sides by ${L.by} to find a.`]);
  });
}

/* ---------- 7. find another term ---------- */
function twoFindTerm() {
  return guarded(() => {
    let s, k, ans;
    do {
      s = randTwo(WHOLE_R);
      k = s.k2 + randInt(2, 4);
      ans = s.Tn(k);
    } while (Math.abs(ans) > 99999);
    const L = twoLines(s), a = C(s.a), e = k - 1;
    const pw = ratioPow(s.r, e), neg = s.r.p < 0, odd = e % 2 === 1;
    const gen = `Tₙ = ${a} · ${rPow(s.r, N1)}`;
    const put = `${T(k)} = ${a} · ${rPow(s.r, `${k} ${MINUS} 1`)}`;
    const simple = `${T(k)} = ${a} · ${rPow(s.r, e)}`;
    const q = calcQ(CON_TWO,
      `${givenText(s)}<br>Find the ${ord(k)} term, ${T(k)}.`,
      ans,
      { dp: 0, allowNeg: true, answerLabel: `${T(k)} = ${C(ans)}`,
        solution: [
          ...rSteps(s), ...aSteps(s),
          { s: gen, r: "put a and r into the formula (do not multiply them with each other)" },
          { s: put, r: `the ${ord(k)} term, so n = ${k}` },
          { s: simple, r: "work out the exponent" },
          { s: `${T(k)} = ${a} · ${times(pw)}`, r: neg ? `the power first: ${e} is ${odd ? "odd, so it stays negative" : "even, so it becomes positive"}` : "work out the power first" },
          { s: `${T(k)} = ${C(ans)}`, r: "then multiply" },
        ] });
    return withHints(q, [
      ...rHints(s), ...aHints(s),
      hintLines(`We want a alone. So divide both sides by ${L.by}:`, L.aIs),
      hintLines("Now you have a and r. Put them into the formula. Do not multiply a and r with each other, because the power belongs only to r:", gen),
      hintLines(`You want the ${ord(k)} term, so n = ${k}. Put ${k} in the place of n:`, put),
      hintLines("Work out the exponent:", simple),
      hintLines(neg
        ? `Work out the power before you multiply. ${e} is an ${odd ? "odd number, so the power stays negative" : "even number, so the power becomes positive"}:`
        : "Work out the power before you multiply:", `${rPow(s.r, e)} = ${rText(pw)}`),
      `Now multiply that by ${a}.`,
    ]);
  });
}

export const questSq4 = {
  id: "sq4",
  skills: [
    { id: "whichEq", concept: CON_X, gen: whichEq },
    { id: "findX", concept: CON_X, gen: findX },
    { id: "findXQuad", concept: CON_X, gen: findXQuad },
    { id: "termToEq", concept: CON_TWO, gen: termToEq },
    { id: "twoFindR", concept: CON_TWO, gen: twoFindR },
    { id: "twoFindA", concept: CON_TWO, gen: twoFindA },
    { id: "twoFindTerm", concept: CON_TWO, gen: twoFindTerm },
  ],
};
