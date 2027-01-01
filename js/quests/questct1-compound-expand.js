/* ============================================================
   GRADE 12 · TRIGONOMETRY · ct1: Compound angles: expand and compress
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the first round of the chapter. Built 1 Jan 2027 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  expandSin     expand sin(x + n°)
     2  expandCos     expand cos(3x − y)
     3  foldSin       sin 5x · cos 2x + cos 5x · sin 2x = sin(5x + 2x) = sin 7x
     4  foldCos       cos 70° · cos 12° − sin 70° · sin 12°, type the angle
     5  foldSinMixed  a sin one with its factors in a changed order
     6  foldCosMixed  a cos one with the sin · sin term first
     7  foldBrackets  the angles are brackets themselves, and the letter cancels (the IEB closer)

   The one idea: a compound angle is two angles added or subtracted inside ONE sin or cos. Four formulas open it. Read from
   right to left, the same four fold it up again. Her working: expand = one line, fold up = two lines (the bracket, then the angle).
   Problems 4 and 6 are alike, so they never share their two numbers: a + b is even in problem 4 and odd in problem 6.
   Left out on purpose: reductions first and special angles (ct2), splitting 75° (ct3), equal angles (ct4), "in terms of p" (ct8).
   ============================================================ */
import { pick, randInt } from "../ui.js";
import { guarded, inSteps, hintLines, tapPart, calcPart } from "./_seq12.js";
import { bold, eqn, longTap, freshDeal } from "./_inv12.js";
import { deg, mult, degLetter, pinkA, LA, LB, sg, trig, times, both, inOne, ratioT, other, betweenSign, termOne, termTwo, expanded, formula, trigPart,
  plainDeg, isNever, dealAngles, ALTERNATE, SEPARATE, isAB, whereAB, putA, signWhy } from "./_trig12.js";

/* concept ids (js/concepts/trig12.js) */
const CON = { sin: "trigSinAB", cos: "trigCosAB" };
const CON_FOLD = "trigFold";

const line = (s, r) => ({ s, r });
const grid = (part) => ({ layout: "grid2", ...part });
const coin = () => pick([1, -1]);
const EXPAND = (x) => `Expand:<br>${bold(x.t)}`;
const FOLD = (x) => `Write as one trig ratio:<br>${bold(x.t)}`;
const sumWord = (s) => (s > 0 ? "sum" : "difference");

/* ============================================================
   EXPAND (problems 1 and 2).  g = { a, b: angles, s: the sign inside the bracket }
   ============================================================ */
const sentence = (same, alternate) => `The signs are ${same ? "the same" : "opposite"}, and sin and cos ${alternate ? "alternate" : "are separate"}`;
/* two hints, or the same lines as one hint (a step has at most 4 hints) */
const oneOrTwo = (one, x, y) => (one ? [hintLines(...x, ...y)] : [hintLines(...x), hintLines(...y)]);
const expandParts = (fn, { a, b, s }) => {
  const isSin = fn === "sin", bs = betweenSign(fn, s), one = termOne(fn, a, b), right = expanded(fn, a, s, b), two = termTwo(fn, a, b);
  // slips in the first term. The second term of a cos formula may never stand here: it is not wrong, it only comes later
  const firsts = isSin ? [times(trig("sin", a), trig("sin", b)), times(trig("cos", a), trig("cos", b)), times(trig("sin", a), trig("cos", a))]
    : [times(trig("cos", a), trig("sin", b)), times(trig("sin", a), trig("cos", b)), times(trig("cos", a), trig("sin", a))];
  return [
    tapPart(`Compare the sign inside the bracket with the sign between the two terms. Which sentence is true for the ${fn} formula?`, sentence(isSin, isSin), [[true, true], [true, false], [false, true], [false, false]].map((o) => sentence(...o)).filter((o) => o !== sentence(isSin, isSin)), [
      `The bracket holds two angles, ${a.t} and ${b.t}, with a ${sg(s)} between them. Two angles that are added or subtracted inside one sin or cos are called a compound angle.`,
      "Compound angles with sin keep the same sign as the sign inside the bracket. Compound angles with cos use the opposite sign of the sign inside the bracket.",
      ...(isSin ? [hintLines(`sin is not a number, so it does not multiply into the bracket. ${inOne(fn, a, s, b).t} is not the same as:`, both(trig("sin", a), s, trig("sin", b)).t, "So we need a formula.")] : []),
      ...oneOrTwo(isSin, ["Here is the formula. One sign stands inside the bracket on the left hand side. The other sign stands between the two terms on the right hand side:", formula(fn, s)],
        ["Now compare the two terms with each other. Alternate means that sin and cos change places in the second term:", ALTERNATE, "Separate means that cos stands with cos, and sin stands with sin:", SEPARATE])]),
    trigPart(`Now use the ${fn} formula to expand. What is the first term?`, one, firsts, [
      hintLines(`The first term of the formula is ${isSin ? "sin of the first angle times cos of the second angle" : "cos of the first angle times cos of the second angle"}:`, eqn(termOne(fn, LA, LB).t)),
      hintLines("A is the first angle in the bracket, and B is the second angle. In our question:", ...isAB(a, b)),
      hintLines(`Write ${a.t} in the place of ${LA.t}:`, eqn(termOne(fn, pinkA(a), LB).t), `Now write ${b.t} in the place of ${LB.t}.`)]),
    trigPart("Now add the second term. What is the whole line?", right, [
      both(one, -bs, two), both(one, bs, times(trig(other(fn), a), trig("cos", b))), both(trig(fn, a), s, trig(fn, b))], [
      `The bracket in the question has a ${sg(s)}. ${isSin ? "In a sin formula the signs are the same. So the sign between the two terms is the same as the sign inside the bracket." : "In a cos formula the signs are opposite. So the sign between the two terms is not the same as the sign inside the bracket."}`,
      hintLines(isSin ? `sin and cos alternate. The first term is ${eqn("sin · cos")}. So the second term is ${eqn("cos · sin")}:` : `sin and cos are separate. The first term is ${eqn("cos · cos")}. So the second term is ${eqn("sin · sin")}:`, eqn(termTwo(fn, LA, LB).t)),
      hintLines(`Write ${a.t} in the place of ${LA.t}:`, eqn(termTwo(fn, pinkA(a), LB).t), `Now write ${b.t} in the place of ${LB.t}.`),
      "Write the first term from Step 2. Then write the sign between the two terms. Then write the second term."]),
  ];
};
const longExpand = (fn) => (g) => { const { a, b, s } = g, q = inOne(fn, a, s, b), right = expanded(fn, a, s, b).t; return longTap(CON[fn], EXPAND(q), expandParts(fn, g), { answerLabel: right, solution: [
  line(formula(fn, s), fn === "sin" ? "the sin formula: the signs are the same, and sin and cos alternate" : "the cos formula: the signs are opposite, and sin and cos are separate"),
  line(isAB(a, b).join(" and "), "A is the first angle in the bracket, and B is the second angle"),
  line(`${q.t} = ${right}`, `write ${a.t} in the place of A, and ${b.t} in the place of B, in both terms`),
] }); };
function dealExpandSin() {
  for (;;) { const n = randInt(5, 89); if (plainDeg(n) && !isNever("expandDeg", n)) return { a: mult(1, pick(["x", "y", "θ"])), b: deg(n), s: coin(), n }; }
}
function dealExpandCos() {
  const [v, w] = pick([["x", "y"], ["y", "x"], ["p", "q"], ["x", "θ"]]), k = randInt(3, 7), first = coin() > 0;
  return { a: mult(first ? k : 1, v), b: mult(first ? 1 : k, w), s: coin(), k, n: first ? 1 : 2 };
}

/* ============================================================
   FOLD UP (problems 3 to 7).  g = { fn, a, b, s: the sign inside the bracket, end: the last angle }
   ============================================================ */
/* the last step on the keypad */
const anglePart = (fn, { a, b, s, end }, before = []) => ({ ...calcPart(`So the expression is equal to ${fn} of how many degrees?`, "angle", end, [
  ...before,
  hintLines(before.length ? "Work out what is left inside the bracket:" : `Work out the ${sumWord(s)} inside the bracket:`, eqn(`${a.t} ${sg(s)} ${b.t}`)),
  `Only the angle changes. ${fn} stays in front of it. We stop there, because the question only asks for one trig ratio.`], { allowNeg: false }), took: `angle = ${end}°` });
/* the one-answer version: tap the one trig ratio */
const ratioOptions = (fn, { a, b, s, end }) => { const off = Math.round(a.f({ x: 0, θ: 0 }) - s * b.f({ x: 0, θ: 0 })), R = ratioT(fn, deg(end)); return trigPart("", R, [ratioT(other(fn), deg(end)), ratioT(fn, deg(off)), ratioT(other(fn), deg(off))], []).options; };
const endLine = (fn, end) => ratioT(fn, deg(end)).t;

/* ---------- 3. multiples of one letter ---------- */
function dealFoldSin() {
  const s = coin();
  for (;;) {
    const a = randInt(2, 9), b = randInt(2, 9), v = pick(["x", "y", "θ"]);
    if (a === b || a === 2 * b || b === 2 * a || isNever("foldMult", a, b) || (s < 0 && a - b < 2)) continue;
    return { fn: "sin", m: a, n: b, v, a: mult(a, v), b: mult(b, v), s, end: a + s * b };
  }
}
const bare = (fn, s) => ({ t: eqn(`${fn}(A ${sg(s)} B)`), f: (e) => inOne(fn, LA, s, LB).f(e) });
const foldSinParts = (g) => { const { m, n, v, a, b, s, end } = g, last = (k, fn = "sin", front = 1) => ratioT(fn, mult(k, v), front); return [
  grid(trigPart("This is the right hand side of one of the four formulas. What stands on the left hand side of that formula?", bare("sin", s), [bare("sin", -s), bare("cos", s), bare("cos", -s)], [
    "We read the formula from right to left. First we look at how sin and cos stand in the two terms. Then we look at the sign between the two terms.",
    hintLines("In a sin formula, sin and cos alternate:", ALTERNATE, "In a cos formula, sin and cos are separate:", SEPARATE),
    `The question has a ${sg(s)} between the two terms. In a sin formula, the sign inside the bracket is the same as the sign between the two terms. In a cos formula, these two signs are opposite.`])),
  grid(trigPart("Write the two angles inside one bracket. Which line is right?", inOne("sin", a, s, b), s > 0 ? [inOne("sin", a, -1, b), inOne("cos", a, 1, b), { t: eqn(`2 ${inOne("sin", a, 1, b).t}`), f: (e) => 2 * inOne("sin", a, 1, b).f(e) }] : [inOne("sin", a, 1, b), inOne("sin", b, -1, a), inOne("cos", a, -1, b)], [
    hintLines("You found the left hand side in Step 1. Here is the whole formula:", formula("sin", s)),
    hintLines(`${whereAB("sin")} So in our question:`, ...isAB(a, b)),
    putA("sin", a, s, b)])),
  grid(trigPart("Now work out the angle inside the bracket. What is the one trig ratio?", last(end), [last(m * n), last(m - s * n > 0 ? m - s * n : n - m), pick([last(end, "cos"), last(end, "sin", 2)])], [
    hintLines(`Work out the ${sumWord(s)} inside the bracket:`, eqn(`${a.t} ${sg(s)} ${b.t}`)),
    hintLines(`Both angles have the letter ${v}, so they are like terms. ${s > 0 ? "Add" : "Subtract"} the numbers in front of ${v}, and keep the ${v}:`, eqn(`${m} ${sg(s)} ${n}`)),
    "Only the angle changes. sin stays in front of it, and no number comes in front of sin."])),
]; };
const longFoldSin = (g) => { const { a, b, s, end, v } = g, q = expanded("sin", a, s, b), last = ratioT("sin", mult(end, v)).t; return longTap(CON_FOLD, FOLD(q), foldSinParts(g), { layout: "grid2", answerLabel: last, solution: [
  line(q.t, "sin and cos alternate, so this is a sin formula"),
  line(eqn(`= ${inOne("sin", a, s, b).t}`), "in a sin formula the signs are the same"),
  line(eqn(`= ${last}`), `work out the ${sumWord(s)} inside the bracket`),
] }); };

/* ---------- 4. cos, with numbers ---------- */
const abDeg = (fn) => ({ a, b, s, end }) => ({ fn, m: a, n: b, a: deg(a), b: deg(b), s, end });
const dealFoldCos = () => abDeg("cos")(dealAngles(coin(), (a, b) => (a + b) % 2 === 0));
const apart = (fn, a, s, b) => both(trig(fn, a), s, trig(fn, b));
const foldCosParts = (g) => { const { a, b, s } = g, bs = -s; return [
  tapPart("Is the one trig ratio a sin or a cos, and why?", "cos, because cos stands with cos, and sin stands with sin", ["sin, because cos stands with cos, and sin stands with sin", "cos, because sin and cos alternate", "sin, because sin and cos alternate"], [
    "Look at the two sides of the dot in each term. That shows which two ratios stand together.",
    hintLines("In a sin formula, sin and cos alternate:", ALTERNATE, "In a cos formula, sin and cos are separate:", SEPARATE)]),
  tapPart("Which sign goes inside the bracket, and why?", `The ${sg(s)}, because in a cos formula the signs are opposite`, [`The ${sg(bs)}, because in a cos formula the signs are the same`, `The ${sg(bs)}, because in a cos formula the signs are opposite`, `The ${sg(s)}, because a cos formula always has a ${sg(s)} inside the bracket`], [
    signWhy("cos", bs),
    hintLines("Here are the two cos formulas:", formula("cos", 1), formula("cos", -1)),
    `Take the formula with a ${sg(bs)} between the two terms, as in the question. Then read the sign inside the bracket of that formula.`]),
  trigPart("Write the two angles inside one bracket. Which line is right?", inOne("cos", a, s, b), [inOne("cos", a, -s, b), inOne("sin", a, s, b), apart("cos", a, s, b)], [
    hintLines(`${whereAB("cos")} So in our question:`, ...isAB(a, b)),
    putA("cos", a, s, b)]),
  anglePart("cos", g),
]; };
const longFold = (concept, show, parts, more) => (g) => { const { fn, a, b, s, end } = g, last = endLine(fn, end); return longTap(concept, FOLD(show(g)), parts(g), { layout: "grid2", options: ratioOptions(fn, g), answerLabel: last, solution: [...more(g),
  line(eqn(`= ${inOne(fn, a, s, b).t}`), fn === "sin" ? "in a sin formula the signs are the same" : "in a cos formula the signs are opposite"),
  line(eqn(`= ${last}`), `work out the ${sumWord(s)} inside the bracket`),
] }); };
const showCos = ({ a, b, s }) => expanded("cos", a, s, b);
const longFoldCos = longFold(CON_FOLD, showCos, foldCosParts, (g) => [line(showCos(g).t, "cos stands with cos, and sin stands with sin, so this is a cos formula")]);

/* ---------- 5. sin, with its factors in a changed order ----------
   form 1: cos B · sin A first   2: sin B · cos A in the second term   3: both. The term with the minus keeps its minus */
const dealSinMixed = () => ({ ...abDeg("sin")(dealAngles(coin())), form: randInt(1, 3) });
const showSinMixed = ({ a, b, s, form }) => both(form === 2 ? termOne("sin", a, b) : times(trig("cos", b), trig("sin", a)), s, form === 1 ? termTwo("sin", a, b) : times(trig("sin", b), trig("cos", a)));
/* what stands in the wrong order in the question (Janko, 1 Jan 2027: say it, and say what to do) */
const SWAPPED = {
  1: "In our given expression, the second term is already in this order. But in the first term we see that cos and sin are swapped around. Swap cos and sin around in the first term (while keeping each angle with its own trig function).",
  2: "In our given expression, we see that cos and sin are swapped around in the second term. Swap cos and sin around in the second term (while keeping each angle with its own trig function).",
  3: "In our given expression, we see that cos and sin are swapped around in both terms. Swap cos and sin around in both terms (while keeping each angle with its own trig function).",
};
const sinMixedParts = (g) => { const { a, b, s } = g, S = (x) => trig("sin", x), K = (x) => trig("cos", x); return [
  trigPart("Write the same expression in the order of the formula, first A and then B. Which line is right?", expanded("sin", a, s, b), [
    s < 0 ? both(times(S(b), K(a)), -1, times(K(b), S(a))) : both(times(S(a), S(b)), 1, times(K(a), K(b))),
    both(termOne("sin", a, b), -s, termTwo("sin", a, b)), both(times(S(a), K(a)), s, times(S(b), K(b)))], [
    hintLines(`${eqn(trig("sin", a).t)} and ${eqn(trig("cos", b).t)} are two numbers that multiply. Two numbers that multiply may change places, just like:`, eqn("2 · 3 = 3 · 2"), "So sin and cos may change places inside a term, each with its own angle. The sign in front of the term does not change."),
    hintLines("Each term has one sin and one cos. So sin and cos alternate, and this is a sin formula:", formula("sin", s), "We need to manipulate the given expression into this formula's format (focus on the ordering of sin and cos)."),
    hintLines("Look at the first term of the question. A is the angle after sin, and B is the angle after cos. So in our question:", ...isAB(a, b)),
    hintLines("In the second term <b>of the formula</b>, cos stands first and then sin:", eqn(termTwo("sin", LA, LB).t), SWAPPED[g.form])]),
  trigPart("Write the two angles inside one bracket. Which line is right?", inOne("sin", a, s, b), [s < 0 ? inOne("sin", b, -1, a) : apart("sin", a, s, b), inOne("sin", a, -s, b), inOne("cos", a, s, b)], [
    signWhy("sin", s),
    putA("sin", a, s, b),
    ...(s < 0 ? [`With a −, the order matters: ${eqn("A − B")} is not the same as ${eqn("B − A")}. So A must stand first in the bracket.`] : [])]),
  anglePart("sin", g),
]; };
const longSinMixed = longFold(CON_FOLD, showSinMixed, sinMixedParts, (g) => [
  line(showSinMixed(g).t, "sin and cos alternate, so this is a sin formula"),
  line(`= ${expanded("sin", g.a, g.s, g.b).t}`, "sin and cos change places inside a term, and the sign of the term stays the same")]);

/* ---------- 6. cos, with the sin · sin term first ---------- */
const dealCosMixed = () => abDeg("cos")(dealAngles(coin(), (a, b) => (a + b) % 2 === 1));
const showCosMixed = ({ a, b, s }) => both(termTwo("cos", a, b), 1, termOne("cos", a, b), -s);
const cosMixedParts = (g) => { const { a, b, s } = g, bs = -s, S = (x) => trig("sin", x), K = (x) => trig("cos", x), ss = eqn(termTwo("cos", a, b).t), cc = eqn(termOne("cos", a, b).t); return [
  trigPart("Write the same expression in the order of the formula. Which line is right?", expanded("cos", a, s, b), [
    both(termOne("cos", a, b), -bs, termTwo("cos", a, b)), both(times(K(a), S(b)), bs, times(S(a), K(b))), bs < 0 ? both(termOne("cos", a, b), 1, termTwo("cos", a, b), -1) : both(times(K(a), S(a)), 1, times(K(b), S(b)))], [
    hintLines("Two terms may change places if each term keeps its own sign. For example:", eqn(bs < 0 ? "−2 + 3 = 3 − 2" : "2 + 3 = 3 + 2")),
    hintLines(`sin stands with sin, and cos stands with cos. So this is a cos formula. In a cos formula, the ${eqn("cos · cos")} term stands first:`, SEPARATE),
    bs < 0 ? hintLines("In the given expression, the sin · sin term stands at the beginning of the line, and it has a − in front of it:", eqn(`−${termTwo("cos", a, b).t}`), "So we can see that this term is negative. Thus, when we swap the 2 terms (sin · sin and cos · cos), we should use a − sign between the 2 terms.")
      : hintLines("In the given expression, the sin · sin term stands at the beginning of the line:", ss, "There is no sign in front of it, but we can see that the term is positive. Thus, when we swap the 2 terms (sin · sin and cos · cos), we should use a + sign between the 2 terms.")]),
  trigPart("Write the two angles inside one bracket. Which line is right?", inOne("cos", a, s, b), [inOne("cos", a, -s, b), inOne("sin", a, s, b), apart("cos", a, s, b)], [
    signWhy("cos", bs, "Your line from Step 1"),
    hintLines(`${whereAB("cos")} So in your line from Step 1:`, ...isAB(a, b)),
    putA("cos", a, s, b)]),
  anglePart("cos", g),
]; };
const longCosMixed = longFold(CON_FOLD, showCosMixed, cosMixedParts, (g) => [
  line(showCosMixed(g).t, "sin stands with sin, and cos stands with cos, so this is a cos formula"),
  line(`= ${expanded("cos", g.a, g.s, g.b).t}`, "the two terms change places, and each term keeps its own sign")]);

/* ---------- 7. the angles are brackets, and the letter cancels ----------
   s = −1: (n° + θ) − (m° + θ).   s = 1: (n° + θ) + (m° − θ), or (n° − θ) + (m° + θ).   ua, ub = the signs of the letter */
function dealBrackets() {
  const s = coin(), d = dealAngles(s), v = pick(["θ", "θ", "x"]), ua = s < 0 ? 1 : coin(), ub = s < 0 ? 1 : -ua;
  return { fn: pick(["sin", "cos"]), m: d.a, n: d.b, s, end: d.end, v, ua, ub, a: degLetter(d.a, ua, v), b: degLetter(d.b, ub, v) };
}
const showBrackets = ({ fn, a, b, s }) => expanded(fn, a, s, b);
const bracketParts = (g) => { const { fn, m, n, v, ua, ub, a, b, s, end } = g, isSin = fn === "sin", names = (x, y) => `${eqn(`A = ${x}`)} and ${eqn(`B = ${y}`)}`;
  // without the inner brackets. u1, t, u2 = the signs of the first letter, of the second number and of the second letter
  const open = (u1, t, u2) => ({ t: eqn(`${fn}(${m}° ${sg(u1)} ${v} ${sg(t)} ${n}° ${sg(u2)} ${v})`), f: (e) => trig(fn, { f: () => m + t * n + (u1 + u2) * e[v] }).f(e) });
  const swapped = isSin && s < 0 ? [names(b.t, a.t)] : [];        // in the other kinds B may also be called A, so that is not wrong
  return [
    tapPart("What are A and B?", names(a.t, b.t), [...swapped, names(`${m}°`, `${n}°`), names(`${m}°`, v), names(`${m}° ${sg(s)} ${n}°`, v)], [
      "Each angle in this question is a whole bracket. Everything inside that bracket belongs to the angle.",
      hintLines(isSin ? "sin and cos alternate, so this is a sin formula. Its first term is:" : "cos stands with cos, and sin stands with sin, so this is a cos formula. Its first term is:", eqn(termOne(fn, LA, LB).t)),
      `${isSin ? "So A is the whole bracket after sin in the first term, and B is the whole bracket after cos in the first term." : "So A is the whole bracket after the first cos, and B is the whole bracket after the second cos."} The letter ${v} is a part of the angle, so it comes along.`]),
    trigPart("Write A and B inside one big bracket. Which line is right?", inOne(fn, a, s, b), [inOne(fn, a, -s, b), inOne(other(fn), a, s, b), isSin && s < 0 ? inOne(fn, b, s, a) : apart(fn, a, s, b)], [
      hintLines(`${signWhy(fn, betweenSign(fn, s))} This is the formula:`, formula(fn, s)),
      hintLines(`Write the whole angle ${eqn(a.t)}, in its own bracket, in the place of ${LA.t}:`, inOne(fn, pinkA(a), s, LB).t),
      `Now write the whole angle ${eqn(b.t)} in the place of ${LB.t}. It also keeps its own bracket, because the sign in front of ${LB.t} belongs to the whole angle.`]),
    trigPart("Now take away the two inner brackets. Which line is right?", open(ua, s, s * ub), s < 0 ? [open(1, -1, 1), open(-1, -1, -1), open(1, 1, 1)] : [open(ua, 1, -ub), open(ua, -1, ub), open(ua, -1, -ub)], [
      s < 0 ? hintLines("There is a − in front of the second inner bracket. So every sign inside that bracket changes. For example:", eqn("−(2° + y) = −2° − y"))
        : hintLines("There is a + in front of the second inner bracket. So the signs inside that bracket stay the same. For example:", eqn("+(2° − y) = +2° − y")),
      `There is no sign in front of the first inner bracket. So ${eqn(a.t)} stays the same.`]),
    anglePart(fn, { a: deg(m), b: deg(n), s, end }, [
      hintLines(`The letter ${v} stands in the bracket two times, once with a + and once with a −. Together they give 0, so ${v} cancels:`, eqn(`${ua < 0 ? "−" : ""}${v} ${sg(-ua)} ${v} = 0`))]),
  ]; };
const longBrackets = (g) => { const { fn, m, n, v, ua, ub, a, b, s, end } = g, last = endLine(fn, end); return longTap(CON_FOLD, FOLD(showBrackets(g)), bracketParts(g), { layout: "grid2", options: ratioOptions(fn, g), answerLabel: last, solution: [
  line(showBrackets(g).t, fn === "sin" ? "sin and cos alternate, so this is a sin formula" : "cos stands with cos, and sin stands with sin, so this is a cos formula"),
  line(eqn(`= ${inOne(fn, a, s, b).t}`), fn === "sin" ? "in a sin formula the signs are the same" : "in a cos formula the signs are opposite"),
  line(eqn(`= ${fn}(${m}° ${sg(ua)} ${v} ${sg(s)} ${n}° ${sg(s * ub)} ${v})`), s < 0 ? "the − in front of the second bracket changes every sign inside it" : "the + in front of the second bracket changes nothing"),
  line(eqn(`= ${last}`), `${v} cancels, and ${m}° ${sg(s)} ${n}° = ${end}°`),
] }); };

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["expandSin", CON.sin, dealExpandSin, longExpand("sin"), (g) => expandParts("sin", g)],
  ["expandCos", CON.cos, dealExpandCos, longExpand("cos"), (g) => expandParts("cos", g)],
  ["foldSin", CON_FOLD, dealFoldSin, longFoldSin, foldSinParts],
  ["foldCos", CON_FOLD, dealFoldCos, longFoldCos, foldCosParts],
  ["foldSinMixed", CON_FOLD, dealSinMixed, longSinMixed, sinMixedParts],
  ["foldCosMixed", CON_FOLD, dealCosMixed, longCosMixed, cosMixedParts],
  ["foldBrackets", CON_FOLD, dealBrackets, longBrackets, bracketParts],
];

export const questCt1 = {
  id: "ct1",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => { const g = next(); return inSteps(long(g), parts(g)); }) }; }),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => long(next())) }; }),
};
