/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv6: The root-x and 1/x question
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the sixth round of the chapter. Built 29 Dec 2026 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  mirrorPoint     a point on f: its image in the x-axis, the y-axis and the line y = x, and why
     2  mirrorHyp       f(x) = a/(x − p): the equation of its three reflections
     3  mirrorRoot      f(x) = √(kx): its three reflections, and why f⁻¹ needs a restriction
     4  whichMirror     a sketch and a named mirror: which of the sketches A, B, C and D is the reflection?
     5  meetAt          √(kx) and m/x meet at A: every line of the working
     6  fromPoint       backwards: A is given, so find k and m, both equations, and f⁻¹
     7  examQuestion    her exam question in bigger steps: A, f⁻¹, g in the y-axis, f in the x-axis

   Megan's method (booklet p.119 and p.136 to 138, 2027 lesson 8) and the shared steps: "REFLECTIONS" in _inv12.js.
   Steps: 3, 4, 5, 3, 5, 5, 6. The order of the mirrors changes from question to question.
   Reading inequalities from the graph is round inv10.
   ============================================================ */
import { pick, randInt, shuffled } from "../ui.js";
import { C } from "../patternlib.js";
import { rng } from "../rng.js";
import { guarded, inSteps, hintLines, tapPart, calcPart, tailNum, wideFrac, MINUS } from "./_seq12.js";
import {
  INV, bold, eqn, FINV, pointT, longTap, wholeQuestion, THIS_INV, lessP, takeP, hypFrac, invHyp, fHyp, fInvHyp, curveSpec,
  rootK, sqOver, invRootT, yIs, MIRRORS, invRootPart, ROOT_RANGE, invRootSteps, MEETS, meetSpec } from "./_inv12.js";
import { renderRelation, verifyLines } from "../engine/relation-graph.js";

/* concept ids (js/concepts/inv12.js) */
const CON_MIRROR = "invReflections";
const CON_MEET = "invMeet";

const sign = () => pick([-1, 1]);
const K = ["x", "y", "s"], ABC = ["a", "b", "c"];
/* "a) the y-axis   b) …", in the order of this question */
const listOf = (order) => order.map((k, i) => `${ABC[i]}) ${MIRRORS[k].name}${k === "s" ? ` (this is ${INV})` : ""}`).join("<br>");
const minusTwice = "There is already a minus on top. Two minuses give a plus.";

/* ---------- 1. a point and its three mirror images ---------- */
function dealPoint() {
  for (;;) {
    const a = sign() * randInt(1, 5), b = sign() * randInt(1, 5); if (Math.abs(a) === Math.abs(b)) continue;
    const spec = { type: "relation", kind: "lines", w: 260, h: 134, unit: 11, ox: 0, oy: 0, grid: true, lines: [{ m: 1, c: 0, role: "mirror", name: "y = x" }], dots: [{ x: a, y: b, text: `P(${C(a)} ; ${C(b)})` }],
      say: "A set of axes on blocks, with the dashed line y = x and the point P." };
    if (verifyLines(spec).ok) return { a, b, spec, order: shuffled(K) };
  }
}
const SIGN_FLIP = (n, v) => (n < 0 ? ` Here ${v} is negative. If a negative number changes its sign, then it becomes positive.` : ` Here ${v} is positive. If a positive number changes its sign, then it becomes negative.`);
const landPart = (k, a, b) => {
  const M = MIRRORS[k], right = M.point(a, b), all = [[a, -b], [-a, b], [b, a], [-a, -b], [-b, -a]].filter((p) => String(p) !== String(right));
  return { layout: "grid2", ...tapPart(`Reflect P in ${M.name}. Where does it land?`, pointT(...right), shuffled(all).map((p) => pointT(...p)), [
    M.why, M.so + (k === "x" ? SIGN_FLIP(b, "y") : k === "y" ? SIGN_FLIP(a, "x") : "")]) };
};
const pointParts = ({ a, b, order }) => order.map((k) => landPart(k, a, b));
const longPoint = (g) => { const { a, b, order, spec } = g; return longTap(CON_MIRROR, `${bold(`P${pointT(a, b)}`)} lies on the graph of f. Where does P land if we reflect f in ${order.map((k, i) => eqn(`${ABC[i]}) ${MIRRORS[k].name}${[",", " and", "?"][i]}`)).join(" ")}<br>${renderRelation(spec)}`, pointParts(g), { layout: "grid2",
  solution: order.map((k) => ({ s: pointT(...MIRRORS[k].point(a, b)), r: `in ${MIRRORS[k].name}: ${eqn(`(x ; y) becomes ${MIRRORS[k].line}`)}` })) }); };

/* ---------- 2. the reflections of a/(x − p) ---------- */
function dealHyp() {
  for (;;) { const a = sign() * randInt(2, 9), p = sign() * randInt(1, 7); if (Math.abs(a) !== Math.abs(p) && !(a === 2 && p === 1)) return { a, p, order: shuffled(K) }; }
}
const hyp = (a, p) => yIs(hypFrac(a, "x", p));
const minusX = (a, p) => yIs(wideFrac(C(a), `${MINUS}x${tailNum(-p)}`));      // a/(−x − p)
const hypBlock = {
  x: ({ a, p }) => [tapPart(`Reflect f in ${MIRRORS.x.name}. What is the equation of the new graph?`, hyp(-a, p), [minusX(a, p), hyp(a, -p), yIs(`${wideFrac(C(a), "x")}${tailNum(p)}`)], [
    `${MIRRORS.x.why} ${MIRRORS.x.so}`,
    `The y-value of f is the whole fraction. To change its sign, we write a minus in front of the whole fraction. That is ${eqn(`${MINUS}f(x)`)}.`,
    `We write that minus on top of the fraction. ${a < 0 ? minusTwice : ""} The bottom stays the same, because x stays the same.`.replace(/ {2,}/g, " ")])],
  y: ({ a, p }) => [tapPart(`Reflect f in ${MIRRORS.y.name}. Which line is right?`, minusX(a, p), [hyp(-a, p), minusX(a, -p), hyp(a, -p)], [
    `${MIRRORS.y.why} ${MIRRORS.y.so}`,
    `So write ${eqn(`${MINUS}x`)} in the place of x in the equation of f. That is ${eqn(`f(${MINUS}x)`)}. Only the x changes. The numbers keep their signs.`]),
  tapPart(`We do not want a minus in front of the x. Which line is the same as your last line?`, hyp(-a, -p), [hyp(-a, p), hyp(a, -p), hyp(a, p)], [
    hintLines(`Look at the bottom of your last line. Take out a common factor of ${MINUS}1. Then both signs inside the bracket change:`, eqn(`${MINUS}x${tailNum(-p)} = ${MINUS}(${lessP("x", -p)})`)),
    `A fraction with a minus in the bottom is the same as that fraction with the minus on top. So move the minus to the top. ${a < 0 ? minusTwice : ""}`.trim()])],
  s: ({ a, p }) => { const v = invHyp({ a, p, q: 0 }); return [tapPart(`Reflect f in ${MIRRORS.s.name}. What is ${FINV}?`, fInvHyp(v), [fInvHyp({ ...v, q: -p }), fInvHyp({ ...v, a: -a }), fInvHyp({ a, p: -p, q: 0 })], [
    hintLines(`In this mirror, x and y swap. So the reflection is the inverse of f. Write y in the place of f(x), and then swap x and y:`, eqn(`x = ${hypFrac(a, "y", p)}`)),
    hintLines(`Get ${eqn(lessP("y", p))} out of the bottom. Multiply both sides by ${eqn(lessP("y", p))}:`, eqn(`x(${lessP("y", p)}) = ${C(a)}`)),
    hintLines("Now divide both sides by x:", eqn(`${lessP("y", p)} = ${wideFrac(C(a), "x")}`)),
    `${takeP(p)} ${THIS_INV}`])]; },
};
const hypSol = {
  x: ({ a, p }) => [{ s: hyp(-a, p), r: `in ${MIRRORS.x.name}: x stays, and y changes its sign. That is ${eqn(`${MINUS}f(x)`)}` }],
  y: ({ a, p }) => [{ s: minusX(a, p), r: `in ${MIRRORS.y.name}: y stays, and x changes its sign. That is ${eqn(`f(${MINUS}x)`)}` }, { s: hyp(-a, -p), r: `take ${MINUS}1 out of the bottom, and move the minus to the top` }],
  s: ({ a, p }) => [{ s: eqn(`x = ${hypFrac(a, "y", p)}`), r: `in ${MIRRORS.s.name}: swap x and y` }, { s: eqn(`${lessP("y", p)} = ${wideFrac(C(a), "x")}`), r: `multiply both sides by ${eqn(lessP("y", p))}, and divide both sides by x` },
    { s: fInvHyp(invHyp({ a, p, q: 0 })), r: `take the ${p < 0 ? "+" : MINUS} ${C(Math.abs(p))} over: its sign changes` }],
};
const hypParts = (g) => g.order.flatMap((k) => hypBlock[k](g));
const longHyp = (g) => longTap(CON_MIRROR, `${bold(fHyp({ ...g, q: 0 }))}<br>Write down the equation of the reflection of f in:<br>${listOf(g.order)}`, hypParts(g), { solution: g.order.flatMap((k) => hypSol[k](g)) });

/* ---------- 3. the reflections of √(kx) ----------  her own: k = 1, 2 and 3. 5 is on the concept card */
const dealRoot = () => ({ k: pick([6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19]), order: shuffled(K) });
const NEG = `${MINUS}`, rootY = (k, o) => yIs(rootK(k, o));
const RANGE_OK = `y ≥ 0. So ${INV} may use only x ≥ 0`;
const rootBlock = {
  x: ({ k }) => [tapPart(`Reflect f in ${MIRRORS.x.name}. What is the equation of the new graph?`, rootY(k, { sign: NEG }), [rootY(k, { under: NEG }), rootY(k, { sign: NEG, under: NEG }), rootY(k)], [
    `${MIRRORS.x.why} ${MIRRORS.x.so}`,
    `The y-value of f is the whole root. To change its sign, write a minus in front of the whole root. That is ${eqn(`${MINUS}f(x)`)}.`,
    "What stands under the root stays the same, because x stays the same."])],
  y: ({ k }) => [tapPart(`Reflect f in ${MIRRORS.y.name}. What is the equation of the new graph?`, rootY(k, { under: NEG }), [rootY(k, { sign: NEG }), rootY(k, { sign: NEG, under: NEG }), rootY(k)], [
    `${MIRRORS.y.why} ${MIRRORS.y.so}`,
    `The x of f stands under the root. So write ${eqn(`${MINUS}x`)} in the place of x there. That is ${eqn(`f(${MINUS}x)`)}.`,
    "In front of the root nothing changes, because y stays the same."]),
  { layout: "grid2", ...tapPart(`Which x-values may we use in ${rootY(k, { under: NEG })}?`, eqn("x ≤ 0"), [eqn("x ≥ 0"), "all real numbers", eqn(`x ≤ ${C(-k)}`)], [
    "We cannot take the square root of a negative number. So what stands under the root must be 0 or positive.",
    hintLines("Try a positive x, and try a negative x:", eqn(`${C(-k)} · 2 = ${C(-2 * k)}`), eqn(`${C(-k)} · (${C(-2)}) = ${C(2 * k)}`), "Which one can stand under a root?"),
    `Check it with the mirror. f lies on the right side of ${MIRRORS.y.name}. So on which side does its reflection lie?`]) }],
  s: ({ k }) => [tapPart(`What is the range of f, and what does that mean for ${INV}?`, RANGE_OK, [`y ≤ 0. So ${INV} may use only x ≤ 0`, `y ≥ 0. So ${INV} may use only x ≤ 0`, `all real numbers. So ${INV} has no restriction`], [
    "The range is all the y-values of f. In f, there is no minus in front of the root. Can a root with no negative sign before it ever give a negative number?",
    `The reflection in ${MIRRORS.s.name} is the inverse. In this mirror, x and y swap. So the y-values of f become the x-values of ${INV}.`,
    `That is why we need a restriction. Without it, ${INV} would be a whole parabola. But f is only half of a parabola that lies on its side.`]),
  invRootPart(k, `Now write the restriction behind a comma. You found it in your last step: ${INV} may use only the x-values that come from the range of f.`)],
};
const rootSol = {
  x: ({ k }) => [{ s: rootY(k, { sign: NEG }), r: `in ${MIRRORS.x.name}: x stays, and y changes its sign. That is ${eqn(`${MINUS}f(x)`)}` }],
  y: ({ k }) => [{ s: rootY(k, { under: NEG }), r: `in ${MIRRORS.y.name}: y stays, and x changes its sign. That is ${eqn(`f(${MINUS}x)`)}` }, { s: eqn("x ≤ 0"), r: "what stands under the root must be 0 or positive" }],
  s: ({ k }) => invRootSteps(k).map((l, i) => (i ? l : { ...l, r: `in ${MIRRORS.s.name}: ${l.r}` })),
};
const rootParts = (g) => g.order.flatMap((k) => rootBlock[k](g));
const longRoot = (g) => longTap(CON_MIRROR, `${bold(eqn(`f(x) = ${rootK(g.k)}`))}<br>Write down the equation of the reflection of f in:<br>${listOf(g.order)}<br>Give the restriction of ${INV}. Also say which x-values we may use in b).`.replace("in b).", `in ${ABC[g.order.indexOf("y")]}).`), rootParts(g), { solution: g.order.flatMap((k) => rootSol[k](g)) });

/* ---------- 4. which sketch? ----------
   A graph here is { t, u, v }: t = "root" (it starts at O along the x-direction), "par" (its mirror image in y = x) or "hyp"
   (one branch), in the corner with the signs u (of x) and v (of y) */
const flip = { x: (c) => ({ ...c, v: -c.v }), y: (c) => ({ ...c, u: -c.u }), s: (c) => ({ t: { root: "par", par: "root", hyp: "hyp" }[c.t], u: c.v, v: c.u }) };
const curveOf = ({ t, u, v }, a) => (t === "hyp" ? { of: "xy", a: u * v * a, side: u } : t === "root" ? { of: "y", a: u * a, side: v } : { of: "x", a: v * a, side: u });
const same = (c, d) => c.t === d.t && c.u === d.u && c.v === d.v;
const NAMES = ["A", "B", "C", "D"];
const smallSpec = (c, a) => curveSpec([{ ...curveOf(c, a), role: "pick" }], { w: 138, h: 126, unit: 10, near: 14, say: "A small sketch of one graph on a set of axes." });
function dealSketch() {
  const mirror = pick(K), t = pick(["root", "hyp"]);
  for (;;) {
    const f = { t, u: sign(), v: sign() }, a = t === "hyp" ? randInt(60, 80) / 10 : randInt(30, 50) / 100, name = t === "hyp" ? "g" : "f", right = flip[mirror](f);
    const others = K.filter((k) => k !== mirror).map((k) => flip[k](f));
    // a branch: the four corners. A root: the three mirror images, and f itself or the graph in the opposite corner
    const picks = t === "hyp" ? [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([u, v]) => ({ t, u, v })) : [right, ...others, pick([f, { t, u: -f.u, v: -f.v }])];
    if (picks.some((c, i) => picks.findIndex((d) => same(c, d)) !== i)) continue;
    const spec = curveSpec([{ ...curveOf(f, a), role: "f", name }], { w: 288, h: 150, unit: 12, near: 14, mirror: mirror === "s", say: `A sketch of the graph of ${name} on a set of axes${mirror === "s" ? ", with the dashed line y = x" : ""}.` });
    const drawn = picks.map((c) => ({ right: same(c, right), spec: smallSpec(c, a) }));
    if (spec && drawn.every((c) => c.spec)) return { mirror, f, to: right, name, spec, picks: shuffled(drawn).map((c, i) => ({ ...c, name: NAMES[i] })) };
  }
}
const picLabel = (c) => `<b>Graph ${c.name}</b> <div class="opt-pic">${renderRelation(c.spec)}</div>`;
const corner = (u, v) => `${u > 0 ? "right" : "left"} of the y-axis, and ${v > 0 ? "above" : "below"} the x-axis`;
const sayOf = (v) => (v > 0 ? "positive" : "negative");
const LINES = ["(−x ; y)", "(x ; −y)", "(y ; x)", "(−x ; −y)"];
const sketchParts = (g) => {
  const { mirror, f, to, name } = g, M = MIRRORS[mirror];
  return [
    { layout: "grid2", ...tapPart(`Reflect ${name} in ${M.name}. What does every point ${eqn("(x ; y)")} become?`, eqn(M.line), LINES.filter((l) => l !== M.line).map(eqn), [M.why, "Which of the two values change now, x or y, or do they swap?"]) },
    tapPart("Where does the new graph lie?", corner(to.u, to.v), [[1, 1], [1, -1], [-1, 1], [-1, -1]].filter(([u, v]) => u !== to.u || v !== to.v).map(([u, v]) => corner(u, v)), [
      `Look at ${name} on the sketch. Its x-values are ${sayOf(f.u)}, and its y-values are ${sayOf(f.v)}.`,
      `Now do with those two signs what you found in Step 1. ${mirror === "s" ? "The x-value and the y-value swap, and each one takes its sign with it." : "If a negative number changes its sign, then it becomes positive. If a positive number changes its sign, then it becomes negative."}`,
      "If x is positive, then the graph lies on the right. If x is negative, then it lies on the left. If y is positive, then the graph lies at the top. If y is negative, then it lies at the bottom."]),
    { kind: "mc", layout: "grid2", ask: `Which graph is the reflection of ${name} in ${M.name}?`, options: g.picks.map((c) => ({ label: picLabel(c), correct: c.right })), hints: [
      "Find the graphs that lie in the part that you found in Step 2.",
      f.t === "hyp" ? "Only one of the four graphs lies there. Check it: fold the sketch on the mirror in your mind. Does the graph land on it?"
        : mirror === "s" ? `If two graphs lie there, then look at the shape. Far away from O, ${name} gets flatter and flatter. In this mirror, left and right swap with up and down. So the reflection gets steeper and steeper.`
          : `If two graphs lie there, then look at the shape. Far away from O, ${name} gets flatter and flatter. In this mirror, the shape stays the same. So the reflection also gets flatter and flatter.`] }];
};
const longSketch = (g) => {
  const { mirror, name, to } = g, M = MIRRORS[mirror], right = `Graph ${g.picks.find((c) => c.right).name}`;
  return longTap(CON_MIRROR, `The sketch shows ${name}. Which graph is the reflection of ${name} in ${M.name}?<br>${renderRelation(g.spec)}`, sketchParts(g), { layout: "grid2", answerLabel: right, solution: [
    { s: eqn(`(x ; y) becomes ${M.line}`), r: M.so.replace("So ", "") },
    { s: corner(to.u, to.v), r: "this is where the new graph lies" },
    { s: right, r: g.f.t === "hyp" ? "the only graph in that part" : `the graph in that part with the right shape: it gets ${mirror === "s" ? "steeper and steeper, because x and y swap" : "flatter and flatter, just like the graph in the question"}` },
  ] });
};

/* ---------- 5, 6 and 7. √(kx) and m/x meet at A ---------- */
const fT = (g) => eqn(`f(x) = ${rootK(g.k)}`), gFrac = (g, bottom = "x") => wideFrac(C(g.m), bottom), gT = (g) => eqn(`g(x) = ${gFrac(g)}`);
const FOR = eqn("x &gt; 0"), GIVEN = (g) => `${bold(fT(g))} and ${bold(`${gT(g)}, ${FOR}`)}`;
const dealMeet = (text, size, test = () => true) => () => { for (;;) { const g = pick(MEETS), label = text(g), spec = test(g) && meetSpec(g, label, size); if (spec) return { ...g, spec, first: rng() < 0.5 }; } };
const equal = (g) => eqn(`${rootK(g.k)} = ${gFrac(g)}`), squared = (g) => eqn(`${g.k}x = ${wideFrac(C(g.m ** 2), "x²")}`), cube = ({ s }) => C(s ** 3);
const xPart = (g) => calcPart("What is the x-value of A?", "x", g.s, [
  "x³ means x · x · x. The opposite of that is the cube root. So take the cube root on both sides.",
  hintLines("On your calculator, press:", "SHIFT", "the √ key (this gives ³√)", cube(g), "=")]);
const SAME_Y = "At A, the two graphs meet. So there they have the same x-value and the same y-value. That means f(x) and g(x) are equal there:";
const yPart = (g) => calcPart("What is the y-value of A?", "y", g.t, [
  "A lies on f and on g. So put your x-value into one of the two equations. g is easier, because it has no root.",
  hintLines("Put your x-value in the place of x in g:", eqn(`y = ${gFrac(g, C(g.s))}`)),
  hintLines("Check your answer in f. It must give the same number:", eqn(`y = √(${g.k} · ${g.s})`), eqn(`y = √${g.k * g.s}`))]);
const meetSol = (g) => [
  { s: equal(g), r: "at A, f(x) and g(x) are equal" },
  { s: squared(g), r: "square both sides. On the left, the root falls away. On the right, square the top and the bottom" },
  { s: eqn(`${g.k}x³ = ${C(g.m ** 2)}`), r: "multiply both sides by x², to get rid of the fraction" },
  { s: eqn(`x³ = ${cube(g)}`), r: `divide both sides by ${g.k}` },
  { s: eqn(`x = ${g.s}`), r: "take the cube root on both sides" },
  { s: eqn(`y = ${gFrac(g, C(g.s))} = ${g.t}`), r: "put x into g" },
  { s: `A${pointT(g.s, g.t)}`, r: "the x-value comes first, and then the y-value" },
];
const meetParts = (g) => { const { s, k, m } = g, M2 = C(m * m); return [
  tapPart("Set f(x) equal to g(x), and square both sides. Which line is right?", squared(g), [eqn(`${k * k}x = ${wideFrac(M2, "x²")}`), eqn(`${k}x = ${wideFrac(M2, "x")}`), eqn(`${k}x = ${wideFrac(C(m), "x²")}`)], [
    hintLines(SAME_Y, equal(g)),
    "We want to get x out of the root. The opposite of a root is a square. So square both sides.",
    "On the left side, the square and the root cancel. What stood under the root stays exactly the same.",
    "On the right side, we square a whole fraction. So square the top, and square the bottom too."]),
  tapPart("Get rid of the fraction. Which line is right?", eqn(`${k}x³ = ${M2}`), [eqn(`${k}x² = ${M2}`), eqn(`${k}x + x² = ${M2}`), eqn(`${k}x = ${M2}x²`)], [
    "On the right side of your last line, we divide by x². The opposite of divide is multiply. So multiply both sides by x².",
    `On the right side, the x² in the bottom cancels. Only ${M2} is left there.`,
    hintLines("On the left side, x is multiplied by x². Count how many times x is multiplied:", eqn("x · x² = x · x · x"))]),
  calcPart("What is x³?", "x³", s ** 3, [
    `Look at your last line. x³ is multiplied by ${k}. The opposite of multiply is divide. So divide both sides by ${k}.`,
    hintLines("Work this out:", eqn(`x³ = ${wideFrac(M2, C(k))}`))]),
  xPart(g), yPart(g)]; };
/* the four points that a slip gives: swapped, the y-value without the root, and m instead of y */
const pointOptions = ({ s, t, k, m }) => shuffled([[s, t], [t, s], [s, k * s], [s ** 3, t]].map(([x, y], i) => ({ label: `A${pointT(x, y)}`, correct: !i })));
const longMeet = (g) => longTap(CON_MEET, `${GIVEN(g)}<br>The graphs meet at A. Find the coordinates of A.<br>${renderRelation(g.spec)}`, meetParts(g), { layout: "grid2", options: pointOptions(g), solution: meetSol(g) });

/* ---------- 6. backwards ---------- */
const bothT = (f, h) => `${eqn(`f(x) = ${f}`)} and ${eqn(`g(x) = ${h}`)}`;
const backParts = (g) => {
  const { s, t, k, m, first } = g, A = `A${pointT(s, t)}`, also = (one) => (one === !!first ? "" : "also ");
  const mStep = calcPart("What is m?", "m", m, [
    hintLines(`A ${also(true)}lies on g. So its x-value and its y-value must fit into the equation of g. Put them in:`, eqn(`${t} = ${wideFrac("m", C(s))}`)),
    `Now m is divided by ${s}. Do the opposite: multiply both sides by ${s}.`]);
  const kSteps = [
    tapPart("Put the point A into f. Which line is right?", eqn(`${t} = √(k · ${s})`), [eqn(`${s} = √(k · ${t})`), eqn(`${t} = k · √${s}`), eqn(`${t} = √(k + ${s})`)], [
      `We want to find the value of k. A ${also(false)}lies on f. So its x-value and its y-value must fit into the equation of f.`,
      `In ${A}, the first number is x and the second number is y.`,
      "Write the y-value in the place of f(x), and the x-value in the place of x. The k stays, because we do not know it yet."]),
    calcPart("What is k?", "k", k, [
      hintLines("k stands under a root. The opposite of a root is a square. So square both sides. On the right side, the root falls away:", eqn(`${t * t} = k · ${s}`)),
      `Now k is multiplied by ${s}. Do the opposite: divide both sides by ${s}.`])];
  return [...(first ? [mStep, ...kSteps] : [...kSteps, mStep]),
    tapPart("What are the equations of f and g?", bothT(rootK(k), gFrac(g)), [bothT(rootK(m), wideFrac(C(k), "x")), bothT(rootK(t * t), gFrac(g)), bothT(rootK(k), wideFrac("x", C(m)))], [
      "Put your value of k in the place of k in f, and your value of m in the place of m in g. Everything else stays the same."]),
    invRootPart(k, ROOT_RANGE)];
};
const backSol = (g) => {
  const { s, t, k, m, first } = g, kS = [{ s: eqn(`${t} = √(k · ${s})`), r: "A lies on f: put the point into f" }, { s: eqn(`${t * t} = k · ${s}`), r: "square both sides" }, { s: eqn(`k = ${k}`), r: `divide both sides by ${s}` }];
  const mS = [{ s: eqn(`${t} = ${wideFrac("m", C(s))}`), r: "A lies on g: put the point into g" }, { s: eqn(`m = ${m}`), r: `multiply both sides by ${s}` }];
  return [...(first ? [...mS, ...kS] : [...kS, ...mS]), { s: bothT(rootK(k), gFrac(g)), r: "these are the two equations" }, ...invRootSteps(k)];
};
const longBack = (g) => longTap(CON_MEET, `${bold(eqn("f(x) = √(kx)"))} and ${bold(`${eqn(`g(x) = ${wideFrac("m", "x")}`)}, ${FOR}`)}<br>The graphs meet at ${bold(`A${pointT(g.s, g.t)}`)}. Find f(x) and g(x). Then find ${FINV}.<br>${renderRelation(g.spec)}`, backParts(g), { solution: backSol(g) });

/* ---------- 7. her exam question ---------- */
const gMirror = (top, side) => eqn(`y = ${top}, x ${side > 0 ? "&gt;" : "&lt;"} 0`);
const examBlock = {
  g: (q) => { const { m } = q; return tapPart(`Reflect g in ${MIRRORS.y.name}. What is the equation, and which x-values may we use?`, gMirror(wideFrac(C(-m), "x"), -1), [gMirror(wideFrac(C(-m), "x"), 1), gMirror(wideFrac(C(m), "x"), -1), gMirror(wideFrac(`${MINUS}x`, C(m)), -1)], [
    `${MIRRORS.y.why} ${MIRRORS.y.so}`,
    hintLines(`So write ${eqn(`${MINUS}x`)} in the place of x in g:`, eqn(`y = ${gFrac(q, `${MINUS}x`)}`)),
    "A minus in the bottom of a fraction may move to the top. The value stays the same.",
    `g has only positive x-values, so it lies on the right of ${MIRRORS.y.name}. On which side does its reflection lie? Write that behind a comma.`]); },
  f: ({ k }) => tapPart(`Reflect f in ${MIRRORS.x.name}. What is the equation of the new graph?`, rootY(k, { sign: NEG }), [rootY(k, { under: NEG }), rootY(k, { sign: NEG, under: NEG }), yIs(sqOver(k, `${MINUS}x²`))], [
    `${MIRRORS.x.why} ${MIRRORS.x.so}`,
    "The y-value of f is the whole root. So write a minus in front of the whole root. What stands under the root stays the same."]),
};
const examOrder = (g) => (g.first ? ["f", "g"] : ["g", "f"]);
const examParts = (g) => [
  calcPart("Set f(x) equal to g(x), to find the x-value of A. What is x³?", "x³", g.s ** 3, [
    hintLines(SAME_Y, equal(g)),
    hintLines("Square both sides. On the left, the root falls away. On the right, square the top and the bottom:", squared(g)),
    hintLines("We want to get x² out of the bottom. So multiply both sides by x²:", eqn(`${g.k}x³ = ${C(g.m ** 2)}`)),
    `Now x³ is multiplied by ${g.k}. Do the opposite: divide both sides by ${g.k}.`]),
  xPart(g), yPart(g), invRootPart(g.k, ROOT_RANGE), ...examOrder(g).map((k) => examBlock[k](g))];
const examSol = {
  g: (g) => [{ s: eqn(`y = ${gFrac(g, `${MINUS}x`)}`), r: `reflect g in ${MIRRORS.y.name}: write ${eqn(`${MINUS}x`)} in the place of x` }, { s: gMirror(wideFrac(C(-g.m), "x"), -1), r: `the minus moves to the top. g lies on the right of ${MIRRORS.y.name}, so its reflection lies on the left` }],
  f: (g) => [{ s: rootY(g.k, { sign: NEG }), r: `reflect f in ${MIRRORS.x.name}: y changes its sign, so write a minus in front of the whole root` }],
};
const ASKS = { g: `the reflection of g in ${MIRRORS.y.name}`, f: `the reflection of f in ${MIRRORS.x.name}` };
const longExam = (g) => { const [one, two] = examOrder(g); return longTap(CON_MEET, `${GIVEN(g)}<br>They intersect at A. Determine:<br>a) the coordinates of A &nbsp; b) ${FINV}<br>c) ${ASKS[one]}<br>d) ${ASKS[two]}<br>${renderRelation(g.spec)}`, examParts(g), {
  solution: [...meetSol(g), ...invRootSteps(g.k), ...examSol[one](g), ...examSol[two](g)] }); };

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["mirrorPoint", CON_MIRROR, dealPoint, longPoint, pointParts],
  ["mirrorHyp", CON_MIRROR, dealHyp, longHyp, hypParts],
  ["mirrorRoot", CON_MIRROR, dealRoot, longRoot, rootParts],
  ["whichMirror", CON_MIRROR, dealSketch, longSketch, sketchParts],
  ["meetAt", CON_MEET, dealMeet(() => "A"), longMeet, meetParts],
  ["fromPoint", CON_MEET, dealMeet((g) => `A(${g.s} ; ${g.t})`, {}, (g) => g.k !== g.m && (g.t > g.s || g.s === 8)), longBack, backParts],
  ["examQuestion", CON_MEET, dealMeet(() => "A", { h: 108 }, (g) => g.k !== g.s ** 3), longExam, examParts],
];

export const questInv6 = {
  id: "inv6",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => ({ id, concept, gen: () => guarded(() => { const g = deal(); return wholeQuestion(inSteps(long(g), parts(g))); }) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => wholeQuestion(long(deal()))) })),
};
