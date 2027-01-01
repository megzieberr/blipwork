/* Concept cards: Grade 12 Inverse Functions (chapter id "inv12"), the "I'm lost"
   re-teach cards. Created 27 Dec 2026 with round inv1 (the chapter's first round
   worker, GR12-SETUP-SPEC.md R11 step 6); later rounds inv2 to inv11 add theirs here.
   English only: plain strings with no L() twin. Megan's method from her Grade 12
   booklet p.119 to 121: vertical line test for the graph, horizontal line test for
   the inverse, and the four relation names. Example numbers are fresh.
   inv2 (p.123, 124): invLine, invIntercepts, invDomainRange. Their examples have a gradient that
   the round never deals (7, −8, ½ and −½ on a restricted domain).
   inv3 (p.127 to 130): invRestrict, invParabola. Their examples have 12 in front of x²: never dealt.
   inv4 (p.129, 131, 132): invTurningPoint, invTurningForm. Their examples have x − 8 or x + 8: never dealt.
   inv5 (p.133 to 135): invHyperbola, invHyperbolaForm. Their examples are 4/x and hyperbolas with p = 8: never dealt.
   inv6 (p.119, 136 to 138): invReflections, invMeet. Their examples are √(5x), 9/(x − 8) and A(6 ; 12): never dealt.
   inv7 (p.139 to 143): invExpLog, invExpLogGraph. Their examples have the base 7 or 1/7: never dealt.
   inv8 (p.141 to 143): invExpShift, invExpShiftGraph, invExpFront. Their examples have the base 7, or are 2^(x + 1) − 4: never dealt.
   inv9 (2027 lesson 10): invFindBase, invLogDomain. Their examples have the base 7 or 1/7: never dealt.
   inv10 (2027 lesson 10, "Inequalities"): invReadIneq, invLogIneq. Their examples are 2ˣ > 2, log₂(x) < 1 and log_½(x) > −1: never dealt.
   inv11 (2027 lessons 7 and 11, "IEB closer"): invGoBack, invRelationX. Their examples are f(x) = 8x + k and x = (y + 3)(y − 2)(y − 10), with AC = 13: never dealt. */
import { renderRelation } from "../engine/relation-graph.js";

const nw = (t) => `<span class="nowrap">${t}</span>`;
/* a small sketch with its words under it; two of them stand next to each other on a phone */
const pic = (shape, words) => `<div style="flex:1 1 0;min-width:0;text-align:center;font-size:13px;line-height:1.45">${renderRelation({ w: 160, h: 130, unit: 13, ...shape })}<div style="margin-top:4px">${words}</div></div>`;
const piece = (spec, words) => `<div style="flex:1 1 0;min-width:0;text-align:center;font-size:13px;line-height:1.45">${renderRelation(spec)}<div style="margin-top:4px">${words}</div></div>`;
const row = (...pics) => `<div style="display:flex;gap:10px;margin:0 0 14px">${pics.join("")}</div>`;
const good = (t) => `<span style="color:var(--good)">✓ ${t}</span>`, bad = (t) => `<span style="color:var(--bad)">✗ ${t}</span>`;

const PARABOLA = { kind: "parabola", a: 0.45, p: 1, q: -2, ox: -1, oy: -1 };
const SIDE = { kind: "sideparabola", a: 0.55, p: -2.5, q: 0.8, ox: -1, oy: -0.8 };
const LINE = { kind: "line", m: 1, p: 0, q: 0.9, ox: 0.4, oy: -0.9 };
const CIRCLE = { kind: "circle", r: 2.9, p: 1, q: 0.5, ox: -0.6, oy: -0.4 };

/* inv2: a stacked fraction, and pieces of a line with an open and a closed dot */
const half = `<span class="sfrac"><span class="sf-n">1</span><span class="sf-d">2</span></span>`;
const fr = (a, b) => `<span class="sfrac"><span class="sf-n">${a}</span><span class="sf-d">${b}</span></span>`;
/* the same with a bar as wide as the widest of the two (inv5) */
const wide = (a, b) => `<span class="sfrac"><span class="sf-n" style="align-self:stretch;text-align:center">${a}</span><span class="sf-d" style="padding:.05em .45em 0">${b}</span></span>`;
const dot = (x, y, open) => ({ x, y, open });
const PIECE = { type: "relation", kind: "lines", w: 160, h: 150, unit: 13, say: "A sketch of a piece of a straight line, with an open dot at one end and a closed dot at the other end." };
const UP = { ...PIECE, ox: -0.6, oy: -2.4, lines: [{ m: 0.5, c: 3, role: "f", from: -2, to: 4 }], dots: [dot(-2, 2, true), dot(4, 5, false)] };
const DOWN = { ...PIECE, ox: -2, oy: -2.4, lines: [{ m: -0.5, c: 4, role: "f", from: -2, to: 6 }], dots: [dot(-2, 5, true), dot(6, 1, false)] };

/* inv3: half parabolas, and f with its mirror image */
const CURVES = { type: "relation", kind: "curves", w: 160, h: 150, unit: 15 };
const WHOLE = { ...CURVES, h: 130, oy: -2, curves: [{ of: "x", a: 0.5, side: 0, role: "f" }], test: { h: 2.4 }, say: "A sketch of a whole parabola. A dashed horizontal line cuts it 2 times." };
const HALF = { ...WHOLE, curves: [{ of: "x", a: 0.5, side: 1, role: "f" }], say: "A sketch of the right half of a parabola. A dashed horizontal line cuts it once." };
const PAIR = { ...CURVES, mirror: true, say: "A sketch of half a parabola f, the dashed line y = x, and the inverse of f as its mirror image." };
const both = (a, s, more) => ({ ...PAIR, curves: [{ of: "y", a, side: s, role: "pick", name: "f⁻¹" }, { of: "x", a, side: s, role: "f", name: "f" }], ...more });
const RIGHT = both(0.6, 1, { ox: -0.5, oy: -0.5 }), LEFT = both(0.6, -1, {});

/* inv4: the same with the turning point away from O, and a dot at the turning point and at the end point */
const TWO = "A sketch of half a parabola f, the dashed line y = x, and the inverse of f as its mirror image. The turning point of f does not lie at O.";
const shifted = (a, s, p, q, more) => ({ ...PAIR, say: TWO, curves: [{ of: "y", a, side: s, p: q, q: p, role: "pick", name: "f⁻¹" }, { of: "x", a, side: s, p, q, role: "f", name: "f" }], ...more });
const T_RIGHT = shifted(0.6, 1, 1, 2.5, { unit: 14, ox: -3.5, oy: -2.5 }), T_LEFT = shifted(0.6, -1, 1, 2.5, { unit: 14, ox: -2, oy: -2.5 });

/* inv5: f, a hyperbola with its asymptotes, and its inverse, side by side. Then a/x on its own mirror */
const HYP = { type: "relation", kind: "hyperbolas", w: 150, h: 150 };
const H_SAY = "A sketch of a hyperbola with its two dashed asymptotes. The numbers of the asymptotes stand on the axes.";
const H_F = { ...HYP, unit: 6, ox: -4, oy: -1.5, curves: [{ a: 9, p: 8, q: 3, role: "f", name: "f", numbers: true }], say: H_SAY };
const H_INV = { ...HYP, unit: 6, ox: -1.5, oy: -4, curves: [{ a: 9, p: 3, q: 8, role: "pick", name: "f⁻¹", numbers: true }], say: H_SAY };
const H_OWN = { ...HYP, w: 260, h: 170, unit: 16, near: 9, mirror: true, curves: [{ a: 4, p: 0, q: 0, role: "f", name: "f" }], say: "A sketch of a hyperbola with two branches, and the dashed line y = x. Each half of the picture is the mirror image of the other half." };

/* inv6: a root graph and its three mirror images, and the root graph with one branch of a hyperbola */
const R_ONE = { ...CURVES, h: 130, unit: 12 }, ROOT_F = { of: "y", a: 0.4, side: 1, role: "f", name: "f" };
const R_X = { ...R_ONE, ox: -4, curves: [{ of: "y", a: 0.4, side: -1, role: "pick" }, ROOT_F], say: "A sketch of f, a root graph, and its mirror image under it." };
const R_Y = { ...R_ONE, oy: -2, curves: [{ of: "y", a: -0.4, side: 1, role: "pick" }, ROOT_F], say: "A sketch of f, a root graph, and its mirror image on the other side of the upright axis." };
const R_S = { ...CURVES, w: 200, h: 160, unit: 15, ox: -4.5, oy: -3.5, mirror: true, curves: [{ of: "x", a: 0.4, side: 1, role: "pick", name: "f⁻¹" }, ROOT_F], say: "A sketch of f, a root graph, the dashed line y = x, and the inverse of f as its mirror image." };
const MEET = { ...CURVES, w: 260, h: 160, unit: 8, ox: -13, oy: -7.5, curves: [{ of: "y", a: 1 / 24, side: 1, role: "f", name: "f" }, { of: "xy", a: 72, side: 1, role: "pick", name: "g" }], dots: [{ x: 6, y: 12, text: "A", meet: true }], say: "A sketch of f, a root graph, and g, one branch of a hyperbola. They cut each other in the point A." };

/* inv11: a cubic on its side with its three cuts on the y-axis */
const SIDE_CUBIC = { type: "relation", kind: "sidecubics", w: 288, h: 170, unit: 9, ox: 0, oy: -3.5, roots: [10, 2, -3], sign: 1, reach: 80, say: "A sketch of a cubic graph on its side. It cuts the vertical axis at three points: A is the highest, then comes B, and C is the lowest." };

const FUNCTION_RULE = `<div class="formula">Function: for every x-value there is only one y-value</div>`;
const SWAP = `<div class="formula">${nw("(x ; y) becomes (y ; x)")}</div>`;

/* inv7: a power, a log, a fraction base in tall brackets, and f with f⁻¹ in one sketch */
const pw = (b, e) => `<span class="nowrap">${b}<sup>${e}</sup></span>`;
const lg = (b, x) => `<span class="nowrap">log<sub>${b}</sub>(${x})</span>`;
const tall = (t) => `<span style="display:inline-block;transform:scaleY(1.9);vertical-align:middle">${t}</span>`;
const fpw = (b, e) => `<span class="nowrap">${tall("(")}${wide("1", b)}${tall(")")}<sup style="position:relative;top:-.85em">${e}</sup></span>`;
const letter = (l, t) => `<span class="bap"><i class="bl">${l}</i>${t}</span>`;
const EXP_LOG = { type: "relation", kind: "exponentials", w: 288, h: 190, unit: 30, ox: -0.3, oy: -0.3, mirror: true, curves: [{ of: "x", b: 7, s: 1, role: "f", name: "f" }, { of: "y", b: 7, s: 1, role: "pick", name: "f⁻¹" }],
  say: "A sketch to scale of f, an exponential graph, and its inverse, a log graph, with the dashed line y = x." };

/* inv8: f with two shifts and its inverse, each with its dashed asymptote */
const EXP_SHIFT = { type: "relation", kind: "exponentials", w: 288, h: 190, unit: 20, ox: -2.4, oy: 0.1, mirror: true, curves: [{ of: "x", b: 2, s: 1, p: -1, q: -4, role: "f", name: "f" }, { of: "y", b: 2, s: 1, p: -4, q: -1, role: "pick", name: "f⁻¹" }],
  say: "A sketch of f, an exponential graph, the dashed line y = x, and the inverse of f as its mirror image. Each graph has its own dashed asymptote." };

/* inv9: y = log₇(2x − 6) = log₇(x − 3) + log₇(2), so x = 3 + 7^(y − 0,356). The side where the graph lives is tinted */
const LOG_SIDE = { type: "relation", kind: "exponentials", w: 288, h: 160, unit: 24, ox: -2.6, oy: 0.4, curves: [{ of: "y", b: 7, s: 1, p: 3, q: Math.log(2) / Math.log(7), role: "f", name: "f" }], say: "A sketch to scale of f, a log graph, with its dashed asymptote. The side of the asymptote where the graph lies has a colour." };
const SIDE_AT = (100 * (LOG_SIDE.w / 2 + (3 + LOG_SIDE.ox) * LOG_SIDE.unit)) / LOG_SIDE.w;      // where the asymptote stands, in % of the width
const tint = "color-mix(in srgb,var(--good) 14%,transparent)";
const logSide = () => `<div style="margin:0 0 4px;border-radius:12px;background:linear-gradient(to right,transparent ${SIDE_AT}%,${tint} ${SIDE_AT}%)">${renderRelation(LOG_SIDE)}</div>
      <div style="display:flex;margin:0 0 14px;font-size:13px;line-height:1.45;text-align:center"><div style="width:${SIDE_AT}%;padding:0 4px;box-sizing:border-box">${bad("the bracket is negative: no graph")}</div><div style="flex:1;padding:0 4px;box-sizing:border-box">${good("the bracket is positive: here the graph lives")}</div></div>`;

/* inv10: the part of a graph that an inequality asks for, in green, with the same x-values on the x-axis */
const INEQ_UP = { type: "relation", kind: "exponentials", w: 288, h: 150, unit: 26, ox: -0.6, oy: -1.4, curves: [{ of: "x", b: 2, s: 1, role: "f", name: "f" }], test: [{ h: 2, text: "y = 2" }], dots: [{ x: 1, y: 2, text: "A", on: "f", role: "f" }], show: { from: 1, openFrom: true },
  say: "A sketch of an exponential graph and a dashed horizontal line that cut each other in the point A. The part of the graph that we want is green, and so is the same stretch of the horizontal axis." };
const logIneq = (s) => ({ type: "relation", kind: "exponentials", w: 150, h: 130, unit: 22, ox: -2.1, oy: 0.4 * s, curves: [{ of: "y", b: 2, s, role: "f", name: "" }], test: [{ h: s, text: s > 0 ? "y = 1" : "y = −1" }], dots: [{ x: 2, y: s, text: "C", role: "f" }], show: { from: 0, to: 2, openFrom: true, openTo: true },
  say: `A sketch of a log graph that ${s > 0 ? "rises" : "falls"}, and a dashed horizontal line. The part of the graph that we want is green, and so is the same stretch of the horizontal axis.` });

const CARDS = {
  invLineTests: {
    title: "The two line tests",
    body: `
      ${FUNCTION_RULE}
      <p><b>Vertical line test: is the graph a function?</b></p>
      <p>Move a vertical line over the whole graph. It may cut the graph only once.</p>
      ${row(pic({ ...PARABOLA, test: { v: 2.6 } }, `cuts only once<br>${good("a function")}`), pic({ ...SIDE, test: { v: 1.4 } }, `cuts more than once<br>${bad("not a function")}`))}
      <p><b>Horizontal line test: is the inverse a function?</b></p>
      <p>Move a horizontal line over the whole graph. It may cut the graph only once.</p>
      ${row(pic({ ...LINE, test: { h: 2.2 } }, `cuts only once<br>${good("the inverse is a function")}`), pic({ ...PARABOLA, test: { h: 1.2 } }, `cuts more than once<br>${bad("the inverse is not a function")}`))}
      <p><b>Why does this work?</b> For the inverse, we swap x and y. So the horizontal line on the graph does the work of a vertical line on the inverse.</p>
      <p><b>The ends of a graph:</b> an arrow shows that the graph goes on. A dot shows that it stops.</p>
      <p><b>Watch out:</b> look for the place where the line cuts the <b>most</b> times. One place with more than one cut is enough to fail the test.</p>`,
  },
  invRelations: {
    title: "The four kinds of relations",
    body: `
      <p>The name has two words. The x-word comes first, and then the y-word.</p>
      <div class="formula">horizontal test (x-values)<br>-to-<br>vertical test (y-values)</div>
      <p>If the line can cut the graph only once, then the word is <b>one</b>.</p>
      <p>If the line can cut the graph more than once, then the word is <b>many</b>.</p>
      ${row(pic({ ...LINE, test: { h: 2.2, v: -2.4 } }, `<b>one-to-one</b><br>${good("a function")}`), pic({ ...PARABOLA, test: { h: 1.2, v: 2.6 } }, `<b>many-to-one</b><br>${good("a function")}`))}
      ${row(pic({ ...SIDE, test: { h: 2.2, v: 1.4 } }, `<b>one-to-many</b><br>${bad("not a function")}`), pic({ ...CIRCLE, test: { h: 1.7, v: 2.5 } }, `<b>many-to-many</b><br>${bad("not a function")}`))}
      <p>If the name ends in <b>-to-one</b>, then it is a function.</p>
      <p>If the name ends in <b>-to-many</b>, then it is not a function.</p>
      <p><b>With ordered pairs</b> you look for values that repeat:</p>
      <p>If a <b>y-value</b> repeats, then the <b>first</b> word is many.</p>
      <p>If an <b>x-value</b> repeats, then the <b>second</b> word is many.</p>
      <div class="eg">e.g. ${nw("{(1 ; 8),")} ${nw("(2 ; 8),")} ${nw("(3 ; 10)}")}<br>y = 8 repeats, so the first word is many<br>no x-value repeats, so the second word is one<br>many-to-one</div>`,
  },
  invPairs: {
    title: "Ordered pairs and the inverse",
    body: `
      <p>In an ordered pair, x comes first and y comes second:</p>
      <div class="formula">${nw("(x ; y)")}</div>
      <p><b>Is it a function?</b> Look only at the x-values.</p>
      <p>If no x-value repeats, then it is a function.</p>
      <p>If an x-value repeats with different y-values, then it is not a function.</p>
      <div class="eg">e.g. f = ${nw("{(1 ; 8),")} ${nw("(2 ; 8),")} ${nw("(3 ; 10)}")}<br>The x-values:<br>1 ; 2 ; 3<br>No x-value repeats, so f is a function.</div>
      <p><b>Watch out:</b> y = 8 repeats, but that does not matter for f.</p>
      <p><b>The inverse, f⁻¹:</b> swap x and y in every pair.</p>
      ${SWAP}
      <div class="eg">f⁻¹ = ${nw("{(8 ; 1),")} ${nw("(8 ; 2),")} ${nw("(10 ; 3)}")}<br>x = 8 repeats, so f⁻¹ is not a function.</div>
      <p><b>The domain</b> is all the x-values. Write every value only once.</p>
      <div class="eg">domain of f = ${nw("{1 ; 2 ; 3}")}<br>domain of f⁻¹ = ${nw("{8 ; 10}")}</div>
      <p>So the y-values of f are the x-values of f⁻¹.</p>`,
  },
  invLine: {
    title: "The inverse of a straight line",
    body: `
      <p><b>The inverse, f⁻¹:</b> swap x and y.</p>
      ${SWAP}
      <p>So if ${nw("(2 ; 9)")} lies on f, then ${nw("(9 ; 2)")} lies on f⁻¹.</p>
      <p><b>The equation of f⁻¹</b> in four steps. Let's, for example, get the inverse of ${nw("f(x) = 7x + 14")}.</p>
      <p>1. Write y in the place of f(x):</p>
      <div class="formula">${nw("y = 7x + 14")}</div>
      <p>2. Swap x and y. The numbers stay where they are:</p>
      <div class="formula">${nw("x = 7y + 14")}</div>
      <p>3. Make y the subject. First take the plain number over. Its sign changes:</p>
      <div class="formula">${nw("x − 14 = 7y")}</div>
      <p>Then divide <b>every</b> term by 7:</p>
      <div class="formula">${nw(`${fr(1, 7)}x − 2 = y`)}</div>
      <p>4. This y is the inverse. Write f⁻¹(x) in its place:</p>
      <div class="formula">${nw(`f⁻¹(x) = ${fr(1, 7)}x − 2`)}</div>
      <p><b>Is there a fraction in front of y?</b> Then multiply every term by the bottom number.</p>
      <div class="eg">e.g. ${nw(`x + 2 = ${fr(1, 8)}y`)}<br>${nw("8x + 16 = y")}</div>
      <p><b>Watch out:</b> the ⁻¹ in f⁻¹ is not an exponent. It is only the sign for "inverse".</p>`,
  },
  invIntercepts: {
    title: "The intercepts swap",
    body: `
      <p>For the inverse, we swap x and y in every point:</p>
      ${SWAP}
      <p>So the x-intercept of f becomes the y-intercept of f⁻¹.</p>
      <p>And the y-intercept of f becomes the x-intercept of f⁻¹.</p>
      <div class="eg">e.g. ${nw("f(x) = −8x + 24")}</div>
      <p><b>x-intercept of f:</b> put 0 in the place of y.</p>
      <div class="eg">${nw("0 = −8x + 24")}<br>${nw("−24 = −8x")}<br>${nw("x = 3")}<br>${nw("(3 ; 0)")}</div>
      <p><b>y-intercept of f:</b> put 0 in the place of x.</p>
      <div class="eg">${nw("y = −8(0) + 24")}<br>${nw("y = 24")}<br>${nw("(0 ; 24)")}</div>
      <p><b>Intercepts of f⁻¹:</b> swap the two numbers in each point.</p>
      <div class="eg">${nw("(0 ; 3)")}<br>${nw("(24 ; 0)")}</div>
      <p><b>On a sketch:</b> f and f⁻¹ are mirror images of each other in the line ${nw("y = x")}.</p>
      <p>To find f⁻¹ on a sketch, swap the intercepts of f. Then look for the line that goes through those two points.</p>`,
  },
  invDomainRange: {
    title: "The domain and the range swap",
    body: `
      <p>For the inverse, we swap x and y. So:</p>
      <div class="formula">domain of f⁻¹ = range of f<br>range of f⁻¹ = domain of f</div>
      <p><b>The range of f:</b> work out y at both ends of the domain.</p>
      <p>If an x-value is not included, then its y-value is also not included.</p>
      <p>Always write an interval from small to big.</p>
      <p><b>Positive gradient:</b> the brackets stay on their sides.</p>
      <div class="eg">e.g. ${nw(`f(x) = ${half}x + 3,`)} ${nw("x ∈ (−2 ; 4]")}<br>${nw("x = −2 gives y = 2")} (not included)<br>${nw("x = 4 gives y = 5")} (included)<br>range of f: ${nw("y ∈ (2 ; 5]")}</div>
      <p><b>Negative gradient:</b> the brackets change ends.</p>
      <div class="eg">e.g. ${nw(`f(x) = 4 − ${half}x,`)} ${nw("x ∈ (−2 ; 6]")}<br>${nw("x = −2 gives y = 5")} (not included)<br>${nw("x = 6 gives y = 1")} (included)<br>range of f: ${nw("y ∈ [1 ; 5)")}</div>
      ${row(piece(UP, "positive gradient"), piece(DOWN, "negative gradient"))}
      <p><b>Why do they change ends?</b> With a negative gradient, the biggest x gives the smallest y. The smallest y goes on the left, and it takes its own bracket with it.</p>
      <p><b>The inverse of the second one:</b> swap the domain and the range.</p>
      <div class="eg">domain of f⁻¹: ${nw("x ∈ [1 ; 5)")}<br>range of f⁻¹: ${nw("y ∈ (−2 ; 6]")}</div>`,
  },
  invRestrict: {
    title: "Restrict the domain first",
    body: `
      <p>A horizontal line can cut a whole parabola 2 times. So the inverse of a whole parabola is not a function.</p>
      <p>If we keep only one half, then a horizontal line cuts it only once.</p>
      ${row(piece(WHOLE, `the whole parabola<br>${bad("the inverse is not a function")}`), piece(HALF, `${nw("x ≥ 0")}, only one half<br>${good("the inverse is a function")}`))}
      <p>To keep only one half is called: to <b>restrict</b> the domain.</p>
      <p><b>Where do we cut?</b> At the turning point. For ${nw("y = ax²")}, the turning point is at ${nw("x = 0")}. So there are two ways:</p>
      <div class="formula">${nw("x ≥ 0")} (the right half)<br>${nw("x ≤ 0")} (the left half)</div>
      <p><b>Watch out:</b> ${nw("x ≥ −3")} does not work. There are still x-values on both sides of 0.</p>
      <p><b>Each half has its own inverse.</b> Let's, for example, take ${nw("f(x) = 12x²")}:</p>
      <div class="eg">${nw("x ≥ 0")}<br>${nw(`f⁻¹(x) = √(${fr("x", 12)})`)}</div>
      <div class="eg">${nw("x ≤ 0")}<br>${nw(`f⁻¹(x) = −√(${fr("x", 12)})`)}</div>
      <p><b>On a sketch:</b> f and f⁻¹ are mirror images of each other in the line ${nw("y = x")}.</p>
      ${row(piece(RIGHT, `f has ${nw("x ≥ 0")}`), piece(LEFT, `f has ${nw("x ≤ 0")}`))}
      <p>To find f⁻¹ on a sketch, take a point on f and swap its two numbers. Then look for the graph that goes through the new point.</p>`,
  },
  invParabola: {
    title: "The inverse of y = ax²",
    body: `
      <p>For the inverse, we swap x and y. The domain and the range swap too:</p>
      <div class="formula">domain of f⁻¹ = range of f<br>range of f⁻¹ = domain of f</div>
      <p>Let's, for example, get the inverse of ${nw("f(x) = 12x², x ≤ 0")}.</p>
      <p>1. Write y in the place of f(x):</p>
      <div class="formula">${nw("y = 12x², x ≤ 0")}</div>
      <p>2. Swap x and y, in the restriction too:</p>
      <div class="formula">${nw("x = 12y², y ≤ 0")}</div>
      <p>3. Get y² alone:</p>
      <div class="formula">${nw(`y² = ${fr("x", 12)}`)}</div>
      <p>4. Take the square root on both sides. That gives two signs:</p>
      <div class="formula">${nw(`y = ±√(${fr("x", 12)})`)}</div>
      <p>5. Keep only one sign. Here ${nw("y ≤ 0")}, so we keep the minus:</p>
      <div class="formula">${nw(`f⁻¹(x) = −√(${fr("x", 12)})`)}</div>
      <p>If the restriction on f is ${nw("x ≥ 0")}, then ${nw("y ≥ 0")}, and we keep the plus.</p>
      <p><b>Watch out:</b> the inverse never has ±. With two signs it is not a function.</p>
      <p><b>A minus under the root</b> is not always a mistake. Let's, for example, take ${nw("f(x) = −12x², x ≥ 0")}:</p>
      <div class="eg">${nw(`f⁻¹(x) = √(${fr("−x", 12)})`)}</div>
      <p>The y-values of f are 0 or negative. So for f⁻¹, ${nw("x ≤ 0")}. A minus and a minus give a plus, so the number under the root is 0 or positive.</p>
      <div class="eg">${nw("x = −48")} gives:<br>${nw(`√(${fr("−(−48)", 12)})`)}<br>${nw("= √4")}<br>${nw("= 2")}</div>`,
  },
  invTurningPoint: {
    title: "The turning point and the inverse",
    body: `
      <p>The inverse of a whole parabola is not a function. So we restrict the domain: we keep only one half.</p>
      <p><b>Where do we cut?</b> At the turning point. That is where the two halves meet.</p>
      <p>Let's, for example, take ${nw("f(x) = (x − 8)² + 3")}.</p>
      <p>1. Which x makes the bracket 0?</p>
      <div class="formula">${nw("x − 8 = 0")}<br>${nw("x = 8")}</div>
      <p>2. Then only the 3 is left, so ${nw("y = 3")}. The turning point of f is:</p>
      <div class="formula">${nw("(8 ; 3)")}</div>
      <p>3. So there are two ways to restrict the domain:</p>
      <div class="formula">${nw("x ≥ 8")} (the right half)<br>${nw("x ≤ 8")} (the left half)</div>
      <p><b>Watch out:</b> ${nw("x ≥ 0")} does not work here. There are still x-values on both sides of 8.</p>
      <p><b>The end point of f⁻¹:</b> swap the two numbers of the turning point.</p>
      <div class="formula">${nw("(3 ; 8)")}</div>
      <p>"Turning point" is a word for f. The graph of f⁻¹ is only a half, so it does not turn. It starts at its end point.</p>
      ${row(piece(T_RIGHT, "the right half of f"), piece(T_LEFT, "the left half of f"))}
      <p>f and f⁻¹ are mirror images of each other in the line ${nw("y = x")}.</p>
      <p><b>The domain and the range swap too.</b> Let's, for example, take the left half:</p>
      <div class="eg">domain of f: ${nw("x ≤ 8")}<br>range of f: ${nw("y ≥ 3")}</div>
      <div class="eg">domain of f⁻¹: ${nw("x ≥ 3")}<br>range of f⁻¹: ${nw("y ≤ 8")}</div>
      <p><b>If there is a minus in front of the bracket,</b> then the turning point is the highest point of f. So the range of f gets ≤ and not ≥.</p>`,
  },
  invTurningForm: {
    title: "The inverse of y = (x − p)² + q",
    body: `
      <p>Let's, for example, get the inverse of ${nw("f(x) = (x − 8)² + 3, x ≤ 8")}.</p>
      <p>1. Write y in the place of f(x):</p>
      <div class="formula">${nw("y = (x − 8)² + 3, x ≤ 8")}</div>
      <p>2. Swap x and y, in the restriction too. The numbers stay where they are:</p>
      <div class="formula">${nw("x = (y − 8)² + 3, y ≤ 8")}</div>
      <p>3. Take the + 3 over. Its sign changes:</p>
      <div class="formula">${nw("(y − 8)² = x − 3")}</div>
      <p>4. Take the square root on both sides. That gives two signs:</p>
      <div class="formula">${nw("y − 8 = ±√(x − 3)")}</div>
      <p>5. Keep only one sign. Here ${nw("y ≤ 8")}. So ${nw("y − 8")} is 0 or negative, and we keep the minus:</p>
      <div class="formula">${nw("y − 8 = −√(x − 3)")}</div>
      <p>6. Take the − 8 over last. This y is the inverse:</p>
      <div class="formula">${nw("f⁻¹(x) = −√(x − 3) + 8")}</div>
      <p>If the restriction on f is ${nw("x ≥ 8")}, then ${nw("y − 8")} is 0 or positive, and we keep the plus.</p>
      <p><b>Watch out:</b> look at ${nw("y − 8")}, and not only at y. The y-values of f⁻¹ can be positive and we still keep the minus.</p>
      <p><b>A minus in front of the bracket.</b> Let's, for example, take ${nw("f(x) = −(x + 8)² + 12, x ≥ −8")}. Swap x and y:</p>
      <div class="formula">${nw("x = −(y + 8)² + 12, y ≥ −8")}</div>
      <p>Take the whole ${nw("−(y + 8)²")} over to the left, and take the x over to the right. Both signs change:</p>
      <div class="formula">${nw("(y + 8)² = 12 − x")}</div>
      <p>Then go on in the same way:</p>
      <div class="formula">${nw("y + 8 = ±√(12 − x)")}<br>${nw("y + 8 = √(12 − x)")}<br>${nw("f⁻¹(x) = √(12 − x) − 8")}</div>
      <p>The y-values of f are 12 or smaller. So for f⁻¹, ${nw("x ≤ 12")}. Then ${nw("12 − x")} is 0 or positive, and we can take its root.</p>`,
  },
  invHyperbola: {
    title: "Hyperbola: what swaps in the inverse?",
    body: `
      <p>A hyperbola has two asymptotes. The graph gets closer and closer to them, but never touches them.</p>
      <div class="formula">${nw(`f(x) = ${wide("a", "x − p")} + q`)}</div>
      <p><b>Vertical asymptote:</b> we cannot divide by 0. So look for the x that makes the bottom of the fraction 0.</p>
      <div class="formula">${nw("x = p")}</div>
      <p><b>Horizontal asymptote:</b> the fraction has a number on top, so it can never be 0. So y can never be q.</p>
      <div class="formula">${nw("y = q")}</div>
      <p>Let's, for example, take ${nw(`f(x) = ${wide("9", "x − 8")} + 3`)}. For the inverse, we swap x and y. So the asymptotes swap too:</p>
      ${row(piece(H_F, `f<br>${nw("x = 8")} and ${nw("y = 3")}`), piece(H_INV, `f⁻¹<br>${nw("x = 3")} and ${nw("y = 8")}`))}
      <p><b>The domain and the range swap too:</b></p>
      <div class="eg">domain of f: ${nw("x ∈ ℝ, x ≠ 8")}<br>range of f: ${nw("y ∈ ℝ, y ≠ 3")}</div>
      <div class="eg">domain of f⁻¹: ${nw("x ∈ ℝ, x ≠ 3")}<br>range of f⁻¹: ${nw("y ∈ ℝ, y ≠ 8")}</div>
      <p><b>The branches stay in the same two corners.</b> f and f⁻¹ are mirror images of each other in the line ${nw("y = x")}. If the branches of f are top right and bottom left, then the branches of f⁻¹ are too. If the number on top is negative, then both graphs have their branches top left and bottom right.</p>
      <p><b>No restriction:</b> on a hyperbola, every y-value has only one x-value. So the inverse is already a function, and we do not have to restrict the domain.</p>`,
  },
  invHyperbolaForm: {
    title: "The inverse of a hyperbola",
    body: `
      <p>Let's, for example, get the inverse of ${nw(`f(x) = ${wide("9", "x − 8")} + 3`)}.</p>
      <p>1. Write y in the place of f(x):</p>
      <div class="formula">${nw(`y = ${wide("9", "x − 8")} + 3`)}</div>
      <p>2. Swap x and y. The numbers stay where they are:</p>
      <div class="formula">${nw(`x = ${wide("9", "y − 8")} + 3`)}</div>
      <p>3. Take the + 3 over. Its sign changes:</p>
      <div class="formula">${nw(`x − 3 = ${wide("9", "y − 8")}`)}</div>
      <p>4. Multiply both sides by ${nw("y − 8")}, to get it out of the bottom:</p>
      <div class="formula">${nw("(x − 3)(y − 8) = 9")}</div>
      <p>5. Divide both sides by ${nw("(x − 3)")}:</p>
      <div class="formula">${nw(`y − 8 = ${wide("9", "x − 3")}`)}</div>
      <p>6. Take the − 8 over last. This y is the inverse:</p>
      <div class="formula">${nw(`f⁻¹(x) = ${wide("9", "x − 3")} + 8`)}</div>
      <p><b>Check your answer:</b> f has the asymptotes ${nw("x = 8")} and ${nw("y = 3")}. So f⁻¹ must have the asymptotes ${nw("x = 3")} and ${nw("y = 8")}.</p>
      <p><b>If the number on top is negative,</b> then the minus stays on top in every line.</p>
      <p><b>No p and no q:</b> Let's, for example, get the inverse of ${nw(`f(x) = ${wide("4", "x")}`)}:</p>
      <div class="formula">${nw(`x = ${wide("4", "y")}`)}<br>${nw("xy = 4")}<br>${nw(`f⁻¹(x) = ${wide("4", "x")}`)}</div>
      <p>That is f again. So f is its own inverse, and its graph is its own mirror image in the line ${nw("y = x")}:</p>
      <div style="margin:0 0 14px">${renderRelation(H_OWN)}</div>`,
  },
  invReflections: {
    title: "Reflections: the three mirrors",
    body: `
      <p>Think of a mirror. Every point jumps to the other side of the mirror, and lands just as far from it.</p>
      <p><b>1. In the x-axis.</b> A point moves straight up or down. So x stays the same, and y changes its sign:</p>
      <div class="formula">${nw("(x ; y) becomes (x ; −y)")}<br>${nw("y = −f(x)")}</div>
      <p><b>2. In the y-axis.</b> A point moves straight to the left or to the right. So y stays the same, and x changes its sign:</p>
      <div class="formula">${nw("(x ; y) becomes (−x ; y)")}<br>${nw("y = f(−x)")}</div>
      ${row(piece(R_X, "in the x-axis"), piece(R_Y, "in the y-axis"))}
      <p><b>3. In the line ${nw("y = x")}.</b> In this mirror, the two axes change places. So x and y swap. That is the inverse:</p>
      <div class="formula">${nw("(x ; y) becomes (y ; x)")}<br>${nw("f⁻¹(x)")}</div>
      <div style="margin:0 0 14px">${renderRelation(R_S)}</div>
      <p>Let's, for example, reflect ${nw("f(x) = √(5x)")}.</p>
      <p>In the x-axis, the minus goes in front of the whole root. In the y-axis, the minus goes next to the x, under the root:</p>
      <div class="formula">${nw("y = −√(5x)")}<br>${nw("y = √(−5x)")}</div>
      <p>In the line ${nw("y = x")}, swap x and y, square both sides, and divide by 5:</p>
      <div class="formula">${nw("x = √(5y)")}<br>${nw("x² = 5y")}<br>${nw(`f⁻¹(x) = ${wide("x²", "5")}, x ≥ 0`)}</div>
      <p><b>Why is there a restriction?</b> The range of f is ${nw("y ≥ 0")}. The range of f becomes the domain of f⁻¹. So the domain of f⁻¹ is ${nw("x ≥ 0")}. Without it, f⁻¹ would be a whole parabola.</p>
      <p><b>A hyperbola</b> works in the same way. Let's, for example, reflect ${nw(`f(x) = ${wide("9", "x − 8")}`)}. First in the x-axis, and then in the y-axis:</p>
      <div class="formula">${nw(`y = ${wide("−9", "x − 8")}`)}<br>${nw(`y = ${wide("9", "−x − 8")}`)}</div>
      <p>In the second one, take the minus out of the bottom, and move it to the top:</p>
      <div class="formula">${nw(`y = ${wide("−9", "x + 8")}`)}</div>`,
  },
  invMeet: {
    title: "Where a root graph and a hyperbola meet",
    body: `
      <p>"Meet" and "intersect" mean the same: the two graphs cut each other. At that point, they have the same x and the same y.</p>
      <p>Let's, for example, take ${nw("f(x) = √(24x)")} and ${nw(`g(x) = ${wide("72", "x")}`)}, with ${nw("x &gt; 0")}. They meet at A.</p>
      <div style="margin:0 0 14px">${renderRelation(MEET)}</div>
      <p>1. Set them equal:</p>
      <div class="formula">${nw(`√(24x) = ${wide("72", "x")}`)}</div>
      <p>2. Square both sides. The root falls away, and the 24 stays 24. On the right, square the top and the bottom:</p>
      <div class="formula">${nw(`24x = ${wide("5184", "x²")}`)}</div>
      <p>3. Multiply both sides by x², to get rid of the fraction:</p>
      <div class="formula">${nw("24x³ = 5184")}</div>
      <p>4. Divide both sides by 24:</p>
      <div class="formula">${nw("x³ = 216")}</div>
      <p>5. Take the cube root on both sides:</p>
      <div class="formula">${nw("x = 6")}</div>
      <p>6. Put x into g, to find y:</p>
      <div class="formula">${nw(`y = ${wide("72", "6")} = 12`)}<br>${nw("A(6 ; 12)")}</div>
      <p><b>If A is given,</b> then work backwards. A lies on both graphs, so put its x and its y into each equation. Then find the letter that you do not know:</p>
      <div class="eg">${nw("12 = √(k · 6)")}<br>${nw("144 = k · 6")}<br>${nw("k = 24")}</div>
      <div class="eg">${nw(`12 = ${wide("m", "6")}`)}<br>${nw("m = 72")}</div>
      <p><b>The inverse of f:</b> swap x and y, square both sides, and divide by 24. The range of f is ${nw("y ≥ 0")}, so the domain of f⁻¹ is ${nw("x ≥ 0")}:</p>
      <div class="formula">${nw(`f⁻¹(x) = ${wide("x²", "24")}, x ≥ 0`)}</div>
      <p><b>The reflection of g in the y-axis:</b> x changes its sign. g has ${nw("x &gt; 0")}, so its reflection has ${nw("x &lt; 0")}:</p>
      <div class="formula">${nw(`y = ${wide("−72", "x")}, x &lt; 0`)}</div>`,
  },
  invExpLog: {
    title: "Exponential to log: use BAP",
    body: `
      <p><b>What is a log?</b> A log only asks a question. For example, ${lg("7", "49")} asks: which power of 7 gives 49?</p>
      <div class="eg">${nw(`${pw("7", "2")} = 49`)}<br>${nw(`${lg("7", "49")} = 2`)}</div>
      <p>So these two lines say the same thing. <b>BAP</b> helps you to go from the one to the other. B = Base, A = Answer, P = Power:</p>
      <div class="formula">${nw(`${pw("Base", "Power")} = Answer`)}<br>${nw(`${lg("B", "A")} = P`)}</div>
      <p>Let's, for example, get the inverse of ${nw(`f(x) = ${pw("7", "x")}`)}.</p>
      <p>1. Write y in the place of f(x):</p>
      <div class="formula">${nw(`y = ${pw("7", "x")}`)}</div>
      <p>2. Swap x and y:</p>
      <div class="formula">${nw(`x = ${pw("7", "y")}`)}</div>
      <p>3. Now y is stuck in the exponent. A log gets it out. Label the parts:</p>
      <div class="formula">${nw(`${letter("A", "x")} = ${letter("B", "7")}<sup style="margin-left:.3em">${letter("P", "y")}</sup>`)}</div>
      <p>4. Write the log. This y is the inverse:</p>
      <div class="formula">${nw(`y = ${lg("7", "x")}`)}<br>${nw(`f⁻¹(x) = ${lg("7", "x")}`)}</div>
      <p><b>From a log back to a power.</b> Let's, for example, get the inverse of ${nw(`k(x) = ${lg("7", "x")}`)}. Swap x and y, and use BAP the other way round:</p>
      <div class="formula">${nw(`x = ${lg("7", "y")}`)}<br>${nw(`${pw("7", "x")} = y`)}<br>${nw(`k⁻¹(x) = ${pw("7", "x")}`)}</div>
      <p><b>A fraction as the base.</b> Let's, for example, take ${nw(`g(x) = ${fpw("7", "x")}`)}. We can also write it with a negative exponent:</p>
      <div class="formula">${nw(`g(x) = ${pw("7", "−x")}`)}</div>
      <p>So there are two ways to write the inverse. The first way starts with the fraction:</p>
      <div class="formula">${nw(`x = ${fpw("7", "y")}`)}<br>${nw(`g⁻¹(x) = ${lg("1/7", "x")}`)}</div>
      <p>The second way starts with the negative exponent. The power is the whole exponent, −y. At the end, change the sign of both sides:</p>
      <div class="formula">${nw(`x = ${pw("7", "−y")}`)}<br>${nw(`−y = ${lg("7", "x")}`)}<br>${nw(`g⁻¹(x) = −${lg("7", "x")}`)}</div>
      <p>Both answers are right. They are the same graph.</p>`,
  },
  invExpLogGraph: {
    title: "f and f⁻¹ on one sketch: what swaps?",
    body: `
      <p>Let's, for example, take ${nw(`f(x) = ${pw("7", "x")}`)}. Its inverse is ${nw(`f⁻¹(x) = ${lg("7", "x")}`)}.</p>
      <div style="margin:0 0 14px">${renderRelation(EXP_LOG)}</div>
      <p>f and f⁻¹ are mirror images of each other in the line ${nw("y = x")}. So x and y swap everywhere.</p>
      <p><b>1. The points swap:</b></p>
      <div class="formula">${nw("(x ; y) becomes (y ; x)")}</div>
      <p>If the exponent is 0, then the answer is always 1. So f cuts the y-axis at ${nw("(0 ; 1)")}, and f⁻¹ cuts the x-axis at ${nw("(1 ; 0)")}:</p>
      <div class="eg">on f: ${nw("(0 ; 1)")}<br>on f⁻¹: ${nw("(1 ; 0)")}</div>
      <div class="eg">on f: ${nw("(2 ; 49)")}<br>on f⁻¹: ${nw("(49 ; 2)")}</div>
      <p><b>2. The asymptote swaps.</b> f gets closer and closer to the x-axis, but never touches it. So f⁻¹ gets closer and closer to the y-axis:</p>
      <div class="eg">asymptote of f: ${nw("y = 0")}<br>asymptote of f⁻¹: ${nw("x = 0")}</div>
      <p><b>3. The domain and the range swap.</b> We may put any number into the exponent, but the answer is always positive:</p>
      <div class="eg">domain of f: ${nw("x ∈ ℝ")}<br>range of f: ${nw("y &gt; 0")}</div>
      <div class="eg">domain of f⁻¹: ${nw("x &gt; 0")}<br>range of f⁻¹: ${nw("y ∈ ℝ")}</div>
      <p><b>Up or down?</b> If the base is bigger than 1, then f goes up from left to right, and f⁻¹ goes up too. If the base is between 0 and 1, then both of them go down.</p>`,
  },
  invExpShift: {
    title: "Shifts: get the power alone first",
    body: `
      <p>We can only write a log if the power stands <b>alone</b> on its side of the =. So first take away the number behind the power.</p>
      <p>Let's, for example, get the inverse of ${nw(`f(x) = ${pw("7", "x + 2")} − 5`)}.</p>
      <p>1. Write y in the place of f(x), and swap x and y:</p>
      <div class="formula">${nw(`x = ${pw("7", "y + 2")} − 5`)}</div>
      <p>2. Take the − 5 over to the other side of the =. Its sign changes. Now the power stands alone:</p>
      <div class="formula">${nw(`x + 5 = ${pw("7", "y + 2")}`)}</div>
      <p>3. Label the parts with BAP. A is the whole side with the x, and P is the whole exponent:</p>
      <div class="formula">${nw(`${letter("A", "x + 5")} = ${letter("B", "7")}<sup style="margin-left:.3em">${letter("P", "y + 2")}</sup>`)}</div>
      <p>4. Write the log. The whole answer goes inside the bracket:</p>
      <div class="formula">${nw(`${lg("7", "x + 5")} = y + 2`)}</div>
      <p>5. Take the + 2 over. Its sign changes. It stands behind the log, and not inside the bracket. This y is the inverse:</p>
      <div class="formula">${nw(`f⁻¹(x) = ${lg("7", "x + 5")} − 2`)}</div>
      <p><b>From a log back to a power.</b> Let's, for example, get the inverse of ${nw(`k(x) = ${lg("7", "x − 4")}`)}. Swap x and y:</p>
      <div class="formula">${nw(`x = ${lg("7", "y − 4")}`)}</div>
      <p>Use BAP the other way round. A is everything inside the bracket:</p>
      <div class="formula">${nw(`${pw("7", "x")} = y − 4`)}</div>
      <p>Take the − 4 over. Its sign changes:</p>
      <div class="formula">${nw(`k⁻¹(x) = ${pw("7", "x")} + 4`)}</div>`,
  },
  invExpShiftGraph: {
    title: "Shifts on the sketch: what swaps?",
    body: `
      <p>Let's, for example, take ${nw(`f(x) = ${pw("2", "x + 1")} − 4`)}.</p>
      <div style="margin:0 0 14px">${renderRelation(EXP_SHIFT)}</div>
      <p><b>1. The asymptote of f.</b> Look only at the power. If the exponent gets smaller and smaller, then the power gets closer and closer to 0, but it never reaches 0. So y gets closer and closer to −4:</p>
      <div class="eg">asymptote of f: ${nw("y = −4")}</div>
      <p><b>2. The domain and the range of f.</b> Any number may stand in the exponent. The power is always positive, so y is always bigger than −4, and that is why the whole graph lies above its asymptote:</p>
      <div class="eg">domain of f: ${nw("x ∈ ℝ")}<br>range of f: ${nw("y &gt; −4")}</div>
      <p><b>3. For f⁻¹, x and y swap.</b> The letters change, and the numbers keep their signs:</p>
      <div class="eg">asymptote of f⁻¹: ${nw("x = −4")}</div>
      <div class="eg">domain of f⁻¹: ${nw("x &gt; −4")}<br>range of f⁻¹: ${nw("y ∈ ℝ")}</div>
      <p><b>4. The intercepts swap too.</b> On the y-axis, x is 0:</p>
      <div class="formula">${nw(`y = ${pw("2", "0 + 1")} − 4 = −2`)}</div>
      <p>On the x-axis, y is 0. Take the − 4 over, and write both sides as powers of 2. If the bases are the same, then the exponents are the same too:</p>
      <div class="formula">${nw(`4 = ${pw("2", "x + 1")}`)}<br>${nw(`${pw("2", "2")} = ${pw("2", "x + 1")}`)}<br>${nw("2 = x + 1")}<br>${nw("x = 1")}</div>
      <div class="eg">on f: ${nw("(0 ; −2)")} and ${nw("(1 ; 0)")}<br>on f⁻¹: ${nw("(−2 ; 0)")} and ${nw("(0 ; 1)")}</div>
      <p><b>5. Solve f⁻¹(x) = 3 without finding f⁻¹.</b> The point ${nw("(x ; 3)")} lies on f⁻¹. So the point ${nw("(3 ; x)")} lies on f. That means: put 3 into f.</p>
      <div class="formula">${nw("x = f(3)")}<br>${nw(`x = ${pw("2", "3 + 1")} − 4`)}<br>${nw("x = 12")}</div>`,
  },
  invExpFront: {
    title: "A number in front of the power",
    body: `
      <p><b>1. Divide the number away.</b> Let's, for example, get the inverse of ${nw(`p(x) = 5·${pw("7", "x")}`)}. Swap x and y:</p>
      <div class="formula">${nw(`x = 5·${pw("7", "y")}`)}</div>
      <p>The exponent belongs only to the 7. So do not multiply 5 and 7 with each other. The power is multiplied by 5, so divide both sides by 5:</p>
      <div class="formula">${nw(`${wide("x", "5")} = ${pw("7", "y")}`)}</div>
      <p>Now the power stands alone. Write the log. ${nw("B = 7")}, ${nw("P = y")}, and A is the whole fraction:</p>
      <div class="formula">${nw(`p⁻¹(x) = log<sub>7</sub>${tall("(")}${wide("x", "5")}${tall(")")}`)}</div>
      <p><b>2. Or write it as one single power.</b> We can do that if the number in front is a power of the same base. Let's, for example, take this one:</p>
      <div class="formula">${nw(`f(x) = 49·${fpw("7", "x − 3")}`)}</div>
      <p>Write 49 and the fraction as powers of 7:</p>
      <div class="formula">${nw(`f(x) = ${pw("7", "2")}·${pw(`(${pw("7", "−1")})`, "x − 3")}`)}</div>
      <p>For a power of a power, multiply the exponents. Both signs in x − 3 change:</p>
      <div class="formula">${nw(`f(x) = ${pw("7", "2")}·${pw("7", "−x + 3")}`)}</div>
      <p>The bases are the same. So add the exponents:</p>
      <div class="formula">${nw(`f(x) = ${pw("7", "2 − x + 3")}`)}<br>${nw(`f(x) = ${pw("7", "5 − x")}`)}</div>
      <p>Now swap x and y, and use BAP:</p>
      <div class="formula">${nw(`x = ${pw("7", "5 − y")}`)}<br>${nw(`${lg("7", "x")} = 5 − y`)}</div>
      <p>y has a minus in front of it. So take − y over to the left side, and take the whole log over to the right side. Their signs change:</p>
      <div class="formula">${nw(`y = 5 − ${lg("7", "x")}`)}<br>${nw(`f⁻¹(x) = 5 − ${lg("7", "x")}`)}</div>`,
  },
  invFindBase: {
    title: "Find the base from a point",
    body: `
      <p><b>What is a base?</b> The base is the number under the exponent in a power (the 7 in ${nw(pw("7", "2"))}), and the small number at the bottom of a log (the 7 in ${nw(lg("7", "49"))}).</p>
      <p><b>When is a base positive?</b> The base of a log is always positive. The base of an exponential function, like ${nw(`y = ${pw("b", "x")}`)}, is also always positive.</p>
      <p>Why? With a negative base, some powers have no answer. For example, ${nw(`${pw("(−4)", wide("1", "2"))} = √(−4)`)}, and we cannot take the square root of a negative number.</p>
      <p>Only in an ordinary power, that is not a function, can the base be negative. For example, ${nw(`${pw("(−2)", "3")} = −8`)}.</p>
      <p>If a point lies on a graph, then its x-value and its y-value fit into the equation. So put them in. Then only the base is still unknown.</p>
      <p><b>1. A log graph.</b> Let's, for example, find a if ${nw(`f(x) = ${lg("a", "x")}`)} goes through the point ${nw("(49 ; 2)")}.</p>
      <p>Write 49 in the place of x, and 2 in the place of f(x):</p>
      <div class="formula">${nw(`${lg("a", "49")} = 2`)}</div>
      <p>a is the base of the log. Turn it round with BAP. Then a comes out of the log:</p>
      <div class="formula">${nw(`${pw("a", "2")} = 49`)}</div>
      <p>Take the square root of both sides:</p>
      <div class="formula">${nw("a = 7")}</div>
      <p><b>Why not −7?</b> The square of −7 is also 49. But the base of a log is always positive. So only 7 counts.</p>
      <p><b>2. An exponential graph.</b> Let's, for example, find b if ${nw(`g(x) = ${pw("b", "x")}`)} goes through the point ${nw("(2 ; 49)")}. Here x is the exponent:</p>
      <div class="formula">${nw(`49 = ${pw("b", "2")}`)}<br>${nw("b = 7")}</div>
      <p><b>3. A negative y-value.</b> Let's, for example, find a if ${nw(`h(x) = ${lg("a", "x")}`)} goes through the point ${nw("(49 ; −2)")}. Put the point in, and turn it round with BAP:</p>
      <div class="formula">${nw(`${lg("a", "49")} = −2`)}<br>${nw(`${pw("a", "−2")} = 49`)}</div>
      <p>A negative exponent means: one over the power.</p>
      <div class="formula">${nw(`${wide("1", pw("a", "2"))} = 49`)}</div>
      <p>We want the power on top. So turn both sides upside down:</p>
      <div class="formula">${nw(`${pw("a", "2")} = ${wide("1", "49")}`)}</div>
      <p>Take the square root of the top and of the bottom. The base is positive:</p>
      <div class="formula">${nw(`a = ${wide("1", "7")}`)}</div>
      <p><b>Up or down?</b> If the base is bigger than 1, then the graph is increasing. If the base is between 0 and 1, then the graph is decreasing.</p>
      <p><b>Check your answer:</b> put the base back, and work out the power:</p>
      <div class="formula">${nw(`${pw("7", "2")} = 49`)}</div>`,
  },
  invLogDomain: {
    title: "The domain of a log",
    body: `
      <p>The domain is all the x-values that we may use.</p>
      <p><b>The rule:</b> what is inside the bracket of a log must be more than 0.</p>
      <p><b>Why?</b> A log asks: which power of the base gives this number?</p>
      <p>Which power of 7 gives −49? A power of 7 is always positive. So no power works.</p>
      <p>Which power of 7 gives 0? The powers can get very close to 0, but they never reach 0. So no power works here either.</p>
      <p><b>1. Let's, for example,</b> get the domain of ${nw(`f(x) = ${lg("7", "2x − 6")}`)}. The whole bracket must be more than 0:</p>
      <div class="formula">${nw("2x − 6 &gt; 0")}</div>
      <p>Take the − 6 over to the other side. Its sign changes:</p>
      <div class="formula">${nw("2x &gt; 6")}</div>
      <p>Divide both sides by 2. That is a positive number, so the sign &gt; stays the same:</p>
      <div class="formula">${nw("x &gt; 3")}</div>
      ${logSide()}
      <p><b>The asymptote</b> stands where the bracket is 0:</p>
      <div class="formula">${nw("2x − 6 = 0")}<br>${nw("x = 3")}</div>
      <p><b>2. With a minus in front of x.</b> Let's, for example, get the domain of ${nw(`g(x) = ${lg("7", "8 − 2x")}`)}:</p>
      <div class="formula">${nw("8 − 2x &gt; 0")}<br>${nw("−2x &gt; −8")}</div>
      <p>Divide both sides by −2. That is a negative number, so the sign turns:</p>
      <div class="formula">${nw("x &lt; 4")}</div>
      <p><b>Check your answer:</b> put a number from your domain into the bracket. The answer must be positive. For example, x = 1:</p>
      <div class="formula">${nw("8 − 2·1 = 6")}</div>`,
  },
  invReadIneq: {
    title: "What does an inequality ask of a graph?",
    body: `
      <p>An inequality is a question about <b>height</b>.</p>
      <p>f(x) is the y-value of a point on the graph of f. The y-value tells you how high the point lies.</p>
      <p>The answer is always given in <b>x-values</b>.</p>
      <p>Let's, for example, take ${nw(`f(x) = ${pw("2", "x")}`)}. For which x-values is ${nw("f(x) &gt; 2")}?</p>
      <div style="margin:0 0 14px">${renderRelation(INEQ_UP)}</div>
      <p><b>1. What does the inequality ask?</b> Where does the graph of f lie above the line ${nw("y = 2")}?</p>
      <p><b>2. Where do they meet?</b> The graph of f and the line meet at A. To calculate at what x-value the graph of f meets the line ${nw("y = 2")}, we set the two equations equal to each other:</p>
      <div class="formula">${nw(`${pw("2", "x")} = 2`)}<br>${nw("x = 1")}</div>
      <p><b>3. On which side of A is it true?</b> Follow the graph of f from A. To the right of A, the graph lies above the line. There the x-values are bigger than 1:</p>
      <div class="formula">${nw("x &gt; 1")}</div>
      <p><b>Does A itself count?</b> With ≤ and ≥, equal also counts, so A counts. With &lt; and &gt;, A does not count. An open dot shows that.</p>
      <p><b>Compared with 0:</b> the line ${nw("y = 0")} is the x-axis. So ${nw("f(x) &gt; 0")} asks: where does the graph of f lie above the x-axis?</p>
      <p><b>Two graphs:</b> ${nw("f(x) ≤ g(x)")} asks: where does the graph of f lie on or below the graph of g? Then the point where the two graphs meet takes the place of A.</p>`,
  },
  invLogIneq: {
    title: "Inequalities with a log graph",
    body: `
      <p>Use the same three moves: what does the inequality ask, where do the graph and the line meet, and on which side is it true?</p>
      <p>A log graph needs one more move: <b>the graph lives only where x is bigger than 0.</b></p>
      <p><b>Why?</b> Which power of 2 gives −4? A power of 2 is always positive, so no power works. No power of 2 gives 0 either.</p>
      <p>So an answer that goes to the left stops at 0.</p>
      ${row(piece(logIneq(1), `${nw(`${lg("2", "x")} &lt; 1`)}<br>the graph rises`), piece(logIneq(-1), `${nw(`${lg("1/2", "x")} &gt; −1`)}<br>the graph falls`))}
      <p><b>1. The graph rises</b> (the base is bigger than 1). Let's, for example, take ${nw(`${lg("2", "x")} &lt; 1`)}. To calculate at what x-value the graph meets the line ${nw("y = 1")}, we set the two equations equal to each other:</p>
      <div class="formula">${nw(`${lg("2", "x")} = 1`)}<br>${nw(`x = ${pw("2", "1")} = 2`)}</div>
      <p>The part below the line ${nw("y = 1")} lies to the left of C. But the graph stops at the y-axis:</p>
      <div class="formula">${nw("0 &lt; x &lt; 2")}</div>
      <p><b>Without the 0 &lt;</b> the answer would be wrong: then −4 would also be an answer, and there is no graph at −4.</p>
      <p><b>2. The graph falls</b> (the base is between 0 and 1). Let's, for example, take ${nw(`${lg("1/2", "x")} &gt; −1`)}. Again, we set the two equations equal to each other, to get the x-value where the graph meets the line ${nw("y = −1")}:</p>
      <div class="formula">${nw(`${lg("1/2", "x")} = −1`)}<br>${nw(`x = ${fpw("2", "−1")} = 2`)}</div>
      <p>Look at the sketch. The graph falls, so the higher part comes first. The part above the line ${nw("y = −1")} lies to the left of C:</p>
      <div class="formula">${nw("0 &lt; x &lt; 2")}</div>
      <p>The question has a &gt;, and next to the 2 stands a &lt;. That is not a mistake. The &gt; in the question is about y-values. The answer is about x-values.</p>
      <p><b>When is there no 0 &lt;?</b> If the part that you want goes to the right, like ${nw("x &gt; 2")}, then all its x-values are positive already.</p>
      <p>An exponential function like ${nw(`f(x) = ${pw("2", "x")}`)} takes every x-value. So its graph does not stop at 0.</p>`,
  },
  invGoBack: {
    title: "f⁻¹(a) = b: go back to f",
    body: `
      <p><b>What is f⁻¹?</b> f⁻¹ is the inverse of f. It takes every y-value of f back to its x-value.</p>
      <p>The ⁻¹ is not an exponent here. It is only the sign for "inverse". So f⁻¹(a) does not mean 1 divided by f(a).</p>
      <p>For the inverse, we swap x and y in every pair:</p>
      ${SWAP}
      <p>So if ${nw("(b ; a)")} lies on f, then ${nw("(a ; b)")} lies on f⁻¹.</p>
      <p><b>The rule:</b> ${nw("f⁻¹(a) = b")} says the same as ${nw("f(b) = a")}.</p>
      <p>So if a question gives us ${nw("f⁻¹(a) = b")}, we write ${nw("f(b) = a")} instead. Then we can work with f, because f is the function that the question gives us.</p>
      <p><b>1. Let's, for example,</b> take ${nw("f(x) = 8x + k")} and ${nw("f⁻¹(19) = 2")}, and find k.</p>
      <p>f⁻¹ takes 19 to 2. So f takes 2 back to 19:</p>
      <div class="formula">${nw("f(2) = 19")}</div>
      <p>Write 2 in the place of x, and 19 in the place of f(x):</p>
      <div class="formula">${nw("8·2 + k = 19")}</div>
      <p>Multiply:</p>
      <div class="formula">${nw("16 + k = 19")}</div>
      <p>Take the 16 over to the other side of the =. Its sign changes:</p>
      <div class="formula">${nw("k = 19 − 16")}<br>${nw("k = 3")}</div>
      <p><b>Watch out:</b> ${nw("f(19) = 2")} is wrong. There the two numbers did not change places.</p>
      <p><b>2. f⁻¹ inside f.</b> Let's, for example, get ${nw("f[f⁻¹(19)]")} for the same f.</p>
      <p>The square brackets mean: put the whole answer of the inside into f. So work from the inside out.</p>
      <p>The inside is ${nw("f⁻¹(19)")}, and that is 2. So:</p>
      <div class="formula">${nw("f[f⁻¹(19)] = f(2)")}<br>${nw("f[f⁻¹(19)] = 19")}</div>
      <p><b>Why do we get 19 again?</b> f⁻¹ takes 19 back to its x-value, and then f takes that x-value to 19 again. f and f⁻¹ undo each other.</p>
      <p>So ${nw("f[f⁻¹(a)] = a")}, and also ${nw("f⁻¹[f(b)] = b")}.</p>`,
  },
  invRelationX: {
    title: "A relation that starts with x = …",
    body: `
      <p><b>What is a relation?</b> A relation is a set of points ${nw("(x ; y)")}. Its equation tells us which x-value and which y-value belong together.</p>
      <p>In most equations, y stands alone on the left hand side. Here x stands alone. So we put a y-value in, and we get an x-value out.</p>
      <p><b>Let's, for example,</b> take this relation:</p>
      <div class="formula">${nw("x = (y + 3)(y − 2)(y − 10)")}</div>
      <div style="margin:0 0 14px">${renderRelation(SIDE_CUBIC)}</div>
      <p><b>1. Where does it cut the y-axis?</b> To get the y-intercepts, we get the y-values where ${nw("x = 0")}:</p>
      <div class="formula">${nw("0 = (y + 3)(y − 2)(y − 10)")}</div>
      <p>If numbers multiplied together give 0, then one of them must be 0. So one of the brackets is 0. Each bracket gives one y-value:</p>
      <div class="formula">${nw("y + 3 = 0")}<br>${nw("y = −3")}</div>
      <div class="formula">${nw("y − 2 = 0")}<br>${nw("y = 2")}</div>
      <div class="formula">${nw("y − 10 = 0")}<br>${nw("y = 10")}</div>
      <p>A is the highest point, so A has the biggest y-value. C is the lowest point, so C has the smallest y-value.</p>
      <p><b>2. How long is AC?</b> Take the y-value of the top point minus the y-value of the bottom point:</p>
      <div class="formula">${nw("AC = 10 − (−3)")}<br>${nw("AC = 10 + 3")}<br>${nw("AC = 13")}</div>
      <p><b>3. What is the inverse?</b> Swap x and y. Write y where you see x, and write x where you see y:</p>
      <div class="formula">${nw("y = (x + 3)(x − 2)(x − 10)")}</div>
      <p>y already stands alone. So this line is the whole answer, and we do not have to solve anything.</p>
      <p><b>Watch out:</b> only the letters change places. The numbers and all the signs stay where they are.</p>`,
  },
};

/* "x-value" and "one-to-many" never break over two lines at their hyphen (the same rule as wholeWords() in _inv12.js) */
const whole = (t) => t.replace(/\b(?:[xy]-(?:values?|word|axis|intercepts?)|(?:one|many)-to-(?:one|many))\b/g, (m) => nw(m));
export const CONCEPTS_INV12 = Object.fromEntries(Object.entries(CARDS).map(([id, c]) => [id, { ...c, body: whole(c.body) }]));
