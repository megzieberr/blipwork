/* ============================================================
   GRADE 12 · SEQUENCES AND SERIES (chapter seq12): shared helpers
   ------------------------------------------------------------
   Written with round sq1 (21 Dec 2026, GR12-SETUP-SPEC.md R11).
   The later rounds sq2 to sq12 import from here, so the wording of the
   steps stays the same from round to round.

   Megan's method (her Gr12 booklet, "rye" formula page and the worked
   "gelyktydige oplossing" page; Tutoring Workshop\Boekies 2027\_kaart\
   G12-04-rye-reekse.md):
     · Tₙ = a + (n − 1)d, a = the first term, d = the constant
       difference = T₂ − T₁.
     · TIP Chips: always get the formula in its SIMPLEST form first,
       and show how you substitute (that is where the marks are).
     · Her worked line: Tₙ = 4 + (n − 1)(3) = 4 + 3n − 3 = 3n + 1.
       d always goes in its own bracket.
   So every chain here runs: formula → a and d → substitute →
   multiply out the bracket → simplest form → then use it.

   English only (the EN/AF button is off for Grade 12): plain strings,
   no L() twins. Every number goes through C() (decimal comma, real
   minus sign). Every answer is computed here, never typed.

   Exact decimals: a decimal sequence is built in HUNDREDTHS (whole
   numbers), so 0,1 + 0,2 can never show as 0,30000000000000004.
   ============================================================ */
import { C } from "../patternlib.js";
import { randInt, pick, shuffled } from "../ui.js";

export const MINUS = "−";
const SUBS = "₀₁₂₃₄₅₆₇₈₉";
/* T with a subscript: T(30) → "T₃₀" (her notation) */
export const T = (k) => "T" + String(k).split("").map((d) => SUBS[+d] || d).join("");
/* a negative value in brackets, so a line never shows "5 − −3" */
export const P = (v) => (v < 0 ? `(${C(v)})` : C(v));
/* 1st, 2nd, 3rd, 4th … 11th, 12th, 13th … 21st */
export function ord(n) {
  const t = n % 100;
  const suf = t >= 11 && t <= 13 ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th";
  return `${n}${suf}`;
}
/* round off float dust (the sequences are built in hundredths) */
export const tidy = (x) => Math.round(x * 1e6) / 1e6;

/* the list of terms, her way: "4 ; 7 ; 10 ; …" */
export const seqText = (terms) => terms.map(C).join(" ; ") + " ; …";

/* " + 5" / " − 5" / "" (a following plain number) */
export const tailNum = (c) => (Math.abs(c) < 1e-9 ? "" : (c < 0 ? ` ${MINUS} ` : " + ") + C(Math.abs(c)));
/* a leading n-term: "4n", "−3n", "0,5n", and "n" / "−n" for ±1 (only a
   decoy can land on 1: d itself is never ±1) */
export const nTerm = (d) => (d === 1 ? "n" : d === -1 ? `${MINUS}n` : `${C(d)}n`);
/* the simplest form Tₙ = dn + c, e.g. "4n + 3", "−3n + 23", "4n" */
export const simplest = (d, c) => nTerm(d) + tailNum(c);

/* ---------- arithmetic sequences ---------- */
/* An arithmetic sequence. kind:
     "int"   whole numbers, d in ±2…±9
     "dec"   decimals, d a half or a quarter step
     "down"  whole numbers, starts positive, d negative (for "which term
             is equal to a negative number")
   Returns a, d (real values), the first `len` terms, and Tn(k). */
export function randAS(kind = "int", len = 3) {
  let A, D; // in hundredths
  if (kind === "dec") {
    D = pick([50, 150, 250, 25, 75, -50, -150, -25, -75]);
    A = pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) * 100 + pick([50, 25, 75, 0, 50]);   // every term lands on a quarter
  } else if (kind === "down") {
    D = -100 * randInt(2, 8);
    A = 100 * randInt(15, 60);
  } else {
    D = 100 * pick([2, 3, 4, 5, 6, 7, 8, 9, -2, -3, -4, -5, -6, -7]);
    A = 100 * pick([-15, -11, -8, -5, -3, -2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 17, 20, 23, 25, 31, 40]);
  }
  const term = (k) => tidy((A + (k - 1) * D) / 100);
  const terms = Array.from({ length: len }, (_, i) => term(i + 1));
  return { a: tidy(A / 100), d: tidy(D / 100), c: tidy((A - D) / 100), terms, Tn: term };
}

/* ---------- the shared step chain (her order) ----------
   Each piece is one small step: one idea, one line. A hint list and a
   worked solution are both built from these, so they never disagree. */
export function chain(s) {
  const { a, d, c, terms } = s;
  const [t1, t2] = terms;
  return {
    formula: "Tₙ = a + (n − 1)d",
    aLine: `a = ${C(a)}`,
    dLine: `d = ${C(t2)} − ${P(t1)} = ${C(d)}`,
    subst: `Tₙ = ${C(a)} + (n − 1)(${C(d)})`,
    expanded: `Tₙ = ${C(a)}${d < 0 ? ` ${MINUS} ` : " + "}${nTerm(Math.abs(d))}${tailNum(-d)}`,
    bracket: `(n − 1)(${C(d)}) = ${nTerm(d)}${tailNum(-d)}`,
    simple: `Tₙ = ${simplest(d, c)}`,
    simpleRhs: simplest(d, c),
  };
}

/* What a learner reads, as plain text, for the guard below (round sq3, 22 Dec
   2026: labels now hold real superscripts and subscripts). The raised and the
   lowered piece get brackets, so 2 with the exponent 5 is "2^(5)", never "25":
   a 5 is found in it, a 25 is not. */
export const plainMath = (h) => String(h == null ? "" : h)
  .replace(/<i class="bl">.*?<\/i>/g, "")
  .replace(/<sup[^>]*>/g, "^(").replace(/<sub[^>]*>/g, "_(").replace(/<\/su[pb]>/g, ")")
  .replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ");

/* The answer must never sit inside a hint (her rule: a hint is one small
   step, never the answer). Is `token` (a number or an option label) in
   this text as a whole token? Digits or a decimal comma right next to it
   do not count as a match ("21" is not inside "121" or "2,1"). */
export function containsToken(text, token) {
  const t = plainMath(token);
  const s = plainMath(text);
  let i = s.indexOf(t);
  while (i >= 0) {
    const before = s[i - 1], after = s[i + t.length], after2 = s[i + t.length + 1];
    const digitish = (ch) => ch != null && /[0-9]/.test(ch);
    const okBefore = !digitish(before) && !(before === "," && digitish(s[i - 2])) && before !== MINUS;
    const okAfter = !digitish(after) && !(after === "," && digitish(after2));
    if (okBefore && okAfter) return true;
    i = s.indexOf(t, i + 1);
  }
  return false;
}
export function hintsLeak(q) {
  if (q.type === "steps") return stepsLeak(q);
  const ans = q.type === "calc" ? C(q.expected) : (q.options || []).find((o) => o.correct)?.label;
  if (ans == null) return false;
  return (q.hints || []).some((h) => containsToken(h, ans));
}
/* Build a question, and roll fresh numbers if a hint would give the
   answer away (rare: e.g. a first term that happens to equal d). */
export function guarded(build, tries = 80) {
  let q = build();
  for (let i = 0; i < tries && hintsLeak(q); i++) q = build();
  return q;
}

/* ============================================================
   STEP PROBLEMS (24 Dec 2026, with round sq1)
   ------------------------------------------------------------
   A long question (more than 4 hints) is dealt as ONE problem made of 2 to 5
   small steps, each with its own answer and its own 1 to 4 hints. In a round:

     const deal = () => ({ …the numbers… });              // the maths, once
     const longX = (g) => withHints(calcQ(…), […]);       // the old one-answer question
     const stepsX = (g) => inSteps(longX(g), [aPart(g.s), dPart(g.s), …]);
     skills:     { id, concept, gen: () => guarded(() => stepsX(deal())) }
     longSkills: { id, concept, gen: () => guarded(() => longX(deal())) }

   calcPart / tapPart make one step, inSteps() puts them together and keeps
   the prompt, the answer line and the worked solution of the long question.
   guarded() re-deals when a step gives an answer away (stepsLeak below).
   ============================================================ */
/* a keypad step. name = the letter it finds: the folded line then reads
   "d = 1,5". dp 2 on purpose: a near miss like 4,6 for 5 is not rounded up
   to a right answer. */
export const calcPart = (ask, name, value, hints, { allowNeg = true } = {}) =>
  ({ kind: "calc", ask, expected: value, dp: 2, allowNeg, took: `${name} = ${C(value)}`, hints });
/* a tap step: the right line and up to 3 wrong ones. Two options with the same
   text become one, but two that are EQUAL IN VALUE do not: filter those first. */
export function tapPart(ask, correct, wrongs, hints) {
  const wrong = [...new Set(wrongs)].filter((w) => w !== correct).slice(0, 3);
  return { kind: "mc", ask, options: shuffled([{ label: correct, correct: true }, ...wrong.map((label) => ({ label, correct: false }))]), hints };
}
export function inSteps(long, parts) {
  const steps = parts.map((p, i) => ({ ...p, hint: p.hints[0],
    prompt: `<span class="muted small">Step ${i + 1} of ${parts.length}</span><br>${p.ask}` }));
  return { type: "steps", concept: long.concept, prompt: long.prompt, steps, collapseSteps: true,
    hint: parts[0].hints[0], answerLabel: long.answerLabel, solution: long.solution };
}
/* what a step's answer looks like in a text. A rule "Tₙ = 3n + 1" is also given
   away by "3n + 1" on its own. */
const answerTokens = (st) => {
  if (st.kind === "calc") return [C(st.expected)];
  const lab = st.options.find((o) => o.correct).label;
  const rhs = plainMath(lab).startsWith("Tₙ = ") ? lab.slice(lab.indexOf("=") + 2) : "";
  return / [+−] /.test(plainMath(rhs)) ? [lab, rhs] : [lab];
};
/* the 1 in "(n − 1)" belongs to the formula, it is not a number the learner is asked for */
const noFormulaOne = (t) => plainMath(t).replace(/(^|[^\d,])n − 1(?![\d,])/g, "$1n − ◦");
/* Does a step's question or hint show the answer of that step, or of a later
   one? Results of EARLIER steps are allowed: the learner found them. */
export function stepsLeak(q) {
  return q.steps.some((st, i) => [st.ask, ...st.hints].map(noFormulaOne)
    .some((text) => q.steps.slice(i).some((later) => answerTokens(later).some((t) => containsToken(text, t)))));
}

/* ---------- hints (moved here from sq1 with round sq2, 22 Dec 2026) ---------- */
/* q.hints: the step list; q.hint keeps the first step as a plain string
   for any older tool that reads q.hint */
export const withHints = (q, hints) => Object.assign(q, { hints, hint: hints[0] });

/* One hint = a short sentence, then each piece of maths on its OWN line with
   no full stop behind it. Play-test note (Janko, 22 Dec 2026): in a running
   sentence "d = 6,25 − 4,75 = 1,5." the decimal comma read as a pause or a
   list. The comma itself stays (house rule, and it is the keypad key). */
export const hintLines = (say, ...maths) => [say, ...maths].join("<br>");

/* ---------- the steps of an arithmetic general term (24 Dec 2026) ----------
   s = randAS() or makeAS(). The hints are the play-tested sentences. */
export const aPart = (s) => calcPart("What is a?", "a", s.a, [
  hintLines("Write down the formula:", chain(s).formula),
  "a is the first term of the sequence.",
]);
/* also the hint list of sq1's constDiff */
export const dHints = (s) => {
  const [t1, t2] = s.terms;
  return [
    "In an arithmetic sequence you add the same number every time. That number is d.",
    "To find d, take a term and subtract the term just before it.",
    "Use the first two terms: d = T₂ − T₁.",
    hintLines("Put in the two terms, then work it out:", `T₂ = ${C(t2)}`, `T₁ = ${C(t1)}`, `d = ${C(t2)} − ${P(t1)}`),
  ];
};
export const dPart = (s) => calcPart("What is d?", "d", s.d, dHints(s));
/* wrong lines: a and d swapped, n in the place of n − 1, d with its sign lost */
export const substPart = (s) => {
  const line = (a, d, br = "(n − 1)") => `Tₙ = ${C(a)} + ${br}(${C(d)})`;
  return tapPart("Substitute a and d into the formula. Which line is right?", line(s.a, s.d),
    [line(s.d, s.a), line(s.a, s.d, "(n)"), line(s.a, -s.d)], [
      hintLines("Write down the formula:", chain(s).formula),
      hintLines("Put your values in the place of a and d. d goes in a bracket:", `a = ${C(s.a)}`, `d = ${C(s.d)}`),
    ]);
};
/* wrong lines: the sign of the last number lost, the −1 not multiplied, the −1 forgotten */
export const bracketPart = (s) => {
  const start = `Tₙ = ${C(s.a)}${s.d < 0 ? ` ${MINUS} ` : " + "}${nTerm(Math.abs(s.d))}`;
  return tapPart("Multiply out the bracket. Which line is right?", chain(s).expanded,
    [start + tailNum(s.d), start + tailNum(-1), start], [
      "The first number is not in the bracket, so it stays as it is.",
      hintLines("Multiply every piece in the first bracket by d:", `n · ${P(s.d)}`, `${MINUS}1 · ${P(s.d)}`),
      s.d < 0 ? "Look at the signs. A minus times a minus gives a plus." : "Look at the signs. A minus times a plus gives a minus.",
    ]);
};
/* The simplest form. from: "bracket" = the line above it is already multiplied
   out; "subst" = multiply out here too; "formula" = the whole way from the
   formula. Wrong options, by value: the sign of the last number lost, the
   −1 forgotten, unlike terms added, the subtraction done the wrong way round. */
export const simplestPart = (s, from = "bracket") => {
  const ch = chain(s), seen = new Set([`${s.d}|${s.c}`]), wrongs = [];
  const slip = [s.d, tidy(s.a + s.d)], forgot = [s.d, s.a], unlike = [tidy(s.a + s.d), -s.d], turned = [s.d, -s.c];
  for (const [d, c] of from === "bracket" ? [slip, turned, unlike, forgot] : [forgot, slip, unlike, turned]) {
    if (d === 0 || seen.has(`${d}|${c}`)) continue;
    seen.add(`${d}|${c}`); wrongs.push(`Tₙ = ${simplest(d, c)}`);
  }
  return tapPart("What is Tₙ in its simplest form?", ch.simple, wrongs, [
    ...(from === "formula" ? [hintLines("Write down the formula:", ch.formula), hintLines("Substitute a and d:", ch.subst)] : []),
    ...(from === "bracket" ? [] : [hintLines("Multiply out the bracket:", ch.expanded)]),
    "Now add the plain numbers together. Keep the n term in front.",
    ...(from === "bracket" ? [hintLines("The plain numbers are the ones without an n. Work out:", `${C(s.a)}${tailNum(-s.d)}`)] : []),
  ]);
};

/* ---------- a term in x (round sq2) ----------
   lin(3, -1) → "3x − 1", lin(1, 2) → "x + 2", lin(-2, 0) → "−2x" */
export const lin = (p, q, v = "x") => (p === 1 ? v : p === -1 ? `${MINUS}${v}` : `${C(p)}${v}`) + tailNum(q);
/* a following x-term: " + 3x" / " − x" */
export const tailVar = (p, v = "x") => (p < 0 ? ` ${MINUS} ` : " + ") + (Math.abs(p) === 1 ? v : `${C(Math.abs(p))}${v}`);
/* "subtract 5 from both sides" / "add 5 to both sides": how to get rid of
   a piece that is ADDED on this side (k may be negative; v = "" or "x") */
export const undo = (k, v = "") => {
  const piece = v && Math.abs(k) === 1 ? v : `${C(Math.abs(k))}${v}`;
  return k > 0 ? `subtract ${piece} from both sides` : `add ${piece} to both sides`;
};

/* ============================================================
   GEOMETRIC SEQUENCES (added with round sq3, 22 Dec 2026)
   ------------------------------------------------------------
   Megan's method (booklet formula page, and the worked log example
   on p.40): Tₙ = a·r^(n − 1), r = T₂/T₁ = T₃/T₂. a and r are never
   multiplied with each other. To find n: divide a away, label the
   parts B, A, P (Base, Answer, Power), write log_B(A) = P, then take
   the 1 over.

   r is an exact fraction { p, q } (whole numbers, q > 0), and every
   sequence is built so that the terms and n come out exact. n is
   always CHOSEN, never worked out by rounding a log.
   Her p.40 page has a sign slip with a negative ratio, so: a "find n"
   question only ever gets r > 0 and r ≠ 1.
   ============================================================ */
/* a real superscript / a real subscript; the piece never breaks over a line */
export const pow = (base, ex) => `<span class="nowrap">${base}<sup>${ex}</sup></span>`;
export const logOf = (base, x, eq = "") => `<span class="nowrap">log<sub>${base}</sub>(${x})${eq}</span>`;
/* a BAP letter above a piece of the line (css .bap) */
export const over = (letter, piece) => `<span class="bap"><i class="bl">${letter}</i>${piece}</span>`;

export const N1 = `n ${MINUS} 1`;
export const GEO_FORMULA = `Tₙ = a·${pow("r", N1)}`;

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const ratio = (p, q = 1) => { const g = gcd(p, q) * (q < 0 ? -1 : 1); return { p: p / g, q: q / g }; };
export const sameRatio = (x, y) => x.p * y.q === y.p * x.q;
/* "4", "−2", "1/3" (the page stacks a/b into a proper fraction) */
export const rText = (r) => (r.q === 1 ? C(r.p) : `${C(r.p)}/${r.q}`);
/* the same with a bracket where a power needs one: (−2), (1/3) */
export const rBase = (r) => (r.q === 1 && r.p > 0 ? rText(r) : `(${rText(r)})`);
export const rPow = (r, ex) => pow(rBase(r), ex);
/* r to a whole power, still exact */
export const ratioPow = (r, k) => ({ p: r.p ** k, q: r.q ** k });

/* a geometric sequence from a and r = {p, q} */
export function makeGS(a, r, len = 3) {
  const Tn = (k) => (a * r.p ** (k - 1)) / r.q ** (k - 1);
  return { a, r, terms: Array.from({ length: len }, (_, i) => Tn(i + 1)), Tn };
}

/* the lines of the working, shared by the hints and the worked solutions */
export function geoChain(s) {
  const [t1, t2] = s.terms;
  return {
    aLine: `a = ${C(s.a)}`,
    rLine: `r = ${C(t2)}/${C(t1)} = ${rText(s.r)}`,
    rhs: `${C(s.a)} · ${rPow(s.r, N1)}`,
    subst: `Tₙ = ${C(s.a)} · ${rPow(s.r, N1)}`,
  };
}
export const geoHints = (s) => {
  const ch = geoChain(s);
  const br = rBase(s.r) !== rText(s.r);
  return [
    hintLines("Write down the formula:", GEO_FORMULA),
    hintLines("a is the first term:", ch.aLine),
    hintLines("r is the constant ratio. Divide the second term by the first term:", ch.rLine),
    hintLines(`Substitute a and r. ${br ? "Put r in a bracket. " : ""}Do not multiply a and r with each other, because the power belongs only to r:`, ch.subst),
  ];
};
export const geoSteps = (s) => {
  const ch = geoChain(s);
  return [
    { s: GEO_FORMULA, r: "write down the formula" },
    { s: `${ch.aLine} and ${ch.rLine}`, r: "a = the first term, r = T₂ ÷ T₁" },
    { s: ch.subst, r: "substitute a and r (do not multiply them with each other)" },
  ];
};

/* "answer = base^(n − 1)", plain or with her letters above it, and its log
   form. base and answer are {p, q}. */
/* ex = the exponent: n − 1 for a term (sq3), n for a sum (sq6) */
export const expLine = (b, ans, ex = N1) => `${rText(ans)} = ${rPow(b, ex)}`;
export const expLineBAP = (b, ans, ex = N1) => `<span class="nowrap">${over("A", rText(ans))} = ${over("B", rBase(b))}<sup>${over("P", ex)}</sup></span>`;
export const logLine = (b, ans, ex = N1) => logOf(rText(b), rText(ans), ` = ${ex}`);

/* ============================================================
   ARITHMETIC SERIES: SUMS (added with round sq5, 23 Dec 2026)
   ------------------------------------------------------------
   Megan's method (series formula page; "last term given, find n first";
   the worked "find the number of terms" page):
     · n known, or n wanted: Sₙ = n/2 [2a + (n − 1)d]
     · last term given: Tₙ = ℓ gives n first, then Sₙ = n/2 (a + ℓ)
     · n wanted: multiply the 2 over, multiply n into the bracket, 0 on
       one side, divide by the common factor, calculator, and throw away
       the value that is not a positive whole number.
   A space stays between n/2 and the bracket: without it fracHtml() pulls
   "2(a + ℓ)" below the line.
   ============================================================ */
/* S with a subscript: S(30) → "S₃₀" */
export const S = (k) => T(k).replace("T", "S");
export const SUM_FORMULA = `Sₙ = n/2 [2a + (n ${MINUS} 1)d]`;
export const SUM_LAST_FORMULA = "Sₙ = n/2 (a + ℓ)";

/* an arithmetic sequence of whole numbers from a and d (chain() reads it) */
export function makeAS(a, d, len = 3) {
  const Tn = (k) => a + (k - 1) * d;
  return { a, d, c: a - d, terms: Array.from({ length: len }, (_, i) => Tn(i + 1)), Tn, Sn: (k) => (k * (2 * a + (k - 1) * d)) / 2 };
}
/* a series, her way: "10 + 7 + 4 + …", "−5 − 1 + 3 + …", "10 + 7 + 4 + … − 47" */
export const seriesText = (terms, last = null) =>
  C(terms[0]) + terms.slice(1).map((t) => (t < 0 ? ` ${MINUS} ` : " + ") + C(Math.abs(t))).join("")
  + (last == null ? " + …" : ` + …${last < 0 ? ` ${MINUS} ` : " + "}${C(Math.abs(last))}`);

/* An² + Bn + K as text (B is never 0 here) */
export const quadN = (A, B, K) => lin(A, 0, "n²") + tailVar(B, "n") + tailNum(K);

/* the quadratic on the fx-991ZA, one key press per line */
export const eqnKeys = (A, B, K) => {
  const type = (v) => `Type ${C(v)}${v < 0 ? ` (the minus is the (${MINUS}) key)` : ""} and press the = key`;
  return ["Press MODE", "Press 5 (EQN)", "Press 3 (aX² + bX + c = 0)", type(A), type(B), type(K),
    "Press the = key: you see X₁", "Press the = key again: you see X₂"];
};

/* ============================================================
   GEOMETRIC SERIES: SUMS (added with round sq6, 23 Dec 2026)
   ------------------------------------------------------------
   Megan's method (series formula page, and her own worked pages for
   "sum, n known / n unknown / find n"): find a and r, say in words what r
   is, and then choose the form of the formula:
     · r = whole number (also a negative one): Sₙ = a(rⁿ − 1)/(r − 1)
     · r = fraction (0 < r < 1):               Sₙ = a(1 − rⁿ)/(1 − r)
   Both forms give the same answer. In this form the bottom stays positive
   when r is positive, so there are no double minus signs.
   ============================================================ */
/* A stacked fraction with brackets and powers inside it. fracHtml() (ui.js)
   reads a "/" only one bracket deep, and it pulls the 5 of 5(3ⁿ − 1) out in
   front, so this one is built here. The hidden pieces are for plain text
   (the guard, the verify page): "(top)÷(bottom)". */
const HID = (t) => `<i style="display:none">${t}</i>`;
export const frac = (top, bottom) =>
  `<span class="sfrac" style="margin:.2em .18em"><span class="sf-n">${HID("(")}${top}${HID(")")}</span>${HID("÷")}<span class="sf-d">${HID("(")}${bottom}${HID(")")}</span></span>`;

/* 1 for the "r first" form (whole r), 0 for the "1 first" form (0 < r < 1) */
export const rFirst = (r) => r.q === 1;
/* the two pieces of the formula, in the right order for this r */
const minusOne = (r, piece) => (rFirst(r) ? `${piece} ${MINUS} 1` : `1 ${MINUS} ${piece}`);
/* the right side: a, r and the exponent as text; `form` = the r that chooses the form */
export const geoSumRhs = (form, a, base, rTxt, ex) => frac(`${a}(${minusOne(form, pow(base, ex))})`, minusOne(form, rTxt));
export const geoSumFormula = (r) => `Sₙ = ${geoSumRhs(r, "a", "r", "r", "n")}`;

/* the sum of the first n terms, exact (whole numbers until the last division) */
export const geoSn = (s, n) => (s.a * (s.r.p ** n - s.r.q ** n)) / ((s.r.p - s.r.q) * s.r.q ** (n - 1));

/* why this form, in one sentence */
export const formWhy = (r) => (rFirst(r)
  ? `Look at r before you choose a sum formula. r = ${rText(r)} is a whole number. So use the formula where r comes first:`
  : `Look at r before you choose a sum formula. r = ${rText(r)} is a fraction, smaller than 1. So use the formula where the 1 comes first. Then the bottom is not negative:`);

/* every line of "work out Sₙ" when n is known */
export function geoSumLines(s, n) {
  const { a, r } = s, sn = S(n), A = C(a), whole = rFirst(r);
  const pw = ratioPow(r, n);
  const diff = (x) => (whole ? ratio(x.p - x.q, x.q) : ratio(x.q - x.p, x.q));
  const top = diff(pw), bottom = diff(r);
  const bracketed = (x) => (x.p < 0 ? `(${rText(x)})` : rText(x));
  return {
    formula: geoSumFormula(r),
    sub: `${sn} = ${geoSumRhs(r, A, rBase(r), rText(r), n)}`,
    pw: `${rPow(r, n)} = ${rText(pw)}`,
    power: `${sn} = ${frac(`${A}(${minusOne(r, rText(pw))})`, minusOne(r, rText(r)))}`,
    top: `${sn} = ${frac(`${A} · ${bracketed(top)}`, minusOne(r, rText(r)))}`,
    bottom: `${sn} = ${frac(`${A} · ${bracketed(top)}`, rText(bottom))}`,
  };
}

/* log□ on the fx-991ZA, one key press per line (the same lines as in sq3) */
export const logKeys = (b, ans) => ["Press the log□ key", `In the small box, type ${rText(b)}`,
  "Press ▶ until you are in the bracket", `In the bracket, type ${rText(ans)}`, "Press the = key"];
