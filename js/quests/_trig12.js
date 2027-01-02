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
import { randInt, pick } from "../ui.js";
import { isSeeded } from "../rng.js";
import { tapPart, calcPart, hintLines, frac, wideFrac, plainMath, MINUS } from "./_seq12.js";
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
/* ct2, after reducing. First row: her 3b with its small angles, and her own pairs again with both ratios swapped (sin 10° for cos 80°, and so on). Second row: the examples on our ct2 cards.
   A list of its own: verify-trig12.html checks the lists above word for word */
export const NEVER_VALUE = [[79, 49], [70, 10], [47, 17], [70, 50], [41, 11], [65, 5],
  [58, 13], [52, 22], [37, 23], [83, 52], [68, 52]];
/* ct3: the pair on our own card trigFoldSplit */
export const NEVER_SPLIT = [[47, 28]];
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

/* ============================================================
   MOVED HERE FROM ct1 WITH ROUND ct2 (1 Jan 2027, word for word): what both rounds deal and say
   ============================================================ */
/* the slip "cos 70° + cos 12°" */
export const apart = (fn, a, s, b) => both(trig(fn, a), s, trig(fn, b));
/* a sin formula with its factors in a changed order. form 1: cos B · sin A first   2: sin B · cos A in the second term   3: both */
export const showSinMixed = ({ a, b, s, form }) => both(form === 2 ? termOne("sin", a, b) : times(trig("cos", b), trig("sin", a)), s, form === 1 ? termTwo("sin", a, b) : times(trig("sin", b), trig("cos", a)));
/* what stands in the wrong order in the question (Janko, 1 Jan 2027: say it, and say what to do) */
export const SWAPPED = {
  1: "In our given expression, the second term is already in this order. But in the first term we see that cos and sin are swapped around. Swap cos and sin around in the first term (while keeping each angle with its own trig function).",
  2: "In our given expression, we see that cos and sin are swapped around in the second term. Swap cos and sin around in the second term (while keeping each angle with its own trig function).",
  3: "In our given expression, we see that cos and sin are swapped around in both terms. Swap cos and sin around in both terms (while keeping each angle with its own trig function).",
};
export const factorsSwap = (a, b) => hintLines(`${eqn(trig("sin", a).t)} and ${eqn(trig("cos", b).t)} are two numbers that multiply. Two numbers that multiply may change places, just like:`, eqn("2 · 3 = 3 · 2"), "So sin and cos may change places inside a term, each with its own angle. The sign in front of the term does not change.");

/* ---------- the angles are brackets: g = { fn, m, n, v, ua, ub, a, b, s }. ua, ub = the signs of the letter ---------- */
/* the last wrong one is a spare: for 45° the other ratio has the same value, and then trigPart throws it out (ct2) */
export const bigBracketPart = (ask, { fn, a, b, s }, hints) => trigPart(ask, inOne(fn, a, s, b), [inOne(fn, a, -s, b), inOne(other(fn), a, s, b), fn === "sin" && s < 0 ? inOne(fn, b, s, a) : apart(fn, a, s, b), inOne(other(fn), a, -s, b)], hints);
/* take away the two inner brackets */
export const openPart = ({ fn, m, n, v, ua, ub, a, s }) => {
  // u1, t, u2 = the signs of the first letter, of the second number and of the second letter
  const open = (u1, t, u2) => ({ t: eqn(`${fn}(${m}° ${sg(u1)} ${v} ${sg(t)} ${n}° ${sg(u2)} ${v})`), f: (e) => trig(fn, { f: () => m + t * n + (u1 + u2) * e[v] }).f(e) });
  return trigPart("Now take away the two inner brackets. Which line is right?", open(ua, s, s * ub), s < 0 ? [open(1, -1, 1), open(-1, -1, -1), open(1, 1, 1)] : [open(ua, 1, -ub), open(ua, -1, ub), open(ua, -1, -ub)], [
      s < 0 ? hintLines("There is a − in front of the second inner bracket. So every sign inside that bracket changes. For example:", eqn("−(2° + y) = −2° − y"))
        : hintLines("There is a + in front of the second inner bracket. So the signs inside that bracket stay the same. For example:", eqn("+(2° − y) = +2° − y")),
      `There is no sign in front of the first inner bracket. So ${eqn(a.t)} stays the same.`]);
};

/* ============================================================
   SPECIAL ANGLES AND REDUCTIONS (round ct2, 1 Jan 2027)
   ------------------------------------------------------------
   Her way: special angles out of the OATS table ("Oats Are Healthy": O, A, H), never the grid of nine values.
   Values stay as they come out of the table: 1/√2, never √2/2. Reductions: quadrant first, then the sign, then
   how far the angle is from 180° or 360°.
   ============================================================ */
/* her blue highlight on a sign: in hints and on cards only */
export const hi = (s) => `<span style="background:rgba(58,160,255,.38);border-radius:4px;padding:0 .3em;color:#fff">${s}</span>`;

export const OATS = { 30: { O: "1", A: "√3", H: "2" }, 45: { O: "1", A: "1", H: "√2" }, 60: { O: "√3", A: "1", H: "2" } };
export const OATS_TABLE = `<table class="q-table" style="margin:6px 0 8px"><tr><th></th>${[30, 45, 60].map((d) => `<th>${d}°</th>`).join("")}</tr>${["O", "A", "H"].map((k) => `<tr>${[k, ...[30, 45, 60].map((d) => OATS[d][k])].map((c) => `<td style="color:var(--ink);font-weight:500">${c}</td>`).join("")}</tr>`).join("")}</table>`;
const numOf = (t) => (t[0] === "√" ? Math.sqrt(+t.slice(1)) : +t);
/* a fraction as it stands, k = −1 puts a − in front. Over 1 it is the number itself */
export const exact = (top, bottom, k = 1) => ({ t: eqn(`${k < 0 ? MINUS : ""}${bottom === "1" ? top : frac(top, bottom)}`), f: () => k * numOf(top) / numOf(bottom) });
/* the side that stands on top: sin = O/H, cos = A/H */
export const SIDE = { sin: "O", cos: "A" };
export const specialT = (fn, d, k = 1) => exact(OATS[d][SIDE[fn]], OATS[d].H, k);
/* the believable wrong ones: O and A changed places, the wrong sign, the wrong column, upside down, or O over A */
const valueWrongs = (fn, d, k) => {
  const swap = (j) => specialT(fn === "sin" ? "cos" : "sin", d, j), sign = specialT(fn, d, -k);
  if (d === 45) return k < 0 ? [sign, exact("1", "2", -1), exact("√3", "2", -1)] : [exact("1", "2"), exact("√3", "2"), exact("√2", "1")];
  return k < 0 ? [sign, swap(-1), swap(1)] : [swap(1), exact("1", "√2"), specialT(fn, d).f() < .6 ? exact("1", "√3") : exact("2", "√3")];
};
const SIDES = { sin: "sin is the opposite side over the hypotenuse (SOH):", cos: "cos is the adjacent side over the hypotenuse (CAH):" };
/* the hints that read a value out of the table */
export const valueHints = (fn, d) => [
  hintLines(`${d}° is a special angle. So we can get the exact value of ${eqn(`${fn} ${d}°`)} from a small table, without a calculator. ${SIDES[fn]}`, eqn(`${fn} ${d}° = ${frac(SIDE[fn], "H")}`)),
  `This is the table of the special angles. Remember its rows with "Oats Are Healthy": ${eqn("O, A, H")}. O is the opposite side, A is the adjacent side and H is the hypotenuse of a triangle. (This A is a side. It is not the angle ${LA.t} of the formula.)${OATS_TABLE}`,
  `Go to the column of ${d}°. Read the number next to ${SIDE[fn]}, and the number next to H. Write the ${SIDE[fn]} number on top and the H number at the bottom.`];
/* the tap step for a value. k = the sign in front of the ratio, before = hints that come first, after = hints that come last */
export const valuePart = (ask, fn, d, { k = 1, before = [], after = [], wrongs } = {}) => ({ layout: "grid2", ...trigPart(ask, specialT(fn, d, k), wrongs || valueWrongs(fn, d, k), [...before, ...valueHints(fn, d), ...after]) });
export const valueWhy = (fn, d) => `${eqn(`${fn} ${d}°`)} is ${SIDE[fn]} over H, and in the column of ${d}° the table gives ${SIDE[fn]} = ${OATS[d][SIDE[fn]]} and H = ${OATS[d].H}`;

/* ---------- the angle on the keypad, when another step comes after it ---------- */
export const anglePart2 = (fn, a, s, b, end, before = []) => ({ ...calcPart(`So the expression is equal to ${fn} of how many degrees?`, "angle", end, [
  ...before,
  hintLines(before.length ? "Work out what is left inside the bracket:" : `Work out the ${s > 0 ? "sum" : "difference"} inside the bracket:`, eqn(`${a.t} ${sg(s)} ${b.t}`)),
  `Only the angle changes. ${fn} stays in front of it. In the next step we use this angle to get the exact value.`], { allowNeg: false }), took: `angle = ${end}°` });

/* ---------- reductions: an angle from 91° to 359° ---------- */
export const quadOf = (n) => Math.ceil(n / 90);
const ONLY = { 2: "sin", 3: "tan", 4: "cos" };
/* { q, end: the angle smaller than 90°, k: the sign, sum: "180° − 160°", t: "−sin 20°", f } */
export function reduced(fn, n) {
  const q = quadOf(n), from = q === 4 ? 360 : 180, end = Math.abs(from - n), k = ONLY[q] === fn ? 1 : -1;
  return { fn, n, q, from, end, k, sum: eqn(q === 3 ? `${n}° − 180°` : `${from}° − ${n}°`), t: eqn(`${k < 0 ? MINUS : ""}${fn} ${end}°`), f: () => k * VALUE[fn](end) };
}
export const quadLies = (n) => `${n}° lies between ${90 * (quadOf(n) - 1)}° and ${90 * quadOf(n)}°. So it is in quadrant ${quadOf(n)}.`;
/* which ratio is positive there, and why we want to know it */
export const QUAD_SIGN = { 2: "In quadrant 2, only sin is positive. cos and tan are negative there.", 3: "In quadrant 3, only tan is positive. sin and cos are negative there.", 4: "In quadrant 4, only cos is positive. sin and tan are negative there." };
export const SIGN_WHY = "That gives us the sign in front of our answer. If our ratio is positive, we write no sign. If our ratio is negative, we write a − in front of it.";
export const quadSign = (n) => `${QUAD_SIGN[quadOf(n)]} ${SIGN_WHY}`;
export const howFar = (r, ...more) => hintLines(`Now work out how far ${r.n}° is from ${r.from}°. That gives us the angle that is smaller than 90°:`, r.sum, ...more);
export const staySame = (...fns) => `When we work from 180° or from 360°, the name of the trig ratio stays the same. So ${fns.map((f) => `${f} stays ${f}`).join(", and ")}.`;
/* why we do it. nums = every angle in the expression: only different numbers count */
const COUNT = { 2: "two", 3: "three", 4: "four" };
export const mismatch = (nums) => { const d = [...new Set(nums)]; return `We want to use a compound angle formula to write the two terms as one trig ratio. That formula needs the same two angles in both terms. At the moment the expression has ${COUNT[d.length]} different angles: ${d.slice(0, -1).map((n) => `${n}°`).join(", ")} and ${d[d.length - 1]}°.`; };

/* ---------- the deal: two small angles that give a special angle ----------
   a > b always. The other one of a + b and a − b is never special too */
export const isNeverPair = (a, b) => isNever("foldDeg", a, b) || NEVER_VALUE.some((p) => p.includes(a) && p.includes(b) && a !== b);
const ENDS = [0, ...SPECIAL, 105, 120, 135, 150, 165, 180];
const PAIRS = {};
export const pairsFor = (end, s) => PAIRS[`${end},${s}`] || (PAIRS[`${end},${s}`] = Array.from({ length: 85 }, (_, i) => i + 5).map((b) => [end - s * b, b])
  .filter(([a, b]) => a > b + 1 && plainDeg(a) && plainDeg(b) && !ENDS.includes(a - s * b) && !isNeverPair(a, b)));
/* Two problems of one round never share a pair: `taken` holds what every problem dealt last (never under a seed: the same seed must give the same question).
   ok(a, b) = one more rule of the round itself */
const taken = {};
export function dealSpecial(id, ends = [30, 45, 60], signs = [1, -1], ok = () => true) {
  const s = pick(signs), end = pick(ends), free = pairsFor(end, s).filter((p) => ok(...p)).filter((p) => isSeeded() || !Object.entries(taken).some(([k, v]) => k !== id && v === p.join()));
  const [a, b] = pick(free); taken[id] = [a, b].join();
  return { m: a, n: b, a: deg(a), b: deg(b), s, end };
}

/* ============================================================
   MOVED HERE FROM ct2 WITH ROUND ct3 (1 Jan 2027, word for word): what both rounds say
   ============================================================ */
export const sumWord = (s) => (s > 0 ? "sum" : "difference");
export const small = ({ fn, a, b, s }) => expanded(fn, a, s, b);
export const r1 = (fn, n) => eqn(`${fn} ${n}°`);
/* is it a sin formula or a cos formula, and what that means for us */
export const KIND = { sin: "sin and cos alternate", cos: "cos stands with cos, and sin stands with sin" };
export const kindHint = (fn, where = "In the given expression") => hintLines(`We use a compound angle formula to write these two terms as one trig ratio. ${where}, ${KIND[fn]}:`, fn === "sin" ? ALTERNATE : SEPARATE, `So this is a ${fn} formula, and our one trig ratio is a ${fn}.`);
export const signHint = (fn, s, has) => hintLines(`${signWhy(fn, betweenSign(fn, s), has)} This is the formula:`, formula(fn, s));
export const abHint = (fn, a, b, where = "So in our question:") => hintLines(`${whereAB(fn)} ${where}`, ...isAB(a, b));
export const SIGNS = { sin: "in a sin formula the signs are the same", cos: "in a cos formula the signs are opposite" };
/* what the first ratio is equal to: the sign slip, the other ratio, and the slip with the wrong border (270° or 90°) */
export const equalPart = (ask, r, hints) => ({ layout: "grid2", ...trigPart(ask, r, [ratioK(r.fn, r.end, -r.k), ratioK(other(r.fn), r.end, r.k), ratioK(r.fn, 90 - r.end, r.k), ratioK(other(r.fn), r.end, -r.k)], hints) });
export function ratioK(fn, n, k) { const x = ratioT(fn, deg(n)); return { t: eqn(`${k < 0 ? "−" : ""}${fn} ${n}°`), f: (e) => k * x.f(e) }; }
export const quadWhy = (r) => `${r.n}° is in quadrant ${r.q}, where ${r.fn} is ${r.k > 0 ? "positive" : "negative"}, and ${r.sum} = ${r.end}°`;

/* ============================================================
   MOVED HERE FROM ct2 WITH ROUND ct4 (1 Jan 2027, word for word): the one trig ratio has an angle bigger than 90°
   ============================================================ */
export const reduceBigPart = (fn, end) => { const r = reduced(fn, end), { k } = r, o = other(fn), others = [30, 45, 60].filter((d) => d !== r.end); return { layout: "grid2", ...trigPart(`${end}° is bigger than 90°. What is ${r1(fn, end)} equal to, written with an angle that is smaller than 90°?`, r, [ratioK(fn, r.end, -k), ratioK(o, r.end, k), ratioK(o, r.end, -k), ...others.map((d) => ratioK(fn, d, k))], [
  `We know the exact values for 30°, 45° and 60° without a calculator. We call them special angles. ${end}° is not one of them. So we first write ${r1(fn, end)} with an angle that is smaller than 90°.`,
  quadLies(end), quadSign(end), howFar(r, staySame(fn))]) }; };
/* the value after it. step = the number of the step where the sign came in front */
export const bigValuePart = (fn, r, step) => { const { k } = r, o = other(fn); return valuePart("So what is the exact value of the expression?", fn, r.end, { k, wrongs: k > 0 ? [specialT(fn, r.end, -1), specialT(o, r.end), specialT(o, r.end, -1), specialT(fn, 60), specialT(fn, 30)] : undefined,
  after: k < 0 ? [`In Step ${step} there is a − in front of ${r1(fn, r.end)}. So we also write a − in front of the fraction.`] : [] }); };

/* ============================================================
   DOUBLE ANGLES (round ct4, 1 Jan 2027)
   ------------------------------------------------------------
   Her page (booklet p.24): sin 2A = 2 sin A · cos A, and cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A.
   The 2A is green and every A on the right is blue: in hints and on cards only, never in a question or an option.
   The four right hand sides have a name here: sin2, both (cos² and sin²), cos (only cos), sin (only sin).
   ============================================================ */
export const BLUE = "#7cc4ff";
export const blueT = paint(BLUE);
/* tight: she writes cos²A, but cos² 3A */
export const DA = { t: blueT("A"), f: (e) => e.A, tight: true }, PLAIN_A = { t: "A", f: (e) => e.A, tight: true }, D2A = { t: greenT("2A"), f: (e) => 2 * e.A };
const num = (k, f = () => k) => ({ t: String(k), f });
export const sqr = (fn, a) => ({ t: `${fn}²${a.tight ? "" : " "}${a.t}`, f: (e) => VALUE[fn](a.f(e)) ** 2 });
/* k in front of a piece: "2 sin x", but "2cos² x" */
export const front = (k, x) => ({ t: `${k}${/^(sin|cos)²/.test(x.t) ? "" : " "}${x.t}`, f: (e) => k * x.f(e) });
/* "x − y" on one line that never breaks */
export const two = (x, s, y) => ({ t: eqn(`${x.t} ${sg(s)} ${y.t}`), f: (e) => x.f(e) + s * y.f(e) });
export const sinCos = (k, a, swap) => { const x = swap ? times(trig("cos", a), trig("sin", a)) : times(trig("sin", a), trig("cos", a)); return { ...(k === 1 ? x : front(k, x)), t: eqn(k === 1 ? x.t : `${k} ${x.t}`) }; };
export const ONE = num(1);
export const DOUBLE = { sin2: (a) => sinCos(2, a), both: (a) => two(sqr("cos", a), -1, sqr("sin", a)), cos: (a) => two(front(2, sqr("cos", a)), -1, ONE), sin: (a) => two(ONE, -1, front(2, sqr("sin", a))) };
export const LEFT = { sin2: "sin", both: "cos", cos: "cos", sin: "cos" };
/* the whole formula: coloured for a hint or a card, plain for an option */
export const doubleF = (kind) => eqn(`${LEFT[kind]} ${D2A.t} = ${DOUBLE[kind](DA).t}`);
export const doublePlain = (kind) => eqn(`${LEFT[kind]} 2A = ${DOUBLE[kind](PLAIN_A).t}`);
/* NEVER DEAL THESE: GR12-CT4-DIGEST.md, her pages and the exam papers, as the learner would read them. The examples on our own cards are all in this list.
   verify-trig12.html has the same list, typed again */
export const NEVER_DOUBLE = ["sin 2θ", "cos 2θ", "sin 4A", "sin 50°", "cos 6A", "cos 80°", "sin 40°", "cos 2y", "sin 6x", "sin x", "cos x", "cos 8x",
  "cos 36°", "cos 38°", "cos 40°", "cos 46°", "cos 50°", "cos 88°", "sin 36°", "sin 70°", "sin 80°", "sin 34°", "sin 42°",
  "cos² θ − sin² θ", "2 sin 3θ · cos 3θ", "2 sin 3x · cos 3x", "4 sin x · cos x", "6 sin θ · cos θ", "6 sin x · cos x", "1 − 2sin² 2A", "cos² 4x − sin² 4x", "sin x · cos x",
  "2 sin 25° · cos 25°", "2 sin 27° · cos 27°", "2 sin 32° · cos 32°", "2cos² 20° − 1", "cos² 20° − sin² 20°", "1 − 2sin² 39°", "1 − 2sin² 318°",
  "1 − 2sin² 30°", "2 sin 15° · cos 15°", "cos² 15° − sin² 15°", "2cos² 15° − 1", "1 − 2cos² 15°", "sin 15° · cos 15°", "1 − 2sin² 75°",
  "2 sin 22,5° · cos 22,5°", "cos² 22,5° − sin² 22,5°", "1 − 2sin² 112,5°", "2cos² 157,5° − 1"];
export const isNeverDouble = (x) => NEVER_DOUBLE.includes(plainMath(x.t));

/* ============================================================
   MOVED HERE FROM ct4 WITH ROUND ct5 (2 Jan 2027): an angle of a double angle round
   ============================================================ */
const comma = (n) => String(n).replace(".", ",");
/* a number of degrees (v empty) or a multiple of a letter. times2(a) = the double angle. A letter on its own is tight: cos²x, but cos² 3x */
export const angle = (n, v = "") => ({ ...(v ? mult(n, v) : { t: `${comma(n)}°`, f: () => n }), n, v, ...(v && n === 1 ? { tight: true } : {}) });
export const times2 = (a) => angle(2 * a.n, a.v);

/* ============================================================
   FRACTIONS WITH DOUBLE ANGLES (round ct5, 2 Jan 2027)
   ------------------------------------------------------------
   Her way (GR12-CT5-DIGEST.md, her eg.3 to eg.5): a number out on top, the reduction at the bottom, one trig ratio, cancel. The number comes out
   so that the bracket is exactly a formula. A − of a reduction stands in front, at the bottom.
   ============================================================ */
/* a fraction line that never breaks, its bar as wide as the widest of the two */
export const overT = (x, y) => ({ t: eqn(wideFrac(x.t, y.t)), f: (e) => x.f(e) / y.f(e) });
/* any number in front, also a minus one: −5 cos 2θ, and for a product −2 sin 2θ · cos 2θ. k = 1 and −1 show no number */
export const signed = (k, x) => ({ t: eqn(`${k < 0 ? MINUS : ""}${Math.abs(k) === 1 ? x.t : front(Math.abs(k), x).t}`), f: (e) => k * x.f(e) });
/* 3(2cos²θ − 1) */
export const bracketT = (k, x) => ({ t: eqn(`${k < 0 ? MINUS : ""}${Math.abs(k)}(${x.t})`), f: (e) => k * x.f(e) });
export const plainN = (k) => ({ t: eqn(`${k < 0 ? MINUS : ""}${Math.abs(k)}`), f: () => k });
/* sin(180° + 4θ): from = 90, 180 or 360, s = the sign inside the bracket, a = the whole multiple, which we treat as an angle smaller than 90°.
   q = the quadrant, k = the sign, to = the ratio that comes out, out = the reduced piece */
export function withLetter(fn, from, s, a) {
  const q = { "90,-1": 1, "90,1": 2, "180,-1": 2, "180,1": 3, "360,-1": 4 }[`${from},${s}`], k = q === 1 || ONLY[q] === fn ? 1 : -1, to = from === 90 ? other(fn) : fn;
  return { fn, from, s, a, q, k, to, sum: eqn(`${from}° ${sg(s)} ${a.t}`), t: eqn(`${fn}(${from}° ${sg(s)} ${a.t})`), f: (e) => VALUE[fn](from + s * a.f(e)), out: signed(k, trig(to, a)) };
}
const ALL_POS = "In quadrant 1, all the trig ratios are positive.";
/* the three hints after the reason: the quadrant, its sign, the name */
export const letterHints = ({ fn, from, s, a, q, to, sum }) => [
  hintLines(`We treat ${a.t} as if it is an angle that is smaller than 90°. Then this angle lies between ${90 * (q - 1)}° and ${90 * q}°:`, sum, `So it is in quadrant ${q}.`),
  `${q === 1 ? ALL_POS : QUAD_SIGN[q]} ${SIGN_WHY} At the bottom of our fraction, our ratio is ${fn}.`,
  from === 90 ? `When we work from 90°, the name of the trig ratio changes. sin becomes cos, and cos becomes sin. So here ${fn} becomes ${to}. The angle after it is ${a.t}, without the 90°.`
    : `${staySame(fn)} The angle after it is ${a.t}, without the ${from}°.`];
export const letterWhy = ({ fn, from, s, a, q, k, to }) => `${eqn(`${from}° ${sg(s)} ${a.t}`)} is in quadrant ${q}, where ${fn} is ${k > 0 ? "positive" : "negative"}, and from ${from}° ${from === 90 ? `${fn} becomes ${to}` : `${fn} stays ${fn}`}`;
/* NEVER DEAL THESE: GR12-CT5-DIGEST.md section 5, every row with the shape of a question of ct5, and the examples on our own cards. The letter does not matter: every letter reads x here.
   verify-trig12.html has the same list, typed again */
export const NEVER_FRACTION = ["(3 − 6cos²x)÷(sin(180° + 4x))", "(6 sin x · cos x)÷(cos(90° + 2x))", "(4 sin x · cos x)÷(sin(180° + 2x))", "(4cos²x − 2)÷(sin(180° − 4x))", "(6 sin x · cos x)÷(cos(90° − 2x))",
  "(sin 36°)÷(sin 12°) − (cos 36°)÷(cos 12°)", "(sin 60°)÷(sin 20°) − (cos 60°)÷(cos 20°)", "(sin 90°)÷(sin 30°) − (cos 90°)÷(cos 30°)", "(sin 3x)÷(sin x) − (cos 3x)÷(cos x)", "(sin 2x)÷(sin x) − (cos 2x)÷(cos x)",
  "(3 − 6sin²x)÷(cos(180° + 2x))", "(sin 3x)÷(sin x) + (cos 3x)÷(cos x)"];
export const isNeverFraction = (x) => NEVER_FRACTION.includes(plainMath(x.t).replace(/[θA]/g, "x"));
