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
   ============================================================ */
import { mc } from "./_shared.js";
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  T, S, P, ord, chain, guarded, MINUS, nTerm, tailNum, simplest, withHints, hintLines, undo,
  pow, ratio, rText, rBase, ratioPow, SUM_FORMULA, makeAS, quadN,
  frac, rFirst, geoSumRhs, geoSumFormula, formWhy,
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
const sumHints = (f, k, say) => {
  const L = snLines(f, k);
  return [
    hintLines(say, L.sub),
    hintLines(`Work it out. ${k === 1 ? "Multiply first" : "The power first, then multiply"}, then ${L.last}:`, ...(k === 1 ? [] : [L.power]), L.mult, L.value),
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

/* ---------- 1. a sum from the formula ---------- */
function findSum() {
  return guarded(() => {
    let f, k;
    do { f = randSn(); k = randInt(4, 9); } while (f.Sn(k) === 0);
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
  });
}

/* ---------- 2. the second term ---------- */
function secondTerm() {
  return guarded(() => {
    let f;
    do f = randSn(); while (f.Tn(2) === 0);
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
  });
}

/* ---------- 3. a bigger term ---------- */
function bigTerm() {
  return guarded(() => {
    let f, k;
    do { f = randSn(); k = randInt(15, 45); } while (f.Tn(k) === 0 || f.Sn(k) === 0 || f.Sn(k - 1) === 0);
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
  });
}

/* ---------- 4. the general term ---------- */
function whichTn() {
  return guarded(() => {
    for (;;) {
      const f = randSn(), ch = chain(f), { a, d } = f, A = C(a), t2 = f.Tn(2), s2 = f.Sn(2);
      if (t2 === 0) continue;
      const right = ch.simple, dBad = s2 - a;
      const wrongs = [
        `Tₙ = ${simplest(d, a)}`,                              // n in the place of n − 1
        dBad === 0 ? right : `Tₙ = ${simplest(dBad, a - dBad)}`,   // S₂ used as if it were T₂
        `Tₙ = ${simplest(a, d - a)}`,                          // a and d swapped
      ];
      if (new Set([right, ...wrongs]).size < 4) continue;
      const put = `${C(t2)} = ${A} + (2 ${MINUS} 1)d`, one = `${C(t2)} = ${A} + d`;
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
        hintLines("To find d, we need the value of one more term. T₂ is the easiest one. S₂ is T₁ and T₂ added. So if we take S₁ away from S₂, then only T₂ is left:", `T₂ = S₂ ${MINUS} S₁`),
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
  });
}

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
/* the hints up to "number = gap·d" */
function mixHints(s) {
  const L = mixLines(s), { n, i, j, half } = s;
  return [
    "There are two unknowns, a and d. One equation is not enough to find two unknowns. So we need two equations. The question gives us two facts, and each fact gives us one equation.",
    hintLines("Start with the sum. Write down the sum formula:", SUM_FORMULA),
    hintLines(`${S(n)} is the sum of the first ${n} terms, so n = ${n}. Put ${n} in the place of n first. Then put ${C(s.V)} in the place of ${S(n)}:`, L.putN, L.putV),
    hintLines(`Work out ${n}/2 and the small bracket:`, L.half),
    hintLines(`We want the bracket alone. It is multiplied by ${half}, so divide both sides by ${half}. This is our first equation:`, L.e1),
    hintLines("Now the second fact. Write each term with a and d. The number of d's is always one less than the number of the term:", L.ti, L.tj),
    hintLines(`The question says that these two terms add up to ${C(s.W)}. So add them, and make the answer equal to ${C(s.W)}:`, L.add),
    hintLines("Add the like terms. This is our second equation:", L.e2),
    "We can only solve for one unknown at a time. So first we get rid of one of them. Look at equations ① and ②. Both of them have 2a, so a is the easy one to get rid of.",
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

/* ---------- 5. find d ---------- */
function mixFindD() {
  return guarded(() => {
    const s = randMix();
    const q = calcQ(CON_MIX, `${givenMix(s)}<br>Find the constant difference, d.`, s.d,
      { dp: 0, allowNeg: true, answerLabel: `d = ${C(s.d)}`, solution: mixSteps(s) });
    return withHints(q, [...mixHints(s), `Now divide both sides by ${s.gap} to find d.`]);
  });
}

/* ---------- 6. all the way to a term ---------- */
function mixFindTerm() {
  return guarded(() => {
    let s, k;
    do { s = randMix(); k = randInt(15, 40); } while (k === s.n || s.Tn(k) === 0);
    const L = mixLines(s), { a, d, c2 } = s, ans = s.Tn(k), whole = Number.isInteger(ans);
    const putK = `${T(k)} = ${C(d)}(${k})${tailH(a - d)}`;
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
  });
}

/* ============================================================
   (c) geometric: r and a sum given, find a
   r = 2 is never dealt: its bottom is 1, so there is nothing to multiply by.
   ============================================================ */
function geoFindA() {
  return guarded(() => {
    const r = pick([() => ratio(pick([3, 4, 5])), () => ratio(pick([-2, -3])), () => ratio(1, pick([2, 3]))])();
    const n = Math.abs(r.p) > 3 ? 4 : pick([4, 5]);
    // a fraction r: a is a multiple of qⁿ, so the sum is a whole number, and so is
    // the sum times the bottom (no fraction on top of a fraction)
    const a = r.q > 1 ? randInt(1, r.q === 2 ? 6 : n === 4 ? 3 : 1) * r.q ** n : pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, -2, -3, -4, -5, -6, -7]);
    let V = 0; for (let k = 0; k < n; k++) V += (a * r.p ** k) / r.q ** k;
    const whole = rFirst(r), sn = S(n), R = rText(r);
    const less1 = (x) => (whole ? ratio(x.p - x.q, x.q) : ratio(x.q - x.p, x.q));
    const pw = ratioPow(r, n), bottom = less1(r), top = less1(pw), B = rText(bottom), BB = bottom.p < 0 ? `(${B})` : B;
    const left = ratio(V * bottom.p, bottom.q), X = rText(left);
    const power = pow(rBase(r), n), brk = (x) => (whole ? `${x} ${MINUS} 1` : `1 ${MINUS} ${x}`);
    const rhs = geoSumRhs(r, "a", rBase(r), R, n);
    const L = {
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
  });
}

export const questSq7 = {
  id: "sq7",
  skills: [
    { id: "findSum", concept: CON_GIVEN, gen: findSum },
    { id: "secondTerm", concept: CON_GIVEN, gen: secondTerm },
    { id: "bigTerm", concept: CON_GIVEN, gen: bigTerm },
    { id: "whichTn", concept: CON_GIVEN, gen: whichTn },
    { id: "mixFindD", concept: CON_MIX, gen: mixFindD },
    { id: "mixFindTerm", concept: CON_MIX, gen: mixFindTerm },
    { id: "geoFindA", concept: CON_GEO, gen: geoFindA },
  ],
};
