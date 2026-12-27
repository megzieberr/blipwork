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
    hint: parts[0].hints[0], answerLabel: long.answerLabel, solution: long.solution,
    ...(long.graph ? { graph: long.graph } : {}) };      // a picture stays above the steps (sq12)
}
/* what a step's answer looks like in a text. A rule "Tₙ = 3n + 1" is also given
   away by "3n + 1" on its own. */
const answerTokens = (st) => {
  if (st.given) return [];      // inv2: the answer is a number that already stands in the question (the c of y = mx + c)
  if (st.kind === "calc") return [C(st.expected)];
  const lab = st.options.find((o) => o.correct).label;
  const rhs = plainMath(lab).startsWith("Tₙ = ") ? lab.slice(lab.indexOf("=") + 2) : "";
  return / [+−] /.test(plainMath(rhs)) ? [lab, rhs] : [lab];
};
/* the 1 in "(n − 1)" belongs to the formula, it is not a number the learner is asked for */
const noFormulaOne = (t) => plainMath(t).replace(/(^|[^\d,])n − 1(?![\d,])/g, "$1n − ◦");
/* Does a step's question or hint show the answer of that step, or of a later
   one? Results of EARLIER steps are allowed: the learner found them. showsOwn = a
   "put the values in" step whose LAST hint shows the finished line on purpose (Janko,
   27 Dec 2026: a letter that is filled in stays filled in). */
export function stepsLeak(q) {
  return q.steps.some((st, i) => [st.ask, ...st.hints].map(noFormulaOne)
    .some((text) => q.steps.slice(st.showsOwn ? i + 1 : i).some((later) => answerTokens(later).some((t) => containsToken(text, t)))));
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
   from and to may be numbers or text (an unknown top number: "n", or INFTY). It never breaks
   over a line (css .sigma). The outer .nowrap keeps formulaHtml() (ui.js) out of it.
   A screen reader gets one sentence; plain text reads "9 Σ [k = 3] (5k − 3)". */
export const INFTY = "∞";
export function sigma(v, from, to, expr) {
  const t = (x) => (typeof x === "number" ? C(x) : x);
  const say = plainMath(expr).replace(/^\(([^()]*)\)$/, "$1").replace(/\^\(([^()]*)\)/g, " to the power $1")
    .replace(/ · /g, " times ").replace(/÷\((\d+)\)/g, " over $1").replace(/\//g, " over ").replace(/ − /g, " minus ").replace(/−/g, "minus ");
  return `<span class="nowrap"><span class="sigma" role="img" aria-label="the sum of ${say}, for ${v} from ${t(from)} to ${to === INFTY ? "infinity" : t(to)}">`
    + `<span class="sg"><span class="sg-t">${t(to)}</span>${HID(" ")}<span class="sg-s">Σ</span>${HID(" [")}<span class="sg-b">${v} = ${t(from)}</span>${HID("] ")}</span>`
    + `<span class="sg-e">${expr}</span></span></span>`;
}

/* ============================================================
   THE SUM IS GIVEN: FIND n, ARITHMETIC (moved here from sq5 with round sq10, 26 Dec 2026)
   ============================================================ */
/* the series in her booklet and her 2027 question list, as "a|d": never dealt */
export const HER_ARITH = new Set(["-1|4", "1|3", "3|2", "4|3", "34|6", "3|4", "40|-3", "4|5", "-5|4", "7|3", "2|2", "5|4", "5|6", "30|-4", "2|3", "10|-3"]);
export const sumADHint = (ch) => hintLines("Find a and d:", `${ch.aLine} (the first term)`, ch.dLine);
export const sumADStep = (ch) => ({ s: `${ch.aLine} and ${ch.dLine}`, r: `a = the first term, d = T₂ ${MINUS} T₁` });

const KNOW_SUM = "We know the sum, but we do not know how many terms we add. That number is n. So we use the sum formula and look for n:";
export const X_IS_N = "The calculator calls the unknown X. For us it is n. So X₁ and X₂ are two values of n.";
/* everything the working needs. n is CHOSEN, the sum follows. */
export function arithSumFacts(s, n) {
  const { a, d } = s, sum = s.Sn(n), B = 2 * a - d;
  // An² + Bn + K = 0 with A positive: the side that is taken over depends on d
  const up = d > 0, q = up ? [d, B, -2 * sum] : [-d, -B, 2 * sum];
  const g = gcd(gcd(q[0], q[1]), q[2]), [A, M, K] = q.map((v) => v / g);
  const other = ratio(-K / n, -A);                      // n · other = K/A
  return { ...s, n, sum, B, up, q, g, A, M, K, other };
}
export const arithOneRoot = (s, n) => s.Sn(n) * s.d > 0 && 2 * s.a !== s.d;   // see the note at the top of sq5

export function arithSumLines(f) {
  const { a, d, sum, B, up, q, g, A, M, K, n, other } = f;
  const V = C(sum), inside = simplest(d, B);
  const eq = (e) => (up ? `0 = ${e}` : `${e} = 0`);     // her page 42 keeps the 0 where the sum was
  return {
    sub: `Sₙ = n/2 [2(${C(a)}) + (n ${MINUS} 1)(${C(d)})]`,
    put: `${V} = n/2 [2(${C(a)}) + (n ${MINUS} 1)(${C(d)})]`,
    two: `${V} = n/2 [${C(2 * a)} + (n ${MINUS} 1)(${C(d)})]`,
    open: `${V} = n/2 [${C(2 * a)}${d < 0 ? ` ${MINUS} ` : " + "}${nTerm(Math.abs(d))}${tailNum(-d)}]`,
    tidy: `${V} = n/2 (${inside})`,
    times2: `${C(2 * sum)} = n(${inside})`,
    multIn: `${C(2 * sum)} = ${lin(d, 0, "n²")}${B < 0 ? ` ${MINUS} ` : " + "}${nTerm(Math.abs(B))}`,
    zero: eq(quadN(...q)),
    small: eq(quadN(A, M, K)),
    factors: eq(`(${lin(1, -n, "n")})(${lin(A, -K / n, "n")})`),
    other: rText(other),
    g,
  };
}
/* the hints from the formula to "2S = dn² + Bn" */
export function arithStartHints(f) {
  const ch = chain(f), W = arithSumLines(f), V = C(f.sum);
  return [
    hintLines(KNOW_SUM, SUM_FORMULA),
    sumADHint(ch),
    hintLines("Substitute a and d:", W.sub),
    hintLines(`We want to find out what value of n will give us a sum (left hand side) of ${V}. So we put ${V} in the place of Sₙ and keep n unknown:`, W.put),
    hintLines("Work inside the square bracket first. Start with 2 times a:", W.two),
    hintLines("Now multiply out the small bracket:", ch.bracket, W.open),
    hintLines("Add the plain numbers. Write the n term in front:", W.tidy),
    hintLines("We want to get rid of the fraction. The right side is divided by 2, so multiply both sides by 2:", W.times2),
    hintLines("Multiply the n into the bracket. n times n gives n²:", W.multIn),
  ];
}
export function arithStartSteps(f) {
  const ch = chain(f), W = arithSumLines(f);
  return [
    { s: SUM_FORMULA, r: "write down the sum formula" },
    sumADStep(ch),
    { s: W.put, r: `substitute a and d, and the sum is ${C(f.sum)}` },
    { s: W.open, r: "multiply out inside the square bracket" },
    { s: W.tidy, r: "add the plain numbers" },
    { s: W.times2, r: "multiply both sides by 2" },
    { s: W.multIn, r: "multiply the n into the bracket" },
  ];
}
export const arithOverStep = (f) => (f.up
  ? "take the left side over to the right: its sign changes, and 0 is left on the left"
  : "take the whole right side over to the left: every sign changes, and 0 is left on the right");

/* the sum in the place of Sₙ. Wrong lines: the sum in the place of n, a not multiplied
   by 2, and n for n − 1 (or a and d swapped). from: "formula" = the formula was the step
   before; "start" = the formula, a and d here too; "ad" = only a and d are known.
   lead = the sentence in front of the formula */
export const arithPutPart = (f, from = "formula", lead = KNOW_SUM) => {
  const { a, d } = f, V = C(f.sum), W = arithSumLines(f), line = (x, y, br = `(n ${MINUS} 1)`) => `${V} = n/2 [${x} + ${br}(${C(y)})]`;
  return tapPart("Put what we know into the sum formula. Which line is right?", W.put, [
    `Sₙ = ${V}/2 [2(${C(a)}) + (${V} ${MINUS} 1)(${C(d)})]`,
    line(C(a), d),
    from === "start" ? line(`2(${C(d)})`, a) : line(`2(${C(a)})`, d, "(n)"),
  ], [
    ...(from === "formula" ? [] : [hintLines(lead, SUM_FORMULA)]),
    ...(from === "ad" ? [] : [sumADHint(chain(f))]),
    hintLines("Substitute a and d:", W.sub),
    `We want to find out what value of n will give us a sum (left hand side) of ${V}. So we put ${V} in the place of Sₙ and keep n unknown.`,
  ]);
};
/* the number behind the n term inside the bracket, wrong ways: the −1 forgotten, the
   sign of the last number lost, the −1 not multiplied */
const wrongInside = ({ a, d }) => [2 * a, 2 * a + d, 2 * a - 1].filter((c) => c !== 0).map((c) => simplest(d, c));
const insideHints = (f) => {
  const W = arithSumLines(f);
  return [hintLines("Work inside the square bracket first. Start with 2 times a:", W.two), hintLines("Now multiply out the small bracket:", chain(f).bracket, W.open)];
};
const TIMES2 = "We want to get rid of the fraction. The right side is divided by 2, so multiply both sides by 2";
export const insidePart = (f) => tapPart("Simplify inside the square bracket. Which line is right?", arithSumLines(f).tidy,
  wrongInside(f).map((e) => `${C(f.sum)} = n/2 (${e})`), [...insideHints(f), "Add the plain numbers. Write the n term in front."]);
/* wrong lines: only the right side multiplied, the left side divided, the bracket multiplied too */
export const times2Part = (f) => {
  const { d, B, sum } = f, inside = simplest(d, B);
  return tapPart("Get rid of the fraction. Which line is right?", arithSumLines(f).times2, [
    `${C(sum)} = n(${inside})`, `${C(sum / 2)} = n(${inside})`, `${C(2 * sum)} = n(${simplest(2 * d, 2 * B)})`,
  ], [`${TIMES2}.`, hintLines("On the right the 2 cancels. On the left, work out:", `2 · ${P(sum)}`)]);
};
/* both in one step (findNDown) */
export const insideTimes2Part = (f) => {
  const { d, B, sum } = f, W = arithSumLines(f), [forgot, slip] = wrongInside(f);
  return tapPart("Simplify inside the square bracket. Then get rid of the fraction. Which line is right?", W.times2, [
    ...(slip ? [`${C(2 * sum)} = n(${slip})`] : []), `${C(sum)} = n(${simplest(d, B)})`, `${C(2 * sum)} = n(${forgot})`,
  ], [...insideHints(f), hintLines("Add the plain numbers. Write the n term in front:", W.tidy), `${TIMES2}.`]);
};
const N_IN = "Multiply the n into the bracket. n times n gives n²";
/* dn² + Bn, and the wrong ways: n only into the first piece, n times n left as n */
const squareText = (d, B) => lin(d, 0, "n²") + tailVar(B, "n");
export const multInPart = (f, from = "bracket") => {
  const { d, B, sum } = f, W = arithSumLines(f), line = (v, e) => `${C(v)} = ${e}`, half = `${lin(d, 0, "n²")}${tailNum(B)}`;
  if (from === "fraction") {
    return tapPart("Get rid of the fraction. Then multiply the n into the bracket. Which line is right?", W.multIn,
      [line(sum, squareText(d, B)), line(2 * sum, half), line(2 * sum, squareText(2 * d, 2 * B))], [hintLines(`${TIMES2}:`, W.times2), `${N_IN}.`]);
  }
  return tapPart("Multiply the n into the bracket. Which line is right?", W.multIn,
    [line(2 * sum, half), line(2 * sum, `${nTerm(d)}${tailVar(B, "n")}`), line(2 * sum, `${lin(d, 0, "n²")}${tailVar(B, "n²")}`)], [
      "Multiply the n with each piece in the bracket. n times n gives n².",
      hintLines("Work out:", `n · ${d < 0 ? `(${nTerm(d)})` : nTerm(d)}`, `n · ${P(B)}`),
    ]);
};
/* where the 0 comes from. show = write the line too (only when it is not the answer yet) */
export const zeroHint = (f, show) => {
  const say = f.up
    ? `There is an n², so this is a quadratic equation. Take the ${C(2 * f.sum)} over to the right side of the =. Its sign changes. That leaves 0 on the left side, and a quadratic equation on the right side`
    : "There is an n², so this is a quadratic equation. The n² has a minus in front of it. So take the equation from above, and take the whole right side over to the left side of the =. Every sign you take over changes. That leaves 0 on the right side, and a quadratic equation on the left side";
  return show ? hintLines(`${say}:`, arithSumLines(f).zero) : `${say}.`;
};
/* wrong equations: one number not divided, a sign that did not change (the plain
   number, the n term, both). from: "line" = 2S = dn² + Bn is found; "bracket" = n
   still has to be multiplied in */
export const quadPart = (f, from = "line") => {
  const { A, M, K, g, up } = f, eq = (e) => (up ? `0 = ${e}` : `${e} = 0`);
  const wrong = [...(g > 1 ? [[A, M, K * g]] : []), [A, M, -K], [A, -M, K], [A, -M, -K]].map((e) => eq(quadN(...e)));
  const small = g > 1 ? " Make the numbers as small as you can." : "";
  return tapPart(`${from === "bracket" ? "Multiply the n into the bracket. Then take" : "Take"} everything over to one side.${small} Which quadratic equation do we get?`,
    arithSumLines(f).small, wrong, [
      ...(from === "bracket" ? [hintLines(`${N_IN}:`, arithSumLines(f).multIn)] : []),
      zeroHint(f, g > 1),
      g > 1 ? `We want smaller numbers. Every term can be divided by ${g}. So divide every term by ${g}.`
        : "Only a piece that goes to the other side changes its sign. A piece that stays where it is keeps its sign.",
    ]);
};
/* The calculator gives the bigger value first (X₁), so every option does too.
   Wrong pairs: both signs lost (the wrong sign typed for the n term), one of them */
export const valuesPart = (f) => {
  const { n, other, A, M, K } = f, one = ratio(n), neg = (r) => ratio(-r.p, r.q);
  const pair = (...v) => { const [x, y] = v.sort((r, t) => t.p * r.q - r.p * t.q); return `n = ${rText(x)} or n = ${rText(y)}`; };
  return tapPart("Solve the quadratic equation on your calculator. Which two values of n do we get?", pair(one, other),
    [pair(neg(one), neg(other)), pair(one, neg(other)), pair(neg(one), other)], [
      hintLines("Go one key at a time:", ...eqnKeys(A, M, K)),
      X_IS_N,
    ]);
};
/* the ± key is on: without it the keypad would tell which value to keep */
export const keepPart = (f) => calcPart("Only one of these two values can be a number of terms. What is n?", "n", f.n, [
  "n counts the terms that we add. You cannot add a negative number of terms.",
  "So n must be a positive whole number. Throw the other value away.",
]);
/* from "2S = dn² + Bn" to the two values of n (the long version) */
export const arithRootHints = (f) => [
  zeroHint(f, true),
  ...(f.g > 1 ? [hintLines(`We want smaller numbers. Every term can be divided by ${f.g}. So divide every term by ${f.g}:`, arithSumLines(f).small)] : []),
  hintLines("Now solve the quadratic equation on your calculator. Go one key at a time:", ...eqnKeys(f.A, f.M, f.K)),
  X_IS_N,
  "Only one of them fits. n counts the terms, so n must be a positive whole number. You cannot add a negative number of terms. So throw the negative value away, and keep the other one.",
];
export function arithRootSteps(f) {
  const { n, sum, A, M, K, g } = f, W = arithSumLines(f);
  return [
    { s: W.zero, r: arithOverStep(f) },
    ...(g > 1 ? [{ s: W.small, r: `divide every term by ${g}` }] : []),
    { s: W.factors, r: `factorise: type ${C(A)}, ${C(M)} and ${C(K)} into the calculator (MODE 5 3)` },
    { s: `n = ${n} or n = ${W.other}`, r: "make each bracket equal to 0" },
    { s: `n = ${W.other} does not fit`, r: "n counts the terms, so it must be a positive whole number" },
    { s: `n = ${n}`, r: `the first ${n} terms add up to ${C(sum)}` },
  ];
}

/* ============================================================
   THE SUM IS GIVEN: FIND n, GEOMETRIC (moved here from sq6 with round sq10, 26 Dec 2026)
   ============================================================ */
/* the series in her booklet and her 2027 question list, as "a|r": never dealt */
export const HER_GEO = new Set(["2|3", "2|2", "4|2", "5|2", "6|2", "1|3", "81|1/3", "20|4/5"]);
export const sumARHint = (s, say = "Find a and r:") => { const ch = geoChain(s); return hintLines(say, `${ch.aLine} (the first term)`, ch.rLine); };
export const sumARStep = (s) => { const ch = geoChain(s); return { s: `${ch.aLine} and ${ch.rLine}`, r: "a = the first term, r = T₂ ÷ T₁" }; };
export const BAP_SAY = "Label the parts with BAP. B = Base, A = Answer, P = Power:";
export const stuckLog = (b, ans) => `n is stuck in the exponent. A log gets it out. A log asks: which power of ${rText(b)} gives ${rText(ans)}?`;
export const logKeysHint = (b, ans) => hintLines(`Work out the log on your calculator.${b.q === 1 ? "" : " Type each fraction with the fraction key."} Go one key at a time:`, ...logKeys(b, ans));

export function geoSumFindLines(s) {
  const { a, r, n } = s, A = C(a), V = geoSn(s, n), whole = rFirst(r);
  const bottom = whole ? ratio(r.p - 1) : ratio(r.q - r.p, r.q);
  const left = ratio(V * bottom.p, bottom.q);                 // V times the bottom
  const pw = ratioPow(r, n);                                  // rⁿ
  const Y = whole ? ratio(pw.p - 1) : ratio(pw.q - pw.p, pw.q);  // what is left after "divide by a"
  const rn = rPow(r, "n"), bracket = whole ? `${rn} ${MINUS} 1` : `1 ${MINUS} ${rn}`;
  const B = rText(bottom);
  return {
    V, whole, bottom, left, bracket, Y, pw, B,
    sub: `Sₙ = ${geoSumRhs(r, A, rBase(r), rText(r), "n")}`,
    put: `${C(V)} = ${geoSumRhs(r, A, rBase(r), rText(r), "n")}`,
    bot: bottom.p === 1 && bottom.q === 1 ? null : `${C(V)} = ${frac(`${A}(${bracket})`, B)}`,
    times: `${C(V)} · ${B} = ${rText(left)}`,
    noFrac: `${rText(left)} = ${A}(${bracket})`,
    div: `${rText(left)} ÷ ${A} = ${rText(Y)}`,
    alone: `${rText(Y)} = ${bracket}`,
    over: `${rn} + ${rText(Y)} = 1`,
    minus: `${rn} = 1 ${MINUS} ${rText(Y)}`,
    power: whole ? expLine(r, pw, "n") : `${rn} = ${rText(pw)}`,
  };
}
/* the hints from the formula to "Y = rⁿ − 1" (or 1 − rⁿ).
   Hint 1 shows where r comes from: r = T₂/T₁ = 16/8 = 2 (play-test, 23 Dec) */
export function geoStartHints(s, W) {
  const V = C(W.V), A = C(s.a), ch = geoChain(s);
  return [
    hintLines("We know the sum, but we do not know how many terms we add. That number is n. We will use the sum formula to look for n. So find a and r first. For r, divide the second term by the first term:",
      `${ch.aLine} (the first term)`, ch.rLine.replace("r = ", "r = T₂/T₁ = ")),
    hintLines(formWhy(s.r), geoSumFormula(s.r)),
    hintLines("Substitute a and r:", W.sub),
    hintLines(`We want to find out what value of n will give us a sum (left hand side) of ${V}. So we put ${V} in the place of Sₙ and keep n unknown:`, W.put),
    ...(W.bot
      ? [hintLines("Work out the bottom first:", W.bot),
        hintLines(`We want to get rid of the fraction. The right side is divided by ${W.B}, so multiply both sides by ${W.B}:`, W.times, W.noFrac)]
      : [hintLines(`Work out the bottom first. ${rText(s.r)} ${MINUS} 1 = 1, and if you divide by 1, nothing changes. So the fraction is gone:`, W.noFrac)]),
    hintLines(`The bracket is multiplied by ${A}. So divide both sides by ${A}:`, W.div, W.alone),
  ];
}
export function geoStartSteps(s, W) {
  return [
    sumARStep(s),
    formStep(s.r),
    { s: W.put, r: `substitute a and r, and the sum is ${C(W.V)}` },
    ...(W.bot ? [{ s: W.bot, r: "work out the bottom" }, { s: W.noFrac, r: `multiply both sides by ${W.B}` }]
      : [{ s: W.noFrac, r: `the bottom is ${rText(s.r)} ${MINUS} 1 = 1, so the fraction is gone` }]),
    { s: W.alone, r: `divide both sides by ${C(s.a)}` },
  ];
}

/* the sum in the place of Sₙ. Wrong lines: the sum in the place of n, the exponent of
   Tₙ, the two forms mixed up. first = the hints before "Substitute a and r" */
export const geoPutPart = (s, first = [formulaHint(s.r)]) => {
  const { r } = s, A = C(s.a), W = geoSumFindLines(s), V = C(W.V), args = [r, A, rBase(r), rText(r)];
  return tapPart("Put what we know into the sum formula. Which line is right?", W.put, [
    `Sₙ = ${geoSumRhs(...args, V)}`, `${V} = ${geoSumRhs(...args, N1)}`, `${V} = ${geoMixedRhs(...args, "n")}`,
  ], [
    ...first,
    geoStartHints(s, W)[2],
    `We want to find out what value of n will give us a sum (left hand side) of ${V}. So we put ${V} in the place of Sₙ and keep n unknown.`,
  ]);
};
/* the bottom worked out and multiplied over. Wrong lines: the left side not multiplied,
   divided in the place of multiplied, a multiplied into the first piece only, r in the
   place of the bottom, a and r multiplied together. Only those with another left side than the right one. */
export const noFractionPart = (s) => {
  const { r } = s, A = C(s.a), W = geoSumFindLines(s), { bottom: b, left, V } = W, rn = rPow(r, "n");
  const line = (l) => `${rText(l)} = ${A}(${W.bracket})`, same = (x, y) => x.p === y.p && x.q === y.q;
  const lefts = [ratio(V), ratio(V * b.q, b.p), ratio(V * r.p, r.q)].filter((l) => !same(l, left));
  const half = `${rText(left)} = ${W.whole ? `${A} · ${rn} ${MINUS} 1` : `${A} ${MINUS} ${rn}`}`;
  const merged = `${rText(left)} = ${pow(C(s.a * r.p), "n")} ${MINUS} 1`;     // r = 2: the bottom is 1, so fewer lines are left
  const [first, ...rest] = [...lefts.map(line), ...(W.bot ? [] : [merged])];
  return tapPart("Get rid of the fraction. Which line is right?", W.noFrac, [first, half, ...rest], W.bot ? [
    hintLines("Work out the bottom first:", W.bot),
    `We want to get rid of the fraction. The right side is divided by ${W.B}, so multiply both sides by ${W.B}.`,
    hintLines("On the right the bottom cancels. On the left, work out:", `${C(V)} · ${W.B}`),
  ] : [
    hintLines("Work out the bottom first:", `${rText(r)} ${MINUS} 1 = 1`),
    "If you divide by 1, nothing changes. So you can leave the bottom out.",
  ]);
};
export const DIVIDE_A = (s) => `The bracket is multiplied by ${C(s.a)}. So divide both sides by ${C(s.a)}`;
/* whole r: a divided away and the 1 taken over. Wrong lines: the 1 forgotten, the 1
   subtracted, a not divided away */
export const powerUpPart = (s) => {
  const W = geoSumFindLines(s), Y = W.Y.p, line = (v) => `${C(v)} = ${rPow(s.r, "n")}`;
  return tapPart("Get the power alone. Which line is right?", W.power, [line(Y), line(Y - 1), line(W.left.p + 1)], [
    hintLines(`${DIVIDE_A(s)}:`, W.alone),
    `We want the power alone. There is still a ${MINUS} 1 next to it. So add 1 to both sides.`,
  ]);
};
/* from "Y = rⁿ − 1" (or 1 − rⁿ) to n (the long version) */
export function geoLogHints(s, W) {
  const { r } = s, down = !W.whole;
  return [
    ...(down
      ? [hintLines("We want the power alone, and without the minus in front of it. So take the power over to the left side of the =. Its sign changes:", W.over),
        hintLines(`Now subtract ${rText(W.Y)} from both sides:`, W.minus),
        hintLines("Work out the right side:", W.power)]
      : [hintLines(`We want the power alone. There is still a ${MINUS} 1 next to it. So add 1 to both sides:`, W.power)]),
    stuckLog(r, W.pw),
    hintLines(`${BAP_SAY.slice(0, -1)}. Here the power is n, not ${N1}:`, ...bapLines(r, W.pw, "n")),
    hintLines("Write it as a log. Put each part in the place of its letter:", LOG_RULE, logLine(r, W.pw, "n")),
    logKeysHint(r, W.pw),
    `The log is equal to n. So the number on your calculator is n itself, and you do not have to add 1 this time.`,
  ];
}
export function geoLogSteps(s, W) {
  const { r, n } = s, V = C(W.V), down = !W.whole;
  return [
    ...(down ? [{ s: W.over, r: "take the power over to the left side: its sign changes" }, { s: W.minus, r: `subtract ${rText(W.Y)} from both sides` }] : []),
    { s: expLineBAP(r, W.pw, "n"), r: `${down ? "work out the right side" : "add 1 to both sides"}, then label B (Base), A (Answer), P (Power)` },
    { s: logLine(r, W.pw, "n"), r: "write it as a log: the exponent in the sum formula is n" },
    { s: `n = ${n}`, r: "work out the log on your calculator (the log□ key)" },
    { s: `n counts the terms, so it must be a whole number. ${n} is a whole number, so the first ${n} terms add up to ${V}.` },
  ];
}

/* ============================================================
   READING A SIGMA (moved here from sq8 with round sq10, 26 Dec 2026)
   ============================================================ */
/* the numbers. g = { v, from, to, n, geo, expr, put(k), val(k), s, … }
     put(k) = the formula with k filled in, not worked out: "5(3) − 3"
     val(k) = its value, s = the series that is added (makeAS or makeGS) */
const SIGMA_LETTERS = ["k", "p", "m"];
/* m·k + c. A falling one is written her way, the plain number first: 7 − 2k */
export function arithSigma(from, n, down = false, letters = SIGMA_LETTERS) {
  for (;;) {
    const m = down ? -randInt(2, 7) : randInt(2, 9), c = down ? randInt(3, 30) : pick([-1, 1]) * randInt(1, 12);
    if (Math.abs(c) === Math.abs(m) || (m === 5 && c === -3) || (m === -2 && c === 7)) continue;   // 5k − 3 and 7 − 2m are hers
    const v = pick(letters), val = (k) => m * k + c, s = makeAS(val(from), m);
    if (s.terms.includes(0) || s.a === m || Math.abs(s.Sn(n)) < 20) continue;
    const put = (k) => (down ? `${C(c)} ${MINUS} ${-m}(${k})` : `${m}(${k})${lin(1, c, "")}`);
    return { v, from, to: from + n - 1, n, geo: false, m, c, val, put, s, expr: `(${down ? `${C(c)} ${MINUS} ${-m}${v}` : lin(m, c, v)})` };
  }
}
/* c · b^(k + e), e = −1, 0 or 1. Never b = 2 with 3 in front (her two geometric examples). */
const LENGTHS = { 2: [6, 11], 3: [5, 8], 4: [5, 7], 5: [5, 6] };
export function geoSigma(from, e, maxA = 150, letters = SIGMA_LETTERS) {
  for (;;) {
    const b = pick([2, 3, 4, 5]), c = randInt(2, 9) * (from + e < 0 ? b : 1), n = randInt(...LENGTHS[b]);
    const v = pick(letters), val = (k) => Math.round(c * b ** (k + e)), s = makeGS(val(from), ratio(b));
    if ((b === 2 && c === 3) || c === b || s.a === b || s.a > maxA) continue;
    const ex = (k) => (e === 0 ? `${k}` : e < 0 ? `${k} ${MINUS} 1` : `${k} + 1`);
    return { v, from, to: from + n - 1, n, geo: true, b, c, e, val, s, put: (k) => `${C(c)} · ${pow(b, ex(k))}`, expr: `${C(c)} · ${pow(b, ex(v))}` };
  }
}
/* g.top = the letter above the Σ, when the top number is unknown (sq10) */
export const sigmaText = (g) => sigma(g.v, g.from, g.top ?? g.to, g.expr);
/* the bottom number, when it is not 1 */
export const sigmaStart = () => pick([0, 2, 3, 4, 5, 6]);
/* where the number in front of the power is NOT the first term: [bottom number, e] */
export const GEO_STARTS = [[0, -1], [0, 1], [2, -1], [2, 0]];

/* the letter and the value of the second number */
export const dOrR = (g) => (g.geo ? "r" : "d");
export const dValue = (g) => (g.geo ? g.b : g.m);
export const sigmaPair = (g, a, d, letter = dOrR(g)) => `a = ${C(a)} and ${letter} = ${C(d)}`;
/* step 1: the type */
export const sigmaLook = (g) => `The letter under the Σ is ${g.v}. Look for that ${g.v} in the formula next to the Σ.`;
export const sigmaTypeRule = (g) => `If the ${g.v} is in the exponent, then the series is geometric. If the ${g.v} is not in the exponent, then the series is arithmetic.`;
export const sigmaTypeText = (g) => `The ${g.v} is ${g.geo ? "" : "not "}in the exponent, so the series is ${g.geo ? "geometric" : "arithmetic"}.`;

/* step 2: the first three terms */
export const sigmaStartAt = (g) => `Write out the first 3 terms. Start at the number under the Σ.${g.from === 1 ? "" : ` That number is not always 1. In this question it is ${g.from}.`} So put ${g.from} in the place of ${g.v}:`;
export const sigmaNextTwo = (g) => `Then ${g.v} goes up by 1 every time. So put in ${g.from + 1}, and then ${g.from + 2}:`;
export const sigmaOrder = (g) => (g.geo ? "Work out the power before you multiply." : `Multiply before you ${g.m > 0 && g.c > 0 ? "add" : "subtract"}.`);
/* only when the exponent starts at 0 or at −1 */
export const smallPower = (g) => {
  const x = g.geo ? g.from + g.e : 9;
  return x === 0 ? [hintLines("The first exponent works out to 0. A power of 0 always gives 1:", `${pow(g.b, 0)} = 1`)]
    : x < 0 ? [hintLines(`The first exponent works out to ${C(-1)}. A power of ${C(-1)} means 1 divided by the base:`, `${pow(g.b, C(-1))} = 1/${g.b}`)] : [];
};
export const sigmaWorked = (g, k) => `${g.put(k)} = ${C(g.val(k))}`;

/* step 3: a, and d or r */
export const sigmaAIs = (g) => `a is the first term that you wrote out.${g.from === 1 ? "" : ` It is not always the term for ${g.v} = 1. Read in the sigma notation which value of ${g.v} gives the first term. In this question it is ${g.v} = ${g.from}.`}`;
export const sigmaDIs = (g) => (g.geo ? "r is the constant ratio. Divide the second term by the first term:" : "d is the constant difference. Subtract the first term from the second term:");
export const sigmaDLine = (g) => (g.geo ? `r = ${C(g.s.terms[1])}/${C(g.s.a)}` : `d = ${C(g.s.terms[1])} ${MINUS} ${P(g.s.a)}`);

/* step 4: how many terms */
export const sigmaWhere = (g) => `The number under the Σ is the value of ${g.v} that gives the first term. The number above the Σ is the value of ${g.v} that gives the last term.`;
export const COUNT_RULE = hintLines("Subtract the bottom number from the top number. Then add 1:", `n = top number ${MINUS} bottom number + 1`);
export const sigmaNLine = (g) => `n = ${g.to} ${MINUS} ${g.from} + 1`;
/* her steps 1 to 3 as hints, for a long question */
export const sigmaReadHints = (g) => [
  sigmaLook(g), sigmaTypeRule(g),
  hintLines(sigmaStartAt(g), sigmaWorked(g, g.from)),
  ...smallPower(g),
  hintLines(sigmaNextTwo(g), sigmaWorked(g, g.from + 1), sigmaWorked(g, g.from + 2)),
  hintLines(sigmaAIs(g), `a = ${C(g.s.a)}`),
  hintLines(sigmaDIs(g), `${sigmaDLine(g)} = ${C(dValue(g))}`),
];
/* the worked solution of her steps 1 to 3 */
export const sigmaReadSteps = (g) => [
  { s: sigmaText(g), r: sigmaTypeText(g) },
  { s: sigmaWorked(g, g.from), r: `first term: start at the bottom number, ${g.v} = ${g.from}` },
  { s: sigmaWorked(g, g.from + 1), r: `second term: ${g.v} = ${g.from + 1}` },
  { s: sigmaWorked(g, g.from + 2), r: `third term: ${g.v} = ${g.from + 2}` },
  { s: `a = ${C(g.s.a)} and ${sigmaDLine(g)} = ${C(dValue(g))}`, r: `a = the first term, ${dOrR(g)} = second term ${g.geo ? "÷" : MINUS} first term` },
];

/* Wrong ones: a reason that is not true here, or a true fact that says nothing about the type */
export const sigmaTypePart = (g) => {
  const { v } = g, inEx = `because the ${v} is in the exponent`, notEx = `because the ${v} is not in the exponent`;
  return tapPart("What type of series is it, and why?", g.geo ? `geometric, ${inEx}` : `arithmetic, ${notEx}`, g.geo
    ? [`arithmetic, ${notEx}`, `arithmetic, because the ${v} goes up by 1 every time`, `geometric, ${notEx}`]
    : [`geometric, ${inEx}`, `geometric, because the ${v} is multiplied by a number`, `arithmetic, ${inEx}`], [sigmaLook(g), sigmaTypeRule(g)]);
};
/* the believable wrong pairs [a, d or r]: the term for k = 1, the number in front of
   the power, the plain number as d, the sign of d lost, the difference as r */
export const sigmaSlips = (g) => {
  const { a, terms } = g.s, d = dValue(g), at1 = g.val(1);
  const all = g.geo ? [[g.c, d], [a, terms[1] - a], [at1, d], [terms[1], d], [d, a]] : [[at1, d], [a, g.c], [a, -d], [g.c, d]];
  return all.filter(([x, y]) => x !== a || y !== d);
};
/* a and d (or r) in one step. whole = the terms are not written out yet */
export const sigmaPairPart = (g, whole = false) => tapPart(`What are a and ${dOrR(g)}?`, sigmaPair(g, g.s.a, dValue(g)), sigmaSlips(g).map(([a, d]) => sigmaPair(g, a, d)), [
  ...(whole ? [hintLines(sigmaStartAt(g), g.put(g.from)), hintLines(sigmaNextTwo(g), g.put(g.from + 1), g.put(g.from + 2))] : []),
  whole ? [sigmaOrder(g), ...smallPower(g), sigmaAIs(g)].join("<br>") : sigmaAIs(g),
  hintLines(sigmaDIs(g), sigmaDLine(g)),
]);
/* the type with a and d (or r) in one step. Wrong ones: the other type with the same numbers, then the slips */
export const sigmaWhatPart = (g) => {
  const name = (geo, a, d) => `${geo ? "geometric" : "arithmetic"}, a = ${C(a)} and ${geo ? "r" : "d"} = ${C(d)}`, d = dValue(g);
  return tapPart(`What type of series is it, and what are a and d or r?`, name(g.geo, g.s.a, d),
    [name(!g.geo, g.s.a, d), ...sigmaSlips(g).map(([x, y]) => name(g.geo, x, y))], [
      `${sigmaLook(g)} ${sigmaTypeRule(g)}`,
      hintLines(sigmaStartAt(g), g.put(g.from)),
      hintLines(sigmaNextTwo(g), g.put(g.from + 1), g.put(g.from + 2)),
      [sigmaOrder(g), ...smallPower(g), sigmaAIs(g), sigmaDIs(g), sigmaDLine(g)].join("<br>"),
    ]);
};

/* ============================================================
   SUM TO INFINITY (added with round sq11, 26 Dec 2026)
   ------------------------------------------------------------
   Megan's method (booklet pages 47 to 50, GR12-RYEREEKSE-MEMO-DIGEST.md):
   S∞ = a/(1 − r), with no n in it, and only when −1 < r < 1. a and r first,
   then the bare formula, then the values in, then the answer.
   For "which values of x": r = … alone first, then the bare −1 < r < 1, then
   the expression in the place of r, then ONE operation per line on ALL THREE
   parts. Never two separate inequalities. The answer is one interval.
   In every text the sign < is written &lt;.
   ============================================================ */
export const SINF = "S<sub>∞</sub>";
const oneLine = (t) => `<span class="nowrap">${t}</span>`;
/* frac() with the big line over the whole width. frac() draws its line as wide as the TOP, which is
   too short when the bottom is wider: a/(1 − r), 12/(2/3) */
export const wideFrac = (top, bottom) => frac(top, bottom)
  .replace('class="sf-n"', 'class="sf-n" style="align-self:stretch;text-align:center"').replace('class="sf-d"', 'class="sf-d" style="padding:.05em .45em 0"');
/* "−1 < r < 1": three parts that never break over a line */
export const between = (lo, mid, hi) => oneLine(`${lo} &lt; ${mid} &lt; ${hi}`);
export const M1 = C(-1);
export const CONV_RULE = between(M1, "r", "1");
export const infEq = (top, bottom) => oneLine(`${SINF} = ${wideFrac(top, bottom)}`);
export const INF_FORMULA = infEq("a", `1 ${MINUS} r`);
export const CONVERGE_IS = "To converge means: the terms get closer and closer to 0, so the sum gets closer and closer to one number.";

/* the terms as exact fractions, a a whole number: "12 + 4 + 4/3 + …" */
export const infTerms = (a, r, len = 3) => Array.from({ length: len }, (_, i) => ratio(a * r.p ** i, r.q ** i));
export const infSeriesText = (terms) => terms.map((t, i) => (i === 0 ? rText(t) : ` ${t.p < 0 ? MINUS : "+"} ${rText({ p: Math.abs(t.p), q: t.q })}`)).join("") + " + …";
/* S∞ as an exact fraction, and as a number when it can be typed (at most 2 decimals), else null */
export const infSum = (a, r) => ratio(a * r.q, r.q - r.p);
export const infTyped = (a, r) => { const s = infSum(a, r); return (s.p * 100) % s.q === 0 ? tidy(s.p / s.q) : null; };

/* every line of S∞. s = makeGS(a, r) */
export function infLines(s) {
  const { a, r } = s, A = C(a), R = rBase(r).startsWith("(") && r.p > 0 ? rText(r) : rBase(r), neg = r.p < 0;
  const plus = rText({ p: Math.abs(r.p), q: r.q }), bottom = ratio(r.q - r.p, r.q), up = ratio(bottom.q, bottom.p);
  return {
    R, neg, bottom, up,
    check: between(M1, rText(r), "1"),
    put: infEq(A, `1 ${MINUS} ${R}`),
    plusLine: `1 ${MINUS} ${R} = 1 + ${plus}`,
    bottomLine: `${neg ? `1 + ${plus} = ${r.q}/${r.q} + ${plus}` : `1 ${MINUS} ${R} = ${r.q}/${r.q} ${MINUS} ${R}`} = ${rText(bottom)}`,
    simple: infEq(A, rText(bottom)),
    divide: `${SINF} = ${A} ÷ ${rText(bottom)}`,
    kfc: `${SINF} = ${A} × ${rText(up)}`,
    ans: `${SINF} = ${C(infTyped(a, r))}`,
  };
}

/* ---------- does it converge? ---------- */
export const convergeSay = (yes, r) => `${yes ? "Yes" : "No"}, because r = ${rText(r)} ${yes ? "lies" : "does not lie"} between ${M1} and 1`;
/* r is known. Each wrong option has the wrong Yes or No, or a reason that is plainly untrue.
   So none of them is half right, and two say Yes and two say No */
export const convergeWrongs = (r) => {
  const yes = Math.abs(r.p) < r.q, R = rText(r);
  return yes
    ? [convergeSay(false, r), r.p < 0 ? `No, because r = ${R} is negative` : `No, because r = ${R} is not a whole number`, `Yes, because r = ${R} is ${r.p < 0 ? `smaller than ${M1}` : "bigger than 1"}`]
    : [convergeSay(true, r), r.q > 1 ? `Yes, because r = ${R} is a fraction` : r.p < 0 ? `Yes, because r = ${R} is smaller than 1` : `Yes, because r = ${R} is positive`, `No, because r = ${R} is ${r.p < 0 ? "bigger than 1" : `smaller than ${M1}`}`];
};
export const convergeHints = (r) => [
  CONVERGE_IS,
  hintLines("That happens only when r lies between these two numbers:", CONV_RULE),
  r.q > 1 ? "r is a fraction. Look at it without its sign. If the top is smaller than the bottom, then it is smaller than 1. If the top is bigger than the bottom, then it is bigger than 1."
    : `Think of a number line. Is r to the left of ${M1}, between ${M1} and 1, or to the right of 1?`,
  `If r lies between ${M1} and 1, then the series converges. If r does not lie there, then the series diverges: the sum never settles on one number.`,
];
export const convergePart = (s) => tapPart("Does the series converge, and why?", convergeSay(Math.abs(s.r.p) < s.r.q, s.r), convergeWrongs(s.r), convergeHints(s.r));
/* the same check as one line of maths, her way. Every wrong line is untrue: a in the place of r, too big, too small */
export const infCheckPart = (s) => tapPart("Which line shows that the series converges?", infLines(s).check,
  [between(M1, C(s.a), "1"), oneLine(`${rText(s.r)} &gt; 1`), oneLine(`${rText(s.r)} &lt; ${M1}`)], [
    CONVERGE_IS,
    hintLines("That happens only when r lies between these two numbers:", CONV_RULE),
    "Look at your r, not at your a. Put r in the middle.",
  ]);

/* ---------- a/(1 − r) ---------- */
/* keep = the value of a stays in when r goes in, so the last hint is the finished line (sq12) */
export const infPutPart = (s, keep = false) => {
  const { R, neg, put } = infLines(s), A = C(s.a), size = rText({ p: Math.abs(s.r.p), q: s.r.q });
  const part = tapPart(`Put a and r into the formula for ${SINF}. Which line is right?`, put,
    [infEq(A, neg ? `1 ${MINUS} ${size}` : `1 + ${R}`), infEq(rText(s.r), `1 ${MINUS} ${A}`), infEq(A, `${rText(s.r)} ${MINUS} 1`)], [
      hintLines("Write down the formula. There is no n in it, because we never stop adding:", INF_FORMULA),
      hintLines("Put your value in the place of a:", infEq(A, `1 ${MINUS} r`), `In the same way, put your value in the place of r.${neg ? " r is negative, so it goes in a bracket" : ""}:`.replace(".:", ":"), infEq(keep ? A : "a", `1 ${MINUS} ${R}`)),
    ]);
  return keep ? { ...part, showsOwn: true } : part;
};
/* only for r > 0 */
export const infBottomPart = (s) => {
  const { r } = s, R = rText(r), b = ratio(r.q - r.p, r.q);
  return tapPart(`Work out the bottom of the fraction. What is 1 ${MINUS} ${R}?`, rText(b), [rText(ratio(r.q + r.p, r.q)), rText(ratio(-b.p, b.q)), rText(ratio(b.q, b.p))], [
    hintLines(`Write 1 as a fraction. It must have the same bottom number as ${R}:`, `1 = ${r.q}/${r.q}`),
    hintLines("Now the bottom numbers are the same. Subtract only the top numbers:", `${r.q}/${r.q} ${MINUS} ${R} = (${r.q} ${MINUS} ${r.p})/${r.q}`),
  ]);
};
/* from the filled-in formula to the answer. done = the bottom is worked out already */
export const infEndHints = (s, done = false) => {
  const L = infLines(s);
  return [
    ...(done ? [] : [
      ...(L.neg ? [hintLines("Work out the bottom first. Minus a minus gives a plus:", L.plusLine)] : []),
      hintLines(`${L.neg ? "" : "Work out the bottom first. "}Write 1 as a fraction with the same bottom number:`, L.bottomLine),
    ]),
    hintLines("The big fraction line means divide:", L.divide),
    hintLines(`To divide by a fraction, use KFC. Keep the ${C(s.a)}, Flip the ${rText(L.bottom)}, and Change ÷ to ×:`, L.kfc),
  ];
};
export const infEndPart = (s, done = false) => calcPart(`Now work it out. What is ${SINF}?`, SINF, infTyped(s.a, s.r), infEndHints(s, done));

/* the worked solution, after a and r */
export const infSteps = (s) => {
  const L = infLines(s);
  return [
    { s: L.check, r: `r lies between ${M1} and 1, so the series converges` },
    { s: INF_FORMULA, r: "write down the formula. There is no n in it" },
    { s: L.put, r: "put in a and r" },
    { s: L.simple, r: L.neg ? "work out the bottom: minus a minus gives a plus" : "work out the bottom" },
    { s: L.kfc, r: "KFC: Keep, Flip, Change" },
    { s: L.ans, r: "the sum gets closer and closer to this number" },
  ];
};

/* ---------- for which values of x? ----------
   r = (m·x + c)/d with m > 0 and d > 0, so the < signs never turn around. */
/* "add 3 to all three parts" / "subtract 3 from all three parts" */
export const undoAll = (c) => (c > 0 ? `subtract ${C(c)} from all three parts` : `add ${C(-c)} to all three parts`);
/* the − 3 or + 3 that is done, as it is written: "−1 + 3 < 4x − 3 + 3 < 1 + 3" */
export const undoShown = (lo, m, c, hi) => { const t = tailNum(-c); return between(C(lo) + t, lin(m, c) + t, C(hi) + t); };
export const spanX = (lo, hi, mid = "x") => between(rText(lo), mid, rText(hi));

/* ============================================================
   HELPERS ADDED WITH ROUND sq12 (27 Dec 2026)
   ============================================================ */
/* "substitute" hints for the two sum formulas: the values go in one letter at a time (Janko, sq9).
   A letter that is filled in STAYS filled in, or it reads like two equations (Janko, 27 Dec) */
export const placeSumAD = (s, n) => hintLines(`Write down the sum formula, with ${n} in the place of n:`, `${S(n)} = ${n}/2 [2a + (${n} ${MINUS} 1)d]`,
  "Put your value in the place of a:", `${S(n)} = ${n}/2 [2(${C(s.a)}) + (${n} ${MINUS} 1)d]`,
  "In the same way, put your value in the place of d. d goes in a bracket:", `${S(n)} = ${sumRhs(s.a, s.d, n)}`);
export const placeSumAR = (s, n) => {
  const { r } = s, A = C(s.a), br = rBase(r) !== rText(r);
  return hintLines("Put your value in the place of a:", `Sₙ = ${geoSumRhs(r, A, "r", "r", "n")}`,
    `In the same way, put your value in the place of r. r is in two places, so it goes in twice:`, `Sₙ = ${geoSumRhs(r, A, rBase(r), rText(r), "n")}`,
    `n is the exponent${br ? ", outside the bracket" : ""}. Put ${n} in the place of n:`, geoSubLines(s, n).right);
};
/* the long one-answer version out of the step parts, so the two can never disagree: the hints of
   every step, and after each step the line it found (part.found, else its answer) */
export const flatHints = (parts) => parts.flatMap((p, i) => (i === parts.length - 1 ? p.hints
  : p.showsOwn ? p.hints : [...p.hints, hintLines("That gives:", p.found || p.took || p.options.find((o) => o.correct).label)]));
