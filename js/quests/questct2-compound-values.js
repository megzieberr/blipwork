/* ============================================================
   GRADE 12 · TRIGONOMETRY · ct2: Compound angles: values
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the second round of the chapter. Built 1 Jan 2027 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  valueCos      cos 71° · cos 11° + sin 71° · sin 11° = cos 60° = 1/2
     2  valueSin      the same with a sin formula, half of them with the factors in a changed order
     3  oneReduce     one angle is bigger than 90°: reduce it first, no sign turns
     4  twoReduce     two angles are bigger than 90°, no sign turns
     5  signTurns     three angles are bigger than 90°, and sin(180° + b) turns the sign between the two terms
     6  bigAngle      the sum is 120°, 135° or 150°: the reduction comes at the end
     7  bracketValue  the angles are brackets, and the letter cancels (the IEB closer, May 2023)

   The one idea: write the expression as one trig ratio (ct1). The angle that comes out is special, so its exact value is known
   without a calculator. Angles that do not match yet are reduced first: quadrant, then sign. Only then the formula.
   Left out on purpose: co-functions, negative angles and angles over 360°, an answer of 0°, 90° or 180°, splitting 75° and 15° (ct3),
   equal angles (ct4), fractions of two expressions.
   ============================================================ */
import { pick } from "../ui.js";
import { guarded, inSteps, hintLines, tapPart } from "./_seq12.js";
import { bold, eqn, longTap, freshDeal } from "./_inv12.js";
import { deg, degLetter, pinkA, LA, LB, sg, trig, times, both, inOne, ratioT, other, betweenSign, termOne, termTwo, expanded, formula, trigPart,
  ALTERNATE, SEPARATE, isAB, whereAB, putA, signWhy, apart, showSinMixed, SWAPPED, bigBracketPart, openPart,
  hi, specialT, valuePart, valueWhy, anglePart2, reduced, quadLies, quadSign, SIGN_WHY, howFar, staySame, mismatch, dealSpecial } from "./_trig12.js";

/* concept ids (js/concepts/trig12.js) */
const CON = { value: "trigValue", match: "trigMatch", big: "trigBigAngle" };

const line = (s, r) => ({ s, r });
const coin = () => pick([1, -1]);
const WORK = (x) => `Work out without a calculator:<br>${bold(x.t)}`;
const sumWord = (s) => (s > 0 ? "sum" : "difference");
const small = ({ fn, a, b, s }) => expanded(fn, a, s, b);
const r1 = (fn, n) => eqn(`${fn} ${n}°`);

/* ---------- the words that come back ---------- */
/* is it a sin formula or a cos formula, and what that means for us */
const KIND = { sin: "sin and cos alternate", cos: "cos stands with cos, and sin stands with sin" };
const kindHint = (fn, where = "In the given expression") => hintLines(`We use a compound angle formula to write these two terms as one trig ratio. ${where}, ${KIND[fn]}:`, fn === "sin" ? ALTERNATE : SEPARATE, `So this is a ${fn} formula, and our one trig ratio is a ${fn}.`);
const signHint = (fn, s, has) => hintLines(`${signWhy(fn, betweenSign(fn, s), has)} This is the formula:`, formula(fn, s));
const abHint = (fn, a, b, where = "So in our question:") => hintLines(`${whereAB(fn)} ${where}`, ...isAB(a, b));
const BRACKET = "Write the expression as one trig ratio, with the two angles inside one bracket. Which line is right?";
/* the line with one bracket. The last wrong one is a spare: for 45° the other ratio has the same value, and trigPart throws it out */
const bracketPart = (ask, { fn, a, b, s }, hints) => trigPart(ask, inOne(fn, a, s, b), [inOne(fn, a, -s, b), inOne(other(fn), a, s, b), fn === "sin" && s < 0 ? inOne(fn, b, s, a) : apart(fn, a, s, b), inOne(other(fn), a, -s, b)], hints);
/* the first hint of a value step, when no step asked for the angle */
const endHint = ({ a, b, s }) => hintLines(`First work out the ${sumWord(s)} inside the bracket. That gives us one angle:`, eqn(`${a.t} ${sg(s)} ${b.t}`));
const valueAsk = ({ fn, end }) => `What is the exact value of ${r1(fn, end)}?`;
const valueLast = (g) => valuePart("Work out the angle inside the bracket. What is the exact value of the expression?", g.fn, g.end, { before: [endHint(g)] });

/* ---------- the worked solution, from the two small angles to the value ---------- */
const SIGNS = { sin: "in a sin formula the signs are the same", cos: "in a cos formula the signs are opposite" };
const toValue = (g) => [
  line(eqn(`= ${inOne(g.fn, g.a, g.s, g.b).t}`), SIGNS[g.fn]),
  line(eqn(`= ${r1(g.fn, g.end)}`), `work out the ${sumWord(g.s)} inside the bracket`),
  line(eqn(`= ${specialT(g.fn, g.end).t}`), valueWhy(g.fn, g.end))];
const long = (concept, show, parts, lines) => (g) => longTap(concept, WORK(show(g)), parts(g), { layout: "grid2", solution: lines(g) });

/* ============================================================
   1 and 2. ONE TRIG RATIO, THEN THE VALUE
   ============================================================ */
const dealCos = () => ({ fn: "cos", ...dealSpecial("valueCos") });
const cosParts = (g) => { const { fn, a, b, s, end } = g; return [
  bracketPart(BRACKET, g, [kindHint(fn), signHint(fn, s, "The given expression"), abHint(fn, a, b), putA(fn, a, s, b)]),
  anglePart2(fn, a, s, b, end),
  valuePart(valueAsk(g), fn, end),
]; };
const longCos = long(CON.value, small, cosParts, (g) => [line(small(g).t, "cos stands with cos, and sin stands with sin, so this is a cos formula"), ...toValue(g)]);

/* form 0: the order of the formula. 1, 2 and 3: a changed order, as in ct1 problem 5 */
const dealSin = () => ({ fn: "sin", ...dealSpecial("valueSin"), form: pick([0, 0, 0, 1, 2, 3]) });
const showSin = (g) => (g.form ? showSinMixed(g) : small(g));
const sinParts = (g) => { const { fn, a, b, s, end, form } = g; return [
  bracketPart(BRACKET, g, form ? [
    hintLines(`We use a compound angle formula to write these two terms as one trig ratio. Each term has one sin and one cos, so this is a sin formula. In a sin formula the signs are the same. The given expression has a ${sg(s)} between the two terms, so we use the formula with a ${sg(s)}:`, formula(fn, s)),
    hintLines(`The formula starts with ${eqn("sin · cos")}, and then comes ${eqn("cos · sin")}. ${SWAPPED[form]} Two numbers that multiply may change places, just like:`, eqn("2 · 3 = 3 · 2")),
    hintLines("A is the angle after sin in the first term, and B is the angle after cos in the first term. So in our question:", ...isAB(a, b)),
    putA(fn, a, s, b)]
    : [kindHint(fn), signHint(fn, s, "The given expression"), abHint(fn, a, b), putA(fn, a, s, b)]),
  anglePart2(fn, a, s, b, end),
  valuePart(valueAsk(g), fn, end),
]; };
const longSin = long(CON.value, showSin, sinParts, (g) => [line(showSin(g).t, "sin and cos alternate, so this is a sin formula"),
  ...(g.form ? [line(`= ${small(g).t}`, "sin and cos change places inside a term, and the sign of the term stays the same")] : []), ...toValue(g)]);

/* ============================================================
   3, 4 and 5. REDUCE FIRST.  e = the four angles as they stand in the question, shown = the sign between the two terms there
   ============================================================ */
const FNS = { sin: ["sin", "cos", "cos", "sin"], cos: ["cos", "cos", "sin", "sin"] };
/* the same ratio of a bigger angle, with no sign: sin in quadrant 2, cos in quadrant 4 */
const grown = (fn, x) => (fn === "sin" ? 180 - x : 360 - x);
const showBig = ({ fn, e, shown }) => { const F = FNS[fn]; return both(times(trig(F[0], deg(e[0])), trig(F[1], deg(e[1]))), shown, times(trig(F[2], deg(e[2])), trig(F[3], deg(e[3])))); };
/* the ones to reduce, in the order of the question */
const bigOnes = ({ fn, e }) => e.map((n, i) => (n > 90 ? reduced(FNS[fn][i], n) : null)).filter(Boolean);
const withBig = (g, slots) => ({ ...g, shown: betweenSign(g.fn, g.s), e: [g.m, g.n, g.m, g.n].map((x, i) => (slots.includes(i) ? grown(FNS[g.fn][i], x) : x)) });
/* "sin 160° = sin 20°" */
const same = (r) => eqn(`${r.fn} ${r.n}° = ${r.t}`);
const allSame = (rs) => rs.map(same).join(" and ");
/* what the first ratio is equal to: the sign slip, the other ratio, and the slip with the wrong border (270° or 90°) */
const equalPart = (ask, r, hints) => ({ layout: "grid2", ...trigPart(ask, r, [ratioK(r.fn, r.end, -r.k), ratioK(other(r.fn), r.end, r.k), ratioK(r.fn, 90 - r.end, r.k), ratioK(other(r.fn), r.end, -r.k)], hints) });
function ratioK(fn, n, k) { const x = ratioT(fn, deg(n)); return { t: eqn(`${k < 0 ? "−" : ""}${fn} ${n}°`), f: (e) => k * x.f(e) }; }

/* ---------- 3. one ---------- */
const dealOne = () => { const fn = pick(["sin", "cos"]), want = pick(["sin", "cos"]); return withBig({ fn, ...dealSpecial("oneReduce") }, [pick([0, 1, 2, 3].filter((i) => FNS[fn][i] === want))]); };
const borders = "quadrant 1: 0° to 90°|quadrant 2: 90° to 180°|quadrant 3: 180° to 270°|quadrant 4: 270° to 360°".split("|").map(eqn);
const quadRules = ["quadrant 1: all three are positive", "quadrant 2: only sin is positive", "quadrant 3: only tan is positive", "quadrant 4: only cos is positive"];
const oneParts = (g) => { const { fn, a, b, s, e } = g, [r] = bigOnes(g), says = (q, k) => `${eqn(`${r.n}° is in quadrant ${q},`)} ${eqn(`where ${r.fn} is ${k > 0 ? "positive" : "negative"}`)}`, pos = (q) => (q === 1 || { 2: "sin", 3: "tan", 4: "cos" }[q] === r.fn ? 1 : -1); return [
  tapPart(`First we make the angles match. In which quadrant is ${r.n}°, and is ${r.fn} positive or negative there?`, says(r.q, r.k), [says(r.q, -r.k), ...[3, 1].map((q) => says(q, pos(q)))], [
    `${mismatch(e)} So we must write ${r1(r.fn, r.n)} with an angle that is smaller than 90°. We call that reducing. For that we first need the quadrant, and then the sign.`,
    hintLines(`The quadrant tells us between which two borders the angle lies. Look for the quadrant that ${r.n}° lies in:`, ...borders),
    hintLines(`The quadrant also tells us which of sin, cos and tan are positive. Look for ${r.fn} in the quadrant that you chose:`, ...quadRules)]),
  equalPart(`What is ${r1(r.fn, r.n)} equal to, written with an angle that is smaller than 90°?`, r, [
    `In Step 1 you found the quadrant of ${r.n}°, and whether ${r.fn} is positive or negative there. ${SIGN_WHY}`,
    howFar(r), staySame(r.fn)]),
  bracketPart(`Put your answer from Step 2 into the expression. Then write the two angles inside one bracket. Which line is right?`, g, [
    hintLines(`Write ${r.t} in the place of ${r1(r.fn, r.n)}. Now both terms have the same two angles:`, small(g).t),
    hintLines(`In this line, ${KIND[fn]}. So we use a ${fn} formula. ${signWhy(fn, betweenSign(fn, s), "The line")} This is the formula:`, formula(fn, s)),
    abHint(fn, a, b), putA(fn, a, s, b)]),
  valueLast(g),
]; };
const reduceLines = (why) => (g) => [line(showBig(g).t, mismatch(g.e).replace(/^.*(?=At the moment)/, "").replace(/\.$/, "")), line(allSame(bigOnes(g)), why(g)), line(`= ${small(g).t}`, "now both terms have the same two angles"), ...toValue(g)];
const quadWhy = (r) => `${r.n}° is in quadrant ${r.q}, where ${r.fn} is ${r.k > 0 ? "positive" : "negative"}, and ${r.sum} = ${r.end}°`;
const longOne = long(CON.match, showBig, oneParts, reduceLines((g) => bigOnes(g).map(quadWhy).join(". ")));

/* ---------- 4. two: one A and one B ---------- */
const dealTwo = () => withBig({ fn: pick(["sin", "cos"]), ...dealSpecial("twoReduce") }, [pick([0, 2]), pick([1, 3])]);
const twoParts = (g) => { const { fn, a, b, s, e } = g, [r, t] = bigOnes(g), ask = (x) => `${r1(x.fn, x.n)} equal to, written with an angle that is smaller than 90°?`; return [
  equalPart(`First we make the angles match. What is ${ask(r)}`, r, [
    `${mismatch(e)} So we must write ${r1(r.fn, r.n)} and ${r1(t.fn, t.n)} with angles that are smaller than 90°. We call that reducing. We begin with ${r1(r.fn, r.n)}.`,
    quadLies(r.n), quadSign(r.n), howFar(r, staySame(r.fn))]),
  equalPart(`What is ${ask(t)}`, t, [quadLies(t.n), quadSign(t.n), howFar(t), staySame(t.fn)]),
  bracketPart("Put your answers from Step 1 and Step 2 into the expression. Then write the two angles inside one bracket. Which line is right?", g, [
    hintLines(`Write ${r.t} in the place of ${r1(r.fn, r.n)}, and ${t.t} in the place of ${r1(t.fn, t.n)}. Now both terms have the same two angles:`, small(g).t),
    hintLines(`In this line, ${KIND[fn]}. So we use a ${fn} formula. ${signWhy(fn, betweenSign(fn, s), "The line")} This is the formula:`, formula(fn, s)),
    abHint(fn, a, b), putA(fn, a, s, b)]),
  valueLast(g),
]; };
const longTwo = long(CON.match, showBig, twoParts, reduceLines((g) => bigOnes(g).map(quadWhy).join(". ")));

/* ---------- 5. three, and the sign between the two terms turns ---------- */
function dealTurn() {
  const g = withBig({ fn: pick(["sin", "cos"]), ...dealSpecial("signTurns") }, [0, 2]);
  return { ...g, shown: -g.shown, e: [g.e[0], g.n, g.e[2], 180 + g.n] };
}
const turnWhy = (x) => `${eqn(`A ${sg(x)}`)} multiplied by ${eqn("a −")} gives ${eqn(`a ${sg(-x)}`)}`;
const turnParts = (g) => { const { fn, a, b, s, e, shown } = g, [r, t, u] = bigOnes(g), one = termOne(fn, a, b), two = termTwo(fn, a, b), pair = (k1, k2, d) => `${eqn(`${r.fn} ${r.n}° = ${ratioK(r.fn, d, k1).t}`)} and ${eqn(`${t.fn} ${t.n}° = ${ratioK(t.fn, d, k2).t}`)}`; return [
  tapPart(`First we make the angles match. What are ${r1(r.fn, r.n)} and ${r1(t.fn, t.n)} equal to, written with an angle that is smaller than 90°?`, pair(1, 1, r.end), [pair(1, -1, r.end), pair(-1, 1, r.end), pair(1, 1, 90 - r.end)], [
    `${mismatch(e)} So we must write the angles that are bigger than 90° with angles that are smaller than 90°. We call that reducing. We begin with ${r1(r.fn, r.n)} and ${r1(t.fn, t.n)}, because they give the same angle.`,
    hintLines(`First we get the quadrant of each angle. The quadrant tells us which ratio is positive, and that gives us the sign in front of each answer:`, ...[r, t].map((x) => `${quadLies(x.n)} Only ${{ 2: "sin", 4: "cos" }[x.q]} is positive there.`)),
    hintLines(`Now work out how far ${r.n}° is from ${r.from}°, and how far ${t.n}° is from ${t.from}°. That gives us the angle that is smaller than 90°:`, r.sum, t.sum),
    staySame(r.fn, t.fn)]),
  equalPart(`What is ${r1(u.fn, u.n)} equal to, written with an angle that is smaller than 90°?`, u, [quadLies(u.n), quadSign(u.n), howFar(u), staySame(u.fn)]),
  trigPart("Now write the whole expression with these smaller angles. Which line is right?", small(g), [
    both(one, shown, two), both(one, shown, two, -1), both(times(trig(FNS[fn][2], a), trig(FNS[fn][3], b)), -shown, times(trig(FNS[fn][0], a), trig(FNS[fn][1], b))), both(one, -shown, two, -1)], [
    hintLines(`Write your answer for ${r1(r.fn, r.n)} from Step 1 in the first term. The first term becomes:`, eqn(one.t)),
    hintLines(`In the second term, ${r1(t.fn, t.n)} is equal to ${t.t}, and ${r1(u.fn, u.n)} is equal to ${u.t}. So we multiply the second term by a negative:`, eqn(`${t.t} · (${hi("−")}${u.fn} ${u.end}°)`)),
    hintLines(`In the given expression there is a ${sg(shown)} in front of the second term. ${turnWhy(shown)}. So the ${sg(shown)} between the two terms turns into a ${sg(-shown)}:`, eqn(`${sg(shown)} (−) becomes ${hi(sg(-shown))}`))]),
  bracketPart("Now both terms have the same two angles. Write the two angles inside one bracket. Which line is right?", g, [
    kindHint(fn, "In your line from Step 3"), signHint(fn, s, "Your line from Step 3"), abHint(fn, a, b, "So in your line from Step 3:"), putA(fn, a, s, b)]),
  valueLast(g),
]; };
const longTurn = long(CON.match, showBig, turnParts, (g) => { const [r, t, u] = bigOnes(g); return [
  line(showBig(g).t, mismatch(g.e).replace(/^.*(?=At the moment)/, "").replace(/\.$/, "")),
  line(allSame([r, t]), [r, t].map(quadWhy).join(". ")), line(same(u), quadWhy(u)),
  line(`= ${small(g).t}`, `${r1(u.fn, u.n)} brings a −, so the ${sg(g.shown)} between the two terms turns into a ${sg(-g.shown)}`), ...toValue(g)]; });

/* ============================================================
   6. THE ANGLE THAT COMES OUT IS BIGGER THAN 90°
   ============================================================ */
const dealBig = () => ({ fn: pick(["sin", "cos"]), ...dealSpecial("bigAngle", [120, 135, 150], [1]) });
const bigParts = (g) => { const { fn, a, b, s, end } = g, r = reduced(fn, end), k = r.k, o = other(fn), others = [30, 45, 60].filter((d) => d !== r.end); return [
  bracketPart(BRACKET, g, [kindHint(fn), signHint(fn, s, "The given expression"), abHint(fn, a, b), putA(fn, a, s, b)]),
  { ...anglePart2(fn, a, s, b, end), hints: [hintLines("Work out the sum inside the bracket:", eqn(`${a.t} + ${b.t}`)), `Only the angle changes. ${fn} stays in front of it. This angle is bigger than 90°. So in the next step we write it with an angle that is smaller than 90°.`] },
  { layout: "grid2", ...trigPart(`${end}° is bigger than 90°. What is ${r1(fn, end)} equal to, written with an angle that is smaller than 90°?`, r, [ratioK(fn, r.end, -k), ratioK(o, r.end, k), ratioK(o, r.end, -k), ...others.map((d) => ratioK(fn, d, k))], [
    `We know the exact values for 30°, 45° and 60° without a calculator. We call them special angles. ${end}° is not one of them. So we first write ${r1(fn, end)} with an angle that is smaller than 90°.`,
    quadLies(end), quadSign(end), howFar(r, staySame(fn))]) },
  valuePart("So what is the exact value of the expression?", fn, r.end, { k, wrongs: k > 0 ? [specialT(fn, r.end, -1), specialT(o, r.end), specialT(o, r.end, -1), specialT(fn, 60), specialT(fn, 30)] : undefined,
    after: k < 0 ? [`In Step 3 there is a − in front of ${r1(fn, r.end)}. So we also write a − in front of the fraction.`] : [] }),
]; };
const longBig = long(CON.big, small, bigParts, (g) => { const r = reduced(g.fn, g.end); return [
  line(small(g).t, `${KIND[g.fn]}, so this is a ${g.fn} formula`), ...toValue({ ...g, end: r.end }).slice(0, 1),
  line(eqn(`= ${r1(g.fn, g.end)}`), "work out the sum inside the bracket"), line(eqn(`= ${r.t}`), quadWhy(r)), line(eqn(`= ${specialT(g.fn, r.end, r.k).t}`), valueWhy(g.fn, r.end))]; });

/* ============================================================
   7. THE ANGLES ARE BRACKETS, AND THE LETTER CANCELS
   s = −1: (n° + θ) − (m° + θ).   s = 1: (n° + θ) + (m° − θ), or (n° − θ) + (m° + θ)
   ============================================================ */
function dealBrackets() {
  const d = dealSpecial("bracketValue"), { s } = d, v = pick(["θ", "θ", "x"]), ua = s < 0 ? 1 : coin(), ub = s < 0 ? 1 : -ua;
  return { ...d, fn: pick(["sin", "cos"]), v, ua, ub, a: degLetter(d.m, ua, v), b: degLetter(d.n, ub, v) };
}
const bracketsParts = (g) => { const { fn, m, n, v, ua, a, b, s, end } = g; return [
  bigBracketPart("Write the expression as one trig ratio, with both angles inside one big bracket. Which line is right?", g, [
    hintLines(`We use a compound angle formula to write these two terms as one trig ratio. In the given expression, ${KIND[fn]}. So this is a ${fn} formula. Each angle is a whole bracket:`, eqn(a.t), eqn(b.t)),
    signHint(fn, s, "The given expression"),
    hintLines(`${whereAB(fn)} So A is the whole angle ${eqn(a.t)}. Write it, in its own bracket, in the place of ${LA.t}:`, inOne(fn, pinkA(a), s, LB).t),
    `Now write the whole angle ${eqn(b.t)} in the place of ${LB.t}. It also keeps its own bracket, because the sign in front of ${LB.t} belongs to the whole angle.`]),
  openPart(g),
  anglePart2(fn, deg(m), s, deg(n), end, [
    hintLines(`The letter ${v} stands in the bracket two times, once with a + and once with a −. Together they give 0, so ${v} cancels:`, eqn(`${ua < 0 ? "−" : ""}${v} ${sg(-ua)} ${v} = 0`))]),
  valuePart(valueAsk(g), fn, end),
]; };
const longBrackets = long(CON.value, small, bracketsParts, (g) => { const { fn, m, n, v, ua, ub, a, b, s, end } = g; return [
  line(small(g).t, `${KIND[fn]}, so this is a ${fn} formula`),
  line(eqn(`= ${inOne(fn, a, s, b).t}`), SIGNS[fn]),
  line(eqn(`= ${fn}(${m}° ${sg(ua)} ${v} ${sg(s)} ${n}° ${sg(s * ub)} ${v})`), s < 0 ? "the − in front of the second bracket changes every sign inside it" : "the + in front of the second bracket changes nothing"),
  line(eqn(`= ${r1(fn, end)}`), `${v} cancels, and ${m}° ${sg(s)} ${n}° = ${end}°`),
  line(eqn(`= ${specialT(fn, end).t}`), valueWhy(fn, end))]; });

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["valueCos", CON.value, dealCos, longCos, cosParts],
  ["valueSin", CON.value, dealSin, longSin, sinParts],
  ["oneReduce", CON.match, dealOne, longOne, oneParts],
  ["twoReduce", CON.match, dealTwo, longTwo, twoParts],
  ["signTurns", CON.match, dealTurn, longTurn, turnParts],
  ["bigAngle", CON.big, dealBig, longBig, bigParts],
  ["bracketValue", CON.value, dealBrackets, longBrackets, bracketsParts],
];

export const questCt2 = {
  id: "ct2",
  skills: PROBLEMS.map(([id, concept, deal, longQ, parts]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => { const g = next(); return inSteps(longQ(g), parts(g)); }) }; }),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, longQ]) => { const next = freshDeal(deal); return { id, concept, gen: () => guarded(() => longQ(next())) }; }),
};
