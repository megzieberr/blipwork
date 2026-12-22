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
import { randInt, pick } from "../ui.js";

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

/* The answer must never sit inside a hint (her rule: a hint is one small
   step, never the answer). Is `token` (a number or an option label) in
   this text as a whole token? Digits or a decimal comma right next to it
   do not count as a match ("21" is not inside "121" or "2,1"). */
export function containsToken(text, token) {
  const t = String(token);
  const s = String(text == null ? "" : text);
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

/* ---------- hints (moved here from sq1 with round sq2, 22 Dec 2026) ---------- */
/* q.hints: the step list; q.hint keeps the first step as a plain string
   for any older tool that reads q.hint */
export const withHints = (q, hints) => Object.assign(q, { hints, hint: hints[0] });

/* One hint = a short sentence, then each piece of maths on its OWN line with
   no full stop behind it. Play-test note (Janko, 22 Dec 2026): in a running
   sentence "d = 6,25 − 4,75 = 1,5." the decimal comma read as a pause or a
   list. The comma itself stays (house rule, and it is the keypad key). */
export const hintLines = (say, ...maths) => [say, ...maths].join("<br>");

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
