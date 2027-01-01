/* ============================================================
   GRADE 12 · TRIGONOMETRY · ct3: Split an angle
   ------------------------------------------------------------
   GR12-LAYER-PLAN.md, the third round of the chapter. Built 1 Jan 2027 (round
   worker, spec R11), in answered steps from the start (GR12-STEPS-SPEC.md).

     1  splitIt          sin 75° or cos 15°: choose the split, open the bracket, put the values in, one fraction, no root at the bottom
     2  splitGiven       the same, with the split in the question ("Use 15° = 60° − 45°.")
     3  reducePlus       cos 285° or cos 345°: reduce first, no sign turns
     4  reduceMinus      sin 195°, cos 255° and so on: reduce first, and the − goes into both terms
     5  foldSplit        two terms that give 75° or 15°: one trig ratio first (ct2), then split
     6  foldReduceSplit  two terms that give 105° or 165°: one trig ratio, reduce, split
     7  twoValues        sin 75° + sin 15° and so on: two exact values, added or subtracted

   The one idea: 75° and 15° are not special, but each is the sum or the difference of two special angles. Her way (booklet eg.4, her ink):
   the bigger angle first, every line is written, 1/√2 stays 1/√2, one fraction over 2√2, and the root at the bottom goes last. A bigger
   angle is reduced before it is split, with square brackets around the two terms when there is a − in front.
   Left out on purpose: tan of a split angle, 105° as 60° + 45°, 165° as 120° + 45°, negative angles and angles over 360°,
   products such as sin 75° · sin 15°, "show that" questions, "in terms of p", double angles (ct4).
   ============================================================ */
import { pick } from "../ui.js";
import { isSeeded } from "../rng.js";
import { guarded, inSteps, hintLines, tapPart, frac, MINUS } from "./_seq12.js";
import { bold, eqn, longTap, freshDeal } from "./_inv12.js";
import { deg, pinkA, greenB, LA, LB, sg, trig, times, both, inOne, ratioT, other, betweenSign, termOne, termTwo, expanded, formula, trigPart,
  ALTERNATE, SEPARATE, apart, putA, hi, OATS, OATS_TABLE, SIDE, exact, specialT, reduced, quadLies, quadSign, howFar, staySame, dealSpecial, NEVER_SPLIT,
  sumWord, small, r1, KIND, kindHint, signHint, abHint, SIGNS, equalPart, quadWhy } from "./_trig12.js";

/* concept ids (js/concepts/trig12.js) */
const CON = { split: "trigSplit", reduce: "trigSplitReduce", fold: "trigFoldSplit", two: "trigTwoExact" };

const line = (s, r) => ({ s, r });
const FIND = (x, more = "") => `Without a calculator, find the exact value of:<br>${bold(x)}${more}`;
const neg = (k) => (k < 0 ? MINUS : "");
const grid = (p) => ({ layout: "grid2", ...p });

/* ============================================================
   NUMBERS WITH ROOTS.  A list of [c, r] stands for c√r: [[1, 6], [−1, 2]] is √6 − √2
   ============================================================ */
const oneRoot = ([c, r]) => (r === 1 ? `${Math.abs(c)}` : `${Math.abs(c) === 1 ? "" : Math.abs(c)}√${r}`);
const rootsT = (L) => L.map((x, i) => (i ? ` ${sg(x[0])} ` : x[0] < 0 ? MINUS : "") + oneRoot(x)).join("");
const rootsF = (L) => L.reduce((t, [c, r]) => t + c * Math.sqrt(r), 0);
/* one fraction, k = −1 puts the − in front of it. All the bottoms that we need have a name */
const B2 = [[2, 2]], BADD = [[2, 1], [1, 2]], B4R = [[4, 2]], FOUR = [[4, 1]], EIGHT = [[8, 1]], TWO = [[2, 1]];
const over = (top, bottom, k = 1) => ({ t: eqn(`${neg(k)}${frac(rootsT(top), rootsT(bottom))}`), f: () => k * rootsF(top) / rootsF(bottom) });
const TIMES_ONE = `· ${frac("√2", "√2")}`;

/* ============================================================
   ONE SPLIT.  sp = { fn, n, a, s, b, k }: k · fn n°, with n = a + s·b, for example cos 15° = cos(45° − 30°)
   ============================================================ */
const SPLITS = { 75: [[45, 1, 30]], 15: [[45, -1, 30], [60, -1, 45]] };
const split = (fn, n, i = 0, k = 1) => { const [a, s, b] = SPLITS[n][i]; return { fn, n, a, s, b, k }; };
const anySplit = (fn, n, k = 1) => split(fn, n, pick(SPLITS[n].map((_, i) => i)), k);
const sumT = ({ a, s, b }) => eqn(`${a}° ${sg(s)} ${b}°`);
const bracket = ({ fn, a, s, b }) => inOne(fn, deg(a), s, deg(b)).t;
/* the number that comes on top in a term, as the number under the root: 1 · √3 gives 3 */
const under = (fn, d) => { const t = OATS[d][SIDE[fn]]; return t[0] === "√" ? +t.slice(1) : 1; };
const tops = ({ fn, a, s, b }) => [[1, under(fn, a) * under("cos", b)], [betweenSign(fn, s), under(other(fn), a) * under("sin", b)]];
const byRoot2 = ([c, r]) => [c, r * 2];
/* the same top when √2 is multiplied in, when √2 goes into the first term only, when the sign between the terms is wrong, and the slip √6 + √2 = √8 */
const topR = (sp) => tops(sp).map(byRoot2), firstOnly = (sp) => tops(sp).map((x, i) => (i ? x : byRoot2(x))), flip = ([x, [c, r]]) => [x, [-c, r]], rootSum = ([[, p], [c, q]]) => [[1, p + c * q]];
const answerOf = (sp) => over(topR(sp), FOUR, sp.k);

/* the two terms in square brackets, with a − in front */
const minusBracket = (x, s, y) => ({ t: `${eqn(`−[${x.t}`)} ${eqn(`${sg(s)} ${y.t}]`)}`, f: (e) => -(x.f(e) + s * y.f(e)) });
const open = (x, s, y, k) => (k < 0 ? minusBracket(x, s, y) : both(x, s, y));
const openT = (sp) => { const a = deg(sp.a), b = deg(sp.b); return open(termOne(sp.fn, a, b), betweenSign(sp.fn, sp.s), termTwo(sp.fn, a, b), sp.k); };
/* the two terms with the − already in both of them. s2 = the sign of the second term */
const inBoth = (sp) => { const a = deg(sp.a), b = deg(sp.b); return both(termOne(sp.fn, a, b), sp.k * betweenSign(sp.fn, sp.s), termTwo(sp.fn, a, b), sp.k); };
/* the line with the values. v(fn, d) gives each value, so a slip can change one of them */
const withValues = (sp, v1, v2 = v1, turn = 1) => both(times(v1(sp.fn, sp.a), v1("cos", sp.b)), turn * sp.k * betweenSign(sp.fn, sp.s), times(v2(other(sp.fn), sp.a), v2("sin", sp.b)), sp.k);
const valuesT = (sp) => withValues(sp, specialT);

/* ---------- the steps ---------- */
const NOT_SPECIAL = (n) => `Without a calculator, we know the exact values of sin and cos for only three angles between 0° and 90°: 30°, 45° and 60°. We call them special angles. ${n}° is not one of them.`;

/* which two special angles? The right sum with an angle that is not special is also wrong, so this is not tested by value but in verify-trig12.html */
const splitWrongs = (n) => [...(n === 75 ? pick([[[50, 1, 25], [60, 1, 15]], [[60, 1, 15], [70, 1, 5]], [[50, 1, 25], [65, 1, 10]]]) : pick([[[30, -1, 15], [75, -1, 60]], [[75, -1, 60], [20, -1, 5]], [[30, -1, 15], [25, -1, 10]]])), n === 75 ? [60, 1, 30] : pick([[60, -1, 30], [45, 1, 30]])];
const splitHints = (n, inside) => [
  `${NOT_SPECIAL(n)} So we want two special angles that give ${n}° when we add them or subtract them.`,
  inside || "This helps us, because we can then use a compound angle formula. The formula writes the one trig ratio in two terms, and then every ratio in these two terms has a special angle.",
  ...(n === 75 ? [hintLines("Take two of the three special angles and try them. For example, try 60° and 45°:", eqn("60° + 45° = 105°"), "105° is too big. So try two smaller special angles.")]
    : ["When we add two special angles, the answer is always 60° or more. That is too big. So we must subtract. We take two special angles that lie 15° apart, and we write the bigger angle first.",
      hintLines("Try two of the special angles. For example, try 60° and 30°:", eqn("60° − 30° = 30°"), "They lie 30° apart, and not 15°. So try another two.")])];
const splitPart = (sp) => grid(tapPart(`Write ${sp.n}° as the sum or the difference of two special angles. Which one is right?`, sumT(sp), splitWrongs(sp.n).map(([a, s, b]) => sumT({ a, s, b })), splitHints(sp.n)));
/* the same, inside the bracket of the trig ratio */
const splitInPart = (sp) => grid(tapPart(`Now write ${sp.n}° as the sum or the difference of two special angles, inside a bracket. Which line is right?`, bracket(sp), splitWrongs(sp.n).map(([a, s, b]) => bracket({ fn: sp.fn, a, s, b })),
  splitHints(sp.n, `Only the angle changes. ${sp.fn} stays in front of it. We write the two special angles in the place of ${sp.n}°, inside a bracket.`)));

/* open the bracket. given = the split already stands on the screen, so no hint about it is needed */
const ab = (sp) => [eqn(`${LA.t} = ${pinkA(deg(sp.a)).t}`), eqn(`${LB.t} = ${greenB(deg(sp.b)).t}`)];
const WHICH = ({ fn, s }) => `The ratio is ${fn}, and there is a ${sg(s)} inside the bracket. So we use the formula of ${eqn(`${fn}(A ${sg(s)} B)`)}`;
const OPEN_WHY = "We open the bracket with a compound angle formula. The formula writes the one trig ratio in two terms.";
const RECAP = { sin: "The sign between the two terms is the same as the sign inside the bracket, and sin and cos alternate", cos: "The sign between the two terms is the opposite of the sign inside the bracket, and sin and cos are separate" };
const openHints = (sp, given) => { const { fn, n, a, s, b, k } = sp, A = pinkA(deg(a)), put = expanded(fn, A, s, LB), half = k < 0 ? minusBracket(termOne(fn, A, LB), betweenSign(fn, s), termTwo(fn, A, LB)) : put; return [
  ...(given ? [hintLines(`${OPEN_WHY} ${WHICH(sp)}:`, formula(fn, s)),
    hintLines("Compound angles with sin keep the same sign as the sign inside the bracket, and sin and cos alternate:", ALTERNATE, "Compound angles with cos use the opposite sign of the sign inside the bracket, and sin and cos are separate:", SEPARATE)]
    : [hintLines(`${NOT_SPECIAL(n)} But it is the ${sumWord(s)} of two of them. So we write ${sumT(sp)} in the place of ${n}°${k < 0 ? ", and the − stays in front" : ""}:`, eqn(`${neg(k)}${bracket(sp)}`)),
      hintLines(`${OPEN_WHY} ${WHICH(sp)}. ${RECAP[fn]}:`, formula(fn, s))]),
  hintLines("A is the first angle in the bracket, and B is the second angle. So in our bracket:", ...ab(sp)),
  hintLines(`${k < 0 ? "The − stands in front of the whole ratio, so it belongs to both terms. We write square brackets around the two terms, and the − stays in front of them. " : ""}Write ${a}° in the place of ${LA.t}, in both terms:`, half.t, `Now write ${b}° in the place of ${LB.t}, in both terms.`)]; };
const openPart = (ask, sp, given) => { const { fn, s, k } = sp, a = deg(sp.a), b = deg(sp.b), bs = betweenSign(fn, s), S = (x) => trig("sin", x), K = (x) => trig("cos", x), one = termOne(fn, a, b), two = termTwo(fn, a, b);
  const flipped = open(one, -bs, two, k), mixed = fn === "sin" ? open(times(S(a), S(b)), bs, times(K(a), K(b)), k) : open(times(K(a), S(b)), bs, times(S(a), K(b)), k), parts = k < 0 ? open(trig(fn, a), s, trig(fn, b), k) : apart(fn, a, s, b);
  return trigPart(ask, openT(sp), [flipped, ...(k < 0 ? [both(one, bs, two)] : []), mixed, parts, open(times(K(a), S(a)), bs, times(K(b), S(b)), k)], openHints(sp, given)); };
const given = (sp) => openPart(`Now the expression is ${eqn(`${neg(sp.k)}${bracket(sp)}`)}. Open the bracket with the formula. Which line is right?`, sp, true);
const splitAndOpen = (sp) => openPart(`Now write ${sp.n}° as the ${sumWord(sp.s)} of two special angles. Then open the bracket with the formula. Which line is right?`, sp, false);

/* the exact values */
const COLUMN = (fn, d) => `For ${eqn(`${fn} ${d}°`)}, go to the column of ${d}° and read ${SIDE[fn]} over H.`;
const OATS_SAY = `Every angle in this line is a special angle. So we can get the exact value of every ratio from a small table, without a calculator. Remember its rows with "Oats Are Healthy": ${eqn("O, A, H")}.`;
const SIDES_SAY = `O is the opposite side, A is the adjacent side and H is the hypotenuse of a triangle. (This A is a side. It is not the angle ${LA.t} of the formula.)`;
const SOH = ["sin is the opposite side over the hypotenuse (SOH), and cos is the adjacent side over the hypotenuse (CAH):", eqn(`sin = ${frac("O", "H")}`), eqn(`cos = ${frac("A", "H")}`)];
/* which sign does a − give? */
const turns = (s) => `A − multiplied by a ${sg(s)} gives a ${sg(-s)}.`;
const MINUS_ALL = "The − stands in front of the whole square bracket. So it multiplies every term inside the bracket, and every sign inside changes.";
const valueHints = (sp, minusNow) => { const { fn, a, b, k } = sp, bs = betweenSign(fn, sp.s), s2 = k * bs, o = other(fn); return [
  ...(minusNow ? [`${MINUS_ALL} The first term has no sign in front of it, so it is positive. ${turns(1)} The second term has a ${sg(bs)} in front of it. ${turns(bs)}`,
    hintLines(`${OATS_SAY} ${SIDES_SAY}${OATS_TABLE}${SOH[0]}`, ...SOH.slice(1))]
    : [`${OATS_SAY} ${SIDES_SAY}${OATS_TABLE}`, hintLines(...SOH)]),
  `The first term is ${eqn(termOne(fn, deg(a), deg(b)).t)}. ${COLUMN(fn, a)} ${COLUMN("cos", b)} Write the two fractions next to each other, with a multiplication dot between them.${k < 0 && !minusNow ? " The − in front of the first term stays there." : ""}`,
  `The second term is ${eqn(termTwo(fn, deg(a), deg(b)).t)}. ${COLUMN(o, a)} ${COLUMN("sin", b)} Write the two fractions next to each other, with a multiplication dot between them.${minusNow ? "" : ` The ${sg(s2)} between the two terms stays the same.`}`]; };
const valuesPart = (ask, sp, minusNow) => { const swapped = (fn, d) => specialT(d === 45 ? fn : other(fn), d), half = (fn, d) => (d === 45 ? exact("1", "2") : specialT(fn, d));
  return trigPart(ask, valuesT(sp), [withValues(sp, specialT, specialT, -1), withValues(sp, swapped), withValues(sp, half), withValues(sp, specialT, swapped)], valueHints(sp, minusNow)); };
const VALUES_ASK = "Now write the exact value of every ratio in the line. Which line is right?";

/* one fraction over 2√2, and then no root at the bottom */
const bottoms = ({ a, b }) => `${OATS[a].H} · ${OATS[b].H}`;
const SAME_BOTTOM = (sp) => [`In both terms, the two bottoms are ${OATS[sp.a].H} and ${OATS[sp.b].H}. We write the whole number in front of the root, so both terms now have the bottom:`, eqn(`${bottoms(sp)} = 2√2`)];
const ROOT_WHY = "We do not want a root at the bottom of our final answer. So we multiply the fraction by √2 over √2. That is equal to 1, and a number that is multiplied by 1 stays the same:";
/* √6 and √2 do not add up to √8: shown with roots that we can work out */
const NOT_LIKE = (c) => hintLines(`The two terms on top have different roots, so they are not like terms. We cannot ${c > 0 ? "add" : "subtract"} the numbers under the roots. We can see it with two roots that we know:`, ...(c > 0 ? [eqn("√9 + √16 = 3 + 4 = 7"), eqn("√(9 + 16) = √25 = 5")] : [eqn("√25 − √9 = 5 − 3 = 2"), eqn("√(25 − 9) = √16 = 4")]), "These two answers are not the same. So our two terms on top stay two terms.");
const ROOT_BOTTOM = ["First look at the bottom. √2 · √2 gives 2. So the root at the bottom is gone:", eqn("2√2 · √2 = 2 · 2"), eqn("2 · 2 = 4")];
const ROOT_TIMES = "For a root times a root, we multiply the numbers under the roots. For example:";
const onePart = (sp) => { const t = tops(sp), c = t[1][0]; return grid(trigPart("Multiply the fractions, and then write the two terms as one fraction. Which one is right?", over(t, B2), [over(t, BADD), over(t, B4R), over(rootSum(t), B2), over(flip(t), B2)], [
  hintLines("Each term is a product of two fractions. To multiply two fractions, we multiply top with top, and bottom with bottom. For example:", eqn(`${frac("2", "3")} · ${frac("5", "7")} = ${frac("2 · 5", "3 · 7")}`)),
  hintLines(...SAME_BOTTOM(sp), "2√2 means 2 · √2."),
  `Both terms have the same bottom. So we write the two tops over that one bottom, with the ${sg(c)} between them. The bottom stays 2√2. We do not add the two bottoms.`,
  `One of the two tops is a root, and the other one is a whole number. They are not like terms, so we cannot ${c > 0 ? "add" : "subtract"} them. They stay two terms.`])); };
const rootPart = (sp) => { const t = tops(sp), c = t[1][0]; return grid(trigPart("Now write the fraction with no root at the bottom. Which one is right?", answerOf(sp), [over(firstOnly(sp), FOUR), over(t, FOUR), over(rootSum(topR(sp)), FOUR), over(flip(topR(sp)), FOUR)], [
  hintLines(ROOT_WHY, eqn(`${over(t, B2).t} ${TIMES_ONE}`)),
  hintLines(...ROOT_BOTTOM),
  hintLines(`The top has two terms. So we multiply √2 with both terms. ${ROOT_TIMES}`, eqn("√2 · √5 = √10")),
  NOT_LIKE(c)])); };
/* both in one step: from the line with the values to the fraction over 4 */
const endPart = (sp) => { const { k } = sp, t = tops(sp), R = topR(sp), c = t[1][0]; return grid(trigPart("Now write this as one fraction, with no root at the bottom. What is the exact value of the expression?", answerOf(sp),
  [...(k < 0 ? [over(flip(R), FOUR, k)] : []), over(firstOnly(sp), FOUR, k), over(t, FOUR, k), over(rootSum(R), FOUR, k), over(R, EIGHT, k)], [
  hintLines(`In each term, we multiply top with top, and bottom with bottom. ${SAME_BOTTOM(sp)[0]}`, ...SAME_BOTTOM(sp).slice(1)),
  k < 0 ? hintLines(`Both terms have the same bottom. So we write the two tops over that one bottom, 2√2. The first term is negative. We write that − in front of the whole fraction. Then the sign between the two tops changes. For example:`, eqn(c > 0 ? "−5 − 3 = −(5 + 3)" : "−5 + 3 = −(5 − 3)"))
    : `Both terms have the same bottom. So we write the two tops over that one bottom, 2√2, with the ${sg(c)} between them. We do not add the two bottoms.`,
  hintLines(ROOT_WHY, eqn(`${over(t, B2, k).t} ${TIMES_ONE}`)),
  hintLines(`At the bottom, √2 · √2 gives 2, so the root is gone and we get 4. The top has two terms, so we multiply √2 with both terms. ${ROOT_TIMES}`, eqn("√2 · √5 = √10"), `The two terms on top have different roots, so they stay two terms.${k < 0 ? " The − stays in front of the fraction." : ""}`)])); };

/* ---------- the worked solution, from the split to the fraction over 4. row = also the line with the − in both terms and no values yet ---------- */
const chainLines = (sp, { row = false, start = "= " } = {}) => { const { fn, n, a, s, b, k } = sp, t = tops(sp); return [
  line(`${start}${eqn(`${neg(k)}${bracket(sp)}`)}`, `${n}° = ${a}° ${sg(s)} ${b}°, and ${a}° and ${b}° are special angles`),
  line(`= ${openT(sp).t}`, SIGNS[fn]),
  ...(row ? [line(`= ${inBoth(sp).t}`, "the − multiplies both terms in the bracket")] : []),
  line(`= ${valuesT(sp).t}`, `${k < 0 && !row ? "the − multiplies both terms, and " : ""}the table gives the exact values: sin is O over H, and cos is A over H`),
  line(eqn(`= ${over(t, B2, k).t}`), `multiply top with top and bottom with bottom, and write the two terms as one fraction${k < 0 ? ". The − stands in front of it" : ""}`),
  line(eqn(`= ${over(t, B2, k).t} ${TIMES_ONE}`), "√2 over √2 is equal to 1, so the value stays the same"),
  line(eqn(`= ${answerOf(sp).t}`), "2√2 · √2 = 4, and √2 multiplies both terms on top")]; };
const long = (concept, show, parts, lines) => (g) => longTap(concept, show(g), parts(g), { layout: "grid2", solution: lines(g) });

/* ============================================================
   1 and 2. SPLIT IT
   sin 75° has one split and cos 15° has two. `used` holds what each of the two problems dealt last. The app deals a problem when the learner gets there.
   Problem 1: another question than the time before. Problem 2: another question than problem 1, and a retry of it may also be the other split
   ============================================================ */
const KINDS = [["sin", 75, 0], ["cos", 15, 0], ["cos", 15, 1]], used = {};
const dealKind = (next) => () => { const sp = split(...(isSeeded() ? pick(KINDS) : next())); return { sp }; };
const notLike = (x) => KINDS.filter((k) => !x || k[1] !== x[1]);
const dealIt = dealKind(() => { used.given = null; return used.it = pick(notLike(used.it)); });
const dealGiven = dealKind(() => { const free = notLike(used.it).filter((k) => k !== used.given); return used.given = pick(free.length ? free : KINDS.filter((k) => k !== used.it && k !== used.given)); });
const splitLines = ({ sp }) => [line(r1(sp.fn, sp.n), `${sp.n}° is not a special angle, so we split it`), ...chainLines(sp)];
const itParts = ({ sp }) => [splitPart(sp), given(sp), valuesPart(VALUES_ASK, sp), onePart(sp), rootPart(sp)];
const longIt = long(CON.split, ({ sp }) => FIND(r1(sp.fn, sp.n)), itParts, splitLines);

const useT = (sp) => `Use ${eqn(`${sp.n}° = ${sp.a}° ${sg(sp.s)} ${sp.b}°`)}`;
const givenParts = ({ sp }) => [openPart(`Write ${sumT(sp)} in the place of ${sp.n}°. Then open the bracket with the formula. Which line is right?`, sp, false), valuesPart(VALUES_ASK, sp), endPart(sp)];
const longGiven = long(CON.split, ({ sp }) => FIND(r1(sp.fn, sp.n), `<br>${useT(sp)}.`), givenParts, splitLines);

/* ============================================================
   3 and 4. REDUCE FIRST, THEN SPLIT.  r = reduced(fn, n), sp = the split of the small angle, with the sign of r
   ============================================================ */
/* a retry is always another question; problem 3 has only two of them (never under a seed: the same seed must give the same question) */
const dealReduce = (list) => { let last = null; return () => { const [fn, n] = last = pick(list.filter((x) => isSeeded() || x !== last)), r = reduced(fn, n); return { fn, n, r, sp: anySplit(fn, r.end, r.k) }; }; };
const dealPlus = dealReduce([["cos", 285], ["cos", 345]]), dealMinus = dealReduce([["sin", 195], ["cos", 195], ["cos", 255], ["sin", 285], ["sin", 345]]);
const reduceHints = (r) => [`We want to write the angle as the sum or the difference of two special angles. That is easier with an angle that is smaller than 90°. ${r.n}° is bigger than 90°. So we first write ${r1(r.fn, r.n)} with an angle that is smaller than 90°, and its value stays the same. We call that reducing.`,
  quadLies(r.n), quadSign(r.n), howFar(r, staySame(r.fn))];
const reducePart = (r, first = "") => equalPart(`${first}What is ${r1(r.fn, r.n)} equal to, written with an angle that is smaller than 90°?`, r, reduceHints(r));
const reduceLine = (r) => line(eqn(`= ${r.t}`), quadWhy(r));
const reduceLines = (row) => ({ r, sp }) => [line(r1(r.fn, r.n), `${r.n}° is bigger than 90°, so we reduce first`), reduceLine(r), ...chainLines(sp, { row })];
const showReduce = ({ fn, n }) => FIND(r1(fn, n));

const plusParts = ({ r, sp }) => [reducePart(r, "First we make the angle smaller. "), splitInPart(sp), given(sp), valuesPart(VALUES_ASK, sp), endPart(sp)];
const longPlus = long(CON.reduce, showReduce, plusParts, reduceLines(false));

const minusInPart = (sp) => { const { fn } = sp, a = deg(sp.a), b = deg(sp.b), bs = betweenSign(fn, sp.s), one = termOne(fn, a, b), two = termTwo(fn, a, b); return trigPart("Now take away the square brackets. Which line is right?", inBoth(sp), [both(one, bs, two, -1), both(one, -bs, two), both(one, bs, two)], [
  hintLines(`${MINUS_ALL} For example:`, eqn(bs > 0 ? "−(2 + y) = −2 − y" : "−(2 − y) = −2 + y")),
  hintLines(`Look at the first term inside the square brackets. It has no sign in front of it, so it is positive. ${turns(1)} So the first term now starts with:`, eqn(hi("−"))),
  hintLines(`Look at the second term inside the square brackets. It has a ${sg(bs)} in front of it. ${turns(bs)} So the sign between the two terms becomes:`, eqn(hi(sg(-bs)))),
  "Only the signs change. Every sin and every cos keeps its own angle, and the two terms stay in the same order."]); };
const minusParts = ({ r, sp }) => [reducePart(r, "First we make the angle smaller. "), splitAndOpen(sp), minusInPart(sp), valuesPart(VALUES_ASK, sp), endPart(sp)];
const longMinus = long(CON.reduce, showReduce, minusParts, reduceLines(true));

/* ============================================================
   5 and 6. ONE TRIG RATIO FIRST, THEN SPLIT.  g = { fn, a, b, s, end, sp, r }
   ============================================================ */
const notOurs = (a, b) => !NEVER_SPLIT.some((p) => p.includes(a) && p.includes(b));
const dealFold = () => { const s = pick([1, -1]), fn = pick(["sin", "cos"]), d = dealSpecial("foldSplit", [s > 0 ? 75 : 15], [s], notOurs); return { fn, ...d, sp: anySplit(fn, d.end) }; };
const dealFoldReduce = () => { const fn = pick(["sin", "cos"]), d = dealSpecial("foldReduceSplit", [105, 165], [1], notOurs), r = reduced(fn, d.end); return { fn, ...d, r, sp: anySplit(fn, r.end, r.k) }; };
const showFold = (g) => FIND(small(g).t);
const ratioPart = (g) => { const { fn, a, b, m, n, s, end } = g, off = m - s * n, R = (f, d) => ratioT(f, deg(d)); return grid(trigPart("Write the expression as one trig ratio, and work out the angle. Which one is right?", R(fn, end), [R(other(fn), end), R(fn, off), R(other(fn), off)], [
  kindHint(fn), signHint(fn, s, "The given expression"), abHint(fn, a, b), putA(fn, a, s, b, ` Then work out the ${sumWord(s)} inside the bracket. That gives us one angle.`)])); };
const foldLines = (g) => [line(small(g).t, `${KIND[g.fn]}, so this is a ${g.fn} formula`), line(`= ${inOne(g.fn, g.a, g.s, g.b).t}`, SIGNS[g.fn]), line(eqn(`= ${r1(g.fn, g.end)}`), `work out the ${sumWord(g.s)} inside the bracket`)];
const foldParts = (g) => [ratioPart(g), splitAndOpen(g.sp), valuesPart(VALUES_ASK, g.sp), endPart(g.sp)];
const longFold = long(CON.fold, showFold, foldParts, (g) => [...foldLines(g), ...chainLines(g.sp)]);
const foldReduceParts = (g) => [ratioPart(g), reducePart(g.r), splitAndOpen(g.sp), g.sp.k < 0 ? valuesPart("Now take away the square brackets, and write the exact value of every ratio. Which line is right?", g.sp, true) : valuesPart(VALUES_ASK, g.sp), endPart(g.sp)];
const longFoldReduce = long(CON.fold, showFold, foldReduceParts, (g) => [...foldLines(g), reduceLine(g.r), ...chainLines(g.sp)]);

/* ============================================================
   7. TWO EXACT VALUES, ADDED OR SUBTRACTED
   ============================================================ */
const PAIRS = [["sin", 75, 1, "sin", 15], ["sin", 75, -1, "sin", 15], ["sin", 75, 1, "cos", 75], ["sin", 75, -1, "cos", 75], ["cos", 15, 1, "sin", 15], ["cos", 15, -1, "sin", 15], ["sin", 75, 1, "cos", 15], ["sin", 15, 1, "cos", 75]];
const dealPair = () => { const i = pick(PAIRS.map((_, k) => k)), [f, n, s, h, m] = PAIRS[i]; return { nums: [i], s, x: split(f, n), y: split(h, m) }; };
const showPair = ({ x, y, s }) => both(trig(x.fn, deg(x.n)), s, trig(y.fn, deg(y.n))).t;
const exactPart = (sp, first) => { const { fn, n, a, s, b } = sp, c = tops(sp)[1][0]; return grid(trigPart(`${first ? "First we work out each value on its own. " : ""}What is the exact value of ${r1(fn, n)}?`, answerOf(sp), [over(flip(topR(sp)), FOUR), over(firstOnly(sp), FOUR), over(tops(sp), FOUR), over(rootSum(topR(sp)), FOUR)], [
  hintLines(`${NOT_SPECIAL(n)} But it is the ${sumWord(s)} of two of them. So we write ${sumT(sp)} in the place of ${n}°:`, bracket(sp), `Then we open the bracket with this compound angle formula:`, formula(fn, s), `A is the first angle in our bracket, and B is the second angle. So write ${a}° in the place of A, and ${b}° in the place of B, in both terms.`),
  `Now write the exact value of every ratio in the two terms. sin is O over H, and cos is A over H. Read them in the columns of ${a}° and ${b}°:${OATS_TABLE}`,
  hintLines(`In each term, multiply top with top, and bottom with bottom. ${SAME_BOTTOM(sp)[0]}`, SAME_BOTTOM(sp)[1], `Then write the two tops over that one bottom, with the ${sg(c)} between them.`),
  hintLines("We do not want a root at the bottom of our final answer. So we multiply the fraction by √2 over √2. That is equal to 1, so the value stays the same. At the bottom we get:", eqn("2√2 · √2 = 2 · 2"), eqn("2 · 2 = 4"), `The top has two terms, so we multiply √2 with both terms. ${ROOT_TIMES}`, eqn("√2 · √5 = √10"))])); };
/* what is left on top: [[2, 6]] for 2√6, [[2, 2]] for 2√2, or both roots */
const sumTop = ({ x, y, s }) => { const X = topR(x), Y = topR(y); return X.map(([c, r], i) => [c + s * Y[i][0], r]).filter(([c]) => c); };
const halve = (L) => L.map(([c, r]) => [c / 2, r]);
const pairTop = ({ x, y, s }) => `${eqn(rootsT(topR(x)))} ${s < 0 ? eqn(`− (${rootsT(topR(y))})`) : eqn(`+ ${rootsT(topR(y))}`)}`;
const wideTop = (g) => eqn(frac(pairTop(g).replace(/<\/?span[^>]*>/g, ""), "4"));
const sumPart = (g) => { const { x, y, s } = g, T = sumTop(g), right = over(halve(T), TWO), one = T.length === 1, r = one && T[0][1], X = topR(x), Y = topR(y), lost = one && (r === 6 ? 2 : 6);
  const signs = Y.map(([c, q], i) => ({ q, a: X[i][0], b: s * c })), gone = signs.find((z) => z.a + z.b === 0), stay = signs.filter((z) => z.a + z.b);
  const wrongs = one ? [over([[1, lost]], TWO), over(T, EIGHT), over([[1, 2 * r]], FOUR), over(T, TWO)] : [over(halve(T), FOUR), over(T.map(([c, q]) => [Math.sign(c), 2 * q]), FOUR), over([[1, 6]], TWO)];
  return grid(trigPart(`Now ${s > 0 ? "add the two values" : "subtract the second value from the first value"}, and simplify. What is the exact value of the expression?`, right, wrongs, [
    hintLines(`Write your two values in the place of ${r1(x.fn, x.n)} and ${r1(y.fn, y.n)}:`, both(answerOf(x), s, answerOf(y)).t),
    hintLines(`Both fractions have a 4 at the bottom. So we write the two tops over one 4.${s < 0 ? " The − stands in front of the whole second top, so that top goes in a bracket:" : ""}`, wideTop(g), ...(s < 0 ? ["Take the bracket away. The − changes every sign inside it."] : [])),
    gone ? hintLines(`${s < 0 ? "After that, there" : "There"} is one + √${gone.q} and one − √${gone.q} on top. Together they give 0, so √${gone.q} cancels. The other two roots are the same, so they are like terms. We add them like letters:`, eqn("y + y = 2y"))
      : hintLines("Equal roots are like terms. So we put each root together with its own partner. We add them like letters:", eqn("y + y = 2y"), ...(stay.some((z) => z.b < 0) ? [eqn("−y − y = −2y")] : []), "√6 and √2 are different roots, so they stay two terms."),
    one ? "Now the top has one term, with a 2 in front of the root. The bottom is 4. Divide the 2 on top and the 4 at the bottom by 2, to get the simplest form." : "Now each term on top has a 2 in front of its root. The bottom is 4. Divide both of those 2s and the 4 by 2, to get the simplest form."])); };
const twoParts = (g) => [exactPart(g.x, true), exactPart(g.y, false), sumPart(g)];
const pairLines = (g) => { const { x, y, s } = g, T = sumTop(g), own = (sp) => [line(eqn(`${sp.fn} ${sp.n}° = ${bracket(sp)}`), `${sp.n}° = ${sp.a}° ${sg(sp.s)} ${sp.b}°, and ${sp.a}° and ${sp.b}° are special angles`), ...chainLines(sp).slice(1)];
  return [line(showPair(g), "work out each value on its own"), ...own(x), ...own(y),
    line(`${showPair(g)} ${eqn(`= ${answerOf(x).t}`)} ${eqn(`${sg(s)} ${answerOf(y).t}`)}`, "write the two values in the place of the ratios"),
    line(`= ${wideTop(g)}`, "both bottoms are 4, so we write the two tops over one 4"),
    line(eqn(`= ${over(T, FOUR).t}`), T.length === 1 ? "one root cancels, and the two equal roots are like terms" : "equal roots are like terms"),
    line(eqn(`= ${over(halve(T), TWO).t}`), "divide the top and the bottom by 2")]; };
const longTwo = long(CON.two, (g) => FIND(showPair(g)), twoParts, pairLines);

/* [id, concept, deal, long question, the parts] */
const PROBLEMS = [
  ["splitIt", CON.split, dealIt, longIt, itParts],
  ["splitGiven", CON.split, dealGiven, longGiven, givenParts],
  ["reducePlus", CON.reduce, dealPlus, longPlus, plusParts],
  ["reduceMinus", CON.reduce, dealMinus, longMinus, minusParts],
  ["foldSplit", CON.fold, dealFold, longFold, foldParts],
  ["foldReduceSplit", CON.fold, dealFoldReduce, longFoldReduce, foldReduceParts],
  ["twoValues", CON.two, dealPair, longTwo, twoParts],
];

/* problems 1 to 4 see to it themselves that a retry is not the same: freshDeal would deal them one time too many */
const fresher = (deal) => ([dealIt, dealGiven, dealPlus, dealMinus].includes(deal) ? deal : freshDeal(deal));

export const questCt3 = {
  id: "ct3",
  skills: PROBLEMS.map(([id, concept, deal, longQ, parts]) => { const next = fresher(deal); return { id, concept, gen: () => guarded(() => { const g = next(); return inSteps(longQ(g), parts(g)); }) }; }),
  /* the one-answer versions, for the exam quizzes. Nothing shows them yet. */
  longSkills: PROBLEMS.map(([id, concept, deal, longQ]) => { const next = fresher(deal); return { id, concept, gen: () => guarded(() => longQ(next())) }; }),
};
