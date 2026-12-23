/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq3 — Geometric: general term
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 3: find a term; which term equals a
   number. Built 22 Dec 2026 (round worker, spec R11).

   Megan's method (her Gr12 booklet: the formula page, and the worked
   log example on p.40):
     · Tₙ = a·r^(n − 1), r = T₂/T₁. Do NOT multiply a and r with
       each other.
     · find n: put the value in, divide a away, "BAP with log"
       (letters above the line: Base^Power = Answer), log form
       log_B(A) = P, then take the 1 over.
   A "find n" question only gets r > 0 and r ≠ 1 (a log cannot have a
   negative base), and n is chosen first, so it is always whole.

   One small step per hint, no hint holds the answer (guarded()), and
   the log's value is never printed in a hint: it would give n away.
   Seven questions. English only. Fresh numbers on every call.
   ============================================================ */
import { mc, rng } from "./_shared.js";
import { randInt, pick } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  T, ord, seqText, guarded, withHints, hintLines, MINUS,
  N1, GEO_FORMULA, pow, logOf, ratio, sameRatio, rText, rPow, ratioPow,
  makeGS, geoChain, geoHints, geoSteps, expLine, expLineBAP, logLine,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_R = "sqGeoR";
const CON_TN = "sqGeoTn";
const CON_WHICH = "sqGeoWhich";

/* ---------- 1. the constant ratio r ---------- */
function constRatio() {
  return guarded(() => {
    // whole, negative, or a fraction that is a short exact decimal
    const r = pick([
      ratio(2), ratio(3), ratio(4), ratio(5), ratio(6),
      ratio(-2), ratio(-3), ratio(-4), ratio(-5),
      ratio(1, 2), ratio(1, 4), ratio(1, 5), ratio(3, 2), ratio(5, 2),
    ]);
    const s = makeGS(randInt(2, 9) * r.q ** 2, r);
    const [t1, t2, t3] = s.terms;
    const val = r.p / r.q;
    const eq = r.q === 1 ? C(val) : `${rText(r)} = ${C(val)}`;
    const q = calcQ(CON_R,
      `Here is a geometric sequence:<br><b>${seqText(s.terms)}</b><br>Find the constant ratio, r. Type a fraction as a decimal.`,
      val,
      { dp: 2, allowNeg: true,
        answerLabel: `r = ${C(val)}`,
        solution: [
          { s: "r = T₂/T₁", r: "the second term divided by the first term" },
          { s: `r = ${C(t2)}/${C(t1)}`, r: "substitute the two terms" },
          { s: `r = ${eq}` },
          { s: `Check: T₃/T₂ = ${C(t3)}/${C(t2)} = ${C(val)}`, r: "the same, so r really is constant" },
        ] });
    return withHints(q, [
      "In a geometric sequence you multiply by the same number every time. That number is r.",
      "Multiplying takes you forward. So dividing takes you back: divide a term by the term just before it.",
      hintLines("Use the first two terms:", "r = T₂/T₁"),
      hintLines("Put in the two terms, then work it out:", `r = ${C(t2)}/${C(t1)}`),
    ]);
  });
}

/* ---------- 2. the general term ---------- */
function generalTerm() {
  return guarded(() => {
    for (;;) {
      const r = pick([ratio(2), ratio(3), ratio(4), ratio(5), ratio(-2), ratio(-3), ratio(1, 2), ratio(1, 3)]);
      const a = randInt(2, 9) * r.q ** 2;
      const s = makeGS(a, r);
      const lab = (c, b, ex = N1) => `Tₙ = ${c == null ? "" : `${c} · `}${rPow(b, ex)}`;
      // every option is coefficient · base^(n − 1). Two of them are the same
      // for all n only when BOTH parts are the same, so compare those.
      const ar = ratio(a * r.p, r.q), one = ratio(1), aR = ratio(a), inv = ratio(r.q, r.p);
      const right = { label: lab(C(a), r), c: aR, b: r };
      const expN = { label: lab(C(a), r, "n"), c: ar, b: r };        // exponent n
      const merged = { label: lab(null, ar), c: one, b: ar };        // a and r multiplied together
      const swapped = { label: lab(r.p < 0 ? `(${rText(r)})` : rText(r), aR), c: r, b: aR };   // a and r swapped
      const flipped = { label: lab(C(a), inv), c: aR, b: inv };      // r = T₁/T₂
      const opts = [right, expN, merged, rng() < 0.5 ? swapped : flipped];
      const same = (x, y) => sameRatio(x.c, y.c) && sameRatio(x.b, y.b);
      if (opts.some((x, i) => opts.some((y, j) => i < j && same(x, y)))) continue;
      const q = mc(CON_TN,
        `Find the general term Tₙ of the geometric sequence <b>${seqText(s.terms)}</b>`,
        right.label, opts.slice(1).map((o) => o.label),
        { answerLabel: right.label,
          solution: [
            ...geoSteps(s),
            { s: `Check: T₁ = ${C(a)} · ${rPow(r, "0")} = ${C(a)}`, r: "for n = 1 the power is 0, so only a is left" },
          ] });
      const ch = geoChain(s);
      return withHints(q, [
        hintLines("Write down the formula:", GEO_FORMULA),
        hintLines("a is the first term:", ch.aLine),
        hintLines("r is the constant ratio. Divide the second term by the first term:", ch.rLine),
        "Now put a and r in their places in the formula. Do not multiply a and r with each other, because the power belongs only to r.",
        "Look at the exponent too. For the first term we have not multiplied by r yet. So for n = 1 the exponent must work out to 0.",
      ]);
    }
  });
}

/* ---------- 3 + 4. find a term ---------- */
function termQ(s, k, dp, note) {
  const ans = s.Tn(k), a = C(s.a);
  const pw = ratioPow(s.r, k - 1);
  const neg = s.r.p < 0;
  const put = `${T(k)} = ${a} · ${rPow(s.r, `${k} ${MINUS} 1`)}`;
  const simple = `${T(k)} = ${a} · ${rPow(s.r, k - 1)}`;
  const pLine = `${rPow(s.r, k - 1)} = ${rText(pw)}`;
  const mult = `${T(k)} = ${a} · ${pw.p < 0 ? `(${rText(pw)})` : rText(pw)}`;
  const odd = (k - 1) % 2 === 1;
  const q = calcQ(CON_TN,
    `Find the ${ord(k)} term, ${T(k)}, of the geometric sequence:<br><b>${seqText(s.terms)}</b>${note ? `<br>${note}` : ""}`,
    ans,
    { dp, allowNeg: true, answerLabel: `${T(k)} = ${C(ans)}`,
      solution: [
        ...geoSteps(s),
        { s: put, r: `the ${ord(k)} term, so n = ${k}` },
        { s: simple, r: "work out the exponent" },
        { s: mult, r: neg ? `the power first: ${k - 1} is ${odd ? "odd, so it stays negative" : "even, so it becomes positive"}` : "work out the power first" },
        { s: `${T(k)} = ${C(ans)}`, r: "then multiply" },
      ] });
  return withHints(q, [
    ...geoHints(s),
    hintLines(`You want the ${ord(k)} term, so n = ${k}. Put ${k} in the place of n:`, put),
    hintLines("Work out the exponent:", simple),
    hintLines(neg
      ? `Work out the power before you multiply. ${k - 1} is an ${odd ? "odd number, so the power stays negative" : "even number, so the power becomes positive"}:`
      : "Work out the power before you multiply:", pLine),
    `Now multiply that by ${a}.`,
  ]);
}
function findTerm() {
  return guarded(() => {
    const [r, lo, hi] = pick([[2, 7, 12], [3, 5, 8], [4, 5, 7], [5, 5, 6]]);
    return termQ(makeGS(randInt(2, 9), ratio(r)), randInt(lo, hi), 0);
  });
}
function findTermSmall() {
  return guarded(() => {
    const note = "Give the exact answer. Type a fraction as a decimal.";
    if (rng() < 0.5) {
      const [r, lo, hi] = pick([[-2, 6, 11], [-3, 5, 8], [-4, 5, 7]]);
      return termQ(makeGS(randInt(2, 9), ratio(r)), randInt(lo, hi), 3, note);
    }
    // 0 < r < 1: a holds enough factors of q for three whole terms, and the
    // asked term stops after at most 3 decimals
    const [q, lead, lo, hi] = pick([[2, 8, 5, 7], [2, 16, 6, 8], [4, 16, 4, 4], [4, 64, 5, 5], [5, 25, 4, 6]]);
    return termQ(makeGS(randInt(1, 9) * lead, ratio(1, q)), randInt(lo, hi), 3, note);
  });
}

/* ---------- BAP, shared by 5, 6 and 7 ---------- */
const bapLines = (b, ans) => [`B = ${rText(b)}`, `A = ${rText(ans)}`, `P = ${N1}`];
const BAP_RULE = `${pow("Base", "Power")} = Answer`;
const LOG_RULE = logOf("B", "A", " = P");

/* ---------- 5. the BAP step alone ---------- */
function bapStep() {
  return guarded(() => {
    const [b, lo, hi] = pick([
      [ratio(2), 5, 11], [ratio(3), 4, 8], [ratio(4), 4, 7], [ratio(5), 3, 6], [ratio(6), 3, 5], [ratio(7), 3, 5],
      [ratio(1, 2), 5, 9], [ratio(1, 3), 4, 6],
    ]);
    const ans = ratioPow(b, randInt(lo, hi));
    const B = rText(b), A = rText(ans);
    const correct = logLine(b, ans);
    const q = mc(CON_WHICH,
      `We want to find n in this equation:<br><b>${expLine(b, ans)}</b><br>Which log form is right?`,
      correct,
      [
        logOf(A, B, ` = ${N1}`),        // base and answer swapped
        logOf(B, N1, ` = ${A}`),        // power and answer swapped
        logOf(B, A, " = n"),            // only n taken as the power, the − 1 is lost
      ],
      { answerLabel: correct,
        solution: [
          { s: expLineBAP(b, ans), r: "BAP: B = Base, A = Answer, P = Power" },
          { s: LOG_RULE, r: "the log form: the base stays the base, and the power stands alone" },
          { s: correct, r: `the whole exponent, ${N1}, is the power` },
        ] });
    return withHints(q, [
      `n is stuck in the exponent. A log gets it out. A log asks: which power of ${B} gives ${A}?`,
      hintLines("Think of BAP. B = Base, A = Answer, P = Power:", BAP_RULE),
      hintLines("Find the three parts in the equation. The base is the number that has the power on it. The power is the WHOLE exponent:", ...bapLines(b, ans)),
      hintLines("The log form is:", LOG_RULE),
      "Put each part in the place of its letter. The base is written small, at the bottom of the log.",
    ]);
  });
}

/* ---------- 6 + 7. which term equals a number ---------- */
function whichTerm(kind) {
  return () => guarded(() => {
    let a, r, n;
    if (kind === "down") {
      // a = m·qⁿ⁻¹, so the n-th term is the whole number m·pⁿ⁻¹
      const [p, q, lo, hi] = pick([[1, 2, 7, 10], [1, 2, 7, 10], [1, 3, 5, 7], [1, 3, 5, 7], [1, 4, 5, 6], [1, 5, 5, 5], [2, 3, 5, 7]]);
      n = randInt(lo, hi); r = ratio(p, q);
      // m is never n − 1: then the value and the log would show the same number
      let m; do m = randInt(2, 7); while (m === n - 1);
      a = m * q ** (n - 1);
    } else {
      const [k, lo, hi] = pick([[2, 7, 13], [3, 6, 9], [4, 5, 8], [5, 5, 7]]);
      n = randInt(lo, hi); r = ratio(k);
      do a = randInt(2, 9); while (a === k);
    }
    const s = makeGS(a, r);
    const ch = geoChain(s);
    const V = s.Tn(n);
    const ans = ratioPow(r, n - 1);             // V ÷ a, exact
    const isFrac = r.q !== 1;
    const setEq = `${C(V)} = ${ch.rhs}`;
    const rawDiv = `${C(V)}/${C(a)} = ${rPow(r, N1)}`;
    const divided = expLine(r, ans);
    const steps = [
      ...geoSteps(s),
      { s: setEq, r: `the term is ${C(V)}, so Tₙ = ${C(V)}` },
      ...(isFrac ? [{ s: rawDiv, r: `divide both sides by ${C(a)}` }] : []),
      { s: expLineBAP(r, ans), r: `${isFrac ? "simplify the fraction" : `divide both sides by ${C(a)}`}, then label B (Base), A (Answer), P (Power)` },
      { s: logLine(r, ans), r: "write it as a log" },
      { s: `${n - 1} = ${N1}`, r: "work out the log on your calculator (the log□ key)" },
      { s: `n = ${n}`, r: "add 1 to both sides" },
      { s: `n counts the terms, so it must be a whole number. ${n} is a whole number, so ${C(V)} is the ${ord(n)} term.` },
    ];
    const q = calcQ(CON_WHICH,
      `Which term of the geometric sequence <b>${seqText(s.terms)}</b> is equal to <b>${C(V)}</b>?<br>Give the value of n.`,
      n,
      { dp: 0, allowNeg: false, answerLabel: `n = ${n}: ${C(V)} is the ${ord(n)} term.`, solution: steps });
    return withHints(q, [
      ...geoHints(s),
      hintLines(`We want to find out what value of n will give us an answer (left hand side) of ${C(V)}. So we set our equation equal to ${C(V)} and keep n unknown:`, setEq),
      hintLines(`We want the power alone. So divide both sides by ${C(a)}:`, isFrac ? rawDiv : divided),
      ...(isFrac ? [hintLines("Simplify the fraction on the left:", divided)] : []),
      `n is stuck in the exponent. A log gets it out. A log asks: which power of ${rText(r)} gives ${rText(ans)}?`,
      hintLines("Label the parts with BAP. B = Base, A = Answer, P = Power:", ...bapLines(r, ans)),
      hintLines("Write it as a log. Put each part in the place of its letter:", LOG_RULE, logLine(r, ans)),
      // one key press per line (foreman review, 22 Dec): it was one long sentence
      hintLines(`Work out the log on your calculator.${isFrac ? " Type each fraction with the fraction key." : ""} Go one key at a time:`,
        "Press the log□ key", `In the small box, type ${rText(r)}`, "Press ▶ until you are in the bracket", `In the bracket, type ${rText(ans)}`, "Press the = key"),
      `Your calculator now shows the value of ${N1}, not of n. So add 1 to both sides to find n.`,
    ]);
  });
}

export const questSq3 = {
  id: "sq3",
  skills: [
    { id: "constRatio", concept: CON_R, gen: constRatio },
    { id: "generalTerm", concept: CON_TN, gen: generalTerm },
    { id: "findTerm", concept: CON_TN, gen: findTerm },
    { id: "findTermSmall", concept: CON_TN, gen: findTermSmall },
    { id: "bapStep", concept: CON_WHICH, gen: bapStep },
    { id: "whichTerm", concept: CON_WHICH, gen: whichTerm("up") },
    { id: "whichTermDown", concept: CON_WHICH, gen: whichTerm("down") },
  ],
};
