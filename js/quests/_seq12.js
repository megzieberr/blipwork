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
   A long question (more than 4 hints) is dealt as ONE problem made of 2 to 6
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
export const calcPart = (ask, name, value, hints, { allowNeg = true, dp = 2 } = {}) =>
  ({ kind: "calc", ask, expected: value, dp, allowNeg, took: `${name} = ${C(value)}`, hints });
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
/* Janko's sq9 play-test (26 Dec 2026): a hint that says "substitute" SHOWS the swap, it does not
   only state the values again. One letter at a time, so the finished line stays the learner's. */
export const placeAD = (s) => hintLines("Put your value in the place of a:", `Tₙ = ${C(s.a)} + (n − 1)d`, "In the same way, put your value in the place of d. d goes in a bracket:", `Tₙ = a + (n − 1)(${C(s.d)})`);
export const placeAR = (s) => hintLines("Put your value in the place of a:", `Tₙ = ${C(s.a)} · ${pow("r", N1)}`,
  `In the same way, put your value in the place of r.${rBase(s.r) !== rText(s.r) ? " r goes in a bracket" : ""}:`.replace(".:", ":"), `Tₙ = a · ${rPow(s.r, N1)}`);
/* place = true: the hint shows the swap (sq9). Without it: the values only (sq1) */
export const substPart = (s, { place = false } = {}) => {
  const line = (a, d, br = "(n − 1)") => `Tₙ = ${C(a)} + ${br}(${C(d)})`;
  return tapPart("Substitute a and d into the formula. Which line is right?", line(s.a, s.d),
    [line(s.d, s.a), line(s.a, s.d, "(n)"), line(s.a, -s.d)], [
      hintLines("Write down the formula:", chain(s).formula),
      place ? placeAD(s) : hintLines("Put your values in the place of a and d. d goes in a bracket:", `a = ${C(s.a)}`, `d = ${C(s.d)}`),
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

/* ---------- step parts for finding an unknown (round sq2, 24 Dec 2026) ----------
   Not only for arithmetic: sq4 and sq7 solve the same kinds of lines. */
/* the equation m·x = k as the pair [m, k]. Same solution = same equation, so a
   wrong option may never have the solution of the right one. */
export const sameSol = (e, f) => e[0] * f[1] === f[0] * e[1];
/* wrong options { label, e: [m, k] }: only those with an x, and with another answer */
export const wrongEqs = (right, list) => list.filter((o) => o.e[0] !== 0 && !sameSol(o.e, right)).map((o) => o.label);
/* "What is n?" for a given term: T₁₀ = 31 → 10 */
export const placePart = (k, formula) => calcPart("What is n?", "n", k, [
  hintLines("Write down the formula:", formula),
  "The small number next to the T tells you which term it is.",
], { allowNeg: false });
/* two equations as one answer, each on its own line. pairs = [first, second] */
export const pairPart = (ask, right, wrongs, hints) =>
  tapPart(ask, right.join("<br>"), wrongs.map((w) => w.join("<br>")), hints);
/* ux + v = wx + z → mx = k. Wrong lines: a sign that did not change when a piece
   went to the other side (the x term, the plain number, both) */
export const alonePart = ({ u, v, w, z }) => {
  const m = u - w, k = z - v, eq = (e) => ({ e, label: `${lin(e[0], 0)} = ${C(e[1])}` });
  return tapPart("Get the x terms on the left and the plain numbers on the right. Which line is right?", eq([m, k]).label,
    wrongEqs([m, k], [[u + w, k], [m, z + v], [u + w, z + v], [m, -k]].map(eq)), [
      hintLines(`We want all the x terms on one side. So ${undo(w, "x")}:`, `${lin(m, v)} = ${C(z)}`),
      `We want the x term alone. So ${undo(v)}.`,
    ]);
};
/* m·x = k → x. The second hint only when there is a minus to think about. */
export const dividePart = (name, m, k, value) => calcPart(`What is ${name}?`, name, value, [
  `Now divide both sides by ${C(m)} to find ${name}.`,
  ...(m < 0 || k < 0 ? [`Look at the signs. A ${k < 0 ? "minus" : "plus"} divided by a ${m < 0 ? "minus" : "plus"} gives a ${m * k < 0 ? "minus" : "plus"}.`] : []),
]);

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

/* log□ on the fx-991ZA, one key press per line (sq3, sq6) */
export const logKeys = (b, ans) => ["Press the log□ key", `In the small box, type ${rText(b)}`,
  "Press ▶ until you are in the bracket", `In the bracket, type ${rText(ans)}`, "Press the = key"];

/* ---------- the steps of a geometric term (round sq3, 24 Dec 2026) ----------
   s = makeGS(). The hints are the play-tested sentences. */
export const geoAPart = (s) => calcPart("What is a?", "a", s.a, [
  hintLines("Write down the formula:", GEO_FORMULA),
  "a is the first term of the sequence.",
]);
/* also the hint list of sq3's constRatio */
export const rHints = (s) => {
  const [t1, t2] = s.terms;
  return [
    "In a geometric sequence you multiply by the same number every time. That number is r.",
    "Multiplying takes you forward. So dividing takes you back: divide a term by the term just before it.",
    hintLines("Use the first two terms:", "r = T₂/T₁"),
    hintLines("Put in the two terms, then work it out:", `r = ${C(t2)}/${C(t1)}`),
  ];
};
const flip = (r) => ratio(r.q, r.p);
/* the difference T₂ − T₁, used as if it were r */
const diffAsR = (s) => C(s.terms[1] - s.terms[0]);
/* A whole r is typed. A fraction is tapped: it goes into the formula as a
   fraction, and 1/3 cannot be typed. Wrong ones: T₁ ÷ T₂, T₂ − T₁, a minus
   because the terms get smaller. */
export const geoRPart = (s) => (s.r.q === 1 ? calcPart("What is r?", "r", s.r.p, rHints(s))
  : tapPart("What is r?", rText(s.r), [rText(flip(s.r)), diffAsR(s), rText(ratio(-s.r.p, s.r.q))], rHints(s)));
/* a and r in one step, for when both are known work. Wrong pairs: swapped,
   T₁ ÷ T₂, T₂ − T₁ */
export const geoARPart = (s) => {
  const pair = (a, r) => `a = ${a} and r = ${r}`, a = C(s.a), r = rText(s.r);
  return tapPart("Which a and r go into the formula?", pair(a, r), [pair(r, a), pair(a, rText(flip(s.r))), pair(a, diffAsR(s))], [
    hintLines("Write down the formula:", GEO_FORMULA),
    "a is the first term of the sequence.",
    hintLines("r is the constant ratio. Divide the second term by the first term:", `r = ${C(s.terms[1])}/${a}`),
  ]);
};
/* The rule Tₙ = c · b^(n − 1) and the wrong ones, each with its c and b. Two
   rules are the same for all n only when BOTH are the same: sameRule(). */
export function geoRules(s) {
  const { a, r } = s;
  const lab = (c, b, ex = N1) => `Tₙ = ${c == null ? "" : `${c} · `}${rPow(b, ex)}`;
  const ar = ratio(a * r.p, r.q), aR = ratio(a), inv = flip(r);
  return {
    right: { label: lab(C(a), r), c: aR, b: r },
    expN: { label: lab(C(a), r, "n"), c: ar, b: r },          // exponent n
    merged: { label: lab(null, ar), c: ratio(1), b: ar },     // a and r multiplied together
    swapped: { label: lab(r.p < 0 ? `(${rText(r)})` : rText(r), aR), c: r, b: aR },   // a and r swapped
    flipped: { label: lab(C(a), inv), c: aR, b: inv },        // r = T₁/T₂
  };
}
export const sameRule = (x, y) => sameRatio(x.c, y.c) && sameRatio(x.b, y.b);
const NOT_TOGETHER = "Do not multiply a and r with each other, because the power belongs only to r.";
export const geoSubstPart = (s, ask = "Substitute a and r into the formula. Which line is right?", { place = false } = {}) => {
  const { right, expN, merged, swapped, flipped } = geoRules(s), keep = [right];
  for (const o of [expN, merged, swapped, flipped]) if (!keep.some((k) => sameRule(k, o))) keep.push(o);
  return tapPart(ask, right.label, keep.slice(1).map((o) => o.label), [
    hintLines("Write down the formula:", GEO_FORMULA),
    place ? placeAR(s) : hintLines(`Put your values in the place of a and r.${rBase(s.r) !== rText(s.r) ? " Put r in a bracket." : ""}`, `a = ${C(s.a)}`, `r = ${rText(s.r)}`),
    NOT_TOGETHER,
    "Look at the exponent too. For the first term we have not multiplied by r yet. So for n = 1 the exponent must work out to 0.",
  ]);
};
/* the lines from Tₙ to T_k: n put in, the exponent worked out, the power worked out */
export function geoTermLines(s, k) {
  const a = C(s.a), pw = ratioPow(s.r, k - 1);
  return {
    put: `${T(k)} = ${a} · ${rPow(s.r, `${k} ${MINUS} 1`)}`,
    simple: `${T(k)} = ${a} · ${rPow(s.r, k - 1)}`,
    pLine: `${rPow(s.r, k - 1)} = ${rText(pw)}`,
    mult: `${T(k)} = ${a} · ${pw.p < 0 ? `(${rText(pw)})` : rText(pw)}`,
  };
}
/* T_k = a · r^(k − 1), the exponent worked out. from: "rule" = Tₙ is already
   found; "formula" = substitute a and r here too.
   Wrong lines: k in the place of k − 1, a and r multiplied, the − 1 left outside
   the exponent */
export const geoLinePart = (s, k, from = "rule") => {
  const a = C(s.a), line = (rhs) => `${T(k)} = ${rhs}`;
  return tapPart(`${from === "rule" ? "Now use it" : "Use the formula"} for ${T(k)}. Which line is right?`, geoTermLines(s, k).simple, [
    line(`${a} · ${rPow(s.r, k)}`),
    line(rPow(ratio(s.a * s.r.p, s.r.q), k - 1)),
    line(`${a} · ${rPow(s.r, k)} ${MINUS} 1`),
  ], [
    ...(from === "rule" ? [] : [
      hintLines("Write down the formula:", GEO_FORMULA),
      hintLines(`Substitute a and r. ${rBase(s.r) !== rText(s.r) ? "Put r in a bracket. " : ""}Do not multiply a and r with each other, because the power belongs only to r:`, geoChain(s).subst),
    ]),
    `You want the ${ord(k)} term, so n = ${k}. Put ${k} in the place of n.`,
    hintLines("Then work out the exponent:", `${k} ${MINUS} 1`),
  ]);
};
/* the power alone, for a negative r (typed) or a fraction (tapped).
   Wrong ones for 1/2 to the power 6: 1/12, 64, 1/32 */
export const geoPowerPart = (r, e) => {
  const pw = ratioPow(r, e), ask = `Work out the power first. What is ${rPow(r, e)}?`;
  if (r.q === 1) return calcPart(ask, rPow(r, e), pw.p, [
    `The exponent tells you how many times to write down ${rText(r)}. So write it down ${e} times, and multiply them all.`,
    ...(r.p < 0 ? [`${e} is an ${e % 2 ? "odd number, so the power stays negative" : "even number, so the power becomes positive"}.`,
      "On your calculator, type the bracket too. The minus is inside the bracket, so it is part of the power."] : []),
  ]);
  return tapPart(ask, rText(pw), [`${C(r.p)}/${C(r.q * e)}`, rText(flip(pw)), rText(ratioPow(r, e - 1))], [
    `The exponent tells you how many times to write down ${rText(r)}. So write it down ${e} times, and multiply them all.`,
    hintLines("The top and the bottom both get the power. Work them out one at a time:", `top: ${pow(C(r.p), e)}`, `bottom: ${pow(r.q, e)}`),
  ]);
};
/* T_k at last. from: "line" = the power still has to be worked out; "power" = it is known */
export const geoTermPart = (s, k, from = "line") => {
  const L = geoTermLines(s, k), pw = ratioPow(s.r, k - 1), v = s.Tn(k), a = C(s.a);
  return calcPart(`What is ${T(k)}?`, T(k), v, [
    from === "line" ? hintLines("Work out the power before you multiply:", L.pLine) : hintLines("Put the value of the power into your line:", L.mult),
    from === "line" ? `Now multiply that by ${a}.` : "Now multiply.",
    ...(pw.q === 1 ? [] : [hintLines(`That is the same as a division.${Number.isInteger(v) ? "" : " Type the answer as a decimal."} Work out:`, `${C(s.a * pw.p)}/${C(pw.q)}`)]),
    ...(pw.p < 0 ? ["Look at the signs. A plus times a minus gives a minus."] : []),
  ], { dp: 3 });
};

/* ---------- the steps to n: BAP with a log (round sq3, 24 Dec 2026) ----------
   b = the base, ans = the answer, both {p, q}. ex = the whole exponent: n − 1 for
   a term (sq3), n for a sum (sq6). */
export const BAP_RULE = `${pow("Base", "Power")} = Answer`;
export const LOG_RULE = logOf("B", "A", " = P");
export const bapLines = (b, ans, ex = N1) => [`B = ${rText(b)}`, `A = ${rText(ans)}`, `P = ${ex}`];
/* the wrong exponent next to the right one: the − 1 lost, or one too many */
const otherEx = (ex) => (ex === N1 ? "n" : N1);
/* wrong log forms: base and answer swapped, power and answer swapped, the wrong exponent */
export const wrongLogs = (b, ans, ex = N1) => {
  const B = rText(b), A = rText(ans);
  return [logOf(A, B, ` = ${ex}`), logOf(B, ex, ` = ${A}`), logOf(B, A, ` = ${otherEx(ex)}`)];
};
const askLog = (b, ans) => `A log asks: which power of ${rText(b)} gives ${rText(ans)}?`;
/* which part is B, which is A, which is P. Only two wrong lists (base and answer
   swapped, the wrong exponent): a fourth list with stacked fractions falls off a phone screen */
export const bapPart = (b, ans, ex = N1) => tapPart("Label the parts with BAP. Which list is right?", bapLines(b, ans, ex).join("<br>"),
  [bapLines(ans, b, ex), bapLines(b, ans, otherEx(ex))].map((l) => l.join("<br>")), [
    "n is stuck in the exponent. A log gets it out. But first we must know which part is which.",
    hintLines("Think of BAP. B = Base, A = Answer, P = Power:", BAP_RULE),
    "The base is the number that has the power on it. The power is the WHOLE exponent.",
  ]);
/* the log form. labelled = bapPart() came just before it; wrongs = other wrong forms */
export const logPart = (b, ans, { ex = N1, labelled = false, wrongs = wrongLogs(b, ans, ex) } = {}) => tapPart("Write it as a log. Which log form is right?", logLine(b, ans, ex), wrongs, [
  labelled ? askLog(b, ans) : `n is stuck in the exponent. A log gets it out. ${askLog(b, ans)}`,
  ...(labelled ? [] : [hintLines("Label the parts with BAP. B = Base, A = Answer, P = Power:", ...bapLines(b, ans, ex))]),
  hintLines("The log form is:", LOG_RULE),
  "Put each part in the place of its letter. The base is written small, at the bottom of the log.",
]);
/* the calculator's answer = the whole exponent */
export const logValuePart = (b, ans, value, ex = N1) => calcPart(`Now use your calculator. What is ${ex}?`, ex, value, [
  ex === N1 ? `The log is equal to ${ex}. So the calculator's answer is the value of ${ex}.`
    : "The log is equal to n. So the number on your calculator is n itself, and you do not have to add 1 this time.",
  hintLines(`Work out the log on your calculator.${b.q === 1 && ans.q === 1 ? "" : " Type each fraction with the fraction key."} Go one key at a time:`, ...logKeys(b, ans)),
], { allowNeg: false });
/* n − 1 is known → n */
export const nFromPowerPart = (n) => calcPart("What is n?", "n", n, [
  `Your calculator showed the value of ${N1}, not of n. So add 1 to both sides to find n.`,
  "n counts the terms, so it must be a whole number.",
], { allowNeg: false });
/* A term is given: put its value V in the place of Tₙ (sq3; sq6 for a last term).
   Wrong equations: V in the place of n, a and r multiplied, the exponent n.
   lead = a sentence in front of the second hint */
export const geoEqPart = (s, V, lead = "") => {
  const a = C(s.a), { merged } = geoRules(s);
  return tapPart("Which equation do we solve to find n?", `${C(V)} = ${geoChain(s).rhs}`, [
    `Tₙ = ${a} · ${rPow(s.r, `${C(V)} ${MINUS} 1`)}`,
    merged.label.replace("Tₙ", C(V)),
    `${C(V)} = ${a} · ${rPow(s.r, "n")}`,
  ], [
    hintLines("Put a and r in their places in the formula. Do not multiply a and r with each other, because the power belongs only to r:", GEO_FORMULA),
    `${lead}We want to find out what value of n will give us an answer (left hand side) of ${C(V)}.`,
    `So we set our equation equal to ${C(V)} and keep n unknown.`,
  ]);
};
/* V = a · r^(n − 1) → V ÷ a = r^(n − 1). Wrong lines: a subtracted, a ÷ V, a dropped */
/* simplified = true: the last hint shows the simplified left side (sq9, Janko 26 Dec 2026), not V/a again */
export const powerAlonePart = (V, a, r, ans, ex = N1, { simplified = false } = {}) => {
  const line = (left) => `${left} = ${rPow(r, ex)}`;
  return tapPart("Get the power alone. Which line is right?", expLine(r, ans, ex),
    [line(C(V - a)), line(rText(flip(ans))), line(C(V))], [
      `${C(a)} is multiplied with the power. We want the power alone. So divide both sides by ${C(a)}.`,
      hintLines("On the left you get a fraction. Simplify it:", simplified ? rText(ans) : `${C(V)}/${C(a)}`),
    ]);
};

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

/* ---------- the steps of a sum (round sq5, 24 Dec 2026) ----------
   The first four are not only for arithmetic: sq6 and sq7 can use them too. */
/* "Which formula do we use, and why?" One option = a formula and its reason. A
   wrong option has a formula that is not true, or a reason that is not true. */
export const because = (formula, why) => `${formula}<br>because ${why}`;
export const formulaWhyPart = (ask, right, wrongs, hints) =>
  tapPart(ask, because(...right), wrongs.map((w) => because(...w)), hints);
export const S_OR_T = "Sₙ means the sum of the first n terms. Tₙ means only one term, the last one of those n terms.";
/* a of a series, with the sum formula as the first hint */
export const sumAPart = (s, formula = SUM_FORMULA) => calcPart("What is a?", "a", s.a, [
  hintLines("Write down the sum formula:", formula),
  "a is the first term of the series.",
]);
/* n, when the question says "the first 24 terms" */
export const sumCountPart = (n) => calcPart("What is n?", "n", n, [
  "n is the number of terms that we add.",
  "Read the question again. It tells you how many terms to add.",
], { allowNeg: false });
/* a and d in one step, for when both are known work. n = also the number of terms.
   Wrong ones: d with its sign lost, a and d swapped, the second term as a (or n − 1 as n).
   lead = a sentence in front of the question */
export const adPart = (s, n = null, lead = "") => {
  const lab = (a, d, k = n) => (k == null ? `a = ${C(a)} and d = ${C(d)}` : `a = ${C(a)}, d = ${C(d)} and n = ${k}`);
  const [t1, t2] = s.terms;
  return tapPart(lead + (n == null ? "What are a and d?" : "What are a, d and n?"), lab(s.a, s.d),
    [lab(s.a, -s.d), lab(s.d, s.a), n == null ? lab(t2, s.d) : lab(s.a, s.d, n - 1)], [
      "a is the first term of the series.",
      "d is the constant difference: d = T₂ − T₁.",
      `So read off the first term. Then work out ${C(t2)} − ${P(t1)} to get d.`,
      ...(n == null ? [] : ["n is the number of terms that we add. The question tells you how many."]),
    ]);
};

/* ---------- working out an arithmetic sum (moved here from sq5 with round sq8, 25 Dec 2026) ---------- */
/* the right side with a, d and n in it */
export const sumRhs = (a, d, n) => `${n}/2 [2(${C(a)}) + (${n} ${MINUS} 1)(${C(d)})]`;

/* a not multiplied by 2, n in the place of n − 1, a and d swapped */
export const wrongSubs = ({ a, d }, n) => [
  `${S(n)} = ${n}/2 [${C(a)} + (${n} ${MINUS} 1)(${C(d)})]`,
  `${S(n)} = ${n}/2 [2(${C(a)}) + (${n})(${C(d)})]`,
  `${S(n)} = ${sumRhs(d, a, n)}`,
];
export const TWICE = (n) => `Now put the values into the formula. n is in two places, so ${n} goes in twice.`;
export const CHECK_BR = "Then check the square bracket. a is multiplied by 2. d is multiplied by n − 1, and that is one less than the number of terms.";
export const subPart = (s, n) => tapPart("Put a, d and n into the sum formula. Which line is right?", `${S(n)} = ${sumRhs(s.a, s.d, n)}`, wrongSubs(s, n), [
  hintLines("Write down the sum formula:", SUM_FORMULA),
  TWICE(n),
  CHECK_BR,
]);
/* the working, shared by both versions. inside = the value of the square bracket */
export function sumWork({ s, n }) {
  const { a, d } = s, m = n - 1, sn = S(n), inside = 2 * a + m * d;
  return {
    m, sn, inside, less: `${sn} = ${n}/2 [2(${C(a)}) + (${m})(${C(d)})]`,
    mult: `${sn} = ${n}/2 [${C(2 * a)}${tailNum(m * d)}]`,
    add: `${sn} = ${n}/2 · ${P(inside)}`,
    products: [`2(${C(a)}) = ${C(2 * a)}`, `(${m})(${C(d)}) = ${C(m * d)}`],
    verb: m * d < 0 ? "subtract" : "add", Verb: m * d < 0 ? "Subtract" : "Add",
  };
}
export const HALF_HINT = (n) => `Now multiply ${n}/2 by that number. You can type it into your calculator just like that.`;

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
/* the two forms mixed up: the top of the one, the bottom of the other. Its value is minus the right one */
export const geoMixedRhs = (form, a, base, rTxt, ex) => frac(`${a}(${minusOne(form, pow(base, ex))})`, rFirst(form) ? `1 ${MINUS} ${rTxt}` : `${rTxt} ${MINUS} 1`);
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

/* ---------- the steps of a geometric sum (round sq6, 24 Dec 2026) ----------
   Not only for sq6: sq7 finds a from the sum with the same formula. */
export const geoSumAPart = (s) => calcPart("What is a?", "a", s.a, [
  "Sₙ means the sum of the first n terms. This is a geometric series, so find a and r first.",
  "a is the first term of the series.",
]);
/* a and r in one step, for when both are known work. n = also the number of terms.
   Wrong ones: T₁ ÷ T₂, T₂ − T₁, a and r swapped (or n − 1 as n).
   lead = a sentence in front of the question */
export const sumARPart = (s, n = null, lead = "") => {
  const a = C(s.a), r = rText(s.r), [t1, t2] = s.terms;
  const lab = (x, y, k = n) => (k == null ? `a = ${x} and r = ${y}` : `a = ${x}, r = ${y} and n = ${k}`);
  return tapPart(lead + (n == null ? "What are a and r?" : "What are a, r and n?"), lab(a, r),
    [lab(a, rText(flip(s.r))), lab(a, diffAsR(s)), n == null ? lab(r, a) : lab(a, r, n - 1)], [
      "a is the first term of the series.",
      hintLines("r is the constant ratio. Divide the second term by the first term:", `r = T₂/T₁ = ${C(t2)}/${C(t1)}`),
      ...(n == null ? [] : ["n is the number of terms that we add. The question tells you how many."]),
    ]);
};
/* "Which formula do we use, and why?" Her rule: r chooses the form. The two forms
   give the SAME answer, so the other form only ever stands there with a reason that
   is not true. slip = the right form badly remembered: "exponent" (n − 1 for n) or
   "mixed" (the top of the one form, the bottom of the other).
   V = the sum, when the question gives it and we look for `want` (n, or a in sq7). */
const R_IS = { true: "r is a whole number", false: "r is a fraction, smaller than 1" };
export const geoSumWhyPart = (r, slip, V = null, want = "n") => {
  const whole = rFirst(r), given = V == null ? "" : `${C(V)} is the sum, and `, why = given + R_IS[whole];
  const other = geoSumFormula(whole ? ratio(1, 2) : ratio(2));
  const wrong = slip === "mixed" ? geoMixedRhs(r, "a", "r", "r", "n") : geoSumRhs(r, "a", "r", "r", N1);
  return formulaWhyPart(`${V == null ? "" : `We want ${want}. `}Which formula do we use, and why?`, [geoSumFormula(r), why], [
    [other, given + R_IS[!whole]],
    [GEO_FORMULA, V == null ? "we want only one term" : `${C(V)} is the last term`],
    [`Sₙ = ${wrong}`, why],
  ], [
    ...(V == null ? [] : [`Read the question again. What does ${C(V)} tell you?`]),
    S_OR_T,
    "Look at r before you choose a sum formula. Is it a whole number, or is it a fraction smaller than 1?",
    "If r is a whole number, then r comes first in our formula. If r is a fraction, then the 1 comes first. The bottom has the same order as the top.",
  ]);
};
/* the filled-in line for a known n, and the wrong ones: the exponent n − 1, a and r
   swapped, a and r multiplied together, the two forms mixed up */
export function geoSubLines({ a, r }, n) {
  const A = C(a), R = rText(r), neg = r.p < 0, ar = C((a * r.p) / r.q), line = (rhs) => `${S(n)} = ${rhs}`;
  return {
    right: line(geoSumRhs(r, A, rBase(r), R, n)),
    less: line(geoSumRhs(r, A, rBase(r), R, n - 1)),
    swapped: line(geoSumRhs(r, neg ? R : rBase(r), A, A, n)),
    merged: line(frac(minusOne(r, pow(neg ? `(${ar})` : ar, n)), minusOne(r, R))),
    mixed: line(geoMixedRhs(r, A, rBase(r), R, n)),
  };
}
export const TWICE_R = "Now put the values into the formula. r is in two places, so it goes in twice. a is in one place only: in front of the bracket.";
export const CHECK_POW = "Then check the power. It belongs only to r, so do not multiply a and r with each other. And in the sum formula the exponent is the number of terms itself, not one less.";
/* wrongs = names from geoSubLines; first = the hint(s) before "r goes in twice" */
export const geoSumSubPart = (s, n, first, wrongs = ["less", "swapped", "merged"], ask = "Put a, r and n into the sum formula. Which line is right?") => {
  const L = geoSubLines(s, n);
  return tapPart(ask, L.right, wrongs.map((k) => L[k]), [...first, TWICE_R, CHECK_POW]);
};

/* ---------- working out a geometric sum (moved here from sq6 with round sq8, 25 Dec 2026) ---------- */
export const formStep = (r) => ({ s: geoSumFormula(r), r: rFirst(r) ? `r = ${rText(r)} is a whole number, so r comes first` : `r = ${rText(r)} is a fraction, so the 1 comes first` });
export const formulaHint = (r) => hintLines("Write down the sum formula:", geoSumFormula(r));
/* the hints and the steps from "substitute" to the last fraction */
export function workOutHints(s, n, subSay) {
  const W = geoSumLines(s, n), neg = s.r.p < 0;
  return [
    hintLines(subSay, W.sub),
    hintLines(neg ? `Work out the power first. ${n} is an ${n % 2 ? "odd number, so the power stays negative" : "even number, so the power becomes positive"}:` : "Work out the power first:", W.pw, W.power),
    hintLines("Now work out the bracket at the top:", W.top),
    hintLines("Then work out the bottom:", W.bottom),
    "Now work out the fraction: the top divided by the bottom. You can type it into your calculator just like that, with the fraction key.",
  ];
}
export function workOutSteps(s, n, ans) {
  const W = geoSumLines(s, n);
  return [
    { s: W.sub, r: `substitute a, r and n = ${n}` },
    { s: W.power, r: `the power first: ${W.pw}` },
    { s: W.top, r: "then the bracket at the top" },
    { s: W.bottom, r: "then the bottom" },
    { s: `${S(n)} = ${C(ans)}`, r: "the top divided by the bottom" },
  ];
}

/* ============================================================
   SIGMA NOTATION (added with round sq8, 25 Dec 2026)
   ------------------------------------------------------------
   Megan's names for the three places: above the Σ = the number of the last
   term, below it = the number of the first term, right of it = the formula
   for a term. In English: "the top number" and "the bottom number".
   ============================================================ */
/* The real symbol: v from `from` to `to`, and the formula next to it.
     sigma("k", 3, 9, "(5k − 3)")      sigma("p", 0, "n", `4 · ${pow(2, "p − 1")}`)
   from and to may be numbers or text (an unknown top number: "n"). It never breaks
   over a line (css .sigma). The outer .nowrap keeps formulaHtml() (ui.js) out of it.
   A screen reader gets one sentence; plain text reads "9 Σ [k = 3] (5k − 3)". */
export function sigma(v, from, to, expr) {
  const t = (x) => (typeof x === "number" ? C(x) : x);
  const say = plainMath(expr).replace(/^\(([^()]*)\)$/, "$1").replace(/\^\(([^()]*)\)/g, " to the power $1")
    .replace(/ · /g, " times ").replace(/\//g, " over ").replace(/ − /g, " minus ").replace(/−/g, "minus ");
  return `<span class="nowrap"><span class="sigma" role="img" aria-label="the sum of ${say}, for ${v} from ${t(from)} to ${t(to)}">`
    + `<span class="sg"><span class="sg-t">${t(to)}</span>${HID(" ")}<span class="sg-s">Σ</span>${HID(" [")}<span class="sg-b">${v} = ${t(from)}</span>${HID("] ")}</span>`
    + `<span class="sg-e">${expr}</span></span></span>`;
}
