/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq2 — Arithmetic: unknowns
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 2: x in three terms; two terms given,
   solve for a and d. Built 22 Dec 2026 (round worker, spec R11).

   Megan's method (her Gr12 booklet, map rows 11 to 14):
     · x in three terms: find x, "and then the sequence". So
       question 3 finds x first and then a term.
     · two terms given (her worked "gelyktydige oplossing" page):
       1. write both terms with the formula,
       2. elimination: the LATER term on top, minus the earlier one,
          so a disappears and d comes out first,
       3. substitution: d goes back into the later term's equation,
          which gives a,
       4. then the Tₙ formula, simplest form.
     Equation (1) is the earlier term, (2) the later one, so her
     subtraction is always (2) − (1).

   One small step per hint, no hint holds the answer (guarded()
   re-rolls the numbers if one would). Every answer is computed.
   Seven questions. English only. Fresh numbers on every call.
   ============================================================ */
import { mc } from "./_shared.js";
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  T, P, ord, chain, guarded, MINUS, tailNum,
  withHints, hintLines, lin, tailVar, undo,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_X = "sqArithX";
const CON_TWO = "sqArithTwo";

/* ============================================================
   A. x in three terms
   ============================================================ */
const nz = (lo, hi) => { let v; do v = randInt(lo, hi); while (v === 0); return v; };

/* Three terms p·x + q that are arithmetic at exactly one x.
   T₂ − T₁ = u·x + v and T₃ − T₂ = w·x + z, so the equation becomes
   (u − w)x = z − v. x is chosen first and q₃ is worked out from it,
   so x is always a whole number. m = u − w is never 0 (x is unique)
   and never ±1 (there is always a real "divide" step). */
function randThree() {
  for (;;) {
    // positives are in the bag more often: guarded() throws away more of
    // them (a 3 is found inside "3x"), so this evens out what is dealt
    const pos = [2, 3, 4, 5, 6, 7, 8, 9];
    const x = pick([-5, -4, -3, -2, ...pos, ...pos, ...pos]);
    const p = [randInt(1, 5), randInt(1, 7), randInt(1, 9)];
    const u = p[1] - p[0], w = p[2] - p[1], m = u - w;
    if (u === 0 || w === 0 || Math.abs(m) < 2 || Math.abs(m) > 6) continue;
    const q1 = nz(-9, 9), q2 = nz(-9, 9), q3 = m * x + 2 * q2 - q1;
    if (q3 === 0 || Math.abs(q3) > 20) continue;
    const v = q2 - q1, z = q3 - q2;
    if (v === 0 || z === 0) continue;
    const q = [q1, q2, q3];
    const vals = p.map((c, i) => c * x + q[i]);
    const d = vals[1] - vals[0];
    if (Math.abs(d) < 2 || Math.abs(d) > 25) continue;
    return { x, p, q, u, v, w, z, m, k: z - v, vals, d, t: p.map((c, i) => lin(c, q[i])) };
  }
}

/* the lines of the working, shared by the hints and the worked solution */
function xLines(s) {
  const { p, q, t } = s;
  return {
    idea: `T₂ ${MINUS} T₁ = T₃ ${MINUS} T₂`,
    names: [`T₁ = ${t[0]}`, `T₂ = ${t[1]}`, `T₃ = ${t[2]}`],
    eq: `${t[1]} ${MINUS} (${t[0]}) = ${t[2]} ${MINUS} (${t[1]})`,
    open: `${t[1]}${tailVar(-p[0])}${tailNum(-q[0])} = ${t[2]}${tailVar(-p[1])}${tailNum(-q[1])}`,
    tidy: `${lin(s.u, s.v)} = ${lin(s.w, s.z)}`,
    left: `${lin(s.m, s.v)} = ${C(s.z)}`,
    alone: `${lin(s.m, 0)} = ${C(s.k)}`,
  };
}
const cap = (t) => t[0].toUpperCase() + t.slice(1);
const seqLine = (s) => s.t.join(" ; ");

function xSteps(s) {
  const L = xLines(s);
  return [
    { s: L.idea, r: "the difference stays the same in an arithmetic sequence" },
    { s: L.eq, r: "substitute the terms, with a bracket around the term you subtract" },
    { s: L.open, r: "remove the brackets: the minus changes every sign inside" },
    { s: L.tidy, r: "add the like terms on each side" },
    { s: L.left, r: undo(s.w, "x") },
    { s: L.alone, r: undo(s.v) },
    { s: `x = ${C(s.x)}`, r: `divide both sides by ${C(s.m)}` },
  ];
}
/* the hints up to "mx = k" (the divide step differs per question) */
function xHints(s) {
  const L = xLines(s);
  return [
    hintLines("In an arithmetic sequence the difference stays the same. So the first difference is equal to the second difference:", L.idea),
    hintLines("See which term is which:", ...L.names),
    hintLines("Put the terms into the equation. You subtract the WHOLE term, so put a bracket around it:", L.eq),
    hintLines("Remove the brackets. The minus changes the sign of everything inside the bracket:", L.open),
    hintLines("Add the like terms on each side:", L.tidy),
    hintLines(`We want all the x terms on one side. So ${undo(s.w, "x")}:`, L.left),
    hintLines(`We want the x term alone. So ${undo(s.v)}:`, L.alone),
  ];
}

/* ---------- 1. which equation do we solve? ---------- */
/* the solution of c·x = k, kept as a pair so two equations can be compared
   by VALUE: same solution = same equation (all of them are linear in x) */
const sameSol = (e, f) => e[0] * f[1] === f[0] * e[1];

function whichEq() {
  return guarded(() => {
    for (;;) {
      const s = randThree();
      const { p, q, t } = s;
      const L = xLines(s);
      const right = { label: L.eq, e: [s.m, s.k] };
      const noBr = {   // forgot the brackets: only the x part gets the minus
        label: `${t[1]}${tailVar(-p[0])}${tailNum(q[0])} = ${t[2]}${tailVar(-p[1])}${tailNum(q[1])}`,
        e: [s.m, (q[2] + q[1]) - (q[1] + q[0])],
      };
      const jump = {   // T₃ − T₁ used as if it were one difference
        label: `${t[1]} ${MINUS} (${t[0]}) = ${t[2]} ${MINUS} (${t[0]})`,
        e: [p[1] - p[2], q[2] - q[1]],
      };
      const added = {  // added the terms: T₁ + T₂ = T₃
        label: `${t[0]}${tailVar(p[1])}${tailNum(q[1])} = ${t[2]}`,
        e: [p[0] + p[1] - p[2], q[2] - q[0] - q[1]],
      };
      const equal = {  // made two terms equal: T₁ = T₂
        label: `${t[0]} = ${t[1]}`,
        e: [p[0] - p[1], q[1] - q[0]],
      };
      const keep = [right];
      for (const o of [noBr, jump, added, equal]) {
        if (keep.length === 4 || o.e[0] === 0 || keep.some((k) => sameSol(k.e, o.e))) continue;
        keep.push(o);
      }
      if (keep.length < 4 || !keep.includes(noBr) || !keep.includes(jump)) continue;
      const qn = mc(CON_X,
        `These are the first three terms of an arithmetic sequence:<br><b>${seqLine(s)}</b><br>Which equation do we solve to find x?`,
        right.label, keep.slice(1).map((o) => o.label),
        { answerLabel: right.label,
          solution: [
            { s: L.idea, r: "the difference stays the same in an arithmetic sequence" },
            { s: `T₂ ${MINUS} T₁ = ${t[1]} ${MINUS} (${t[0]})`, r: "the first difference: subtract the whole of T₁, so it goes in a bracket" },
            { s: `T₃ ${MINUS} T₂ = ${t[2]} ${MINUS} (${t[1]})`, r: "the second difference: subtract the whole of T₂" },
            { s: L.eq, r: "make the two differences equal" },
          ] });
      return withHints(qn, [
        "In an arithmetic sequence you add the same number, d, every time. So the difference between two terms next to each other is always the same.",
        hintLines("So the first difference is equal to the second difference:", L.idea),
        hintLines("See which term is which:", ...L.names),
        "Now put each term in its place. When you subtract a term, you subtract ALL of it. So put a bracket around it.",
      ]);
    }
  });
}

/* ---------- 2. find x ---------- */
function findX() {
  return guarded(() => {
    const s = randThree();
    const q = calcQ(CON_X,
      `The first three terms of an arithmetic sequence are:<br><b>${seqLine(s)}</b><br>Find the value of x.`,
      s.x,
      { dp: 0, allowNeg: true, answerLabel: `x = ${C(s.x)}`,
        solution: [
          ...xSteps(s),
          { s: `Check: the terms are ${s.vals.map(C).join(" ; ")}`, r: `put x = ${C(s.x)} into each term: the difference is ${C(s.d)} both times` },
        ] });
    return withHints(q, [...xHints(s), `Now divide both sides by ${C(s.m)} to find x.`]);
  });
}

/* ---------- 3. find x, then the third term ---------- */
function findXThenTerm() {
  return guarded(() => {
    const s = randThree();
    const put = `T₃ = ${s.p[2] === 1 ? C(s.x) : `${s.p[2]}(${C(s.x)})`}${tailNum(s.q[2])}`;
    const q = calcQ(CON_X,
      `The first three terms of an arithmetic sequence are:<br><b>${seqLine(s)}</b><br>Find x. Then use it to find the third term.<br>Type the value of T₃.`,
      s.vals[2],
      { dp: 0, allowNeg: true, answerLabel: `T₃ = ${C(s.vals[2])}`,
        solution: [
          ...xSteps(s),
          { s: put, r: "put x into the third term" },
          { s: `T₃ = ${C(s.vals[2])}` },
          { s: `Check: the terms are ${s.vals.map(C).join(" ; ")}`, r: `the difference is ${C(s.d)} both times` },
        ] });
    return withHints(q, [
      ...xHints(s),
      hintLines(`Divide both sides by ${C(s.m)}:`, `x = ${C(s.x)}`),
      hintLines("You have x, but the question asks for the third term. Go back to it:", `T₃ = ${s.t[2]}`),
      hintLines(`Put ${C(s.x)} in the place of x, then work it out:`, put),
    ]);
  });
}

/* ============================================================
   B. Two terms given
   ============================================================ */
/* the equation for the k-th term with value V: "a + 9d = 34" */
const termEq = (k, V) => `a + ${k - 1}d = ${C(V)}`;

/* ---------- 4. one term given: which equation in a and d? ---------- */
function termToEq() {
  return guarded(() => {
    const k = randInt(5, 24);
    let V;
    do V = pick([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]) * (k - 1) + nz(-12, 20); while (Math.abs(V) < 3 || V === k);
    const correct = termEq(k, V);
    // decoys (each a different line in a and d): n instead of n − 1; a and d
    // swapped; the place and the value swapped (or one d too many the other
    // way when the value is negative and cannot be a place)
    const wrongs = [
      `a + ${k}d = ${C(V)}`,
      `${k - 1}a + d = ${C(V)}`,
      V > 0 ? `a + ${V - 1}d = ${k}` : `a + ${k - 2}d = ${C(V)}`,
    ];
    const q = mc(CON_TWO,
      `In an arithmetic sequence:<br><b>${T(k)} = ${C(V)}</b><br>Which equation in a and d does this give?`,
      correct, wrongs,
      { answerLabel: correct,
        solution: [
          { s: "Tₙ = a + (n − 1)d", r: "write down the formula" },
          { s: `${T(k)} = a + (${k} − 1)d`, r: `the ${ord(k)} term, so n = ${k}` },
          { s: `${T(k)} = a + ${k - 1}d`, r: "work out the bracket" },
          { s: correct, r: `the value of ${T(k)} is ${C(V)}` },
        ] });
    return withHints(q, [
      hintLines("Write down the formula:", "Tₙ = a + (n − 1)d"),
      hintLines("Look at how the terms grow. Compare the number of the term with the number of d's:", "T₁ = a", "T₂ = a + d", "T₃ = a + 2d", "T₄ = a + 3d"),
      hintLines("The small number tells you which term it is:", `n = ${k}`),
      hintLines("The number after the equals sign is the value of that term:", `Tₙ = ${C(V)}`),
      "Put both into the formula. Work out the bracket (n − 1) first. It tells you how many d's there are.",
    ]);
  });
}

/* Two terms of a real arithmetic sequence, the earlier one first. */
function randTwo() {
  const up = [2, 3, 4, 5, 6, 7, 8, 9];
  const d = pick([...up, ...up, -2, -3, -4, -5, -6, -7, -8]);   // same reason as in randThree()
  const a = nz(-20, 30);
  const k1 = randInt(3, 9), gap = randInt(3, 9), k2 = k1 + gap;
  const Tn = (k) => a + (k - 1) * d;
  return { a, d, c: a - d, k1, k2, gap, V1: Tn(k1), V2: Tn(k2), Tn, terms: [a, a + d, a + 2 * d] };
}

function twoLines(s) {
  const { k1, k2, V1, V2, gap, d } = s;
  const n1 = k1 - 1, n2 = k2 - 1;
  return {
    e1: `(1)  ${termEq(k1, V1)}`,
    e2: `(2)  ${termEq(k2, V2)}`,
    minus: `a + ${n2}d ${MINUS} (a + ${n1}d) = ${C(V2)} ${MINUS} ${P(V1)}`,
    open: `a + ${n2}d ${MINUS} a ${MINUS} ${n1}d = ${C(V2)}${tailNum(-V1)}`,
    left: `${gap}d = ${C(V2 - V1)}`,
    dIs: `d = ${C(d)}`,
    put: `a + ${n2}(${C(d)}) = ${C(V2)}`,
    mult: `a${tailNum(n2 * d)} = ${C(V2)}`,
    aIs: `a = ${C(s.a)}`,
  };
}
const givenText = (s) => `In an arithmetic sequence:<br><b>${T(s.k1)} = ${C(s.V1)}</b> and <b>${T(s.k2)} = ${C(s.V2)}</b>`;

/* hints up to "gap·d = number" */
function dHints(s) {
  const L = twoLines(s);
  return [
    hintLines("Write down the formula:", "Tₙ = a + (n − 1)d"),
    hintLines(`Use the formula for both terms. First n = ${s.k1}, then n = ${s.k2}:`, L.e1, L.e2),
    // one idea per hint (foreman review, 22 Dec): first why, then how
    "There are two unknowns, a and d. We can only solve for one at a time. So first we get rid of a.",
    // Janko's play-test (22 Dec): do not repeat the two equations; one hint for the subtraction
    hintLines("Both equations have one a. So if we subtract equation (1) from equation (2), a disappears. Put a bracket around the whole left side of equation (1):", L.minus),
    hintLines("Remove the bracket. The minus changes the sign of everything inside the bracket:", L.open),
    hintLines(`As we see above, we got a ${MINUS} a, which gives 0 (it cancels). So only d is left:`, L.left),
  ];
}
function dSteps(s) {
  const L = twoLines(s);
  return [
    { s: L.e1, r: `${T(s.k1)} = ${C(s.V1)}, so n = ${s.k1} in Tₙ = a + (n − 1)d` },
    { s: L.e2, r: `${T(s.k2)} = ${C(s.V2)}, so n = ${s.k2}` },
    { s: L.minus, r: "elimination: equation (2) minus equation (1)" },
    { s: L.open, r: "remove the bracket: the minus changes every sign inside" },
    { s: L.left, r: "a disappears" },
    { s: L.dIs, r: `divide both sides by ${s.gap}` },
  ];
}
/* from d to "a + number = value" */
function aHints(s) {
  const L = twoLines(s);
  return [
    hintLines(`Divide both sides by ${s.gap}:`, L.dIs),
    hintLines(`Now we need a. Put ${C(s.d)} in the place of d in equation (2):`, L.put),
    hintLines("Multiply:", L.mult),
  ];
}
function aSteps(s) {
  const L = twoLines(s);
  return [
    { s: L.put, r: "substitution: put d into equation (2)" },
    { s: L.mult, r: "multiply" },
    { s: L.aIs, r: undo((s.k2 - 1) * s.d) },
  ];
}

/* ---------- 5. find d ---------- */
function twoFindD() {
  return guarded(() => {
    const s = randTwo();
    const q = calcQ(CON_TWO,
      `${givenText(s)}<br>Find the constant difference, d.`,
      s.d,
      { dp: 0, allowNeg: true, answerLabel: `d = ${C(s.d)}`, solution: dSteps(s) });
    return withHints(q, [...dHints(s), `Now divide both sides by ${s.gap} to find d.`]);
  });
}

/* ---------- 6. find a (d first) ---------- */
function twoFindA() {
  return guarded(() => {
    const s = randTwo();
    const q = calcQ(CON_TWO,
      `${givenText(s)}<br>Find the first term, a.`,
      s.a,
      { dp: 0, allowNeg: true, answerLabel: `a = ${C(s.a)}`, solution: [...dSteps(s), ...aSteps(s)] });
    return withHints(q, [...dHints(s), ...aHints(s), `Now ${undo((s.k2 - 1) * s.d)} to find a.`]);
  });
}

/* ---------- 7. find another term ---------- */
function twoFindTerm() {
  return guarded(() => {
    const s = randTwo();
    const L = twoLines(s);
    const ch = chain(s);
    const k = randInt(20, 60);
    const ans = s.Tn(k);
    const steps = [
      ...dSteps(s), ...aSteps(s),
      { s: ch.subst, r: "put a and d into the formula" },
      { s: ch.expanded, r: "multiply out the bracket" },
      { s: ch.simple, r: "simplest form first" },
      { s: `${T(k)} = ${C(s.d)}(${k})${tailNum(s.c)}`, r: `the ${ord(k)} term, so n = ${k}` },
    ];
    if (s.c !== 0) steps.push({ s: `${T(k)} = ${C(s.d * k)}${tailNum(s.c)}`, r: "multiply first" });
    steps.push({ s: `${T(k)} = ${C(ans)}` });
    const q = calcQ(CON_TWO,
      `${givenText(s)}<br>Find the ${ord(k)} term, ${T(k)}.`,
      ans,
      { dp: 0, allowNeg: true, answerLabel: `${T(k)} = ${C(ans)}`, solution: steps });
    return withHints(q, [
      ...dHints(s), ...aHints(s),
      hintLines(`We want a alone. So ${undo((s.k2 - 1) * s.d)}:`, L.aIs),
      hintLines("Now you have a and d. Put them into the formula:", ch.subst),
      hintLines("Multiply out the bracket:", ch.expanded),
      hintLines("Add the plain numbers to get the simplest form:", ch.simple),
      `You want the ${ord(k)} term, so n = ${k}. Put ${k} in the place of n.`,
    ]);
  });
}

export const questSq2 = {
  id: "sq2",
  skills: [
    { id: "whichEq", concept: CON_X, gen: whichEq },
    { id: "findX", concept: CON_X, gen: findX },
    { id: "findXThenTerm", concept: CON_X, gen: findXThenTerm },
    { id: "termToEq", concept: CON_TWO, gen: termToEq },
    { id: "twoFindD", concept: CON_TWO, gen: twoFindD },
    { id: "twoFindA", concept: CON_TWO, gen: twoFindA },
    { id: "twoFindTerm", concept: CON_TWO, gen: twoFindTerm },
  ],
};
