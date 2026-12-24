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

   24 Dec 2026 (GR12-STEPS-SPEC.md): question 1 is a normal question, the
   other six are STEP problems. Each has deal() (the numbers), longX() (the
   old one-answer question, kept for the exam quizzes) and stepsX(). The
   steps get bigger, with less help, as the round goes on.
   ============================================================ */
import { mc } from "./_shared.js";
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  T, P, ord, guarded, MINUS, tailNum, withHints, hintLines, lin, tailVar, undo, wrongEqs,
  inSteps, calcPart, tapPart, placePart, pairPart, alonePart, dividePart, geoLinePart, geoTermPart,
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
/* each decoy is false at the real x, because r is never 1 or −1 */
const wrongRatioEqs = (t) => [
  `${t[1]} ${MINUS} (${t[0]}) = ${t[2]} ${MINUS} (${t[1]})`,   // the arithmetic rule
  `${over(t[0], t[1])} = ${over(t[2], t[1])}`,                 // one ratio upside down
  `${over(t[1], t[0])} = ${over(t[2], t[0])}`,                 // T₃/T₁ is two steps, not one
];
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
      const qn = mc(CON_X,
        `These are the first three terms of a geometric sequence:<br><b>${seqLine(s)}</b><br>Which equation do we solve to find x?`,
        right, wrongRatioEqs(t),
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

/* ---------- the steps to x ---------- */
const eqPart = (s) => tapPart("Which equation do we solve to find x?", ratioEq(s.t), wrongRatioEqs(s.t), [
  hintLines("In a geometric sequence the ratio stays the same. So the first ratio is equal to the second ratio:", RATIO_IDEA),
  hintLines("See which term is which:", ...names(s)),
  "Put the terms into the equation. The WHOLE term goes above or below the line.",
]);
/* Wrong lines: straight across (tops together, bottoms together), added in the
   place of multiplied, the brackets forgotten (left out if it happens to be true at
   an x of this question). from: "eq" = the ratio equation is found; "terms" = from the start.
   xs = the x values of the equation */
const crossPart = (s, crossIdea, xs, from = "eq") => {
  const { t, q } = s, p = s.p || [1, 1, 1];
  const bare = xs.some((x) => p[0] * x + q[0] * p[2] * x + q[2] === p[1] * x + q[1] * p[1] * x + q[1]);
  const [l, r] = crossIdea === CROSS_LIN ? [[0, 2], [1, 1]] : [[1, 1], [0, 2]];
  return tapPart(from === "eq" ? "Cross multiply. Which line is right?" : "Make the two ratios equal, then cross multiply. Which line is right?", crossLines(s).cross, [
    `(${t[1]})(${t[2]}) = (${t[0]})(${t[1]})`,
    `(${t[l[0]]}) + (${t[l[1]]}) = (${t[r[0]]}) + (${t[r[1]]})`,
    ...(bare ? [] : [`${t[l[0]]} · ${t[l[1]]} = ${t[r[0]]} · ${t[r[1]]}`]),
  ], [
    ...(from === "eq" ? [] : [
      hintLines("In a geometric sequence the ratio stays the same. So the first ratio is equal to the second ratio:", RATIO_IDEA),
      hintLines("Put the terms into the equation. The WHOLE term goes above or below the line:", ratioEq(t)),
    ]),
    hintLines("We want to get rid of the fractions. So cross multiply:", crossIdea),
    "Put the terms in. Put a bracket around each whole term.",
  ]);
};
/* Only for terms x + q. Wrong lines: (x + 5)(x + 5) = x² + 25, only the first and
   the last pieces multiplied, the plain numbers added */
const openPart = ({ q, L, R }) => {
  const sq = "x²", four = (a, b, k) => `${sq}${tailVar(b)}${tailVar(a)}${tailNum(k)}`, mid = q[1];
  const pieces = (a, b) => ["x · x", `x · ${P(b)}`, `${C(a)} · x`, `${C(a)} · ${P(b)}`];
  return tapPart("Multiply out the brackets. Which line is right?", `${L.open} = ${R.open}`, [
    `${L.open} = ${sq}${tailNum(R.K)}`,
    `${sq}${tailNum(L.K)} = ${sq}${tailNum(R.K)}`,
    `${four(q[0], q[2], q[0] + q[2])} = ${four(mid, mid, mid + mid)}`,
  ], [
    hintLines("Multiply each piece in the first bracket by each piece in the second bracket. On the left side, work out:", ...pieces(q[0], q[2])),
    hintLines("Do the same on the right side. It also gives four pieces:", ...pieces(mid, mid)),
  ]);
};
/* Wrong lines: the x terms multiplied, a sign lost in the left x term, one x term
   of the right side forgotten, the x terms subtracted on both sides */
const tidyPart = ({ q, L, R, x, k }) => {
  const eq = (b, c) => ({ label: `${quad(1, b, L.K)} = ${quad(1, c, R.K)}`, e: [b - c, R.K - L.K] });
  return tapPart("Add the like terms on each side. Which line is right?", `${L.tidy} = ${R.tidy}`,
    wrongEqs([k, k * x], [eq(q[0] * q[2], q[1] * q[1]), eq(q[2] - q[0], R.B), eq(L.B, q[1]), eq(q[2] - q[0], 0)]), [
      "The like terms are the two x terms in the middle. Add them. The x² and the plain number stay as they are.",
      hintLines("Work out the x terms of the left side, and then of the right side:", `${lin(q[2], 0)}${tailVar(q[0])}`, `${lin(q[1], 0)}${tailVar(q[1])}`),
    ]);
};
const NO_SQ = "There is one x² on each side. Take one x² over to the other side of the =. It becomes −x², so the two x² cancel:";
const noSqLine = ({ L, R }) => `${lin(L.B, L.K)} = ${lin(R.B, R.K)}`;
const xAlonePart = (s) => {
  const p = alonePart({ u: s.L.B, v: s.L.K, w: s.R.B, z: s.R.K });
  return { ...p, hints: [hintLines(NO_SQ, noSqLine(s)), ...p.hints] };
};

/* ---------- 2. find x (the x² cancels, one value) ---------- */
function longX(s) {
  const { L, R, k, x, vals } = s;
  const noSq = noSqLine(s);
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
    hintLines(NO_SQ, noSq),
    hintLines(`We want all the x terms on one side. So ${undo(R.B, "x")}:`, left),
    hintLines(`We want the x term alone. So ${undo(L.K)}:`, alone),
    `Now divide both sides by ${C(k)} to find x.`,
  ]);
}
/* the first problem of its kind: every line gets its own step */
const stepsX = (s) => inSteps(longX(s), [
  eqPart(s), crossPart(s, CROSS_LIN, [s.x]), openPart(s), tidyPart(s), xAlonePart(s), dividePart("x", s.k, s.R.K - s.L.K, s.x),
]);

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

function dealQuad() {
  // x first, then a question with that x: otherwise a third of them have x = 7
  const all = quadList(), want = pick([...new Set(all.map((c) => c.x))].filter((x) => all.filter((c) => c.x === x).length >= 4));
  const e = pick(all.filter((c) => c.x === want));
  return { ...e, t: e.p.map((m, i) => lin(m, e.q[i])) };
}
/* the lines and the hints from "x² on both sides" to the two brackets */
const quadCross = (s) => (s.ends ? CROSS_LIN : CROSS_SQ);
const zeroLine = ({ L, R }) => `${L.tidy}${tailVar(-R.A, "x²")}${tailVar(-R.B)}${tailNum(-R.K)} = 0`;
const stdLine = ({ B, K }) => `${quad(1, B, K)} = 0`;
// Janko's play-test (23 Dec): "make one side 0" meant nothing to him; say what moves and what is left
const zeroHint = (s) => hintLines("This time the x² does not cancel. So take the equation from above, and take the whole right side over to the left side of the =. Every sign you take over changes. That leaves 0 on the right side, and a quadratic equation on the left side:", zeroLine(s));
const factorHint = ({ B, K }) => `Factorise. Look for two numbers that multiply to give ${C(K)} and add to give ${C(B)}. Each number goes into a bracket with x.`;
function longXQuad(s) {
  const { B, K, x, vals, bad, badVals } = s;
  const crossIdea = quadCross(s), zero = zeroLine(s), std = stdLine(s);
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
    zeroHint(s),
    hintLines("Add the like terms:", std),
    // the factors themselves would show the answer, so the hint says how to find them
    factorHint(s),
    "Two brackets multiplied give 0. So one of the brackets must be 0. Make each bracket equal to 0. You get two values of x.",
    "Put each value of x into the three terms. The question says all the terms are positive. Keep the value of x that does that.",
  ]);
}

/* the brackets and the like terms in one step. Wrong lines: the squared side
   without its x term, both sides without one, a sign lost in an x term, one x term forgotten */
const openTidyPart = (s) => {
  const { p, q, L, R, ends } = s, [E, M] = ends ? [L, R] : [R, L];
  const line = (e, m) => { const l = quad(E.A, e, E.K), r = quad(M.A, m, M.K); return ends ? `${l} = ${r}` : `${r} = ${l}`; };
  return tapPart("Multiply out the brackets and add the like terms. Which line is right?", line(E.B, M.B),
    [line(E.B, 0), line(0, 0), line(p[0] * q[2] - q[0] * p[2], M.B), line(E.B, p[1] * q[1])], [
      hintLines("Multiply out the brackets. Multiply each piece in the first bracket by each piece in the second bracket:", crossLines(s).open),
      "Now add the like terms on each side. On each side there are two x terms.",
    ]);
};
/* wrong lines: a sign that did not change on the way to the left (the x term, the
   plain number, both), the x² terms added. Never one that x also solves. */
const zeroPart = (s) => {
  const { L, R, B, K, x } = s;
  const wrong = [[1, L.B + R.B, K], [1, B, L.K + R.K], [1, L.B + R.B, L.K + R.K], [L.A + R.A, B, K]]
    .filter(([a, b, c]) => a * x * x + b * x + c !== 0);
  return tapPart("Take everything over to the left side and add the like terms. Which line is right?", stdLine(s),
    wrong.map(([a, b, c]) => `${quad(a, b, c)} = 0`), [zeroHint(s), "Add the like terms: x² to x², x terms to x terms, and plain numbers to plain numbers."]);
};
/* The smaller x is always written first, so the order never shows which one fits. */
const inOrder = (u, v) => [Math.min(u, v), Math.max(u, v)];
/* wrong brackets: both signs the wrong way round, one of them, two other numbers that multiply to K */
const factorPart = (s) => {
  const { x, bad, B, K } = s;
  const line = (u, v) => { const [f, g] = inOrder(u, v); return `(${lin(1, -f)})(${lin(1, -g)}) = 0`; };
  const other = [1, 2, 3, 4, 5, 6].filter((d) => K % d === 0).flatMap((d) => [[d, K / d], [-d, -K / d]])
    .filter(([u, v]) => u + v !== B && u + v !== -B).sort((f, g) => Math.abs(f[0] + f[1] - B) - Math.abs(g[0] + g[1] - B))[0];
  return tapPart("Factorise. Which line is right?", line(x, bad),
    [line(-x, -bad), ...(other ? [line(-other[0], -other[1])] : []), line(-x, bad), line(x, -bad)], [
      factorHint(s),
      "Test your brackets. Multiply them out again. You must get the same quadratic equation.",
    ]);
};
const rootsPart = ({ x, bad }) => {
  const line = (u, v) => { const [f, g] = inOrder(u, v); return `x = ${C(f)} or x = ${C(g)}`; };
  return tapPart("Which two values of x do we get?", line(x, bad), [line(-x, -bad), line(-x, bad), line(x, -bad)], [
    "Two brackets multiplied give 0. So one of the brackets must be 0.",
    "Make each bracket equal to 0. Then get x alone. The sign of the number changes when it goes to the other side.",
  ]);
};
const fitPart = ({ x }) => calcPart("Only one of these two values fits the question. What is x?", "x", x, [
  "Read the question again. It says that all the terms are positive.",
  "So test both values. Put each value of x into the three terms.",
  "Keep the value of x that makes all three terms positive.",
]);
const stepsXQuad = (s) => inSteps(longXQuad(s), [
  crossPart(s, quadCross(s), [s.x, s.bad], "terms"), openTidyPart(s), zeroPart(s), factorPart(s), rootsPart(s), fitPart(s),
]);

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
function dealTermEq() {
  let s, k, V;
  do {
    s = makeGS(randInt(2, 9), pick([ratio(2), ratio(3), ratio(4), ratio(5), ratio(-2), ratio(-3)]));
    k = randInt(5, 10); V = s.Tn(k);
  } while (Math.abs(V) > 20000);
  return { k, V };
}
const wrongTermEqs = ({ k, V }) => [
  `a·${pow("r", k)} = ${C(V)}`,                  // n instead of n − 1
  `a + ${k - 1}r = ${C(V)}`,                     // the arithmetic formula
  `${pow("(a·r)", k - 1)} = ${C(V)}`,            // the power on a as well
];
const GROW = hintLines("Look at how the terms grow. Compare the number of the term with the power of r:", "T₁ = a", "T₂ = a·r", `T₃ = a·${pow("r", 2)}`, `T₄ = a·${pow("r", 3)}`);
const valueHint = ({ k, V }) => hintLines("The number after the equals sign is the value of that term:", `${T(k)} = ${C(V)}`);
function longTermEq({ k, V }) {
  const correct = arEq(k, V);
  const q = mc(CON_TWO,
    `In a geometric sequence:<br><b>${T(k)} = ${C(V)}</b><br>Which equation in a and r does this give?`,
    correct, wrongTermEqs({ k, V }),
    { answerLabel: correct,
      solution: [
        { s: GEO_FORMULA, r: "write down the formula" },
        { s: `${T(k)} = a·${pow("r", `${k} ${MINUS} 1`)}`, r: `the ${ord(k)} term, so n = ${k}` },
        { s: `${T(k)} = a·${pow("r", k - 1)}`, r: "work out the exponent" },
        { s: correct, r: `the value of ${T(k)} is ${C(V)}` },
      ] });
  return withHints(q, [
    hintLines("Write down the formula:", GEO_FORMULA),
    GROW,
    hintLines("The small number tells you which term it is:", `n = ${k}`),
    // Janko's play-test (23 Dec): show T₇ = a·r⁶ first, then only the value still has to go in
    hintLines(`Put ${k} in the place of n. That means we use:`, `${T(k)} = a·${pow("r", `${k} ${MINUS} 1`)}`, `${T(k)} = a·${pow("r", k - 1)}`),
    valueHint({ k, V }),
    `Go back to the equation from above, ${T(k)} = a·${pow("r", k - 1)}. Put ${C(V)} in the place of ${T(k)}.`,
  ]);
}
const stepsTermEq = (g) => inSteps(longTermEq(g), [
  placePart(g.k, GEO_FORMULA),
  calcPart(`What is the exponent of r in ${T(g.k)}?`, "exponent", g.k - 1, [
    GROW,
    hintLines(`Put ${g.k} in the place of n. Then work out the exponent:`, `${g.k} ${MINUS} 1`),
  ], { allowNeg: false }),
  tapPart("Now put it all together. Which equation is right?", arEq(g.k, g.V), wrongTermEqs(g), [
    hintLines(`Put the exponent into the formula for ${T(g.k)}:`, `${T(g.k)} = a·${pow("r", g.k - 1)}`),
    valueHint(g),
    `So put ${C(g.V)} in the place of ${T(g.k)}.`,
  ]),
]);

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
/* For a step problem (steps = true) the positive ones are in the bag more often:
   guarded() throws away more of them (a 3 is also found in "n = 3" and in the
   exponent 3), so this evens out what is dealt. */
const MORE_POS = WHOLE_R.slice(0, 4);
const wholeR = (steps) => (steps ? [...WHOLE_R, ...MORE_POS, ...MORE_POS, ...MORE_POS] : WHOLE_R);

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

const WHY_A = "There are two unknowns, a and r. We can only solve for one at a time. So we want to eliminate a or r. But r has an exponent, so let's first try to get rid of a. The next hint shows how we do this.";
const divideHint = (L) => hintLines("In both equations, a is multiplied by a power of r. So if we divide equation ② by equation ①, a disappears:", L.divide);
const cancelHint = (L) => hintLines("As we see above, we got a/a, which gives 1 (it cancels). So only r is left on that side:", L.cancel);
const minusHint = (s) => hintLines(`We divide powers with the same base, so subtract the exponents${s.m1 === 1 ? `. Remember, r is the same as ${pow("r", 1)}` : ""}:`, twoLines(s).minus);
/* r^gap = R → the root, and how to type it */
function rootHints(s) {
  const L = twoLines(s), { gap, R } = s;
  const how = R.q !== 1 ? "Type the fraction with the fraction key" : R.p < 0 ? `Type ${rText(R)} (the minus is the (${MINUS}) key)` : `Type ${rText(R)}`;
  return [
    hintLines(`We want r alone. The ${rootName(gap)} undoes the power ${gap}. So take the ${rootName(gap)} of both sides:`, L.root),
    gap === 3
      ? hintLines("Work out the root on your calculator. Go one key at a time:", "Press SHIFT", "Press the √□ key (it now gives ³√□)", how, "Press the = key")
      : hintLines("Work out the root on your calculator. Go one key at a time:", "Press SHIFT", "Press the x^□ key (it now gives □√□)", "In the small box, type 5", "Press ▶ to go to the big box", how, "Press the = key"),
  ];
}
/* hints up to r */
function rHints(s) {
  const L = twoLines(s);
  return [
    hintLines("Write down the formula:", GEO_FORMULA),
    hintLines(`Use the formula for both terms. First n = ${s.k1}, then n = ${s.k2}:`, L.e1, L.e2),
    WHY_A, divideHint(L), cancelHint(L), minusHint(s),
    hintLines("Work out the exponent, and work out the fraction:", L.power),
    ...rootHints(s),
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

/* ---------- the steps from two terms ---------- */
/* wrong pairs: n in the place of n − 1, the power on a as well, the two values swapped */
const twoEqsPart = (s) => {
  const { k1, k2, V1, V2 } = s;
  const two = (f) => [`①  ${f(k1, V1)}`, `②  ${f(k2, V2)}`];
  return pairPart("Write both terms with the formula. Which two equations are right?", two(arEq), [
    two((k, V) => arEq(k + 1, V)),
    two((k, V) => (k === 2 ? arEq(k, V) : `${pow("(a·r)", k - 1)} = ${C(V)}`)),
    two((k, V) => arEq(k, V === V1 ? V2 : V1)),
  ], [
    hintLines("Write down the formula:", GEO_FORMULA),
    `Use the formula for both terms. First n = ${k1}, then n = ${k2}.`,
    `Work out the exponent (n ${MINUS} 1) first. The power belongs only to r, not to a.${k1 === 2 ? ` Remember, ${pow("r", 1)} is the same as r.` : ""}`,
    "The number after the equals sign is the value of that term.",
  ]);
};
/* The key idea: ② ÷ ①. Wrong lines: subtracted (true, but a is still there), the
   values the wrong way round, divided on the left but subtracted on the right.
   why = the question itself says why we want a gone (the first time) */
const dividePartA = (s, why = false) => {
  const { k1, k2, V1, V2, m1, m2 } = s, left = twoLines(s).divide.split(" = ")[0];
  return tapPart(why ? "There are two unknowns, a and r. We can only solve for one at a time. So first we get rid of a.<br>Which line does that in the right way?"
    : "Now we get rid of a. Which line does that in the right way?", twoLines(s).divide, [
    `a·${rk(m2)} ${MINUS} a·${rk(m1)} = ${C(V2)} ${MINUS} ${P(V1)}`,
    `${left} = ${C(V1)}/${C(V2)}`,
    `${left} = ${C(V2)} ${MINUS} ${P(V1)}`,
  ], [
    ...(why ? [] : [WHY_A]),
    "In both equations, a is multiplied by a power of r. So if we divide equation ② by equation ①, we get a/a, which gives 1. Then a disappears.",
    `Do the same on both sides. ${T(k2)} goes on top and ${T(k1)} goes below the line, on the left and on the right.`,
  ]);
};
/* the left side alone. Wrong lines: exponents added, exponents multiplied, a still there */
const exponentPart = (s) => {
  const { V1, V2, m1, m2, gap } = s, line = (left) => `${left} = ${C(V2)}/${C(V1)}`;
  return tapPart("Simplify the left side. Which line is right?", line(pow("r", gap)),
    [line(pow("r", m1 + m2)), line(pow("r", m1 * m2)), line(`a·${pow("r", gap)}`)], [cancelHint(twoLines(s)), minusHint(s)]);
};
const signHint = (k, m) => (k < 0 || m < 0 ? [`Look at the signs. A ${k < 0 ? "minus" : "plus"} divided by a ${m < 0 ? "minus" : "plus"} gives a ${k * m < 0 ? "minus" : "plus"}.`] : []);
/* the right side alone: typed when it is whole, tapped when it is a fraction.
   Wrong fractions: upside down, a minus because the terms get smaller */
const fractionPart = (s) => {
  const { V1, V2, gap, R } = s, ask = `Now work out the fraction. What is ${pow("r", gap)}?`;
  if (R.q === 1) return calcPart(ask, pow("r", gap), R.p, [hintLines("The line means divide. Work out:", `${C(V2)} ÷ ${P(V1)}`), ...signHint(V2, V1)]);
  return tapPart(ask, rText(R), [rText(ratio(R.q, R.p)), rText(ratio(-R.p, R.q)), C(V2 - V1)], [
    "Simplify the fraction. Divide the top and the bottom by the same number, until you cannot go further.",
    hintLines("Your calculator can do it too. Use the fraction key and type:", `${C(V2)}/${C(V1)}`),
  ]);
};
/* r^gap = R in one step. from: "line" = the division is written down; "eqs" = the
   whole way from the two equations. Wrong lines: subtracted on the right, the
   exponents added, the fraction upside down, a still there */
const powerPart = (s, from = "line") => {
  const { V1, V2, m1, m2, gap, R } = s, L = twoLines(s), right = rText(R);
  return tapPart(from === "line" ? "Simplify both sides. Which line is right?" : "First we get rid of a. Which line is left?", L.power, [
    `${pow("r", m1 + m2)} = ${right}`,
    ...((V2 - V1) * R.q === R.p ? [] : [`${pow("r", gap)} = ${C(V2 - V1)}`]),
    `${pow("r", gap)} = ${rText(ratio(R.q, R.p))}`,
    `a·${pow("r", gap)} = ${right}`,
  ], [
    ...(from === "line" ? [] : [WHY_A, divideHint(L)]),
    cancelHint(L),
    minusHint(s),
    ...(from === "line" ? ["Work out the exponent, and work out the fraction."] : []),
  ]);
};
/* r. A fraction is typed only when the question wants a decimal (asDecimal);
   otherwise it goes into the formula as a fraction, so it is tapped. Wrong
   fractions: upside down, a minus, divided by the exponent in the place of the root */
const rPart = (s, asDecimal = false) => {
  const { r, R, gap } = s;
  if (r.q === 1 || asDecimal) return calcPart("What is r?", "r", r.p / r.q, [
    ...rootHints(s), ...(r.q === 1 ? [] : ["Your calculator shows a fraction. Type it here as a decimal."])]);
  return tapPart("What is r?", rText(r), [rText(ratio(R.p, R.q * gap)), rText(ratio(r.q, r.p)), rText(ratio(-r.p, r.q))], rootHints(s));
};
/* wrong lines: r put in the place of a, the power of equation ②, the value of equation ② */
const putRPart = (s) => {
  const { r, m1, m2, V1, V2 } = s;
  return tapPart("Now we need a. Put r into equation ①. Which line is right?", twoLines(s).put, [
    `${times(r)} · ${rk(m1)} = ${C(V1)}`,
    `a · ${rPow(r, m2)} = ${C(V1)}`,
    twoLines(s).put.replace(/= [^=]*$/, `= ${C(V2)}`),
  ], [
    `Put ${rText(r)} in the place of r in equation ①, because it has the smaller power. The a stays, because we still want to find it.`,
    ...(r.p < 0 ? ["r is negative, so put it in a bracket."] : []),
    ...(m1 === 1 ? [] : ["The exponent stays. It belongs to the number that you put in."]),
  ]);
};
const aStep = (s, from = "put") => {
  const L = twoLines(s), pr = ratioPow(s.r, s.m1);
  return calcPart("What is a?", "a", s.a, [
    ...(from === "put" ? [] : [hintLines(`Now we need a. Put ${rText(s.r)} in the place of r in equation ①, because it has the smaller power:`, L.put)]),
    ...(s.m1 === 1 ? [] : [hintLines("Work out the power:", L.mult)]),
    `We want a alone. So divide both sides by ${L.by}.${pr.q === 1 ? "" : " Use the fraction key on your calculator."}`,
    ...signHint(s.V1, pr.p),
  ]);
};

/* ---------- 5. find r ---------- */
const dealTwoR = (steps) => randTwo([...wholeR(steps), ratio(1, 2), ratio(3, 2), ...(steps ? [ratio(1, 2), ratio(3, 2)] : [])]);
function longTwoR(s) {
  const val = s.r.p / s.r.q;
  const steps = rSteps(s);
  if (s.r.q !== 1) steps.push({ s: `r = ${C(val)}`, r: "as a decimal" });
  const q = calcQ(CON_TWO,
    `${givenText(s)}<br>Find the constant ratio, r. Type a fraction as a decimal.`,
    val,
    { dp: 2, allowNeg: true, answerLabel: `r = ${C(val)}`, solution: steps });
  return withHints(q, rHints(s));
}
/* the first problem of its kind: every line gets its own step */
const stepsTwoR = (s) => inSteps(longTwoR(s), [
  twoEqsPart(s), dividePartA(s, true), exponentPart(s), fractionPart(s), rPart(s, true),
]);

/* ---------- 6. find a (r first) ---------- */
const dealTwoA = (steps) => randTwo([...wholeR(steps), ratio(1, 2), ...(steps ? [ratio(1, 2)] : [])]);
function longTwoA(s) {
  const L = twoLines(s);
  const q = calcQ(CON_TWO,
    `${givenText(s)}<br>Find the first term, a.`,
    s.a,
    { dp: 0, allowNeg: true, answerLabel: L.aIs, solution: [...rSteps(s), ...aSteps(s)] });
  return withHints(q, [...rHints(s), ...aHints(s), `We want a alone. So divide both sides by ${L.by} to find a.`]);
}
const stepsTwoA = (s) => inSteps(longTwoA(s), [
  twoEqsPart(s), dividePartA(s), powerPart(s), rPart(s), putRPart(s), aStep(s),
]);

/* ---------- 7. find another term ---------- */
function dealTwoTerm(steps) {
  let s, k, ans;
  do {
    s = randTwo(wholeR(steps));
    k = s.k2 + randInt(2, 4);
    ans = s.Tn(k);
  } while (Math.abs(ans) > 99999);
  return { s, k };
}
/* "work out the power first", with what happens to the sign */
const powerFirst = (s, e) => hintLines(s.r.p < 0
  ? `Work out the power before you multiply. ${e} is an ${e % 2 === 1 ? "odd number, so the power stays negative" : "even number, so the power becomes positive"}:`
  : "Work out the power before you multiply:", `${rPow(s.r, e)} = ${rText(ratioPow(s.r, e))}`);
function longTwoTerm({ s, k }) {
  const ans = s.Tn(k), L = twoLines(s), a = C(s.a), e = k - 1;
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
    powerFirst(s, e),
    `Now multiply that by ${a}.`,
  ]);
}
const lastPart = (s, k) => { const p = geoTermPart(s, k); return { ...p, hints: [powerFirst(s, k - 1), ...p.hints.slice(1)] }; };
/* the biggest steps of the round: the elimination is known by now */
const stepsTwoTerm = ({ s, k }) => inSteps(longTwoTerm({ s, k }), [
  twoEqsPart(s), powerPart(s, "eqs"), rPart(s), aStep(s, "eqs"), geoLinePart(s, k, "formula"), lastPart(s, k),
]);

/* [id, concept, deal, long question, step problem] */
const PROBLEMS = [
  ["findX", CON_X, randLinear, longX, stepsX],
  ["findXQuad", CON_X, dealQuad, longXQuad, stepsXQuad],
  ["termToEq", CON_TWO, dealTermEq, longTermEq, stepsTermEq],
  ["twoFindR", CON_TWO, dealTwoR, longTwoR, stepsTwoR],
  ["twoFindA", CON_TWO, dealTwoA, longTwoA, stepsTwoA],
  ["twoFindTerm", CON_TWO, dealTwoTerm, longTwoTerm, stepsTwoTerm],
];

export const questSq4 = {
  id: "sq4",
  skills: [
    { id: "whichEq", concept: CON_X, gen: whichEq },
    ...PROBLEMS.map(([id, concept, deal, , steps]) => ({ id, concept, gen: () => guarded(() => steps(deal(true))) })),
  ],
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => long(deal())) })),
};
