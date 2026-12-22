/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES · sq1 — Arithmetic: general term
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, round 1: find a term; which term equals a
   number; Tₙ = a + (n − 1)d. Built 21 Dec 2026 (round worker,
   GR12-SETUP-SPEC.md R11).

   Who it is for (Megan's words): "helpless 17 year olds who we are
   trying to teach how to think". So:
     · every hint is a LIST, opened one small step at a time
       (q.hints, js/questions.js), and no hint ever holds the answer
       (guarded() in _seq12.js re-rolls the numbers if one would);
     · her order, from her booklet's TIP Chips: write the formula,
       find a and d, substitute, multiply out the bracket, get the
       SIMPLEST form, and only then use it;
     · the worked solution (shown on a wrong answer) is the same
       chain written out in full, one line per step.

   Seven questions, the size of a Grade 11 round. English only.
   Fresh numbers on every call, so "Try a similar one" is a sibling.
   ============================================================ */
import { mc, rng } from "./_shared.js";
import { randInt } from "../ui.js";
import { calcQ } from "./_patterns.js";
import { C } from "../patternlib.js";
import {
  T, P, ord, seqText, simplest, randAS, chain, guarded, MINUS,
} from "./_seq12.js";

/* concept ids (js/concepts/seq12.js) */
const CON_D = "sqArithD";
const CON_TN = "sqArithTn";
const CON_WHICH = "sqArithWhich";

/* q.hints: the step list; q.hint keeps the first step as a plain string
   for any older tool that reads q.hint */
const withHints = (q, hints) => Object.assign(q, { hints, hint: hints[0] });

/* One hint = a short sentence, then each piece of maths on its OWN line with
   no full stop behind it. Play-test note (Janko, 22 Dec 2026): in a running
   sentence "d = 6,25 − 4,75 = 1,5." the decimal comma read as a pause or a
   list. The comma itself stays (house rule, and it is the keypad key). */
const hintLines = (say, ...maths) => [say, ...maths].join("<br>");

/* ---------- 1. the constant difference d ---------- */
function constDiff() {
  return guarded(() => {
    const s = randAS(rng() < 0.3 ? "dec" : "int", 3);
    const [t1, t2, t3] = s.terms;
    const q = calcQ(CON_D,
      `Here is an arithmetic sequence:<br><b>${seqText(s.terms)}</b><br>Find the constant difference, d.`,
      s.d,
      { dp: 2, allowNeg: true,
        answerLabel: `d = ${C(t2)} − ${P(t1)} = ${C(s.d)}`,
        solution: [
          { s: "d = T₂ − T₁", r: "the second term minus the first term" },
          { s: `d = ${C(t2)} − ${P(t1)}`, r: "substitute the two terms" },
          { s: `d = ${C(s.d)}` },
          { s: `Check: T₃ − T₂ = ${C(t3)} − ${P(t2)} = ${C(s.d)}`, r: "the same, so d really is constant" },
        ] });
    return withHints(q, [
      "In an arithmetic sequence you add the same number every time. That number is d.",
      "To find d, take a term and subtract the term just before it.",
      "Use the first two terms: d = T₂ − T₁.",
      hintLines("Put in the two terms, then work it out:", `T₂ = ${C(t2)}`, `T₁ = ${C(t1)}`, `d = ${C(t2)} − ${P(t1)}`),
    ]);
  });
}

/* ---------- 2. which a and d go into the formula ---------- */
function pickAD() {
  return guarded(() => {
    const s = randAS("int", 3);
    const [t1, t2] = s.terms;
    const lab = (a, d) => `a = ${C(a)} and d = ${C(d)}`;
    const correct = lab(s.a, s.d);
    // decoys, by VALUE: d with the wrong sign (T₁ − T₂); a = the second
    // term; a and d swapped
    const pairs = [[s.a, -s.d], [t2, s.d], [s.d, s.a], [t2, -s.d]];
    const seen = new Set([`${s.a}|${s.d}`]);
    const wrongs = [];
    for (const [a, d] of pairs) {
      const key = `${a}|${d}`;
      if (seen.has(key)) continue;
      seen.add(key); wrongs.push(lab(a, d));
      if (wrongs.length === 3) break;
    }
    const q = mc(CON_D,
      `Look at the arithmetic sequence <b>${seqText(s.terms)}</b><br>Which values go into Tₙ = a + (n − 1)d?`,
      correct, wrongs,
      { answerLabel: `a = ${C(s.a)} and d = ${C(t2)} − ${P(t1)} = ${C(s.d)}`,
        solution: [
          { s: `a = T₁ = ${C(s.a)}`, r: "a is the first term" },
          { s: "d = T₂ − T₁", r: "the second term minus the first term" },
          { s: `d = ${C(t2)} − ${P(t1)} = ${C(s.d)}` },
          { s: `So ${correct}` },
        ] });
    return withHints(q, [
      "a is the first term of the sequence.",
      "d is the constant difference: d = T₂ − T₁.",
      `So read off the first term. Then work out ${C(t2)} − ${P(t1)} to get d.`,
    ]);
  });
}

/* ---------- 3. Tₙ in its simplest form ---------- */
function simplestForm() {
  return guarded(() => {
    const s = randAS("int", 3);
    const ch = chain(s);
    const lab = (d, c) => `Tₙ = ${simplest(d, c)}`;
    const correct = lab(s.d, s.c);
    // decoys, by VALUE (coefficient | number): forgot the "− d" when
    // multiplying out (dn + a); a sign slip on it (dn + a + d); a and d
    // swapped (an + d); the n term's sign flipped
    const pairs = [[s.d, s.a], [s.d, s.a + s.d], [s.a, s.d], [-s.d, s.c]];
    const seen = new Set([`${s.d}|${s.c}`]);
    const wrongs = [];
    for (const [d, c] of pairs) {
      const key = `${d}|${c}`;
      if (d === 0 || seen.has(key)) continue;
      seen.add(key); wrongs.push(lab(d, c));
      if (wrongs.length === 3) break;
    }
    const q = mc(CON_TN,
      `Find the general term Tₙ of the arithmetic sequence <b>${seqText(s.terms)}</b><br>Give it in its simplest form.`,
      correct, wrongs,
      { answerLabel: correct,
        solution: [
          { s: ch.formula, r: "write down the formula" },
          { s: `${ch.aLine} and ${ch.dLine}`, r: "a = the first term, d = T₂ − T₁" },
          { s: ch.subst, r: "substitute a and d (d goes in a bracket)" },
          { s: ch.expanded, r: "multiply out the bracket" },
          { s: ch.simple, r: "add the plain numbers: simplest form" },
        ] });
    return withHints(q, [
      hintLines("Write down the formula:", ch.formula),
      hintLines("Find a and d:", `${ch.aLine} (the first term)`, ch.dLine),
      hintLines("Substitute a and d:", ch.subst),
      hintLines("Multiply out the bracket:", ch.bracket),
      "Now add the plain numbers together. Keep the n term in front.",
    ]);
  });
}

/* ---------- 4 + 5. find a term (whole numbers, then decimals) ---------- */
function findTerm(kind) {
  return () => guarded(() => {
    const s = randAS(kind, 3);
    const ch = chain(s);
    const k = randInt(12, 60);
    const ans = s.Tn(k);
    const sub = `${T(k)} = ${C(s.d)}(${k})${s.c === 0 ? "" : (s.c < 0 ? ` ${MINUS} ` : " + ") + C(Math.abs(s.c))}`;
    const prod = `${T(k)} = ${C(s.d * k)}${s.c === 0 ? "" : (s.c < 0 ? ` ${MINUS} ` : " + ") + C(Math.abs(s.c))}`;
    const steps = [
      { s: ch.formula, r: "write down the formula" },
      { s: `${ch.aLine} and ${ch.dLine}`, r: "a = the first term, d = T₂ − T₁" },
      { s: ch.subst, r: "substitute a and d" },
      { s: ch.expanded, r: "multiply out the bracket" },
      { s: ch.simple, r: "simplest form first" },
      { s: sub, r: `the ${ord(k)} term, so n = ${k}` },
    ];
    if (s.c !== 0) steps.push({ s: prod, r: "multiply first" });
    steps.push({ s: `${T(k)} = ${C(ans)}` });
    const q = calcQ(CON_TN,
      `Find the ${ord(k)} term, ${T(k)}, of the arithmetic sequence:<br><b>${seqText(s.terms)}</b>`,
      ans,
      { dp: 2, allowNeg: true, answerLabel: `${T(k)} = ${C(ans)}`, solution: steps });
    return withHints(q, [
      hintLines("Write down the formula:", ch.formula),
      hintLines("Find a and d:", `${ch.aLine} (the first term)`, ch.dLine),
      hintLines("Substitute a and d:", ch.subst),
      hintLines("Multiply out the bracket:", ch.expanded),
      hintLines("Add the plain numbers to get the simplest form:", ch.simple),
      `You want the ${ord(k)} term, so n = ${k}. Put ${k} in the place of n.`,
    ]);
  });
}

/* ---------- 6 + 7. which term equals a number ----------
   The number is always a real term, so n comes out a whole number. */
function whichTerm(kind) {
  return () => guarded(() => {
    const s = randAS(kind, kind === "down" ? 4 : 3);
    const ch = chain(s);
    let n, V;
    if (kind === "down") {
      // a negative number, further down the sequence
      const first = Math.floor(s.a / -s.d) + 2;          // the first n with a negative term
      n = randInt(Math.max(first, 10), Math.max(first, 10) + 30);
    } else {
      n = randInt(15, 80);
    }
    V = s.Tn(n);
    const steps = [
      { s: ch.formula, r: "write down the formula" },
      { s: `${ch.aLine} and ${ch.dLine}`, r: "a = the first term, d = T₂ − T₁" },
      { s: ch.subst, r: "substitute a and d" },
      { s: ch.expanded, r: "multiply out the bracket" },
      { s: ch.simple, r: "simplest form first" },
      { s: `${ch.simpleRhs} = ${C(V)}`, r: `the term is ${C(V)}, so Tₙ = ${C(V)}` },
    ];
    if (s.c !== 0) {
      steps.push({ s: `${C(s.d)}n = ${C(V - s.c)}`, r: s.c > 0 ? `subtract ${C(s.c)} from both sides` : `add ${C(-s.c)} to both sides` });
    }
    steps.push({ s: `n = ${n}`, r: `divide both sides by ${C(s.d)}` });
    steps.push({ s: `n counts the terms, so it must be a whole number. ${n} is a whole number, so ${C(V)} is the ${ord(n)} term.` });
    const q = calcQ(CON_WHICH,
      `Which term of the arithmetic sequence <b>${seqText(s.terms)}</b> is equal to <b>${C(V)}</b>?<br>Give the value of n.`,
      n,
      { dp: 0, allowNeg: false, answerLabel: `n = ${n}: ${C(V)} is the ${ord(n)} term.`, solution: steps });
    return withHints(q, [
      hintLines("Write down the formula:", ch.formula),
      hintLines("Find a and d:", `${ch.aLine} (the first term)`, ch.dLine),
      hintLines("Substitute a and d:", ch.subst),
      hintLines("Multiply out the bracket:", ch.expanded),
      hintLines("Add the plain numbers to get the simplest form:", ch.simple),
      hintLines(`We want to see what value of n gives the value ${C(V)}. So we set our equation equal to ${C(V)} and keep n unknown:`, `${ch.simpleRhs} = ${C(V)}`),
      // one small step per hint (foreman review, 21 Dec): the old last hint
      // packed "get the n term alone" AND "divide" into one line
      ...(s.c !== 0
        ? [`Get the n term alone: ${s.c > 0 ? `subtract ${C(s.c)} from` : `add ${C(-s.c)} to`} both sides.`]
        : []),
      `Now divide both sides by ${C(s.d)} to find n.`,
    ]);
  });
}


export const questSq1 = {
  id: "sq1",
  skills: [
    { id: "constDiff", concept: CON_D, gen: constDiff },
    { id: "pickAD", concept: CON_D, gen: pickAD },
    { id: "simplestForm", concept: CON_TN, gen: simplestForm },
    { id: "findTerm", concept: CON_TN, gen: findTerm("int") },
    { id: "findTermDec", concept: CON_TN, gen: findTerm("dec") },
    { id: "whichTerm", concept: CON_WHICH, gen: whichTerm("int") },
    { id: "whichTermNeg", concept: CON_WHICH, gen: whichTerm("down") },
  ],
};
