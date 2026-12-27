/* Concept cards: Grade 12 Inverse Functions (chapter id "inv12"), the "I'm lost"
   re-teach cards. Created 27 Dec 2026 with round inv1 (the chapter's first round
   worker, GR12-SETUP-SPEC.md R11 step 6); later rounds inv2 to inv11 add theirs here.
   English only: plain strings with no L() twin. Megan's method from her Grade 12
   booklet p.119 to 121: vertical line test for the graph, horizontal line test for
   the inverse, and the four relation names. Example numbers are fresh. */
import { renderRelation } from "../engine/relation-graph.js";

const nw = (t) => `<span class="nowrap">${t}</span>`;
/* a small sketch with its words under it; two of them stand next to each other on a phone */
const pic = (shape, words) => `<div style="flex:1 1 0;min-width:0;text-align:center;font-size:13px;line-height:1.45">${renderRelation({ w: 160, h: 130, unit: 13, ...shape })}<div style="margin-top:4px">${words}</div></div>`;
const row = (...pics) => `<div style="display:flex;gap:10px;margin:0 0 14px">${pics.join("")}</div>`;
const good = (t) => `<span style="color:var(--good)">✓ ${t}</span>`, bad = (t) => `<span style="color:var(--bad)">✗ ${t}</span>`;

const PARABOLA = { kind: "parabola", a: 0.45, p: 1, q: -2, ox: -1, oy: -1 };
const SIDE = { kind: "sideparabola", a: 0.55, p: -2.5, q: 0.8, ox: -1, oy: -0.8 };
const LINE = { kind: "line", m: 1, p: 0, q: 0.9, ox: 0.4, oy: -0.9 };
const CIRCLE = { kind: "circle", r: 2.9, p: 1, q: 0.5, ox: -0.6, oy: -0.4 };

const FUNCTION_RULE = `<div class="formula">Function: for every x-value there is only one y-value</div>`;
const SWAP = `<div class="formula">${nw("(x ; y) becomes (y ; x)")}</div>`;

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
};

/* "x-value" and "one-to-many" never break over two lines at their hyphen (the same rule as wholeWords() in _inv12.js) */
const whole = (t) => t.replace(/\b(?:[xy]-(?:values?|word|axis)|(?:one|many)-to-(?:one|many))\b/g, (m) => nw(m));
export const CONCEPTS_INV12 = Object.fromEntries(Object.entries(CARDS).map(([id, c]) => [id, { ...c, body: whole(c.body) }]));
