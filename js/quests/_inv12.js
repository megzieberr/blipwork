/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS (chapter inv12): shared helpers
   ------------------------------------------------------------
   Written with round inv1 (27 Dec 2026, GR12-SETUP-SPEC.md R11). Rounds inv2 to
   inv11 import from here. The machinery that is not about inverses (steps,
   hints, the guard) lives in _seq12.js and is imported from there, never copied.

   Megan's method (her Gr12 booklet p.119 to 121, "funksies & inverses" and
   "relasies"; her signed 2027 page "Relations"):
     · Function: for every x-value there is only one y-value.
     · VERTICAL line test: is the GRAPH a function? Cuts only once.
     · HORIZONTAL line test: is the INVERSE a function? Cuts only once.
     · The name: horizontal test (x-word) - to - vertical test (y-word).
       "...-to-one" = function, "...-to-many" = not a function.
     · Inverse: swap, (x ; y) becomes (y ; x). Written f⁻¹, never f'.
   English only: plain strings, no L() twins.
   ============================================================ */
import { C } from "../patternlib.js";
import { isSeeded } from "../rng.js";
import { randInt, pick, shuffled } from "../ui.js";
import { mc } from "./_shared.js";
import { withHints, hintLines, tapPart, calcPart, flatHints, frac, wideFrac, tailNum, ratio, MINUS, pow, logOf, BAP_RULE } from "./_seq12.js";
import { renderRelation, verifyRelation, verifyLines, verifyCurves, verifyHyperbolas, verifyExponentials, bestTest } from "../engine/relation-graph.js";

export const INV = "f⁻¹";
export const bold = (t) => `<b>${t}</b>`;
const nw = (t) => `<span class="nowrap">${t}</span>`;

/* "x-value", "y-axis" and "one-to-many" never break over two lines at their hyphen */
const WHOLE = /\b(?:[xy]-(?:values?|word|axis|intercepts?)|(?:one|many)-to-(?:one|many))\b/g;
export const wholeWords = (t) => (typeof t === "string" ? t.replace(WHOLE, (m) => nw(m)) : t);
/* the same for every line that a learner reads in a question: the last thing a round does to it */
export function wholeQuestion(q) {
  const lab = (o) => ({ ...o, label: wholeWords(o.label) }), all = (h) => h && h.map(wholeWords);
  const part = (x) => ({ ...x, prompt: wholeWords(x.prompt), hint: wholeWords(x.hint), ...(x.hints ? { hints: all(x.hints) } : {}), ...(x.options ? { options: x.options.map(lab) } : {}) });
  return { ...part(q), answerLabel: wholeWords(q.answerLabel), solution: q.solution.map((l) => ({ s: wholeWords(l.s), r: wholeWords(l.r) })), ...(q.steps ? { steps: q.steps.map(part) } : {}) };
}

/* ============================================================
   SHAPES. v / h = the most times that a vertical / horizontal line can cut the
   WHOLE graph (not only the part in the frame). verify-inv12.html counts them
   again from the drawing.
   make() works from the middle of the frame, in units of 20 px: the frame is 16 wide
   and 9,5 high. Everything about (p ; q) is moved to the origin in dealShape().
   ============================================================ */
const INF = Infinity;
const ru = (lo, hi) => randInt(Math.round(lo * 100), Math.round(hi * 100)) / 100;
const sign = () => pick([-1, 1]);
const r3 = (v) => Math.round(v * 1000) / 1000;

export const SHAPES = {
  /* one-to-one */
  line: { v: 1, h: 1, make: () => ({ kind: "line", m: sign() * ru(0.5, 1.6), p: ru(-2, 2), q: ru(-1, 1) }) },
  exponential: { v: 1, h: 1, make: () => {
    // 0,42 of a unit from its asymptote at the flat end, so it never seems to touch it
    const s = sign(), d = sign(), q = -s * ru(2.2, 3.6), k = Math.log((4.4 + Math.abs(q)) / 0.42) / (8 + ru(4.5, 7.5));
    return { kind: "exponential", a: s * r3(0.42 * Math.exp(8 * k)), b: r3(Math.exp(d * k)), p: 0, q, oy: pick([q, q + s * ru(1.2, 2)]) };
  } },
  hyperbola: { v: 1, h: 1, make: () => {
    const p = ru(-1.2, 1.2), q = ru(-0.6, 0.6), away = randInt(1, 5) > 2;
    return { kind: "hyperbola", a: sign() * ru(5, 6.5), p, q, ox: away ? p + sign() * ru(1.2, 2.5) : p, oy: away ? q + sign() * ru(1, 1.6) : q };
  } },
  cubicUp: { v: 1, h: 1, make: () => ({ kind: "cubic", a: sign() * ru(0.4, 0.5), c: 3, s: 2.5, p: ru(-2.5, 2.5), q: ru(-0.6, 0.6) }) },
  root: { v: 1, h: 1, make: () => { const dir = sign(), s = sign(); return { kind: "root", dir, a: s * ru(1.2, 1.6), p: -dir * ru(4, 6.5), q: -s * ru(1.2, 2.6) }; } },
  /* many-to-one */
  hline: { v: 1, h: INF, make: () => ({ kind: "hline", p: 0, q: ru(-3.4, 3.4) }) },
  parabola: { v: 1, h: 2, make: () => { const s = sign(), q = -s * ru(2, 3.4); return { kind: "parabola", a: s * r3((4.4 + Math.abs(q)) / ru(4.6, 6) ** 2), p: ru(-2, 2), q }; } },
  halfUpDown: { v: 1, h: 2, make: () => { const side = pick(["up", "down"]), r = ru(2.6, 3.7); return { kind: "half", side, r, p: ru(-4, 4), q: (side === "up" ? -1 : 1) * (r / 2) + ru(-0.8, 0.8) }; } },
  cubic: { v: 1, h: 3, make: () => ({ kind: "cubic", a: sign() * ru(0.7, 1), c: -3, s: ru(2.5, 3), p: ru(-1.6, 1.6), q: ru(-0.6, 0.6) }) },
  wave: { v: 1, h: INF, make: () => ({ kind: "wave", a: ru(1.4, 2.1), T: ru(3.8, 4.8), p: ru(-2, 2), q: ru(-0.8, 0.8) }) },
  /* one-to-many */
  vline: { v: INF, h: 1, make: () => ({ kind: "vline", p: ru(-5, 5), q: 0 }) },
  sideparabola: { v: 2, h: 1, make: () => { const s = sign(); return { kind: "sideparabola", a: s * r3(ru(6, 8) / 19.4), p: -s * ru(3, 5.5), q: ru(-0.8, 0.8) }; } },
  halfLeftRight: { v: 2, h: 1, make: () => ({ kind: "half", side: pick(["left", "right"]), r: ru(2.4, 3.5), p: ru(-4, 4), q: ru(-0.6, 0.6) }) },
  sidecubic: { v: 3, h: 1, make: () => ({ kind: "sidecubic", a: sign() * ru(0.55, 0.65), c: -3, s: ru(1.8, 2), p: ru(-2.5, 2.5), q: ru(-0.3, 0.3) }) },
  /* many-to-many */
  circle: { v: 2, h: 2, make: () => ({ kind: "circle", r: ru(2.2, 3.5), p: ru(-4, 4), q: ru(-0.7, 0.7) }) },
  ellipse: { v: 2, h: 2, make: () => ({ kind: "ellipse", ...pick([{ rx: ru(4, 5.5), ry: ru(2, 2.8) }, { rx: ru(1.8, 2.3), ry: ru(3.3, 3.8) }]), p: ru(-2.5, 2.5), q: ru(-0.5, 0.5) }) },
  // no side of a square or a triangle may be vertical or horizontal: then a line could lie on top of it
  square: { v: 2, h: 2, make: () => polygon([0, 90, 180, 270], ru(3, 4), 20) },
  triangle: { v: 2, h: 2, make: () => polygon([0, 120 + randInt(-18, 18), 240 + randInt(-18, 18)], ru(3.4, 4.2), 13) },
};
function polygon(turns, r, clear) {
  for (;;) {
    const from = randInt(0, 359), at = (d) => ((d + from) * Math.PI) / 180;
    const pts = turns.map((d) => [r3(r * Math.cos(at(d))), r3(r * Math.sin(at(d)))]);
    const off = pts.map((a, i) => { const b = pts[(i + 1) % pts.length], t = Math.abs((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI) % 90; return Math.min(t, 90 - t); });
    if (Math.min(...off) >= clear) return { kind: "polygon", pts, p: ru(-3.5, 3.5), q: ru(-0.5, 0.5) };
  }
}
export const shapesWhere = (test) => Object.keys(SHAPES).filter((id) => test(SHAPES[id]));
export const isFn = (s) => s.v === 1;
export const relName = (s) => `${s.h === 1 ? "one" : "many"}-to-${s.v === 1 ? "one" : "many"}`;
export const REL_NAMES = ["one-to-one", "many-to-one", "one-to-many", "many-to-many"];

/* one shape from a list of ids, with a random size, place and direction, that nobody can misread.
   → { id, v, h, spec } */
export function dealShape(ids) {
  const id = pick(ids);
  for (;;) {
    const m = SHAPES[id].make(), ox = m.ox ?? ru(-3, 3), oy = m.oy ?? ru(-1.4, 1.4);
    const spec = { type: "relation", ...m, ox: r3(ox), oy: r3(oy), p: r3(m.p - ox), q: r3(m.q - oy) };
    if (verifyRelation(spec).ok) return { id, v: SHAPES[id].v, h: SHAPES[id].h, spec };
  }
}
/* the kind of relation first, then the shape: so every kind comes up equally often */
export const dealNamed = (names) => { const n = pick(names); return dealShape(shapesWhere((s) => relName(s) === n)); };

/* ============================================================
   THE STEPS FOR A GRAPH. s = dealShape(…): it has v and h
   ============================================================ */
const COUNTS = [[1, "1 time"], [2, "2 times"], [3, "3 times"], [INF, "infinitely many times"]];
export const timesText = (n) => COUNTS.find(([k]) => k === n)[1];
const WAY = { v: { word: "vertical", hold: "Hold your pen straight up and down on the screen. Move it slowly from left to right, over the whole graph." },
  h: { word: "horizontal", hold: "Hold your pen flat on the screen, from left to right. Move it slowly from the bottom to the top, over the whole graph." } };
const ENDS = {
  arrow: "Look at the ends of the graph. An arrow shows that the graph goes on and on, also past the picture.",
  dot: "Look at the ends of the graph. A dot shows that the graph stops there.",
  both: "Look at the ends of the graph. A dot shows that the graph stops there. An arrow shows that it goes on and on, also past the picture.",
};
const endsOf = (spec) => (["circle", "ellipse", "polygon"].includes(spec.kind) ? null : spec.kind === "half" ? "dot" : spec.kind === "root" ? "both" : "arrow");
/* the question with its picture. The picture is part of the prompt and not q.graph, because the prompt
   is the part that stays at the top of the screen (css .q-stay): so the learner still sees the graph
   while they work on the last step. */
export const askWithPicture = (text, s) => `${text}<br>${renderRelation(s.spec)}`;
/* the same graph with one dashed test line, at a place where it cuts the most times */
export const testPicture = (s, dir) => renderRelation({ ...s.spec, test: { [dir]: bestTest(s.spec, dir).at } });

/* "What is the most times …": always the same four options, in the same order.
   again = leave out the hint about the ends of the graph */
export function countPart(s, dir, again = false) {
  const { word, hold } = WAY[dir], right = s[dir], ends = again ? null : endsOf(s.spec), pic = testPicture(s, dir), onTop = s.spec.kind === `${dir}line`;
  return { kind: "mc", layout: "grid2", ask: `What is the most times that one ${word} line can cut this graph?`,
    options: COUNTS.map(([n, label]) => ({ label, correct: n === right })),
    found: `${word} line: ${timesText(right)}`,
    hints: [hold,
      "A line can cut a graph more times in one place than in another place. We want the place where it cuts the graph the most times.",
      ...(ends ? [ENDS[ends]] : []),
      onTop ? hintLines(`The dashed ${word} line lies right on top of the graph. So they meet at every point of the graph. How many points does the whole graph have?`, pic)
        : hintLines(`Here is a dashed ${word} line at a place where it cuts the graph the most times. Count how many times the dashed line cuts the graph${s.id === "wave" ? ". Remember that the wave goes on past the picture" : ""}:`, pic)] };
}

const NAME_ORDER = hintLines("The name has two words, with -to- between them. The x-word comes first, and then the y-word:", "x-word -to- y-word");
const nameOptions = (s) => [relName(s), REL_NAMES.filter((n) => n !== relName(s))];
export const namePart = (s) => tapPart("What is the name of this relation?", ...nameOptions(s), [
  NAME_ORDER,
  "The horizontal line gives the first word, for the x-values. If it can cut the graph only once, then the first word is <b>one</b>. If it can cut the graph more than once, then the first word is <b>many</b>.",
  "The vertical line gives the second word, for the y-values. If it can cut the graph only once, then the second word is <b>one</b>. If it can cut the graph more than once, then the second word is <b>many</b>.",
  "Look at your two answers above. Write down the word for the horizontal line, then -to-, and then the word for the vertical line.",
]);

/* ---------- function or not, always with the reason ----------
   Exactly one option can be defended. A true sentence that belongs to the other test
   only ever stands behind the WRONG yes or no. */
const X_ONE = "every x-value has only one y-value", X_MORE = "there is an x-value with more than one y-value";
const Y_ONE = "every y-value has only one x-value", Y_MORE = "there is a y-value with more than one x-value";
export const FN_RULE = "Function: for every x-value there is only one y-value.";
export const fnRight = (s) => (isFn(s) ? `Yes, ${X_ONE}` : `No, ${X_MORE}`);
export function functionPart(s, ask, hints) {
  const yes = isFn(s), other = s.h === 1 ? Y_ONE : Y_MORE;      // true, but it is about the inverse
  return tapPart(ask, fnRight(s), yes ? [`No, ${X_MORE}`, `No, ${other}`, `Yes, ${X_MORE}`] : [`Yes, ${X_ONE}`, `Yes, ${other}`, `No, ${X_ONE}`], hints);
}
export const graphFunctionPart = (s, named = false) => functionPart(s, "Is this graph a function?", [
  FN_RULE,
  "All the points on one vertical line have the same x-value. So the vertical line test shows how many y-values one x-value can have.",
  named ? "Look at the second word of your name. If the name ends in <b>-to-one</b>, then it is a function. If the name ends in <b>-to-many</b>, then it is not a function."
    : "Look at your answer in Step 1. If a vertical line can cut the graph only once, then it is a function. If it can cut the graph more than once, then it is not a function.",
]);

/* ---------- the inverse, from the graph of a function ---------- */
export const whichTestPart = () => tapPart("Which test on this graph tells us if the inverse is a function?", "the horizontal line test",
  ["the vertical line test", "see if the graph cuts the x-axis", "see if the graph cuts the line y = x"], [
    hintLines("To get the inverse, we swap x and y. Every point changes like this:", nw("(x ; y) becomes (y ; x)")),
    "When x and y swap, up-and-down and left-to-right swap too.",
    "For the graph itself we use a line that goes straight up and down. So for the inverse we use the line that goes the other way. What is that line called?",
  ]);
export const inverseRight = (s) => (s.h === 1 ? `Yes, ${Y_ONE}` : `No, ${Y_MORE}`);
const ALWAYS = "Yes, the inverse of a function is always a function";
export const inverseFunctionPart = (s) => tapPart("Look at the x-values and the y-values of this graph. Is the inverse a function?", inverseRight(s),
  s.h === 1 ? [`No, ${Y_MORE}`, `No, ${X_ONE}`, ALWAYS] : [ALWAYS, `Yes, ${Y_ONE}`, "No, this graph is not a function"], [
    "For the inverse we swap x and y. So the y-values of this graph become the x-values of the inverse.",
    "In a function, every x-value has only one y-value. So for the inverse to be a function, every y-value of <b>this</b> graph must have only one x-value.",
    "Look at your answer in the previous step. If a horizontal line can cut the graph only once, then the inverse is a function. If it can cut the graph more than once, then the inverse is not a function.",
  ]);

/* ============================================================
   ORDERED PAIRS. A set: { pairs: [[x, y], …], v, h, xRep, yRep }
   v = 1: no x-value repeats, h = 1: no y-value repeats (the same v and h as a shape,
   so relName, isFn and functionPart work on both). xRep / yRep = the value that repeats, or null
   ============================================================ */
export const pairT = ([x, y]) => nw(`(${C(x)} ; ${C(y)})`);
/* a pair, its comma and the bracket next to it stay together, so a pair never breaks over two lines */
export const setT = (pairs) => pairs.map(([x, y], i) => nw(`${i ? "" : "{"}(${C(x)} ; ${C(y)})${i === pairs.length - 1 ? "}" : ","}`)).join(" ");
export const listT = (vals) => vals.map(C).join(" ; ");
export const valuesT = (vals) => nw(`{${listT(vals)}}`);
/* the numbers of Nov 2025 Paper 1 Q10: never two of these pairs in one set */
const IEB = ["-1,2", "2,-1", "4,7", "-3,1", "5,6"];
const values = (n) => shuffled(Array.from({ length: 16 }, (_, i) => i - 6)).slice(0, n);
export function dealPairs({ x = false, y = false, n = 5 }) {
  for (;;) {
    const xs = values(n), ys = values(n), [i, j] = [0, 1], [k, l] = x ? pick([[2, 3], [0, 2]]) : [0, 1];
    if (x) xs[j] = xs[i];
    if (y) ys[l] = ys[k];
    const pairs = shuffled(xs.map((v, a) => [v, ys[a]])), key = pairs.map(String);
    if (pairs.some(([a, b]) => a === b || key.includes(`${b},${a}`)) || key.filter((s) => IEB.includes(s)).length > 1) continue;
    const xRep = x ? xs[i] : null, yRep = y ? ys[k] : null;
    if (x && y && xRep === yRep) continue;
    return { pairs, xRep, yRep, v: x ? 2 : 1, h: y ? 2 : 1 };
  }
}
export const swapped = (pairs) => pairs.map(([x, y]) => [y, x]);
export const sorted = (vals) => [...new Set(vals)].sort((a, b) => a - b);

export const PAIR_ORDER = hintLines("In an ordered pair, the x-value comes first and the y-value comes second:", nw("(x ; y)"));
/* does an x-value (k = 0) or a y-value (k = 1) repeat, and which one?
   The best wrong option is the value that repeats on the OTHER side. */
export function repeatPart(s, k) {
  const L = "xy"[k], rep = k ? s.yRep : s.xRep, other = k ? s.xRep : s.yRep, mine = s.pairs.map((p) => p[k]);
  const none = `No ${L}-value repeats`, lab = (v) => nw(`${L} = ${C(v)}`) + " repeats";
  const wrong = [...(rep == null ? [] : [none]), ...(other == null ? [] : [lab(other)]), ...shuffled(sorted(mine).filter((v) => v !== rep && v !== other)).map(lab)];
  return tapPart(`Does ${k ? "a y-value" : "an x-value"} repeat?`, rep == null ? none : lab(rep), wrong, [
    PAIR_ORDER,
    `Look only at the ${k ? "second" : "first"} number in every pair. A value repeats if you see it in more than one pair.`,
    hintLines(`Here are only the ${L}-values:`, listT(mine), "Do you see the same number twice?"),
  ]);
}
export const pairsNamePart = (s) => tapPart("What is the name of this relation?", ...nameOptions(s), [
  NAME_ORDER,
  "First word: how many x-values can one y-value have? If a y-value repeats, then it has more than one x-value, and the first word is <b>many</b>. If no y-value repeats, then the first word is <b>one</b>.",
  "Second word: how many y-values can one x-value have? If an x-value repeats, then it has more than one y-value, and the second word is <b>many</b>. If no x-value repeats, then the second word is <b>one</b>.",
  "Look at your two answers above. Write down the word that you get from the y-values, then -to-, and then the word that you get from the x-values.",
]);
export const pairsFunctionPart = (s) => functionPart(s, "Is this relation a function?", [
  FN_RULE,
  "It does not matter if a y-value repeats. Only the x-values count here.",
  "Look at your answer in Step 1. If no x-value repeats, then it is a function. If an x-value repeats with different y-values, then it is not a function.",
]);

/* ---------- the one-answer version (longSkills), out of the parts of the last step ---------- */
export function longTap(concept, prompt, parts, { options, ...o }) {
  const opts = options || parts[parts.length - 1].options, right = opts.find((x) => x.correct).label;
  return withHints(mc(concept, prompt, right, opts.filter((x) => !x.correct).map((x) => x.label), { answerLabel: right, ...o }), flatHints(parts));
}

/* ============================================================
   STRAIGHT LINES (added with round inv2, 27 Dec 2026)
   ------------------------------------------------------------
   Megan's method (booklet p.123 and 124): write y = …, swap x and y, make y the
   subject, write f⁻¹(x) = … . The intercepts swap, and so do the domain and the range.
   A gradient is an exact fraction { p, q } (ratio() of _seq12.js); her form is ½x − 5,
   two separate terms, never (x − 10)/2.
   ============================================================ */
export const eqn = nw;                                  // one line of maths that never breaks
export const FINV = `${INV}(x)`;
/* "3x", "−2x", "½x" (stacked) */
export const mTerm = (m, v = "x") => `${m.p < 0 ? MINUS : ""}${m.q === 1 ? (Math.abs(m.p) === 1 ? "" : C(Math.abs(m.p))) : frac(C(Math.abs(m.p)), m.q)}${v}`;
/* the right side: "3x + 6", or with the plain number first: "7 − 2x" */
export const lineRhs = (m, c, v = "x", first = false) => (first ? `${C(c)} ${m.p < 0 ? MINUS : "+"} ${mTerm({ p: Math.abs(m.p), q: m.q }, v)}` : `${mTerm(m, v)}${tailNum(c)}`);
export const pointT = (x, y) => nw(`(${C(x)} ; ${C(y)})`);
export const SWAP_LINE = nw("(x ; y) becomes (y ; x)");
export const INV_SIGN = `${INV} is the inverse of f. The ⁻¹ is not an exponent here. It is only the sign for "inverse".`;

/* ---------- intercepts: a = the x-intercept of f, c = the y-intercept of f ---------- */
const twoPoints = (x, y) => `${pointT(x, 0)} and ${pointT(0, y)}`;
export const inverseCuts = (a, c) => twoPoints(c, a);
/* "At which two points does f⁻¹ cut the axes?" by swapping, without the equation of f⁻¹ */
export const swapCutsPart = (a, c) => tapPart(`At which two points does ${INV} cut the axes?`, inverseCuts(a, c), [twoPoints(a, c), twoPoints(-c, -a), twoPoints(-a, -c)], [
  hintLines("Write the two intercepts of f as points:", pointT(a, 0), pointT(0, c)),
  hintLines(`To get ${INV}, we swap x and y. So we do not need the equation of ${INV}. Every point changes like this:`, SWAP_LINE),
  "Do this with both points of f. The two numbers in a point change places. Their signs stay the same.",
]);

/* ---------- intervals: { lo, hi, loIn, hiIn }, "x ∈ (−1 ; 4]" ---------- */
export const intervalT = (i, v) => nw(`${v} ∈ ${i.loIn ? "[" : "("}${C(i.lo)} ; ${C(i.hi)}${i.hiIn ? "]" : ")"}`);
/* the slips: brackets not switched (or switched for nothing), from big to small, every sign changed */
export const otherBrackets = (i) => ({ ...i, loIn: i.hiIn, hiIn: i.loIn });
export const bigToSmall = (i) => ({ lo: i.hi, hi: i.lo, loIn: i.hiIn, hiIn: i.loIn });
export const negated = (i) => ({ lo: -i.hi, hi: -i.lo, loIn: i.hiIn, hiIn: i.loIn });
export const sameInterval = (a, b) => a.lo === b.lo && a.hi === b.hi && a.loIn === b.loIn && a.hiIn === b.hiIn;
/* the domain and the range as one answer */
export const domRangeT = (dom, ran) => `domain: ${intervalT(dom, "x")}<br>range: ${intervalT(ran, "y")}`;

/* a line on a restricted domain: the range, and which end is the open one. m = a whole number */
export function restricted(m, c, dom) {
  const yLo = m * dom.lo + c, yHi = m * dom.hi + c, up = m > 0;
  const range = up ? { lo: yLo, hi: yHi, loIn: dom.loIn, hiIn: dom.hiIn } : { lo: yHi, hi: yLo, loIn: dom.hiIn, hiIn: dom.loIn };
  const open = dom.loIn ? { x: dom.hi, y: yHi } : { x: dom.lo, y: yLo }, shut = dom.loIn ? { x: dom.lo, y: yLo } : { x: dom.hi, y: yHi };
  return { m, c, dom, range, yLo, yHi, open, shut };
}
/* the sketch of such a piece, to scale, with an open and a closed dot. null = no clear picture */
export function pieceSpec({ m, c, dom, open, shut }, { w = 280, h = 200, maxUnit = 20 } = {}) {
  const xs = [dom.lo, dom.hi, 0], ys = [m * dom.lo + c, m * dom.hi + c, 0], x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const unit = Math.min(maxUnit, (w - 130) / (x1 - x0), (h - 44) / (y1 - y0)), at = (d, o) => ({ x: d.x, y: d.y, open: o, text: `(${C(d.x)} ; ${C(d.y)})` });
  const spec = { type: "relation", kind: "lines", w, h, unit, ox: -(x0 + x1) / 2, oy: -(y0 + y1) / 2, lines: [{ m, c, role: "f", from: dom.lo, to: dom.hi }], dots: [at(open, true), at(shut, false)],
    say: "A sketch of a piece of a straight line on a set of axes, with an open dot at one end and a closed dot at the other end." };
  return verifyLines(spec).ok ? spec : null;
}

/* ============================================================
   PARABOLAS (added with round inv3, 27 Dec 2026)
   ------------------------------------------------------------
   Megan's method (booklet p.127 to 130 and her page "limits"): the inverse of a whole parabola is not a
   function, so limit the domain at the turning point; swap x and y, the domain and the range too; get y² alone;
   square root; the restriction picks the sign. Restrictions are written with ≥ and ≤, as on her "limits"
   page and in her 2027 exercises (her four sketches of ±x² use < and >).
   a = an exact fraction { p, q } (ratio()), and p or q is 1. s = 1 for "≥ 0", −1 for "≤ 0".
   ============================================================ */
export const isPlus = (a) => a.p > 0;
export const aVal = (a) => a.p / a.q;
/* "x ≥ 0" */
export const domT = (v, s) => nw(`${v} ${s > 0 ? "≥" : "≤"} 0`);
/* "5x²", "−⅓y²" */
export const sqT = (a, v = "x") => mTerm(a, `${v}²`);
/* an equation with its restriction: "x = 5y², y ≥ 0" */
export const restr = (line, v, s) => nw(`${line}, ${v} ${s > 0 ? "≥" : "≤"} 0`);
/* x divided by a, as one term: x/5, −x/3, 7x, −7x. overA(flipA(a)) = the slip "multiplied by a" */
export const overA = (a, x = "x") => (a.p === 1 || a.p === -1 ? mTerm(ratio(a.p * a.q), x) : frac(`${a.p < 0 ? MINUS : ""}${x}`, Math.abs(a.p)));
export const flipA = (a) => ratio(a.q, a.p);
export const negA = (a) => ratio(-a.p, a.q);
/* sign = "", "−" or "±" */
export const PM = "±";
export const signT = (s) => (s > 0 ? "" : MINUS);
export const rootT = (sign, a) => `${sign}√(${overA(a)})`;
export const fInv = (sign, a) => nw(`${FINV} = ${rootT(sign, a)}`);

/* ---------- the hints of each small step ---------- */
export const swapHints = (a, s) => [
  hintLines("First write y in the place of f(x):", s ? restr(`y = ${sqT(a)}`, "x", s) : nw(`y = ${sqT(a)}`)),
  "Now swap x and y. Write x where you see y, and write y where you see x.",
  ...(s ? ["The restriction stands behind the comma. Swap there too: its x becomes a y."] : []),
];
const undoA = (a) => (a.q > 1 && a.p < 0 ? `multiply both sides by ${C(-a.q)}` : a.q > 1 ? `multiply both sides by ${a.q}` : `divide both sides by ${C(a.p)}`);
export const aloneHint = (a) => (a.q > 1
  ? `${nw(sqT(a, "y"))} means that y² is divided by ${C(a.p * a.q)}. Do the opposite: ${undoA(a)}.`
  : `y² is multiplied by ${C(a.p)}. Do the opposite: ${undoA(a)}.`);
export const TWO_ROOTS = hintLines("Two numbers have the same square. For example:", nw("3² = 9"), nw("(−3)² = 9"));
export const ONE_SIGN = "In a function, every x-value has only one y-value. So the inverse may keep only one of the two signs.";

/* swap, and get y² alone, in one tap: "y² = x/5, y ≥ 0" */
export const swapAlonePart = (a, s) => tapPart("Swap x and y, and get y² alone. Which line is right?", restr(`y² = ${overA(a)}`, "y", s), [
  restr(`y² = ${overA(isPlus(a) ? flipA(a) : negA(a))}`, "y", s), restr(`y² = ${overA(a)}`, "y", -s), restr(`y² = ${overA(a)}`, "x", s)], [
  swapHints(a, s)[0],
  hintLines("Now swap x and y. Swap in the restriction too, because its x becomes a y:", restr(`x = ${sqT(a, "y")}`, "y", s)),
  `We want y² alone. ${aloneHint(a)}`,
]);

/* which sign, and why. The sentence behind a wrong sign is never a reason for the right one */
export const signPart = (a, s, lead, more = []) => {
  const say = (k) => `the ${k > 0 ? "plus" : "minus"}, because ${domT("y", k)} for ${INV}`, m = isPlus(a) ? "no minus" : "a minus";
  return tapPart(`Which sign of the root do we keep for ${INV}, and why?`, say(s), [say(-s), `the ${isPlus(a) ? "plus" : "minus"}, because there is ${m} in front of x² in f`, `both signs, because a square root always gives two answers`], [
    ...lead, ONE_SIGN, ...more,
    "Look at your line in Step 1. The restriction on y shows which y-values the inverse may have. Keep the sign that gives those y-values.",
  ]);
};
/* the equation of f⁻¹. back = the hints before "write f⁻¹(x) in the place of y" */
export const inversePart = (a, s, back, ask = `What is ${FINV}?`) => tapPart(ask, fInv(signT(s), a), [fInv(signT(-s), a), fInv(signT(s), isPlus(a) ? flipA(a) : negA(a)), fInv(PM, a)], back);
export const THIS_INV = `The y that now stands alone is the inverse. So write ${FINV} in the place of y.`;

/* the worked solution */
export const parabolaSteps = (a, s) => [
  { s: restr(`y = ${sqT(a)}`, "x", s), r: "write y in the place of f(x)" },
  { s: restr(`x = ${sqT(a, "y")}`, "y", s), r: "swap x and y, in the restriction too" },
  { s: nw(`y² = ${overA(a)}`), r: undoA(a) },
  { s: nw(`y = ${rootT(PM, a)}`), r: "take the square root on both sides: two signs" },
  { s: fInv(signT(s), a), r: `${domT("y", s)}, so we keep the ${s > 0 ? "plus" : "minus"}` },
];

/* ---------- the sketches ---------- f: y = ax² with x ≥ 0 or x ≤ 0 (side), and its mirror image x = ay² */
export const halfF = (a, side, more = {}) => ({ of: "x", a, side, role: "f", name: "f", ...more });
export const halfInv = (a, side, more = {}) => ({ of: "y", a, side, role: "pick", ...more });
/* null = no clear picture. inverse = the name of the curve that must be the mirror image of f */
export function curveSpec(curves, { inverse = null, ...more }) {
  const spec = { type: "relation", kind: "curves", ox: 0, oy: 0, curves, ...more };
  return verifyCurves(spec, inverse).ok ? spec : null;
}

/* ============================================================
   PARABOLAS IN TURNING POINT FORM (added with round inv4, 28 Dec 2026)
   ------------------------------------------------------------
   f(x) = (x − p)² + q or −(x − p)² + q on one half. g = { a: 1 or −1, p, q, s }, s = 1 for "x ≥ p", −1 for "x ≤ p".
   Megan's method (booklet p.129, 131 and 132): limit the domain at the x of the turning point; swap x and y,
   in the restriction too; take q over; square root; the restriction picks the sign; take p over last.
   The turning point (p ; q) belongs to f. On f⁻¹ it becomes the END POINT (q ; p), where the graph starts.
   With a = −1 the bracket and the x both change sides, so under the root stands q − x.
   The y-values of f⁻¹ are p or more (or p or less), NOT "0 or positive": it is y − p that is 0 or positive.
   ============================================================ */
/* "y ≥ −3" */
export const atT = (v, s, n) => nw(`${v} ${s > 0 ? "≥" : "≤"} ${C(n)}`);
/* "x − 3", "x + 3" */
export const lessP = (v, p) => `${v}${tailNum(-p)}`;
/* "(x + 3)²" */
export const brT = (v, p) => `(${lessP(v, p)})²`;
/* "−(x + 3)² − 4" */
export const tpT = ({ a, p, q }, v = "x") => `${a < 0 ? MINUS : ""}${brT(v, p)}${tailNum(q)}`;
/* a line with its restriction: "x = (y − 3)² + 5, y ≥ 3" */
export const restrAt = (line, v, s, n) => nw(`${line}, ${v} ${s > 0 ? "≥" : "≤"} ${C(n)}`);
/* what stands under the root: "x − 5", or "5 − x" when a = −1. x may be a number */
export const underTp = ({ a, q }, x = "x") => (a > 0 ? `${x}${tailNum(-q)}` : `${C(q)} ${MINUS} ${x}`);
export const rootTp = (sign, g, x) => `${sign}√(${underTp(g, x)})`;
export const fInvTp = (sign, g, p = g.p) => nw(`${FINV} = ${rootTp(sign, g)}${tailNum(p)}`);
/* a number that is added or taken away, with its sign: "+ 3", "− 3" */
export const signed = (n) => nw(`${n < 0 ? MINUS : "+"} ${C(Math.abs(n))}`);
/* "0 or positive" */
export const zeroOr = (s) => `0 or ${s > 0 ? "positive" : "negative"}`;

export const swapHintsTp = (g) => [
  hintLines("First write y in the place of f(x):", restrAt(`y = ${tpT(g)}`, "x", g.s, g.p)),
  "Now swap x and y. Write x where you see y, and write y where you see x. The numbers stay where they are.",
  "The restriction stands behind the comma. Swap there too: its x becomes a y.",
];
export const aloneHintTp = ({ a, p, q }) => (a > 0
  ? `Behind the bracket stands ${signed(q)}. Take it over to the other side of the =. Its sign changes.`
  : `Take the whole ${nw(MINUS + brT("y", p))} over to the left side of the =, and take the x over to the right side. Every sign you take over changes.`);
/* swap, and get the bracket squared alone, in one tap: "(y − 3)² = x − 5, y ≤ 3" */
export const swapAlonePartTp = (g) => {
  const line = (under, v, s) => restrAt(`${brT("y", g.p)} = ${under}`, v, s, g.p), right = underTp(g);
  return tapPart(`Swap x and y, and get ${nw(brT("y", g.p))} alone. Which line is right?`, line(right, "y", g.s),
    [line(g.a > 0 ? underTp({ a: 1, q: -g.q }) : underTp({ a: 1, q: g.q }), "y", g.s), line(right, "y", -g.s), line(right, "x", g.s)], [
      swapHintsTp(g)[0],
      hintLines("Now swap x and y. Swap in the restriction too, because its x becomes a y:", restrAt(`x = ${tpT(g, "y")}`, "y", g.s, g.p)),
      `We want ${nw(brT("y", g.p))} alone. ${aloneHintTp(g)}`,
    ]);
};
export const rootLineTp = (g) => hintLines("Take the square root on both sides. A square root gives two signs:", nw(`${lessP("y", g.p)} = ${rootTp(PM, g)}`));

/* which sign, and why. Janko's inv3 note (27 Dec 2026): first the restriction that we work with now, and what it does to
   the y-values of f⁻¹. Here that is one step longer: y ≥ −3 means that y + 3 is 0 or positive.
   short = the restriction and what it means in one hint */
export const signHintsTp = ({ s, p }, line, short = false) => {
  const y = nw(lessP("y", p)), now = `Remember, the restriction on f is now ${atT("x", s, p)}. For ${INV}, we swap x and y. So for ${INV}:`;
  const means = `y is ${C(p)} or ${s > 0 ? "bigger" : "smaller"}. So ${y} is ${zeroOr(s)}.`;
  return [...(short ? [hintLines(now, atT("y", s, p), means)] : [hintLines(now, atT("y", s, p)), means]),
    `Look at ${line}. The left hand side is ${y}, and the range of ${INV} is ${atT("y", s, p)}. That means: for all the y-values we may use, ${y} is ${zeroOr(s)}. If the left hand side is always ${zeroOr(s)}, then the right hand side must also always be ${zeroOr(s)}. That means we must use the ${s > 0 ? "positive" : "negative"} sign for the square root.`];
};
/* a wrong sign never has a reason that is good for the right one */
export const signPartTp = (g, hints) => {
  const { s, p } = g, say = (k) => `the ${k > 0 ? "plus" : "minus"}, because ${atT("y", k, p)} for ${INV}`;
  const slip = s > 0 ? (p < 0 ? `the minus, because ${C(p)} is negative` : "the minus, because there is a minus in the bracket")
    : (p > 0 ? `the plus, because ${C(p)} is positive` : "the plus, because there is a plus in the bracket");
  return tapPart(`Which sign of the root do we keep for ${INV}, and why?`, say(s), [say(-s), slip, "both signs, because a square root always gives two answers"], hints);
};
/* the equation of f⁻¹ */
export const takeP = (p) => `We want y alone. Next to y stands ${signed(-p)}. Take it over to the other side of the =. Its sign changes.`;
export const inversePartTp = (g, back) => tapPart(`What is ${FINV}?`, fInvTp(signT(g.s), g),
  [fInvTp(signT(-g.s), g), fInvTp(signT(g.s), g, -g.p), g.a > 0 ? fInvTp(PM, g) : fInvTp(signT(g.s), { ...g, a: 1 })], back);

/* the domain and the range */
export const domRanAt = (x, y) => `domain: ${atT("x", ...x)}<br>range: ${atT("y", ...y)}`;
export const squareHint = (p) => `A square is never negative. So ${nw(brT("x", p))} is 0 or positive.`;
export const rangePartTp = ({ a, p, q }) => tapPart("What is the range of f?", atT("y", a, q), [atT("y", -a, q), atT("y", a, 0), atT("y", a, p)], [
  "The range is all the y-values of f.",
  a > 0 ? squareHint(p) : `${squareHint(p)} But there is a minus in front of it. So ${nw(MINUS + brT("x", p))} is 0 or negative.`,
  `At the turning point, the bracket is 0, and y is ${C(q)}. Are the other y-values of f bigger or smaller than that?`]);
export const bothPartTp = ({ a, p, q, s }, stepOfRange) => tapPart(`What are the domain and the range of ${INV}?`, domRanAt([a, q], [s, p]),
  [domRanAt([s, p], [a, q]), domRanAt([a, q], [-s, p]), domRanAt([-a, q], [s, p])], [
    `To get ${INV}, we swap x and y. So the domain and the range swap too.`,
    `The domain of ${INV} is the same as the range of f. That is your answer in Step ${stepOfRange}. Write x in the place of y.`,
    `The range of ${INV} is the same as the domain of f. It stands in the question. Write y in the place of x.`]);

/* the worked solution */
export const tpSteps = (g) => {
  const { a, p, q, s } = g, y = lessP("y", p);
  return [
    { s: restrAt(`y = ${tpT(g)}`, "x", s, p), r: "write y in the place of f(x)" },
    { s: restrAt(`x = ${tpT(g, "y")}`, "y", s, p), r: "swap x and y, in the restriction too" },
    { s: nw(`${brT("y", p)} = ${underTp(g)}`), r: a > 0 ? `take the ${signed(q)} over: its sign changes` : "take the bracket to the left and the x to the right: their signs change" },
    { s: nw(`${y} = ${rootTp(PM, g)}`), r: "take the square root on both sides: two signs" },
    { s: nw(`${y} = ${rootTp(signT(s), g)}`), r: `${atT("y", s, p)}, so ${nw(y)} is ${zeroOr(s)}: keep the ${s > 0 ? "plus" : "minus"}` },
    { s: fInvTp(signT(s), g), r: `take the ${signed(-p)} over: its sign changes` },
  ];
};
/* the sketches: half of f, and a half on its side that starts at (x ; y) */
export const halfTp = ({ a, p, q, s }, more = {}) => halfF(a, s, { p, q, ...more });
export const sideAt = (a, side, [x, y], more = {}) => halfInv(a, side, { p: x, q: y, ...more });

/* ============================================================
   HYPERBOLAS (added with round inv5, 29 Dec 2026)
   ------------------------------------------------------------
   f(x) = a/(x − p) + q, g = { a, p, q }. The minus of a negative a stays on top of the fraction.
   Megan's method (booklet p.133 to 135, 2027 lesson 8): switch x and y and show the steps. The asymptotes swap
   (x = p, y = q becomes x = q, y = p), and so do the domain (x ≠ p) and the range (y ≠ q). f is one-to-one, so
   there is no restriction. With p = 0 and q = 0, f is its own inverse.
   The working: x = a/(y − p) + q · x − q = a/(y − p) · (x − q)(y − p) = a · y − p = a/(x − q) · f⁻¹(x) = a/(x − q) + p
   ============================================================ */
/* "8/(x − 3)" (stacked) and "8/(x − 3) + 5" */
export const hypFrac = (a, v, p) => wideFrac(typeof a === "number" ? C(a) : a, lessP(v, p));
export const hypT = ({ a, p, q }, v = "x") => `${hypFrac(a, v, p)}${tailNum(q)}`;
export const invHyp = ({ a, p, q }) => ({ a, p: q, q: p });
export const fHyp = (g) => nw(`f(x) = ${hypT(g)}`);
export const fInvHyp = (g) => nw(`${FINV} = ${hypT(g)}`);      // g = the inverse itself: invHyp(…)
/* "x = 3 and y = −5" */
export const asyT = (p, q) => `${nw(`x = ${C(p)}`)} and ${nw(`y = ${C(q)}`)}`;
/* "x ∈ ℝ, x ≠ 3" */
export const notT = (v, n) => nw(`${v} ∈ ℝ, ${v} ≠ ${C(n)}`);
export const domRanNot = (p, q) => `domain: ${notT("x", p)}<br>range: ${notT("y", q)}`;
export const NO_ZERO = "We cannot divide by 0. So the bottom of the fraction may never be 0.";
export const NEVER_ZERO = "The fraction has a number on top, and that number is not 0. So the whole fraction can never be 0.";

export const swapHintsHyp = (g) => [
  hintLines("First write y in the place of f(x):", nw(`y = ${hypT(g)}`)),
  "Now swap x and y. Write x where you see y, and write y where you see x. The numbers stay where they are.",
];
export const takeQHint = ({ q }) => `Behind the fraction stands ${signed(q)}. Take it over to the other side of the =. Its sign changes.`;
/* the asymptotes of f⁻¹. from = where the learner found those of f */
export const asySwapPart = ({ p, q }, from) => tapPart(`What are the asymptotes of ${INV}?`, asyT(q, p), [asyT(p, q), asyT(-q, -p), asyT(q, -p)], [
  `To get ${INV}, we swap x and y. So the two asymptotes swap too.`,
  hintLines("The letters change places, and each number stays with its line:", "a line x = … becomes a line y = …", "a line y = … becomes a line x = …"),
  `Do this with your two asymptotes ${from}. Their signs stay the same.`]);

/* the worked solution */
export const hypSteps = (g) => {
  const { a, p, q } = g, y = nw(lessP("y", p)), x = nw(lessP("x", q));
  return [
    { s: nw(`y = ${hypT(g)}`), r: "write y in the place of f(x)" },
    { s: nw(`x = ${hypT(g, "y")}`), r: "swap x and y" },
    { s: nw(`${lessP("x", q)} = ${hypFrac(a, "y", p)}`), r: `take the ${signed(q)} over: its sign changes` },
    { s: nw(`(${lessP("x", q)})(${lessP("y", p)}) = ${C(a)}`), r: `multiply both sides by ${y}, to get it out of the bottom` },
    { s: nw(`${lessP("y", p)} = ${hypFrac(a, "x", q)}`), r: `divide both sides by ${x}` },
    { s: fInvHyp(invHyp(g)), r: `take the ${signed(-p)} over: its sign changes` },
  ];
};
/* null = no clear picture. inverse = the name of the curve that must be the mirror image of f */
export function hypSpec(curves, { inverse = null, ...more }) {
  const spec = { type: "relation", kind: "hyperbolas", ox: 0, oy: 0, curves, ...more };
  return verifyHyperbolas(spec, inverse).ok ? spec : null;
}
/* the same, with the origin moved a little until every number and arrow has a clear place. It starts with the origin and
   the middle of the graph equally far from the middle of the frame. at = that middle (x ; y) */
const MOVES = [0, 1, -1, 2, -2].flatMap((i) => [0, 1, -1, 2, -2].map((j) => [i * 0.6, j * 0.6])).sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
export function hypSpecNear(curves, [x, y], more, from = 0) {
  for (let k = from; k < MOVES.length; k++) { const [i, j] = MOVES[k], spec = hypSpec(curves, { ...more, ox: i - x / 2, oy: j - y / 2 }); if (spec) return spec; }
  return null;
}

/* ============================================================
   REFLECTIONS, AND A ROOT GRAPH WITH A HYPERBOLA (added with round inv6, 29 Dec 2026)
   ------------------------------------------------------------
   Megan's rules (booklet p.119, 2027 lesson 8): in the x-axis −f(x), in the y-axis f(−x), in the line y = x f⁻¹(x).
   Her exam question (p.136 to 138, eg.2): f(x) = √(kx) and g(x) = m/x with x > 0 meet at A. Set them equal, square
   both sides, get rid of the fraction, x³ = …, cube root. f⁻¹(x) = x²/k with x ≥ 0, because the range of f is y ≥ 0.
   A = (s ; t) is chosen first: k = t²/s and m = s·t, so x³ = m²/k = s³ has one answer.
   ============================================================ */
/* "√(12x)". u = what stands behind the number, sign = "" or "−" */
export const rootK = (k, { sign = "", under = "" } = {}) => `${sign}√(${under}${k}x)`;
export const sqOver = (k, top = "x²") => wideFrac(top, C(k));
export const invRootT = (k, s = 1, top = "x²") => nw(`${FINV} = ${sqOver(k, top)}, x ${s > 0 ? "≥" : "≤"} 0`);
export const yIs = (t) => nw(`y = ${t}`);
/* why each mirror does what it does. at = the letters of the point */
export const MIRRORS = {
  x: { name: "the x-axis", point: (a, b) => [a, -b], line: "(x ; −y)",
    why: "The x-axis is the mirror, and it lies flat. So a point moves straight up or straight down, to the other side of the mirror. It does not move left or right.",
    so: "So x stays the same, and y changes its sign." },
  y: { name: "the y-axis", point: (a, b) => [-a, b], line: "(−x ; y)",
    why: "The y-axis is the mirror, and it stands straight up. So a point moves straight to the left or straight to the right, to the other side of the mirror. It does not move up or down.",
    so: "So y stays the same, and x changes its sign." },
  s: { name: `the line ${nw("y = x")}`, point: (a, b) => [b, a], line: "(y ; x)",
    why: `The line ${nw("y = x")} is the mirror. In this mirror, the x-axis and the y-axis change places. So right becomes up, left becomes down, and the other way round.`,
    so: "So x and y swap. Each number keeps its own sign." },
};
/* f⁻¹ of √(kx), with its restriction. last = the hint about the restriction */
export const invRootPart = (k, last) => tapPart(`What is ${FINV}, with its restriction?`, invRootT(k), [invRootT(k, -1), invRootT(k * k), nw(`${FINV} = ${k}x², x ≥ 0`)], [
  hintLines("Write y in the place of f(x), and then swap x and y:", nw(`x = √(${k}y)`)),
  hintLines("y stands under a root. The opposite of a root is a square. So square both sides. The root falls away, and what stood under it stays the same:", nw(`x² = ${k}y`)),
  `Now y is multiplied by ${k}. Do the opposite: divide both sides by ${k}. ${THIS_INV}`,
  last]);
export const ROOT_RANGE = `f gives only y-values that are 0 or positive. For ${INV}, we swap x and y. So the x-values of ${INV} may also only be 0 or positive. Write that restriction behind a comma.`;
export const invRootSteps = (k) => [
  { s: nw(`x = √(${k}y)`), r: "write y in the place of f(x), and swap x and y" },
  { s: nw(`x² = ${k}y`), r: "square both sides: the root falls away" },
  { s: invRootT(k), r: `divide both sides by ${k}. The range of f is ${nw("y ≥ 0")}, so the domain of ${INV} is ${nw("x ≥ 0")}` },
];

/* ---------- the pairs A = (s ; t) ----------
   Left out: s = t (a swap slip looks right), k = 1, her own pairs (√x with 1/x, √(2x) with 4/x, √(3x) with 9/x: all
   of them have s = t), t = 4s and more (A would lie on top of the y-axis), and (6 ; 12) of the concept card */
export const MEETS = [];
for (let s = 2; s <= 12; s++) for (let t = 2; t <= 12; t++) { const k = (t * t) / s; if (s !== t && k % 1 === 0 && k > 1 && t < 4 * s && !(s === 6 && t === 12)) MEETS.push({ s, t, k, m: s * t }); }
const meetSeen = new Map();
/* f(x) = √(kx) and the branch of g(x) = m/x with x > 0, to scale, with their point A. text = "A" or "A(3 ; 6)".
   null = no clear picture */
export function meetSpec({ s, t, k, m }, text, { w = 288, h = 116 } = {}) {
  const key = [s, t, text, w, h].join(); if (meetSeen.has(key)) return meetSeen.get(key);
  let found = null;
  for (const [a, b] of [[0.36, 0.5], [0.42, 0.46], [0.3, 0.55], [0.5, 0.4], [0.25, 0.6], [0.25, 0.68], [0.2, 0.5]]) for (const x0 of [28, 40, 60]) for (const y0 of [22, 30]) {
    if (found) break;
    const unit = Math.min((a * (w - x0)) / s, (b * (h - y0)) / t);
    if (unit * Math.min(s, t) < 18) continue;      // A must stand clear of both axes
    found = curveSpec([{ of: "y", a: 1 / k, side: 1, role: "f", name: "f" }, { of: "xy", a: m, side: 1, role: "pick", name: "g" }], { w, h, unit, ox: (x0 - w / 2) / unit, oy: (y0 - h / 2) / unit,
      dots: [{ x: s, y: t, text, meet: true }], say: "A sketch to scale of f, a root graph that starts at O, and g, one branch of a hyperbola. They cut each other in the point A." });
  }
  meetSeen.set(key, found); return found;
}

/* ============================================================
   EXPONENTIALS AND LOGS (added with round inv7, 29 Dec 2026)
   ------------------------------------------------------------
   Megan's method (booklet p.139 to 143, 2027 lesson 9): write y, swap x and y, label B, A and P, write the log.
     y = bˣ · x = bʸ · B = b, A = x, P = y · log_b(x) = y · f⁻¹(x) = log_b(x)
   A fraction base has two ways, and NO log law: (1/b)ˣ gives log_(1/b)(x), and b⁻ˣ gives −y = log_b(x), so −log_b(x).
   Learners have not done the log laws: a log only asks "which power of B gives A?".
   The asymptote y = 0 becomes x = 0, and the domain (all real x) and the range (y > 0) swap.
   log_(1/b)(x) = −log_b(x) is TRUE: never offer both in one tap step when one of them is right.
   A base here is { b, s }: s = 1 for b itself, s = −1 for 1/b (the same as in relation-graph.js, "exponentials").
   ============================================================ */
/* her fraction base: a stacked fraction in tall brackets, with the power at the top of the bracket */
const tallBr = (t) => `<span style="display:inline-block;transform:scaleY(1.9);vertical-align:middle">${t}</span>`;
export const fracPow = (b, ex) => nw(`${tallBr("(")}${frac("1", C(b))}${tallBr(")")}<sup style="position:relative;top:-.85em">${ex}</sup>`);
/* "8ˣ" or "(1/8)ˣ" */
export const powT = ({ b, s = 1 }, ex = "x") => (s > 0 ? pow(C(b), ex) : fracPow(b, ex));
/* the base as it stands in a log, and in a BAP list: "8", "1/8" */
export const baseT = ({ b, s = 1 }) => (s > 0 ? C(b) : `1/${C(b)}`);
export const logT = (base, x = "x") => logOf(typeof base === "string" ? base : baseT(base), x);
export const X_REAL = nw("x ∈ ℝ"), Y_REAL = nw("y ∈ ℝ"), X_POS = nw("x &gt; 0"), Y_POS = nw("y &gt; 0");
export const domRan = (dom, ran) => `domain: ${dom}<br>range: ${ran}`;
export const bapList = (B, A, P) => [`B = ${B}`, `A = ${A}`, `P = ${P}`].join("<br>");
export const BAP_WORDS = hintLines("Think of BAP. B = Base, A = Answer, P = Power:", BAP_RULE);
export const PUT_IN = "Put each part in the place of its letter. The base is written small, at the bottom of the log.";
export const logAsks = (b, x = "x") => `A log only asks a question: which power of ${b} gives ${x}?`;
/* a tap step on lines of working. right and wrongs = [label, y as a function of x]. A wrong line with the same values as the right
   one is thrown out, however different it looks: log_(1/b)(x) and −log_b(x) are the same function */
const TRY_X = [-1.5, 0.3, 0.7, 1.7, 3.6, 9.2];
const sameFn = (f, g, at) => at.every((x) => { const a = f(x), b = g(x); return Number.isFinite(a) && Number.isFinite(b) ? Math.abs(a - b) < 1e-9 * (1 + Math.abs(a)) : !Number.isFinite(a) && !Number.isFinite(b); });
// at = the x-values that are tried. With a shift (inv8) they must lie where both functions exist: tryAt(q)
export const linePart = (ask, [right, f], wrongs, hints, at = TRY_X) => tapPart(ask, right, wrongs.filter(([, g]) => !sameFn(f, g, at)).map(([label]) => label), hints);
export const logV = (b, x) => Math.log(x) / Math.log(b);      // NaN where the log does not exist
/* "write y, then swap". line(x) = the right side with that letter in it */
export const swapHintsExp = (fn, line, what) => [
  hintLines(`First write y in the place of ${fn}(x):`, nw(`y = ${line("x")}`)),
  `Now swap x and y. Write x where you see y, and write y where you see x. ${what} stays where it is.`,
];

/* ---------- the sketches ---------- */
export const expF = ({ b, s = 1 }, more = {}) => ({ of: "x", b, s, role: "f", name: "f", ...more });
export const expInv = ({ b, s = 1 }, more = {}) => ({ of: "y", b, s, role: "pick", ...more });
/* null = no clear picture. inverse and of = the names of two curves that must be mirror images of each other */
export function expSpec(curves, { inverse = null, of = "f", ...more }) {
  const spec = { type: "relation", kind: "exponentials", ox: 0, oy: 0, curves, ...more };
  return verifyExponentials(spec, inverse, of).ok ? spec : null;
}
/* the same, with the origin moved a little (in px) until everything has a clear place. ox and oy = where it starts */
export function expSpecNear(curves, { ox = 0, oy = 0, ...more }) {
  for (const [i, j] of MOVES) { const spec = expSpec(curves, { ...more, ox: ox + i / 1.5, oy: oy + j / 1.5 }); if (spec) return spec; }
  return null;
}

/* ============================================================
   EXPONENTIALS AND LOGS WITH SHIFTS (added with round inv8, 29 Dec 2026)
   ------------------------------------------------------------
   f(x) = b^(x − p) + q, g = { b, s, p, q }. Megan's worked page (booklet p.141, "more challenging problem",
   f(x) = 3^(x+1) − 2) goes in this order:
     x = 3^(y+1) − 2 · x + 2 = 3^(y+1) · B = 3, A = x + 2, P = y + 1 · log₃(x + 2) = y + 1 · y = log₃(x + 2) − 1
   So the power must stand alone BEFORE the log is written. A is the whole side with the x, P is the whole exponent.
   A number in front (2·3ˣ) is divided away first. Still NO log law.
   The asymptote y = q becomes x = q, and the range y > q becomes the domain x > q: a domain comes only from that swap.
   Never deal |p| = |q|: a slip then looks right.
   ============================================================ */
/* "3^(x + 1) − 2" */
export const expT = (g, v = "x") => `${powT(g, lessP(v, g.p))}${tailNum(g.q)}`;
export const expV = ({ b, s = 1, p, q }, x) => b ** (s * (x - p)) + q;
/* "log₃(x + 2) − 1" = the inverse of expT(g) */
export const logShiftT = (g, x = lessP("x", g.q)) => `${logT(g, x)}${tailNum(g.p)}`;
/* "y > −2". n = the number, w = the sign */
export const moreT = (v, n, w = "&gt;") => nw(`${v} ${w} ${C(n)}`);
/* x-values on both sides of where the logs of q and −q start */
export const tryAt = (q) => [-1.5, -0.4, 0.15, 0.6, 0.9, ...[0.3, 0.7, 1.7, 3.6, 9.2, 21.5].map((d) => Math.abs(q) + d)];
/* a log of a fraction, with brackets as tall as the fraction: log₃(x/2) */
export const logFracT = (b, top, bottom) => nw(`log<sub>${b}</sub>${tallBr("(")}${frac(top, C(bottom))}${tallBr(")")}`);
export const takeOver = (n, where) => `${where} stands ${signed(n)}. Take it over to the other side of the =. Its sign changes.`;
export const WHOLE_BR = "The whole answer goes inside the bracket.";
/* the asymptote of an inverse, by swapping. of = the function whose asymptote y = … is known */
export const swapLineHints = (fn, of) => [
  `${fn} is the inverse of ${of}. So we swap x and y, and the asymptote swaps too.`,
  hintLines("The letter changes, and the number stays the same. Its sign stays the same too:", "a line y = … becomes a line x = …"),
];

/* ---------- a retry is never the same question again (moved here from inv10 with round inv11) ----------
   A retry gets other numbers than the try before it (foreman review, 31 Dec). Where a neighbour leaves only one graph, it gets at least
   other signs. Never under a seed: the same seed must always give the same question. */
const numbersOf = (g) => JSON.stringify(Object.entries(g).filter(([, v]) => typeof v === "number" || Array.isArray(v)));
const allOf = (g) => JSON.stringify({ ...g, spec: 0 });
export const freshDeal = (deal) => { let last = null; return () => { let g = deal(); if (isSeeded()) return g; for (let i = 0; last && i < 24 && (i < 12 ? numbersOf(g) === numbersOf(last) : allOf(g) === allOf(last)); i++) g = deal(); last = g; return g; }; };
