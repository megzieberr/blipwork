/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv11: IEB mix
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the last round of the chapter. Built 1 Jan 2027 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  pairsInside  f as ordered pairs: f[f⁻¹(w)] from the inside out, and f⁻¹[f(v)]
     2  pairsK       two pairs with the same x-value, one with k: the range of f⁻¹, and when f is not a function
     3  lineK        f(x) = mx + k and f⁻¹(a) = b: find k
     4  hypThree     g(x) = n/x + q: g(p) = a, g(rb) = s and g⁻¹(c) = t
     5  expBoth      f(x) = bˣ + q: solve f⁻¹(x) = n, and then find f⁻¹(N)
     6  logTwo       h(x) = log_k(x + m), h(A) = 0 and h⁻¹(−1) = B (or h⁻¹(2) = B)
     7  relationXY   x = ±(y − r₁)(y − r₂)(y − r₃) with its cuts A, B and C on the y-axis

   The one idea (her words, 2027 lesson 7): "f⁻¹(a) = b means f(b) = a". So we never need the equation of f⁻¹.
   The trap in every problem: f⁻¹(a) = b read as f(a) = b, or the ⁻¹ read as an exponent. Every dealer throws out numbers for
   which a slip gives the right answer.
   The questions are fresh ones of the kinds in IEB Paper 1 (Nov 2024 to Nov 2026) and in her Ekstra: their own numbers are never dealt.
   No log laws and no calculator. In logTwo with the exponent −1, k also stands at the bottom of the fraction in the question, so
   the leak guard would throw a typed k out: that step is a tap step.
   Left out on purpose: g′(a) and the turning point of the relation (calculus), and "is f a function" and the domain of f⁻¹ (inv1).
   ============================================================ */
import { pick, randInt, shuffled } from "../ui.js";
import { isSeeded } from "../rng.js";
import { C } from "../patternlib.js";
import { calcQ } from "./_patterns.js";
import { guarded, inSteps, hintLines, withHints, flatHints, tapPart, calcPart, frac, wideFrac, pow, logOf, ratio, tailNum, P, MINUS, LOG_RULE, BAP_RULE } from "./_seq12.js";
import { bold, eqn, INV, INV_SIGN, SWAP_LINE, PAIR_ORDER, FN_RULE, pairT, setT, valuesT, sorted, listT, repeatPart, longTap, wholeQuestion, signed, takeQHint, hypFrac, freshDeal } from "./_inv12.js";
import { renderRelation, verifySideCubic } from "../engine/relation-graph.js";

/* concept ids (js/concepts/inv12.js) */
const CON_BACK = "invGoBack";
const CON_PAIRS = "invPairs";
const CON_REL = "invRelationX";

const line = (s, r) => ({ s, r });
const grid = (part) => ({ layout: "grid2", ...part });
const near = (a, b) => Math.abs(a - b) < 1e-9;
/* wrongs = [label, is it also true for these numbers?]. A true one is thrown out */
const truePart = (ask, right, wrongs, hints) => tapPart(ask, right, wrongs.filter(([, also]) => !also).map(([label]) => label), hints);
const signOf = (fn) => (fn === "f" ? INV_SIGN : `${fn}⁻¹ is the inverse of ${fn}. The ⁻¹ is not an exponent here. It is only the sign for "inverse".`);
const typeable = (v) => near(v * 100, Math.round(v * 100));
/* the last step is a keypad step or a tap step: the one-answer version follows it */
const longAny = (concept, prompt, parts, o) => { const last = parts[parts.length - 1];
  return last.kind === "calc" ? withHints(calcQ(concept, prompt, last.expected, { dp: last.dp, allowNeg: last.allowNeg, ...o }), flatHints(parts)) : longTap(concept, prompt, parts, { layout: "grid2", ...o }); };

/* ---------- what does fn⁻¹(a) = b say about fn? ----------
   a and b = { t: the text, v: the value, neg: the text of −value, one: the text of 1 over the value }
   show = the pair picture: "xy" where the question itself uses a, b and c, "ab" where it uses x as an unknown number */
const numb = (v) => ({ t: C(v), v, neg: C(-v), one: frac(v < 0 ? C(-1) : "1", C(Math.abs(v))) });
const saysPart = (fn, F, a, b, show = "both") => {
  const say = (x, y) => eqn(`${fn}(${x}) = ${y}`), is = (x, y) => Number.isFinite(F(x)) && near(F(x), y), inv = `${fn}⁻¹`;
  // 1 over −1 is −1 again: then the other number is turned upside down
  const over = a.v === -1 ? [say(b.one, a.t), is(1 / b.v, a.v)] : [say(b.t, a.one), is(b.v, 1 / a.v)];
  return grid(truePart(`What does ${eqn(`${inv}(${a.t}) = ${b.t}`)} say about the function ${fn}?`, say(b.t, a.t), [[say(a.t, b.t), is(a.v, b.v)], over, [say(b.neg, a.neg), is(-b.v, -a.v)]], [
    signOf(fn),
    hintLines(`${eqn(`${inv}(${a.t}) = ${b.t}`)} tells us that ${inv} takes ${a.t} to ${b.t}. So this pair lies on ${inv}:`, eqn(`(${a.t} ; ${b.t})`)),
    hintLines(`${inv} swaps the x-value and the y-value of every pair of ${fn}${show === "ab" ? "." : ":"}`, ...(show === "ab" ? [] : [SWAP_LINE]), ...(show === "xy" ? [] : [`So if ${eqn("(b ; a)")} lies on ${fn}, then ${eqn("(a ; b)")} lies on ${inv}.`])),
    `So ${fn} takes ${b.t} back to ${a.t}. Write that with the letter ${fn}. The number that goes in stands in the bracket, and the number that comes out stands behind the =.`]));
};
const backWhy = (fn) => `${fn}⁻¹ swaps the x-value and the y-value. So we go back to ${fn}`;

/* ---------- 1. f[f⁻¹(w)] from ordered pairs ----------
   (u ; w) and (w ; z) are two of the pairs: so f(w) is a real, wrong number. */
const EXAM = ["-1,2", "2,-1", "4,7", "-3,1", "5,6"];      // Nov 2025: never two of these together
const POOL = Array.from({ length: 16 }, (_, i) => i - 6);
function dealInside() {
  for (;;) {
    const w = randInt(3, 9), [u, go, v, e] = shuffled(POOL.filter((n) => n !== w)), [z, out, s, d] = shuffled(POOL.filter((n) => n !== w));
    const pairs = shuffled([[u, w], [w, z], [go, out], [v, s], [e, d]]), keys = pairs.map(String);
    if (pairs.some(([a, b]) => a === b || keys.includes(`${b},${a}`)) || keys.filter((k) => EXAM.includes(k)).length > 1) continue;
    if ([0, 1].includes(v) || [0, 1].includes(s) || out === u || s === -v) continue;
    return { pairs, w, u, z, go, out, v, s };
  }
}
const inF = (x) => eqn(`f(${x})`), ffi = (w) => eqn(`f[${INV}(${w})]`), fif = (v) => eqn(`${INV}[f(${v})]`);
const insideParts = ({ w, u, go, out, v, s }) => [
  calcPart(`Read the pairs of f. What is ${inF(C(go))}?`, inF(C(go)), out, [
    PAIR_ORDER,
    `${inF(C(go))} is the y-value that f gives if the x-value is ${C(go)}. So find the pair that has ${C(go)} as its first number.`,
    `The second number in that pair is the y-value. That number is ${inF(C(go))}.`]),
  calcPart(`What is ${eqn(`${INV}(${w})`)}?`, eqn(`${INV}(${w})`), u, [
    INV_SIGN,
    hintLines(`${INV} swaps the x-value and the y-value of every pair of f:`, SWAP_LINE),
    `So the ${w} in the bracket of ${INV} is a y-value of f. Find the pair of f that has ${w} as its second number. Do not use the pair that starts with ${w}: that pair gives ${inF(w)}.`,
    `${INV} takes ${w} back to the x-value of that pair. The x-value is the first number.`]),
  { ...calcPart(`Now put the two together. What is ${ffi(w)}?`, ffi(w), w, [
    `The square brackets mean: put the whole answer of ${eqn(`${INV}(${w})`)} into f. So work from the inside out. The inside is ${eqn(`${INV}(${w})`)}. You found it in Step 2.`,
    hintLines(`Write your answer in the place of ${eqn(`${INV}(${w})`)}:`, eqn(`f[${INV}(${w})] = f(${C(u)})`)),
    `Now ${inF(C(u))} is the y-value in the pair that has ${C(u)} as its first number. This is the same pair that you used for ${eqn(`${INV}(${w})`)}. ${INV} went from the y-value to the x-value, and now f goes from that x-value to the y-value.`]), given: true },
  tapPart(`Now f comes first, and then ${INV}. What is ${fif(C(v))}, and why?`, `${C(v)}, because ${INV} undoes what f did`, [
    `${C(s)}, because ${eqn(`(${C(v)} ; ${C(s)})`)} is a pair of f`, `1, because ${INV} is 1 divided by f`, `0, because f and ${INV} cancel each other`], [
    `Work from the inside out again. Now the inside is ${inF(C(v))}. Find the pair of f that has ${C(v)} as its first number, and read its y-value.`,
    hintLines(`Write that y-value in the place of ${inF(C(v))}:`, eqn(`${INV}[f(${C(v)})] = ${INV}(${C(s)})`)),
    `${INV} takes a y-value of f back to the x-value in the same pair. So ${INV} goes back along the way that f came.`]),
];
const setF = (t) => bold(t.replace("{", "f = {"));
const longInside = (g) => { const { pairs, w, u, v, s } = g, last = eqn(`${INV}[f(${C(v)})] = ${C(v)}`); return longTap(CON_BACK, `The function f, as ordered pairs:<br>${setF(setT(pairs))}<br>What is ${bold(ffi(w))}? And what is ${bold(fif(C(v)))}?`, insideParts(g), { answerLabel: `${eqn(`f[${INV}(${w})] = ${w}`)} and ${last}`, solution: [
  line(eqn(`${INV}(${w}) = ${C(u)}`), `the pair ${pairT([u, w])} lies on f. ${INV} goes from the y-value back to the x-value`),
  line(eqn(`f[${INV}(${w})] = f(${C(u)}) = ${w}`), "f goes from that x-value to the y-value of the same pair"),
  line(eqn(`${INV}[f(${C(v)})] = ${INV}(${C(s)}) = ${C(v)}`), `f takes ${C(v)} to ${C(s)}, and ${INV} takes ${C(s)} back to ${C(v)}`),
  line(`${eqn(`f[${INV}(${w})] = ${w}`)} and ${last}`, `f and ${INV} undo each other`),
] }); };

/* ---------- 2. for which k is f not a function? ----------  c = the x-value that repeats, d = a fraction (or a whole number) */
const FRACS = [[1, 2], [1, 2], [1, 2], [3, 4], [1, 4], [2, 3], [1, 3], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 8]];
function dealK() {
  const xs = shuffled(POOL).slice(0, 3), whole = randInt(1, 4) === 1, d = whole ? { v: randInt(2, 9) } : ((f) => ({ v: f[0] / f[1], f }))(pick(FRACS)), ys = shuffled(POOL.filter((n) => n !== d.v)).slice(0, 2), dT = d.f ? frac(d.f[0], d.f[1]) : C(d.v);
  const rest = xs.slice(1).map((x, i) => [x, ys[i]]), [c] = xs; if (rest.some(([x, y]) => x === y) || c === d.v || rest.some(([x, y]) => x === d.v && y === c)) return dealK();
  const two = [[c, dT], [c, "k"]], rows = shuffled([...two, ...rest]);
  return { rows, c, dT, dv: d.v, xs: sorted(xs), ys: [...ys, d.v].sort((a, b) => a - b), yT: (y) => (y === d.v ? dT : C(y)), two: rows.filter((r) => two.includes(r)) };
}
const rowT = ([x, y]) => eqn(`(${C(x)} ; ${typeof y === "number" ? C(y) : y})`);
const rowsT = (rows) => rows.map((r, i) => eqn(`${i ? "" : "{"}(${C(r[0])} ; ${typeof r[1] === "number" ? C(r[1]) : r[1]})${i === rows.length - 1 ? "}" : ","}`)).join(" ");
const kParts = (g) => { const { rows, c, dT, xs, ys, yT, two } = g, X = eqn(`x = ${C(c)}`), k = (w) => eqn(`k ${w} ${dT}`); return [
  { ...tapPart(`What is the range of ${INV}?`, valuesT(xs), [eqn(`{${ys.map(yT).join(" ; ")} ; k}`), eqn(`${C(xs[0])} ≤ y ≤ ${C(xs[2])}`), "We cannot say, because we do not know k"], [
    INV_SIGN,
    hintLines(`The range is all the y-values. So here we want the y-values of ${INV}. ${INV} swaps x and y in every pair of f:`, SWAP_LINE),
    `So the y-values of ${INV} are the x-values of f. The x-value is the first number in every pair of f.`,
    "Write each of these numbers only once, from small to big. The letter k is a y-value of f, so we do not need the value of k here."]), found: `range of ${INV} = ${valuesT(xs)}` },
  grid({ ...repeatPart({ pairs: rows, xRep: c, yRep: null }, 0), hints: [
    PAIR_ORDER,
    "Look only at the first number in every pair. A value repeats if it stands in more than one pair.",
    hintLines("Here are only the x-values, in the same order as the pairs:", listT(rows.map((r) => r[0])))] }),
  tapPart("For which values of k is f not a function, and why?", `${k("≠")}, because then ${X} has two different y-values`, [
    `${k("=")}, because then ${X} has the same y-value two times`, `every value of k, because ${X} stands in two pairs`, "no value of k, because k may be any number"], [
    FN_RULE,
    hintLines(`${X} stands in two pairs. So look at the y-values in these two pairs:`, ...two.map(rowT)),
    hintLines(`First we test what happens if k is equal to ${dT}. Then we write ${dT} in the place of k, and both pairs read:`, rowT([c, dT])),
    `That is one and the same pair, written two times. So ${X} still has only one y-value, and f is still a function. f stops being a function if the two y-values are different.`]),
]; };
const longK = (g) => { const { rows, c, dT, xs } = g; return longTap(CON_PAIRS, `The relation f, as ordered pairs:<br>${setF(rowsT(rows))}<br>What is the range of ${INV}? And for which values of k is f not a function?`, kParts(g), { answerLabel: eqn(`k ≠ ${dT}`), solution: [
  line(`range of ${INV} = ${valuesT(xs)}`, `the y-values of ${INV} are the x-values of f, each one written once`),
  line(eqn(`x = ${C(c)} repeats`), `it has the y-values ${dT} and k`),
  line(eqn(`if k = ${dT}`), "then the two pairs are the same pair, and f is still a function"),
  line(eqn(`k ≠ ${dT}`), `then ${eqn(`x = ${C(c)}`)} has two different y-values, so f is not a function`),
] }); };

/* ---------- 3. f(x) = mx + k and f⁻¹(a) = b ---------- */
function dealLine() {
  for (;;) {
    const m = pick([2, 3, 4, 5, 6, 7, -2, -3, -4, -5, -6]), b = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), k = pick([-12, -11, -10, -9, -8, -7, -6, -5, -4, 4, 5, 6, 7, 8, 9, 10, 11, 12]), a = m * b + k;
    if (Math.abs(a) < 2 || Math.abs(a) > 45 || a === b || a === -b || m * a + k === b || a === k) continue;
    return { m, b, k, a };
  }
}
const lineParts = (g) => { const { m, b, k, a } = g, mb = m * b, put = (x, y, s = "+") => eqn(`${C(m)}·${P(x)} ${s} k = ${C(y)}`); return [
  saysPart("f", (x) => m * x + k, numb(a), numb(b)),
  truePart(`Put that into the equation of f. Which line is right?`, put(b, a), [[put(a, b), near(m * a + k, b)], [put(b, a, MINUS), near(mb - k, a)], [eqn(`${C(m)}·${P(b)} ${a < 0 ? MINUS : "+"} ${C(Math.abs(a))} = k`), near(mb + a, k)]], [
    `You have just found that ${eqn(`f(${C(b)}) = ${C(a)}`)}. So the x-value is ${C(b)}, and the y-value is ${C(a)}.`,
    `${eqn("f(x)")} is another name for the y-value. So write ${C(a)} in the place of ${eqn("f(x)")}.`,
    `Now write ${C(b)} in the place of x. The k stays where it is, because we do not know the value of k yet.`]),
  calcPart("What is k?", "k", k, [
    hintLines("First multiply the two numbers:", eqn(`${C(mb)} + k = ${C(a)}`)),
    hintLines(`We want k alone. Take the ${C(mb)} over to the other side of the =. Its sign changes:`, eqn(`k = ${C(a)} ${mb < 0 ? "+" : MINUS} ${C(Math.abs(mb))}`))]),
]; };
const longLine = (g) => { const { m, b, k, a } = g; return longAny(CON_BACK, `${bold(eqn(`f(x) = ${C(m)}x + k`))} and ${bold(eqn(`${INV}(${C(a)}) = ${C(b)}`))}.<br>Find k without finding the equation of ${INV}.`, lineParts(g), { answerLabel: eqn(`k = ${C(k)}`), solution: [
  line(eqn(`f(${C(b)}) = ${C(a)}`), backWhy("f")),
  line(eqn(`${C(m)}·${P(b)} + k = ${C(a)}`), `write ${C(b)} in the place of x, and ${C(a)} in the place of f(x)`),
  line(eqn(`${C(m * b)} + k = ${C(a)}`), "multiply"),
  line(eqn(`k = ${C(k)}`), `take the ${C(m * b)} over: its sign changes`),
] }); };

/* ---------- 4. g(x) = n/x + q, with three unknowns ----------  a = g(p), g(rb) = s, c = g(t). F = the value of the fraction n/(rb) */
function dealHyp() {
  for (;;) {
    const n = pick([6, 8, 9, 12, 14, 15, 16, 18, 20, 21, 24, 27, 28, 30, 32, 36]), q = pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), p = pick([2, 3, 4, 5, 6, 8, -2, -3, -4]), r = pick([2, 3, 4, 5]), F = pick([2, 3, 4, 5, 6, -2, -3, -4]), t = pick([2, 4, 5, 10]);
    const a = n / p + q, b = n / (r * F), s = F + q, c = n / t + q, all = [a, b, c];
    if (n % t === 0 || !typeable(c) || n % p || !near(b * 2, Math.round(b * 2)) || Math.abs(b) < 1.5 || Math.abs(s) < 2 || p === t || p === r * b) continue;
    if (all.some((v, i) => near(v, 0) || all.some((w, j) => j < i && near(v, w))) || t === q || near(n / (t - q), c) || near(a, s) || Math.abs(c) === 1 || (c < 0 && c > -1)) continue;
    return { n, q, p, r, F, t, a, b, s, c };
  }
}
const overT = (top, bottom) => wideFrac(C(top), typeof bottom === "number" ? C(bottom) : bottom);
const gHyp = ({ n, q }) => eqn(`g(x) = ${hypFrac(n, "x", 0)}${tailNum(q)}`);
const hypParts = (g) => { const { n, q, p, r, F, t, a, b, s, c } = g, rb = `${r}b`, val = n / p, top = Math.abs(q * t), sum = ratio(n + q * t, 1).p; return [
  calcPart(`First a. What is ${eqn(`g(${C(p)})`)}?`, "a", a, [
    hintLines(`${eqn(`g(${C(p)})`)} is the y-value of g if the x-value is ${C(p)}. So write ${C(p)} in the place of x:`, eqn(`a = ${overT(n, p)}${tailNum(q)}`)),
    hintLines("First work out the fraction. Divide the top by the bottom:", eqn(`a = ${C(val)}${tailNum(q)}`)),
    q < 0 ? `Now take ${C(-q)} away from ${C(val)}.` : `Now add ${C(q)} to ${C(val)}.`]),
  grid(truePart(`Now b. Put ${eqn(`g(${rb}) = ${C(s)}`)} into the equation of g. Which line is right?`, eqn(`${overT(n, rb)}${tailNum(q)} = ${C(s)}`), [
    [eqn(`${overT(n, r * s)}${tailNum(q)} = b`), near(n / (r * s) + q, b)], [eqn(`${overT(n, "b")}${tailNum(q)} = ${C(s)}`), near(n / b + q, s)], [eqn(`${overT(n * r, "b")}${tailNum(q)} = ${C(s)}`), near((n * r) / b + q, s)]], [
    `The whole ${rb} stands in the bracket of g. So write the whole ${rb} in the place of x. The x is at the bottom of the fraction, so the ${rb} goes to the bottom too.`,
    `${eqn(`g(${rb})`)} is equal to ${C(s)}. So ${C(s)} stands alone on the other side of the =. The b stays where it is, because we do not know the value of b yet.`])),
  calcPart(`b is inside the fraction. What is the value of the whole fraction ${eqn(overT(n, rb))}?`, eqn(overT(n, rb)), F, [
    `We want the fraction alone. ${takeQHint(g)}`,
    hintLines("Now the fraction stands alone on the left hand side:", eqn(`${overT(n, rb)} = ${C(s)}${tailNum(-q)}`))]),
  calcPart("So what is b?", "b", b, [
    hintLines(`The b is at the bottom of the fraction. To get the b out of the bottom, multiply both sides by ${rb}:`, eqn(`${n} = ${C(F)}·${rb}`)),
    hintLines("Multiply the two numbers on the right hand side:", eqn(`${n} = ${C(F * r)}b`)),
    `We want b alone. The b is multiplied by ${C(F * r)}. Do the opposite: divide both sides by ${C(F * r)}.`]),
  saysPart("g", (x) => n / x + q, { t: "c", v: c, neg: `${MINUS}c`, one: wideFrac("1", "c") }, numb(t), "xy"),
  calcPart("So what is c?", "c", c, [
    hintLines(`c is the y-value of g if the x-value is ${t}. So write ${t} in the place of x:`, eqn(`c = ${overT(n, t)}${tailNum(q)}`)),
    hintLines(`The fraction has ${t} at the bottom. So write the ${Math.abs(q)} as a fraction that also has ${t} at the bottom:`, eqn(`${Math.abs(q)} = ${overT(top, t)}`)),
    hintLines(`Now both fractions have the same bottom number. So ${q < 0 ? "subtract" : "add"} the top numbers, and keep the bottom number:`, eqn(`c = ${overT(sum, t)}`)),
    `The keypad takes a decimal number. So divide the top number ${C(sum)} by the bottom number ${t}.`]),
]; };
const longHyp = (g) => { const { n, q, p, r, F, t, a, b, s, c } = g, all = [["a", a], ["b", b], ["c", c]].map(([l, v]) => eqn(`${l} = ${C(v)}`)).join("<br>"); return longAny(CON_BACK, `${bold(gHyp(g))}<br>${eqn(`g(${C(p)}) = a`)}, ${eqn(`g(${r}b) = ${C(s)}`)} and ${eqn(`g⁻¹(c) = ${t}`)}.<br>Find a, b and c without finding the equation of ${eqn("g⁻¹")}.`, hypParts(g), { answerLabel: all, solution: [
  line(eqn(`a = ${overT(n, p)}${tailNum(q)} = ${C(a)}`), `write ${C(p)} in the place of x`),
  line(eqn(`${overT(n, `${r}b`)}${tailNum(q)} = ${C(s)}`), `write ${r}b in the place of x`),
  line(eqn(`${overT(n, `${r}b`)} = ${C(F)}`), `take the ${signed(q)} over: its sign changes`),
  line(eqn(`${n} = ${C(F * r)}b`), `multiply both sides by ${r}b`),
  line(eqn(`b = ${C(b)}`), `divide both sides by ${C(F * r)}`),
  line(eqn(`g(${t}) = c`), backWhy("g")),
  line(eqn(`c = ${overT(n, t)}${tailNum(q)} = ${C(c)}`), `write ${t} in the place of x`),
  line(all, "the three answers"),
] }); };

/* ---------- 5. f(x) = bˣ + q, both ways ----------  f⁻¹(x) = n gives x = bⁿ + q. f⁻¹(N) = m, because N = bᵐ + q */
const TOP = { 2: 7, 3: 5, 4: 4, 5: 4, 6: 3, 10: 4 };
function dealExp() {
  for (;;) {
    const b = pick([2, 2, 3, 3, 4, 5, 6, 10]), n = randInt(2, Math.min(4, TOP[b])), m = randInt(2, TOP[b]), q = pick([-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9]), X = b ** n + q, N = b ** m + q;
    if (n === m || X < 4 || N < 4 || (b === 2 && q === 1) || q === -b || X === N || [b, n, m, 10].includes(X) || [b, n, m].includes(N) || (b === 2 && m === 2)) continue;
    return { b, n, m, q, X, N };
  }
}
const expT = ({ b, q }, ex = "x") => `${pow(b, ex)}${tailNum(q)}`;
const expParts = (g) => { const { b, n, m, q, X, N } = g, f = (x) => b ** x + q, W = b ** m, is = (v) => eqn(`${INV}(${N}) = ${C(v)}`), other = f(N);
  const powers = [1, 2, 3, 4, 5].filter((k) => k < m && b ** k !== m && k !== m).slice(0, 3);
  const last = [hintLines(`You found the value of the power. ${eqn(`${INV}(${N})`)} is the x-value, so it is the exponent in this line:`, eqn(`${pow(b, "x")} = ${W}`)),
    hintLines(`We do not need a log here. Multiply by ${b} again and again, and count how many times you use the ${b}. It starts like this:`, ...powers.map((k) => eqn(`${pow(b, k)} = ${b ** k}`))),
    `Go on until the answer is ${W}. The exponent that gives ${W} is the x-value that we want.`], ask = `Which power of ${b} gives that value? So what is ${eqn(`${INV}(${N})`)}?`;
  return [
    saysPart("f", f, { t: "x", v: X, neg: `${MINUS}x`, one: wideFrac("1", "x") }, numb(n), "ab"),
    calcPart("So what is x?", "x", X, [
      hintLines(`In this line, x is the y-value of f. So write ${n} in the exponent of f:`, eqn(`x = ${expT(g, n)}`)),
      hintLines("First work out the power:", eqn(`${pow(b, n)} = ${Array(n).fill(b).join("·")} = ${b ** n}`)),
      hintLines(`Write that in the place of ${eqn(pow(b, n))}:`, eqn(`x = ${b ** n}${tailNum(q)}`))]),
    truePart(`Now the second question. What does ${eqn(`${INV}(${N})`)} ask?`, `For which x-value is ${eqn(`f(x) = ${N}`)}?`, [[`What is the value of ${eqn(`f(${N})`)}?`, near(other, m)], [`What is 1 divided by ${eqn(`f(${N})`)}?`, near(1 / other, m)], [`For which x-value is ${eqn(`f(x) = ${wideFrac("1", N)}`)}?`, near(f(m), 1 / N)]], [
      `${INV} swaps the x-value and the y-value. So the ${N} in the bracket of ${INV} is a y-value of f.`,
      `${INV} takes that y-value back to the x-value that it came from. So we know the y-value of f, and we look for the x-value.`]),
    calcPart(`So set ${eqn("f(x)")} equal to ${N}. What is the value of ${eqn(pow(b, "x"))} alone?`, eqn(pow(b, "x")), W, [
      hintLines(`We want to find out which x-value gives the y-value ${N}. So we set the equation of f equal to ${N}:`, eqn(`${expT(g)} = ${N}`)),
      hintLines(`We want the power alone. Behind the power stands ${signed(q)}. Take it over to the other side of the =. Its sign changes:`, eqn(`${pow(b, "x")} = ${N}${tailNum(-q)}`))]),
    m >= 4 ? calcPart(ask, eqn(`${INV}(${N})`), m, last) : grid(tapPart(ask, is(m), [is(W / b), is(m + 1), is(m - 1), is(m + 2)], last)),
  ]; };
const longExp = (g) => { const { b, n, m, q, X, N } = g, all = `${eqn(`x = ${X}`)}<br>${eqn(`${INV}(${N}) = ${m}`)}`; return longAny(CON_BACK, `${bold(eqn(`f(x) = ${expT(g)}`))}<br>Solve ${bold(eqn(`${INV}(x) = ${n}`))}. Then find ${bold(eqn(`${INV}(${N})`))}. Do both without finding the equation of ${INV}.`, expParts(g), { answerLabel: all, solution: [
  line(eqn(`f(${n}) = x`), backWhy("f")),
  line(eqn(`x = ${expT(g, n)} = ${X}`), `write ${n} in the exponent`),
  line(eqn(`${expT(g)} = ${N}`), `${eqn(`${INV}(${N})`)} asks: for which x-value is ${eqn(`f(x) = ${N}`)}?`),
  line(eqn(`${pow(b, "x")} = ${b ** m}`), `take the ${signed(q)} over: its sign changes`),
  line(all, `${eqn(`${pow(b, m)} = ${b ** m}`)}, so the exponent is ${m}`),
] }); };

/* ---------- 6. h(x) = log_k(x + m), h(A) = 0 and h⁻¹(e) = B ----------  kᵉ = B + m, with e = −1 or 2 */
function dealLog() {
  const e = pick([-1, 2]);
  for (;;) {
    const k = pick(e < 0 ? [2, 4, 5, 6, 7, 8, 10] : [4, 5, 6, 7, 8, 10]), m = pick(e < 0 ? [-2, -3, -4, -5, -6, -7] : [-9, -8, -7, -6, -5, -4, -3, -2, 4, 5, 6, 7, 8]), A = 1 - m, top = 1 - m * k, B = e < 0 ? top / k : k * k - m;
    if ((k === 10 && m === -3) || A === B || A === k || m === k || -m === k) continue;
    return { k, m, A, e, B, top };
  }
}
const logParts = (g) => { const { k, m, A, e, B, top } = g, h = (x) => Math.log(x + m) / Math.log(k), bot = C(k), neg = e < 0;
  const b = neg ? { t: frac(top, bot), v: B, neg: frac(`${MINUS}${top}`, bot), one: frac(bot, top) } : numb(B), K = (ex) => pow("k", ex), inA = `${C(A)} + m`, inB = `${b.t}${tailNum(m)}`, E = C(e), isK = (t) => eqn(`k = ${t}`);
  const bap = (inside, p) => [hintLines("k is the base of the log. In a log, the parts of BAP stand here:", LOG_RULE), hintLines("So label the parts of your line:", "B = k", eqn(`A = ${inside}`), eqn(`P = ${p}`)), hintLines("Now write the three parts as a power:", BAP_RULE)];
  return [
    grid(truePart(`First ${eqn(`h(${C(A)}) = 0`)}. Put it into the equation of h, and turn it round with BAP. Which line is right?`, eqn(`${K("0")} = ${inA}`), [[eqn(`(${inA})<sup>0</sup> = k`), k === 1], [eqn(`${K(inA)} = 0`), false], [eqn(`${pow("0", "k")} = ${inA}`), false]], [
      hintLines(`${eqn(`h(${C(A)}) = 0`)} says: if the x-value is ${C(A)}, then the y-value is 0. So write ${C(A)} in the place of x, and 0 in the place of h(x):`, logOf("k", inA, " = 0")), ...bap(inA, "0")])),
    calcPart("So what is m?", "m", m, [
      hintLines("Any base to the power 0 gives 1. So the left hand side is 1:", eqn(`1 = ${inA}`)),
      hintLines(`We want m alone. Take the ${C(A)} over to the other side of the =. Its sign changes:`, eqn(`1 ${A < 0 ? "+" : MINUS} ${C(Math.abs(A))} = m`))]),
    saysPart("h", h, numb(e), b),
    grid(truePart(`Put that into the equation of h, with your value of m. Then turn it round with BAP. Which line is right?`, eqn(`${K(E)} = ${inB}`), [[eqn(`${K(E)} = ${b.t}${tailNum(-m)}`), near(k ** e, B - m)], [eqn(`${K(inB)} = ${E}`), near(k ** (B + m), e)], [eqn(`${K(b.t)} = ${E}${tailNum(m)}`), near(k ** B, e + m)]], [
      hintLines(`The x-value is ${b.t}, and the y-value is ${E}. Write them in the places of x and h(x), and write your value in the place of m:`, logOf("k", inB, ` = ${E}`)), ...bap(inB, E)])),
    neg ? grid(tapPart("So what is k?", isK(bot), [isK(C(-k)), isK(frac("1", bot)), isK(C(top))], [
      hintLines(`First the right hand side. Write the ${-m} as a fraction that also has ${bot} at the bottom:`, eqn(`${-m} = ${frac(-m * k, bot)}`)),
      hintLines("Now both fractions have the same bottom number. So subtract the top numbers, and keep the bottom number:", eqn(`${K(E)} = ${frac("1", bot)}`)),
      hintLines("A negative exponent means: one over the power.", eqn(`${pow("a", "−n")} = ${wideFrac("1", pow("a", "n"))}`), eqn(`${K(E)} = ${frac("1", "k")}`)),
      hintLines("So now a fraction stands on both sides of the =. The top numbers are the same, so the bottom numbers must also be the same:", eqn(`${frac("1", "k")} = ${frac("1", bot)}`))]))
      : calcPart("So what is k?", "k", k, [
        hintLines("First work out the right hand side:", eqn(`${K("2")} = ${C(k * k)}`)),
        "We want k alone. The square root undoes the power 2. So take the square root of both sides.",
        "A positive number and a negative number can have the same square. But k is the base of a log, and the base of a log is always positive. So only the positive number counts."]),
  ]; };
const longLog = (g) => { const { k, m, A, e, top, B } = g, neg = e < 0, bT = neg ? frac(top, k) : C(B), K = (ex) => pow("k", ex), all = `${eqn(`m = ${C(m)}`)}<br>${eqn(`k = ${k}`)}`; return longAny(CON_BACK, `${bold(eqn(`h(x) = ${logOf("k", "x + m")}`))}<br>${eqn(`h(${C(A)}) = 0`)} and ${eqn(`h⁻¹(${C(e)}) = ${bT}`)}.<br>Find m and k without finding the equation of ${eqn("h⁻¹")}.`, logParts(g), { answerLabel: all, solution: [
  line(eqn(`${K("0")} = ${C(A)} + m`), `put ${eqn(`h(${C(A)}) = 0`)} into h, and turn it round with BAP: B = k, ${eqn(`A = ${C(A)} + m`)} and P = 0`),
  line(eqn(`m = 1 ${A < 0 ? "+" : MINUS} ${C(Math.abs(A))} = ${C(m)}`), "any base to the power 0 gives 1"),
  line(eqn(`h(${bT}) = ${C(e)}`), backWhy("h")),
  line(eqn(`${K(C(e))} = ${bT}${tailNum(m)}`), "put it into h, and turn it round with BAP"),
  line(eqn(`${K(C(e))} = ${neg ? frac("1", k) : C(k * k)}`), "work out the right hand side"),
  line(all, neg ? `${eqn(`${K(C(-1))} = ${frac("1", "k")}`)}, because a negative exponent means: one over the power` : "the base of a log is always positive, so only the positive square root counts"),
] }); };

/* ---------- 7. a relation that starts with x = … ----------  R = the y-values of A, B and C, from the highest to the lowest */
const H = 140;
const drawn = new Map();
/* the same sketch for the same numbers. null = no clear picture */
function relSpec(R, sign) {
  const key = [...R, sign].join(); if (drawn.has(key)) return drawn.get(key);
  let found = null;
  for (const px of [88, 80, 94]) for (const up of [0, 4, -4, 8, -8]) for (const reach of [66, 80, 54]) {
    if (found) break;
    const unit = px / (R[0] - R[2]), spec = { type: "relation", kind: "sidecubics", w: 288, h: H, unit, ox: 0, oy: -(R[0] + R[2]) / 2 + up / unit, roots: [...R], sign, reach, say: "A sketch of a cubic graph on its side. It cuts the vertical axis at three points: A is the highest, then comes B, and C is the lowest." };
    if (verifySideCubic(spec).ok) found = spec;
  }
  drawn.set(key, found); return found;
}
function dealRelation() {
  for (;;) {
    const R = shuffled([-8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 3).sort((a, b) => b - a), sign = pick([-1, 1]), len = R[0] - R[2];
    if (R[0] < 0 || R[2] > 0 || len < 4 || len > 12 || R[0] - R[1] === R[1] - R[2] || R[0] === -R[2] || R.join() === "7,4,-1") continue;
    const spec = relSpec(R, sign); if (spec) return { R, sign, len, order: shuffled(R), spec };
  }
}
const brackets = (v, R) => R.map((r) => `(${v}${tailNum(-r)})`).join(""), sg = (s) => (s < 0 ? MINUS : "");
const relParts = (g) => { const { R, sign, order, len } = g, [a, , c] = R, right = (v, s = sign, L = order) => `${sg(s)}${brackets(v, L)}`, flip = order.map((r) => -r), put0 = `${sg(sign)}${order.map((r) => `(0${tailNum(-r)})`).join("")}`;
  const abc = (L) => eqn(`A: ${C(L[0])}, &nbsp;B: ${C(L[1])}, &nbsp;C: ${C(L[2])}`), axis = (v, l) => `On the y-axis, ${eqn(`${v} = 0`)}. So:<br>${eqn(l)}`, same = (L) => L.join() === R.join(); return [
    tapPart("A, B and C lie on the y-axis. Which line gives their y-values?", axis("x", `0 = ${right("y")}`), [axis("y", `x = ${put0}`), axis("x", `y = ${put0}`), axis("y", `0 = ${right("y")}`)], [
      "To get the y-intercepts, we get the y-values where x = 0. Every point on the y-axis has x = 0, because it does not lie to the left or to the right of O.",
      `Now write 0 in the place of x in the equation. The y stays where it is, because we want to find the y-values of A, B and C.`]),
    truePart("So what are the y-values of A, B and C?", abc(R), [[abc([...R].map((r) => -r).sort((p, q) => q - p)), same(R.map((r) => -r).sort((p, q) => q - p))], [abc([...R].reverse()), false], [abc(R.map((r) => -r)), false]], [
      "If numbers multiplied together give 0, then one of them must be 0. So one of the brackets is 0.",
      hintLines("Each bracket gives one y-value. Let's, for example, take two brackets that are not in this question:", eqn("y − 20 = 0 gives y = 20"), eqn("y + 20 = 0 gives y = −20")),
      "Do the same with each of the three brackets in the question. That gives three y-values.",
      "Now match them with the letters on the sketch. If a point lies higher on the y-axis, then its y-value is bigger. A is the highest point, and C is the lowest point."]),
    calcPart("What is the length of AC?", "AC", len, [
      "A and C lie on the same upright line. So the length of AC is the y-value of the top point minus the y-value of the bottom point. We do not need B.",
      hintLines("The top point is A, and the bottom point is C:", eqn(`AC = ${C(a)} ${MINUS} (${C(c)})`)),
      hintLines("We subtract a negative number. Two minus signs next to each other become a plus:", eqn(`AC = ${C(a)} + ${C(-c)}`))], { allowNeg: false }),
    tapPart(`What is the inverse of this relation, in the form ${eqn("y = …")}?`, eqn(`y = ${right("x")}`), [[eqn(`y = ${right("x", sign, flip)}`)], [eqn(`y = ${right("x", -sign)}`)], [eqn(`y = ${right("y")}`)]].flat(), [
      hintLines("To get the inverse, we swap x and y:", SWAP_LINE),
      "So write y where you see x, and write x where you see y. Only the letters change places. The numbers and all the signs stay where they are.",
      "After the swap, the y already stands alone on the left hand side. So that line is the whole answer. We do not have to solve anything."]),
  ]; };
const longRel = (g) => { const { R, sign, order, len, spec } = g, [a, b, c] = R, rel = `x = ${sg(sign)}${brackets("y", order)}`, last = eqn(`y = ${sg(sign)}${brackets("x", order)}`); return longTap(CON_REL, `${bold(eqn(rel))}<br>This relation cuts the y-axis at A, B and C. Find the length of AC, and the inverse in the form ${eqn("y = …")}<br>${renderRelation(spec)}`, relParts(g), { answerLabel: `${eqn(`AC = ${len}`)}<br>${last}`, solution: [
  line(eqn(`0 = ${sg(sign)}${brackets("y", order)}`), `on the y-axis, ${eqn("x = 0")}`),
  line(eqn(`y = ${C(a)}, y = ${C(b)} or y = ${C(c)}`), "one of the brackets must be 0. A is the highest point, and C is the lowest point"),
  line(eqn(`AC = ${C(a)} ${MINUS} (${C(c)}) = ${len}`), "the top y-value minus the bottom y-value"),
  line(`${eqn(`AC = ${len}`)}<br>${last}`, "for the inverse, swap x and y. Then y already stands alone"),
] }); };

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["pairsInside", CON_BACK, dealInside, longInside, insideParts],
  ["pairsK", CON_PAIRS, dealK, longK, kParts],
  ["lineK", CON_BACK, dealLine, longLine, lineParts],
  ["hypThree", CON_BACK, dealHyp, longHyp, hypParts],
  ["expBoth", CON_BACK, dealExp, longExp, expParts],
  ["logTwo", CON_BACK, dealLog, longLog, logParts],
  ["relationXY", CON_REL, dealRelation, longRel, relParts],
];

/* freshDeal() looks at the deal before this one, also when the leak guard threw that one out. So look at the question itself too */
const unlike = (gen) => { let last = null; return () => { let q = gen(); for (let i = 0; !isSeeded() && i < 12 && q.prompt === last; i++) q = gen(); last = q.prompt; return q; }; };

export const questInv11 = {
  id: "inv11",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => { const next = freshDeal(deal); return { id, concept, gen: unlike(() => guarded(() => { const g = next(); return wholeQuestion(inSteps(long(g), parts(g))); })) }; }),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => { const next = freshDeal(deal); return { id, concept, gen: unlike(() => guarded(() => wholeQuestion(long(next())))) }; }),
};
