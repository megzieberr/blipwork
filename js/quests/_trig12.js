/* ============================================================
   GRADE 12 · TRIGONOMETRY (chapter trig12): shared helpers
   ------------------------------------------------------------
   Written with round ct1 (1 Jan 2027, GR12-SETUP-SPEC.md R11). Rounds ct2 to
   ct12 import from here. The machinery that is not about trigonometry (steps,
   hints, the guard) lives in _seq12.js and _inv12.js and is imported from there.

   Megan's method (her Gr12 booklet p.17 and 18, her 2027 page "Compound angles"):
     · SIN: the signs stay the same, sin and cos alternate.
         sin(A + B) = sin A · cos B + cos A · sin B
         sin(A − B) = sin A · cos B − cos A · sin B
     · COS: opposite signs, sin and cos are separate.
         cos(A + B) = cos A · cos B − sin A · sin B
         cos(A − B) = cos A · cos B + sin A · sin B
     · A first and then B, in both terms. A is pink, B is green. Degrees only.
     · Expand = one line. Fold up = two lines: first the bracket, then the angle.
   Never ± or ∓ in the app: every formula is one clear line of its own.

   HOW A PIECE OF MATHS LOOKS HERE: { t, f }. t = what the learner sees, f(env) = its value, where env gives
   the degrees of every letter. So every option can be tested BY VALUE: cos A · sin B + sin A · cos B is also
   right for sin(A + B), cos(B − A) is also right for cos(A − B), and cos 40° = sin 50°.
   English only: plain strings, no L() twins.
   ============================================================ */
import { randInt } from "../ui.js";
import { tapPart, hintLines, MINUS } from "./_seq12.js";
import { eqn } from "./_inv12.js";

/* ---------- colours: only in the formula lines of hints and on cards, never in a question or an option ---------- */
export const PINK = "#f472b6", GREEN = "#4ade80";
const paint = (c) => (t) => `<span style="color:${c}">${t}</span>`;
export const pinkT = paint(PINK), greenT = paint(GREEN);

export const sg = (s) => (s < 0 ? MINUS : "+");
const RAD = Math.PI / 180;
const VALUE = { sin: (d) => Math.sin(d * RAD), cos: (d) => Math.cos(d * RAD) };
export const other = (fn) => (fn === "sin" ? "cos" : "sin");

/* ---------- angles ---------- */
export const deg = (n) => ({ t: `${n}°`, f: () => n });                                           // 20°
export const mult = (k, v) => ({ t: `${k === 1 ? "" : k}${v}`, f: (e) => k * e[v] });             // x, 3x
/* an angle with more than one piece (br): it needs brackets wherever it goes */
export const degLetter = (n, s, v) => ({ t: `${n}° ${sg(s)} ${v}`, f: (e) => n + s * e[v], br: true });   // 47° + θ
export const pinkA = (a) => ({ ...a, t: pinkT(a.t) }), greenB = (b) => ({ ...b, t: greenT(b.t) });
/* A and B themselves, in her colours */
export const LA = { t: pinkT("A"), f: (e) => e.A }, LB = { t: greenT("B"), f: (e) => e.B };
const inner = (a) => (a.br ? `(${a.t})` : a.t);

/* ---------- pieces of an expression ---------- */
export const trig = (fn, a) => ({ t: a.br ? `${fn}(${a.t})` : `${fn} ${a.t}`, f: (e) => VALUE[fn](a.f(e)) });
export const times = (x, y) => ({ t: `${x.t} · ${y.t}`, f: (e) => x.f(e) * y.f(e) });
/* "x + y", "x − y" and, with lead −1, "−x + y". A line breaks only before the second sign, never inside a term */
export const both = (x, s, y, lead = 1) => ({ t: `${eqn(`${lead < 0 ? MINUS : ""}${x.t}`)} ${eqn(`${sg(s)} ${y.t}`)}`, f: (e) => lead * x.f(e) + s * y.f(e) });
/* sin(5x + 2x), and with angles that are brackets themselves sin[(47° + θ) − (13° + θ)] */
export const inOne = (fn, a, s, b) => { const t = `${inner(a)} ${sg(s)} ${inner(b)}`, sq = a.br || b.br; return { t: eqn(sq ? `${fn}[${t}]` : `${fn}(${t})`), f: (e) => VALUE[fn](a.f(e) + s * b.f(e)) }; };
/* one trig ratio, with k in front of it (k = 1: nothing) */
export const ratioT = (fn, a, k = 1) => { const r = trig(fn, a); return { t: eqn(`${k === 1 ? "" : `${k} `}${r.t}`), f: (e) => k * r.f(e) }; };

/* the right hand side of a formula, for any two angles. s = the sign INSIDE the bracket */
export const betweenSign = (fn, s) => (fn === "sin" ? s : -s);
export const termOne = (fn, a, b) => times(trig(fn, a), trig("cos", b));
export const termTwo = (fn, a, b) => times(trig(other(fn), a), trig("sin", b));
export const expanded = (fn, a, s, b) => both(termOne(fn, a, b), betweenSign(fn, s), termTwo(fn, a, b));
/* the whole formula as one clear line, A pink and B green. It may break before the = and before the second sign */
export const formula = (fn, s) => `${inOne(fn, LA, s, LB).t} ${eqn(`= ${termOne(fn, LA, LB).t}`)} ${eqn(`${sg(betweenSign(fn, s))} ${termTwo(fn, LA, LB).t}`)}`;

/* ---------- the same value? ----------
   Tried at fixed, crooked numbers of degrees, another one for every letter: a seed must always give the same question. */
const LETTERS = ["x", "y", "p", "q", "θ", "A", "B"];
const ENVS = Array.from({ length: 6 }, (_, k) => Object.fromEntries(LETTERS.map((v, i) => [v, 3.37 + ((k + 1) * 53.713 + (i + 1) * 97.129 + k * i * 11.91) % 171])));
export const sameTrig = (x, y) => ENVS.every((e) => Math.abs(x.f(e) - y.f(e)) < 1e-9);
/* a tap step on pieces of maths. A wrong option with the same value as the right one is thrown out, however different it looks.
   Give more than 3 wrong ones if one of them can fall away: the first 3 that are really wrong are used */
export const trigPart = (ask, right, wrongs, hints) => tapPart(ask, right.t, wrongs.filter((w) => !sameTrig(w, right)).map((w) => w.t), hints);

/* ============================================================
   NUMBERS
   ============================================================ */
/* the special angles belong to ct2 and ct3: never a single angle and never an answer here */
export const SPECIAL = [15, 30, 45, 60, 75, 90];
export const plainDeg = (n) => Number.isInteger(n) && n >= 5 && n <= 89 && !SPECIAL.includes(n);
/* NEVER DEAL THESE: the questions of her booklet, her 2027 pages and the exam papers, whatever the letter or the sign is.
   Two numbers = the two angles, in any order. The last entries of a list are the examples on our own "I'm lost" cards. */
export const NEVER = {
  expandDeg: [20, 30, 40],                                    // sin(x + 20°), sin(x + 30°) · card: 40
  expandMult: [[1, 2], [2, 1]],                               // cos(x − 2y), cos(2A − B)
  foldMult: [[2, 1], [3, 1], [4, 1], [7, 5], [65, 63], [8, 5]],            // card: 8 and 5
  foldDeg: [[50, 10], [31, 22], [75, 22], [73, 31], [85, 25], [80, 20], [20, 40], [160, 40], [73, 43], [79, 311], [101, 49], [320, 20], [140, 200], [66, 24]],   // card: 66 and 24
};
export const isNever = (list, a, b) => NEVER[list].some((n) => (Array.isArray(n) ? (n[0] === a && n[1] === b) || (n[0] === b && n[1] === a) : n === a));
/* two angles in degrees, a > b, for sin or cos of (a + b) or (a − b). ok = one more rule of the round itself */
export function dealAngles(s, ok = () => true) {
  for (;;) {
    const a = randInt(8, 89), b = randInt(5, 80), end = a + s * b;
    if (a <= b || !plainDeg(a) || !plainDeg(b) || !plainDeg(end) || end < 6 || end === b || a - b < 3) continue;
    if (isNever("foldDeg", a, b) || !ok(a, b)) continue;
    return { a, b, s, end };
  }
}

/* ============================================================
   HINTS that come back in every compound angle round
   ============================================================ */
export const ALTERNATE = eqn("sin · cos, then cos · sin"), SEPARATE = eqn("cos · cos, then sin · sin");
/* "A = 5x" and "B = 2x", each on its own line */
export const isAB = (a, b) => [eqn(`${LA.t} = ${pinkA(a).t}`), eqn(`${LB.t} = ${greenB(b).t}`)];
/* where A and B stand in the first term of the formula */
export const whereAB = (fn) => (fn === "sin" ? "In the first term of the formula, A stands after sin and B stands after cos." : "In the first term of the formula, A stands after the first cos and B stands after the second cos.");
/* A goes in first, and it stays in. B is left for the learner */
export const putA = (fn, a, s, b, more = "") => hintLines(`Write ${a.t} in the place of ${LA.t}:`, inOne(fn, pinkA(a), s, LB).t, `Now write ${b.t} in the place of ${LB.t}.${more}`);
/* the two signs of the formula, in words. has = what we look at: "The question", "Your line from Step 1" */
export const signWhy = (fn, between, has = "The question") => `${has} has a ${sg(between)} between the two terms. ${fn === "sin" ? "In a sin formula the signs are the same. So the sign inside the bracket is the same as the sign between the two terms." : "In a cos formula the signs are opposite. So the sign inside the bracket is not the same as the sign between the two terms."}`;
