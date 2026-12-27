/* ============================================================
   GRADE 12 · INVERSE FUNCTIONS · inv1: Function or not
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the first round of the chapter. Built 27 Dec 2026 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1     a graph: is it a function?
     2, 3  a graph: name the relation, and say if it is a function. One of the two is
           a function and the other is not, and which one comes first is dealt.
     4     the graph of a function: is the inverse a function?
     5     ordered pairs: is it a function? The trap is a y-value that repeats.
     6     ordered pairs: name the relation.
     7     IEB kind: f as ordered pairs, f⁻¹, its domain, is f⁻¹ a function?

   Megan's method and words: see _inv12.js. Everything is a tap step: there is nothing
   to type. Steps: 2, 4, 4, 3, 2, 3, 4.
   What is never dealt: a picture that can be misread (verifyRelation), a set that holds
   a pair twice or a pair (a ; a), the IEB's own pairs.
   ============================================================ */
import { rng } from "../rng.js";
import { pick } from "../ui.js";
import { C } from "../patternlib.js";
import { guarded, inSteps, hintLines, tapPart } from "./_seq12.js";
import {
  INV, bold, isFn, relName, REL_NAMES, dealNamed, timesText, askWithPicture, countPart, namePart, graphFunctionPart, whichTestPart, inverseFunctionPart,
  dealPairs, setT, listT, valuesT, swapped, sorted, repeatPart, pairsNamePart, pairsFunctionPart, longTap, wholeQuestion,
} from "./_inv12.js";

/* concept ids (js/concepts/inv12.js) */
const CON_TEST = "invLineTests";
const CON_NAME = "invRelations";
const CON_PAIRS = "invPairs";

const coin = () => rng() < 0.5;
const cuts = (s, dir) => `${dir === "v" ? "vertical" : "horizontal"} line: ${timesText(s[dir])}`;
const fnWord = (s) => (isFn(s) ? "a function" : "not a function");
const nameEnd = (s) => `${relName(s)}, so it is ${fnWord(s)}`;
/* all four names, each with what it means: the answer to "name it, and say if it is a function" */
const nameEnds = (s) => REL_NAMES.map((n) => ({ label: `${n}, so it is ${n.endsWith("-one") ? "a function" : "not a function"}`, correct: n === relName(s) }));

/* ---------- 1. is it a function? ---------- */
const dealAny = () => dealNamed(REL_NAMES);      // half of them are functions
const fnParts = (s) => [countPart(s, "v"), graphFunctionPart(s)];
const longFn = (s) => longTap(CON_TEST, askWithPicture("Look at this graph. Is it a function?", s), fnParts(s), { answerLabel: fnWord(s), solution: [
  { s: "vertical line test", r: "it tells us if the graph is a function" },
  { s: cuts(s, "v"), r: isFn(s) ? "so every x-value has only one y-value" : "so there is an x-value with more than one y-value" },
  { s: fnWord(s), r: "for every x-value there must be only one y-value" },
] });

/* ---------- 2 and 3. name the relation ----------
   One of the two is a function and the other one is not. Problem 2 deals which, problem 3 takes
   the other, so the place in the round tells the learner nothing. */
let lastWasFn = null;
const FNS = REL_NAMES.slice(0, 2), NOT_FNS = REL_NAMES.slice(2);
const dealFirst = () => { lastWasFn = coin(); return dealNamed(lastWasFn ? FNS : NOT_FNS); };
const dealSecond = () => dealNamed((lastWasFn == null ? coin() : !lastWasFn) ? FNS : NOT_FNS);
/* true = no hint about the ends of the graph: the count does not depend on them (Janko's play-test, 27 Dec) */
const nameParts = (s) => [countPart(s, "v", true), countPart(s, "h", true), namePart(s), graphFunctionPart(s, true)];
const longName = (s) => longTap(CON_NAME, askWithPicture("Look at this graph. Name the relation, and say if it is a function.", s), nameParts(s), { options: nameEnds(s), solution: [
  { s: cuts(s, "h"), r: `so the first word is "${s.h === 1 ? "one" : "many"}"` },
  { s: cuts(s, "v"), r: `so the second word is "${s.v === 1 ? "one" : "many"}"` },
  { s: relName(s), r: "horizontal test, then -to-, then vertical test" },
  { s: nameEnd(s), r: isFn(s) ? "a vertical line cuts it only once" : "a vertical line can cut it more than once" },
] });

/* ---------- 4. is the inverse a function? ---------- */
const dealFunction = () => dealNamed(FNS);
const invParts = (s) => [whichTestPart(), countPart(s, "h"), inverseFunctionPart(s)];
const longInv = (s) => longTap(CON_TEST, askWithPicture("This graph is a function. Is its inverse also a function?", s), invParts(s), {
  answerLabel: `the inverse is ${s.h === 1 ? "a function" : "not a function"}`, solution: [
    { s: "horizontal line test", r: "it tells us if the inverse is a function" },
    { s: cuts(s, "h"), r: s.h === 1 ? "so every y-value has only one x-value" : "so there is a y-value with more than one x-value" },
    { s: "swap x and y", r: "the y-values of the graph become the x-values of the inverse" },
    { s: `the inverse is ${s.h === 1 ? "a function" : "not a function"}`, r: "for every x-value of the inverse there must be only one y-value" },
  ] });

/* ---------- 5, 6. ordered pairs ---------- */
const xSay = (s) => (s.xRep == null ? "no x-value repeats" : `x = ${C(s.xRep)} repeats`), ySay = (s) => (s.yRep == null ? "no y-value repeats" : `y = ${C(s.yRep)} repeats`);
/* a function: 3 out of 4 times with a y-value that repeats (the trap) */
const dealSet = () => { const x = coin(); return dealPairs({ x, y: x ? coin() : rng() < 0.75 }); };
const setParts = (s) => [repeatPart(s, 0), pairsFunctionPart(s)];
const given = (s) => `A relation is given as ordered pairs:<br>${bold(setT(s.pairs))}<br>`;
const longSet = (s) => longTap(CON_PAIRS, `${given(s)}Is it a function?`, setParts(s), { answerLabel: fnWord(s), solution: [
  { s: listT(s.pairs.map((p) => p[0])), r: "the x-values: the first number of every pair" },
  { s: xSay(s), r: isFn(s) ? "so every x-value has only one y-value" : `so x = ${C(s.xRep)} has more than one y-value` },
  { s: fnWord(s), r: s.yRep == null ? "for every x-value there must be only one y-value" : `${ySay(s)}, but that does not matter for a function` },
] });

const dealSetName = () => { const n = pick(REL_NAMES); return dealPairs({ x: n.endsWith("-many"), y: n.startsWith("many") }); };
const setNameParts = (s) => [repeatPart(s, 0), repeatPart(s, 1), pairsNamePart(s)];
const longSetName = (s) => longTap(CON_NAME, `${given(s)}What is the name of this relation?`, setNameParts(s), { solution: [
  { s: ySay(s), r: `so the first word is "${s.h === 1 ? "one" : "many"}"` },
  { s: xSay(s), r: `so the second word is "${s.v === 1 ? "one" : "many"}"` },
  { s: relName(s), r: "the x-word first, then -to-, then the y-word" },
] });

/* ---------- 7. IEB kind: f, f⁻¹ and its domain. f is many-to-one ---------- */
const sameSet = (a, b) => [...a].map(String).sort().join("|") === [...b].map(String).sort().join("|");
function dealInverse() {
  for (;;) {
    const s = dealPairs({ y: true, n: 4 }), inv = swapped(s.pairs), flip = (k) => s.pairs.map(([x, y]) => (k ? [x, -y] : [-x, y]));
    const slips = [flip(1), flip(0), inv.map(([x, y]) => [-x, -y])], dom = sorted(s.pairs.map((p) => p[1])), xs = sorted(s.pairs.map((p) => p[0]));
    if (slips.some((a, i) => sameSet(a, inv) || sameSet(a, s.pairs) || slips.some((b, j) => j > i && sameSet(a, b)))) continue;
    return { ...s, inv, slips, dom, xs };
  }
}
const isInv = (pairs) => `${INV} = ${setT(pairs)}`;
const pairsSwapPart = (s) => ({ ...tapPart(`What are the ordered pairs of ${INV}?`, setT(s.inv), s.slips.map(setT), [
  `${INV} is the inverse of f. The ⁻¹ is not an exponent here. It is only the sign for "inverse".`,
  hintLines("For the inverse, we swap x and y in every pair:", `<span class="nowrap">(x ; y) becomes (y ; x)</span>`),
  "So the two numbers in a pair change places. Their signs stay the same. Do this with every pair of f.",
]), found: isInv(s.inv) });
const domainPart = (s) => ({ ...tapPart(`What is the domain of ${INV}?`, valuesT(s.dom), [valuesT(s.xs), `<span class="nowrap">${C(s.dom[0])} ≤ x ≤ ${C(s.dom[s.dom.length - 1])}</span>`, "x can be any number"], [
  "The domain is all the x-values.",
  `Look at your ordered pairs of ${INV}. The x-value is the first number in every pair. These are the only x-values that ${INV} has.`,
  hintLines("Write down the first number of every pair:", listT(s.inv.map((p) => p[0])), "Now write every number only once, from small to big."),
]), found: `domain of ${INV} = ${valuesT(s.dom)}` });
const ieb = (s) => [
  tapPart("f is a function. Why?", "every x-value has only one y-value", ["every y-value has only one x-value", "there is an x-value with more than one y-value", "it is one-to-one"], [
    "Think of the rule for a function. It is about how many y-values an x-value may have.",
    hintLines("Here are only the x-values of f:", listT(s.pairs.map((p) => p[0])), "Does one of them repeat?"),
    "If no x-value repeats, how many y-values does every x-value have? Tap the sentence that says this.",
  ]),
  pairsSwapPart(s), domainPart(s),
  tapPart(`Now look at the ordered pairs of ${INV}. Is ${INV} a function?`, "No, there is an x-value with more than one y-value",
    ["Yes, every x-value has only one y-value", "Yes, every y-value has only one x-value", "No, f is not a function"], [
      hintLines(`Here are only the x-values of ${INV}:`, listT(s.inv.map((p) => p[0])), "Do you see the same number twice?"),
      "If no x-value repeats, then it is a function. If an x-value repeats with different y-values, then it is not a function.",
    ]),
];
const longInverse = (s) => longTap(CON_PAIRS, `The function f is given as ordered pairs:<br>${bold(setT(s.pairs).replace("{", "f = {"))}<br>Is ${INV} also a function?`, ieb(s), { answerLabel: `${INV} is not a function`, solution: [
  { s: "f is a function", r: "every x-value has only one y-value" },
  { s: isInv(s.inv), r: "swap x and y in every pair" },
  { s: `domain of ${INV} = ${valuesT(s.dom)}`, r: `all the x-values of ${INV}, each one once` },
  { s: `x = ${C(s.yRep)} repeats`, r: `so in ${INV} it has more than one y-value` },
  { s: `${INV} is not a function`, r: "for every x-value there must be only one y-value" },
] });

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["graphFunction", CON_TEST, dealAny, longFn, fnParts],
  ["graphNameA", CON_NAME, dealFirst, longName, nameParts],
  ["graphNameB", CON_NAME, dealSecond, longName, nameParts],
  ["graphInverse", CON_TEST, dealFunction, longInv, invParts],
  ["pairsFunction", CON_PAIRS, dealSet, longSet, setParts],
  ["pairsName", CON_NAME, dealSetName, longSetName, setNameParts],
  ["pairsInverse", CON_PAIRS, dealInverse, longInverse, ieb],
];

export const questInv1 = {
  id: "inv1",
  skills: PROBLEMS.map(([id, concept, deal, long, parts]) => ({ id, concept, gen: () => guarded(() => { const g = deal(); return wholeQuestion(inSteps(long(g), parts(g))); }) })),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, long]) => ({ id, concept, gen: () => guarded(() => wholeQuestion(long(deal()))) })),
};
