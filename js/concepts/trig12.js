/* Concept cards: Grade 12 Trigonometry (chapter id "trig12"), the "I'm lost"
   re-teach cards. Created 1 Jan 2027 with round ct1 (the chapter's first round
   worker, GR12-SETUP-SPEC.md R11 step 6); later rounds ct2 to ct12 add theirs here.
   English only: plain strings with no L() twin. Megan's method from her Grade 12
   booklet p.17 and 18: A is pink, B is green, and in the two cos formulas the two signs
   get a soft blue highlight, because they are opposite.
   ct1: trigSinAB, trigCosAB, trigFold. Their examples are sin(x + 40°), cos(5x − 2y), sin 8x with 5x,
   and 66° with 24°: never dealt (NEVER in js/quests/_trig12.js).
   ct2: trigValue, trigMatch, trigBigAngle. Their examples are 58° with 13°, 52° with 22°, 37° with 23°, 83° with 52°,
   and 68° with 52°: never dealt (NEVER_VALUE there).
   ct3: trigSplit, trigSplitReduce, trigFoldSplit, trigTwoExact. Their examples are cos 75° and cos 165° (her eg.4), 47° with 28°, and cos 15° + cos 75°:
   never dealt (NEVER_SPLIT there, and the lists of questions in questct3-split-angle.js).
   ct4: trigDouble, trigDoubleCos, trigDoubleValue. Here 2A is green and A is blue, as on her page of double angles. Their examples are her own: sin 50°, 2 sin 3θ · cos 3θ, 4 sin x · cos x,
   cos 80°, 1 − 2sin² 30°, and 2 sin 15° · cos 15°, cos² 22,5° − sin² 22,5°, 1 − 2sin² 75°: never dealt (NEVER_DOUBLE there).
   A box here is class="formula tf" on purpose: ui.js breaks every " · " in a plain class="formula" box into a new line. */
import { PINK, GREEN, hi, OATS_TABLE, blueT, doubleF } from "../quests/_trig12.js";
import { frac } from "../quests/_seq12.js";

const nw = (t) => `<span class="nowrap">${t}</span>`;
const a = (t) => `<span style="color:${PINK}">${t}</span>`, b = (t) => `<span style="color:${GREEN}">${t}</span>`;
const A = a("A"), B = b("B");
/* hi = her blue highlight on a sign */
/* the body font is narrower: a whole formula then fits on one line of a phone */
const box = (...lines) => `<div class="formula tf" style="color:var(--ink);font-family:var(--font-body);font-size:13.5px;line-height:1.75">${lines.join("<br>")}</div>`;
/* a long line may break before a sign, never inside a term */
const ln = (...parts) => parts.map(nw).join(" ");

const SIN = (s, x = A, y = B) => ln(`sin(${x} ${s} ${y})`, `= sin ${x} · cos ${y}`, `${s} cos ${x} · sin ${y}`);
const COS = (s, t, x = A, y = B) => ln(`cos(${x} ${s} ${y})`, `= cos ${x} · cos ${y}`, `${t} sin ${x} · sin ${y}`);
/* Janko, 1 Jan 2027: write it out in full. Never a short "To expand means: ..." line: clear beats short */
const SPLIT = `<p>Compound angles give us the ability to split a single trig function (which adds or subtracts 2 angles) into 2 terms. This works for sin and for cos, with slightly different rules.</p>`;
const COMPOUND = (fn) => `<p><b>What is a compound angle?</b> It is two angles that are added or subtracted inside one ${fn}, like ${nw(`${fn}(${A} + ${B})`)}.</p>${SPLIT}`;
const FOLDS = `      ${box(ln(`sin ${A} · cos ${B}`, `+ cos ${A} · sin ${B}`, `= sin(${A} + ${B})`), ln(`sin ${A} · cos ${B}`, `− cos ${A} · sin ${B}`, `= sin(${A} − ${B})`))}
      ${box(ln(`cos ${A} · cos ${B}`, `${hi("−")} sin ${A} · sin ${B}`, `= cos(${A} ${hi("+")} ${B})`), ln(`cos ${A} · cos ${B}`, `${hi("+")} sin ${A} · sin ${B}`, `= cos(${A} ${hi("−")} ${B})`))}`;

/* ---------- ct2 ---------- */
/* the two triangles that the special angles come from, each one to scale. A faint broken line shows the other half */
const TRIANGLES = (() => {
  const u = 70, v = 82, h = u * Math.sqrt(3), base = 140, top = base - h, x0 = 92, q0 = 204, ink = "#dff1f6", r1 = (n) => Math.round(n * 10) / 10;
  const tx = (x, y, s, c = ink) => `<text x="${r1(x)}" y="${r1(y)}" fill="${c}" font-size="12.5" text-anchor="middle" dominant-baseline="central" font-family="var(--font-body)">${s}</text>`;
  const path = (pts, more) => `<path d="M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join("L")}" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round" ${more || ""}/>`;
  const faint = 'stroke-dasharray="3 4" opacity=".45"', sq = (x, y) => path([[x, y - 9], [x + 9, y - 9], [x + 9, y]], 'opacity=".8"');
  /* an angle label stands on the line that cuts its angle in half, d away from the corner */
  const at = ([x, y], deg, d, s) => tx(x + d * Math.cos(deg * Math.PI / 180), y - d * Math.sin(deg * Math.PI / 180), s, "#fcd34d");
  const P = [x0, base], Q = [x0 + u, base], R = [x0, top], K = [q0, base], L = [q0 + v, base], M = [q0, base - v];
  return `<svg viewBox="0 0 300 166" width="300" style="display:block;max-width:100%;height:auto;margin:4px auto 12px" role="img" aria-label="Half of an equilateral triangle with sides 1, root 3 and 2, and half of a square with sides 1, 1 and root 2">`
    + path([P, [x0 - u, base], R], faint) + path([M, [q0 + v, base - v], L], faint) + path([P, Q, R, P], "") + path([K, L, M, K], "") + sq(...P) + sq(...K)
    + tx(x0 + u / 2, base + 13, "1") + tx(x0 - 13, base - h / 2, "√3") + tx(x0 + u / 2 + 12, base - h / 2 - 7, "2") + at(Q, 150, 29, "60°") + at(R, -75, 60, "30°")
    + tx(q0 + v / 2, base + 13, "1") + tx(q0 - 10, base - v / 2, "1") + tx(q0 + v / 2 + 12, base - v / 2 - 12, "√2") + at(L, 157.5, 36, "45°") + at(M, -67.5, 37, "45°") + `</svg>`;
})();
const SIDES = `<p>O is the side opposite the angle. A is the adjacent side, the other short side, next to the angle. H is the hypotenuse, the longest side. This A is a side of a triangle. It is not the angle ${A} of the formulas.</p>`;
/* what a special angle is, the table, and how we read it. Every ct2 card has it: each card must be clear on its own */
const TABLE = `<p>We write the sides of the triangles with these angles in a small table. "Oats Are Healthy" helps us to remember the rows: ${nw("O, A, H")}.</p>${OATS_TABLE}${SIDES}
      <p>SOH CAH TOA tells us which two sides we need. SOH means that sin is O over H. CAH means that cos is A over H:</p>
      ${box(nw(`sin = ${frac("O", "H")}`), nw(`cos = ${frac("A", "H")}`))}`;
const SPECIAL = `<p>30°, 45° and 60° are called special angles. We know all the sides of a triangle with one of these angles, so we can get the exact value of sin and cos from the sides. We do not need a calculator.</p>`;
/* where the special angles come from: the two triangles, and then the table */
const WHERE = `      <p>The angles come from two triangles. Take an equilateral triangle with sides of 2, and cut it in half. Each half has angles of 30°, 60° and 90°, and its sides are 1, √3 and 2. Then take a square with sides of 1, and cut it in half from corner to corner. Each half has angles of 45°, 45° and 90°, and its sides are 1, 1 and √2.</p>
      ${TRIANGLES}
      ${TABLE}`;
/* the four quadrants, each one in its own place */
const QUADRANTS = `<table class="q-table" style="font-family:var(--font-body)">${[[["2", "90° to 180°", "only sin is positive"], ["1", "0° to 90°", "sin, cos and tan are positive"]], [["3", "180° to 270°", "only tan is positive"], ["4", "270° to 360°", "only cos is positive"]]].map((row) => `<tr>${row.map(([q, d, s]) => `<td style="width:50%;color:var(--ink);font-weight:400"><b>Quadrant ${q}</b><br>${nw(d)}<br>${s}</td>`).join("")}</tr>`).join("")}</table>`;

/* ---------- ct3 ---------- */
const F = (x, y) => nw(frac(x, y));
const v2 = frac("1", "√2"), h3 = frac("√3", "2"), h1 = frac("1", "2"), over22 = (x) => frac(x, "2√2"), one2 = frac("√2", "√2");
const NOT75 = `<p>We know the exact values of sin and cos for only three angles between 0° and 90° without a calculator: 30°, 45° and 60°. They are called special angles. We know all the sides of a triangle with one of these angles, so we can get the exact values from the sides.</p>`;
const THREE = `      ${box(nw("75° = 45° + 30°"), nw("15° = 45° − 30°"), nw("15° = 60° − 45°"))}`;
const FOUR = `      ${box(SIN("+"), SIN("−"))}
      ${box(COS(hi("+"), hi("−")), COS(hi("−"), hi("+")))}`;
/* from the line with the values to the fraction over 4, in words that fit every card. m = the sign in front, s = the sign between the two tops */
const LAST = (m, s, head) => `      <p><b>${head} Write it as one fraction.</b> In each term, multiply top with top, and bottom with bottom. In both terms, the bottoms are √2 and 2. We write ${nw("√2 · 2")} as ${nw("2√2")}, and that means 2 times √2. Both terms have the same bottom, so we write the two tops over that one bottom${m ? ". The − goes in front of the whole fraction, and then the sign between the two tops changes" : ""}:</p>
      ${box(nw(`${m}${over22(`√3 ${s} 1`)}`))}`;
const ROOT = (m, s, head) => `      <p><b>${head} Take away the root at the bottom.</b> We do not want a root at the bottom of our final answer. So we multiply the fraction by ${nw(one2)}. That is equal to 1, and a number that is multiplied by 1 stays the same:</p>
      ${box(nw(`${m}${over22(`√3 ${s} 1`)} · ${one2}`))}
      <p>At the bottom, √2 times √2 gives 2. So the root is gone, and we get 4:</p>
      ${box(nw("2√2 · √2 = 2 · 2"), nw("= 4"))}
      <p>On top there are two terms, so we multiply √2 with both of them:</p>
      ${box(nw("√2 · √3 = √6"), nw("√2 · 1 = √2"))}
      <p>So the exact value is:</p>
      ${box(nw(`${m}${frac(`√6 ${s} √2`, "4")}`))}
      <p>√6 and √2 are different roots, so they are not like terms. ${s === "+" ? `${nw("√6 + √2")} is not √8` : `${nw("√6 − √2")} is not √4`}. They stay two terms.</p>`;

/* ---------- ct4 ---------- */
const X = blueT("A"), XX = b("2A"), c2 = `cos²${X}`, s2 = `sin²${X}`;
const inBlue = (html) => html.split(A).join(X);
const DOUBLES = `<p>A double angle formula gives us the ability to write a trig ratio of a double angle, such as ${nw(`sin ${XX}`)}, in terms of the single angle ${X}. This works for sin and for cos. sin has one formula. cos has three forms that are all equal.</p>
      <p><b>What is a double angle?</b> It is an angle that we write as 2 times another angle. That other angle is called the single angle. For example, 50° is 2 times 25°. So here 50° is the double angle, and 25° is the single angle.</p>`;
const ADDS = (fn) => `In a double angle, we add the same angle two times. So ${nw(`${fn} ${XX}`)} is the same as:</p>
      ${box(nw(`${fn} ${XX} = ${fn}(${X} + ${X})`))}`;

export const CONCEPTS_TRIG12 = {
  trigSinAB: {
    title: "sin(A + B) and sin(A − B)",
    body: `
      ${COMPOUND("sin")}
      <p>When a question says "Expand", it asks us to split the trig function into its 2 terms. On this card we look at the rules for sin. For sin there are two formulas, one for a + inside the bracket and one for a − inside the bracket:</p>
      ${box(SIN("+"), SIN("−"))}
      <p><b>The signs stay the same.</b> If there is a + inside the bracket, then there is also a + between the two terms. If there is a − inside the bracket, then there is also a − between the two terms.</p>
      <p><b>sin and cos alternate.</b> The first term is ${nw("sin · cos")}. In the second term they change places: ${nw("cos · sin")}.</p>
      <p>Always write ${A} first and then ${B}, in both terms.</p>
      <p><b>Let's, for example,</b> expand ${nw("sin(x + 40°)")}.</p>
      <p>${A} is the first angle in the bracket, and ${B} is the second angle:</p>
      ${box(nw(`${A} = ${a("x")}`), nw(`${B} = ${b("40°")}`))}
      <p>The bracket has a +. So we use the formula with a +:</p>
      ${box(SIN("+"))}
      <p>Write x in the place of ${A}, in both terms:</p>
      ${box(SIN("+", a("x")))}
      <p>Write 40° in the place of ${B}, in both terms:</p>
      ${box(SIN("+", a("x"), b("40°")))}
      <p>We are finished. That one line is the whole answer.</p>
      <p><b>Watch out:</b> ${nw("sin(A + B)")} is not ${nw("sin A + sin B")}. sin is not a number, so it does not multiply into the bracket.</p>
      <p>We can test it with two angles that we know, 30° and 60°:</p>
      ${box(nw("sin(30° + 60°) = sin 90°"), nw("sin(30° + 60°) = 1"))}
      <p>But if we add the two sin values, we get another answer:</p>
      ${box(nw("sin 30° + sin 60° = 1,37 (rounded)"))}`,
  },
  trigCosAB: {
    title: "cos(A + B) and cos(A − B)",
    body: `
      ${COMPOUND("cos")}
      <p>When a question says "Expand", it asks us to split the trig function into its 2 terms. On this card we look at the rules for cos. For cos there are two formulas, one for a + inside the bracket and one for a − inside the bracket:</p>
      ${box(COS(hi("+"), hi("−")), COS(hi("−"), hi("+")))}
      <p><b>The signs are opposite.</b> Look at the two blue signs in each formula. If there is a + inside the bracket, then there is a − between the two terms. If there is a − inside the bracket, then there is a + between the two terms.</p>
      <p><b>sin and cos are separate.</b> The first term is ${nw("cos · cos")}, and the second term is ${nw("sin · sin")}.</p>
      <p>Always write ${A} first and then ${B}, in both terms.</p>
      <p><b>Let's, for example,</b> expand ${nw("cos(5x − 2y)")}.</p>
      <p>${A} is the first angle in the bracket, and ${B} is the second angle:</p>
      ${box(nw(`${A} = ${a("5x")}`), nw(`${B} = ${b("2y")}`))}
      <p>The bracket has a −. So we use the formula with a − inside the bracket:</p>
      ${box(COS(hi("−"), hi("+")))}
      <p>Write 5x in the place of ${A}, in both terms:</p>
      ${box(COS(hi("−"), hi("+"), a("5x")))}
      <p>Write 2y in the place of ${B}, in both terms:</p>
      ${box(COS(hi("−"), hi("+"), a("5x"), b("2y")))}
      <p>We are finished. That one line is the whole answer.</p>
      <p><b>Watch out:</b> ${nw("cos(A + B)")} is not ${nw("cos A + cos B")}. cos is not a number, so it does not multiply into the bracket.</p>
      <p>We can test it with two angles that we know, 30° and 60°:</p>
      ${box(nw("cos(30° + 60°) = cos 90°"), nw("cos(30° + 60°) = 0"))}
      <p>But if we add the two cos values, we get another answer:</p>
      ${box(nw("cos 30° + cos 60° = 1,37 (rounded)"))}`,
  },
  trigFold: {
    title: "Write as one trig ratio",
    body: `
      <p><b>What is a compound angle?</b> It is two angles that are added or subtracted inside one sin or one cos, like ${nw(`sin(${A} + ${B})`)} or ${nw(`cos(${A} + ${B})`)}.</p>
      ${SPLIT}
      <p>When a question says "Write as one trig ratio", it asks us to work in the opposite direction. We start with the 2 terms, and we write them as a single trig function again. So our answer has only one sin or only one cos, with one angle.</p>
      <p>We use the same four compound angle formulas, but now we read them from right to left:</p>
${FOLDS}
      <p><b>Let's, for example,</b> write this as one trig ratio:</p>
      ${box(ln("sin 8x · cos 5x", "− cos 8x · sin 5x"))}
      <p><b>1. Is it sin or cos?</b> If sin and cos alternate (${nw("sin · cos")}, then ${nw("cos · sin")}), then the answer is a sin. If they are separate (${nw("cos · cos")}, then ${nw("sin · sin")}), then the answer is a cos. Here they alternate, so the answer is a sin.</p>
      <p><b>2. Which sign goes inside the bracket?</b> For sin, the sign inside the bracket is the same as the sign between the two terms. For cos, it is the opposite sign. Here we have sin, and a − between the two terms. So the − stays a −:</p>
      ${box(nw(`sin(${A} − ${B})`))}
      <p><b>3. What are A and B?</b> In the first term, ${A} is the angle after sin, and ${B} is the angle after cos:</p>
      ${box(nw(`${A} = ${a("8x")}`), nw(`${B} = ${b("5x")}`))}
      <p><b>4. Write the bracket.</b> Put 8x in the place of ${A}, and 5x in the place of ${B}:</p>
      ${box(nw(`sin(${a("8x")} − ${b("5x")})`))}
      <p><b>5. Work out the angle inside the bracket.</b> 8x and 5x are like terms, so 8x − 5x gives 3x:</p>
      ${box(nw("sin 3x"))}
      <p><b>What if the order is different?</b> Two terms may change places if each term keeps its own sign. Let's, for example, take this one:</p>
      ${box(ln("−sin 66° · sin 24°", "+ cos 66° · cos 24°"))}
      <p>In the cos formula, the ${nw("cos · cos")} term stands first. The − belongs to the ${nw("sin · sin")} term, so it moves together with that term:</p>
      ${box(ln("cos 66° · cos 24°", "− sin 66° · sin 24°"))}
      <p>Inside a term, sin and cos may also change places, each with its own angle. It works like ${nw("2 · 3 = 3 · 2")}. So ${nw("cos 5x · sin 8x")} is the same as ${nw("sin 8x · cos 5x")}.</p>
      <p><b>What if an angle is a bracket, like ${nw("10° + y")}?</b> Then ${A} or ${B} is the whole bracket, and it keeps its own bracket inside the big one. If a − stands in front of it, then every sign inside it changes when you take the bracket away:</p>
      ${box(nw("−(10° + y) = −10° − y"))}`,
  },
  trigValue: {
    title: "Write as one trig ratio, then use a special angle",
    body: `
      <p><b>What is a compound angle?</b> It is two angles that are added or subtracted inside one sin or one cos, like ${nw(`sin(${A} + ${B})`)} or ${nw(`cos(${A} + ${B})`)}.</p>
      ${SPLIT}
      <p>In this kind of question we work in the opposite direction. We start with the 2 terms, and we write them as a single trig function again. So we read the four compound angle formulas from right to left:</p>
${FOLDS}
      <p><b>Why does this help us?</b> The two angles in the question are not special, so we do not know the exact values of their sin and cos. But when we add or subtract them, we get a special angle.</p>
      <p><b>What is a special angle?</b> ${SPECIAL.slice(3)}
${WHERE}
      <p><b>Let's, for example,</b> work this out without a calculator:</p>
      ${box(ln("sin 58° · cos 13°", "− cos 58° · sin 13°"))}
      <p><b>1. Is it sin or cos?</b> If sin and cos alternate (${nw("sin · cos")}, then ${nw("cos · sin")}), then we use a sin formula. If they are separate (${nw("cos · cos")}, then ${nw("sin · sin")}), then we use a cos formula. Here they alternate, so we use a sin formula.</p>
      <p><b>2. Which sign goes inside the bracket?</b> For sin, the sign inside the bracket is the same as the sign between the two terms. For cos, it is the opposite sign. Here we have sin, and a − between the two terms. So the − stays a −:</p>
      ${box(nw(`sin(${A} − ${B})`))}
      <p><b>3. Write the bracket.</b> In the first term, 58° stands after sin, so ${A} is 58°. In the first term, 13° stands after cos, so ${B} is 13°:</p>
      ${box(nw(`sin(${a("58°")} − ${b("13°")})`))}
      <p>Then work out the difference inside the bracket. 58° − 13° gives 45°, and 45° is a special angle:</p>
      ${box(nw("sin(58° − 13°) = sin 45°"))}
      <p><b>4. Get the value from the table.</b> sin is O over H. Go to the column of 45°. The number next to O is 1, and the number next to H is √2:</p>
      ${box(nw(`sin 45° = ${frac("1", "√2")}`))}
      <p>A calculator shows ${nw(frac("√2", "2"))} for sin 45°. That is the same number as ${nw(frac("1", "√2"))}. We write it the way it comes out of the table.</p>
      <p><b>What if an angle is a bracket, like ${nw("52° + y")}?</b> Then ${A} or ${B} is the whole bracket, and it keeps its own bracket inside the big one:</p>
      ${box(nw("sin[(52° + y) − (22° + y)]"))}
      <p>If a − stands in front of a bracket, then every sign inside that bracket changes when you take the bracket away:</p>
      ${box(nw("sin(52° + y − 22° − y)"))}
      <p>There is one + y and one − y. Together they give 0, so y cancels. Only the two numbers are left. 52° − 22° gives 30°, and 30° is a special angle:</p>
      ${box(nw("sin 30°"), nw(`= ${frac("1", "2")}`))}`,
  },
  trigMatch: {
    title: "Reduce first: make the angles match",
    body: `
      <p><b>What does "reduce" mean?</b> To reduce means that we write a trig ratio with an angle that is smaller than 90°. Its value stays the same.</p>
      <p><b>Why do we do it?</b> A compound angle formula lets us write 2 terms as a single trig function. But the formula only works if both terms have the same two angles, ${A} and ${B}. Look at this cos formula. ${A} and ${B} are in the first term, and the same ${A} and ${B} are in the second term:</p>
      ${box(ln(`cos ${A} · cos ${B}`, `${hi("−")} sin ${A} · sin ${B}`, `= cos(${A} ${hi("+")} ${B})`))}
      <p><b>Let's, for example,</b> work this out without a calculator:</p>
      ${box(ln("cos 323° · cos 23°", "+ sin 143° · sin 203°"))}
      <p>This expression has four different angles: 323°, 23°, 143° and 203°. So we cannot use a formula yet. We first reduce the three angles that are bigger than 90°.</p>
      <p><b>1. First the quadrant, and then the sign.</b> The quadrant of an angle tells us which trig ratios are positive. The ratios that are not positive there are negative, and then we write a − in front of our answer:</p>
      ${QUADRANTS}
      <p><b>2. Then the smaller angle.</b> In quadrant 2 and in quadrant 3, we work out how far the angle is from 180°. In quadrant 4, we work out how far the angle is from 360°. The name of the ratio stays the same: sin stays sin, and cos stays cos.</p>
      <p>323° is in quadrant 4, and cos is positive there. 360° − 323° gives 37°:</p>
      ${box(nw("cos 323° = cos 37°"))}
      <p>143° is in quadrant 2, and sin is positive there. 180° − 143° gives 37°:</p>
      ${box(nw("sin 143° = sin 37°"))}
      <p>203° is in quadrant 3, and sin is negative there. 203° − 180° gives 23°:</p>
      ${box(nw(`sin 203° = ${hi("−")}sin 23°`))}
      <p><b>3. Write the expression with the smaller angles.</b> sin 203° is equal to −sin 23°, so we multiply the second term by a negative. There was a + in front of the second term. ${nw("A +")} multiplied by ${nw("a −")} gives ${nw("a −")}. So the sign between the two terms turns into a −:</p>
      ${box(ln("cos 37° · cos 23°", `${hi("−")} sin 37° · sin 23°`))}
      <p><b>4. Use the formula.</b> Now both terms have the same two angles: ${A} is 37° and ${B} is 23°. In a cos formula the signs are opposite. There is a − between the two terms, so there is a + inside the bracket:</p>
      ${box(nw(`cos(${a("37°")} + ${b("23°")})`), nw("= cos 60°"))}
      <p><b>5. Get the value.</b> ${SPECIAL.slice(3)}
      ${TABLE}
      <p>In the column of 60°, the number next to A is 1, and the number next to H is 2:</p>
      ${box(nw(`cos 60° = ${frac("1", "2")}`))}`,
  },
  trigBigAngle: {
    title: "When the angle is bigger than 90°",
    body: `
      <p>A compound angle formula lets us write 2 terms as a single trig function, with one angle. Sometimes that angle is bigger than 90°, for example 120°, 135° or 150°.</p>
      <p><b>Why is that a problem?</b> We only know the exact values for three angles between 0° and 90°: 30°, 45° and 60°. They are called special angles. We know all the sides of a triangle with one of these angles, so we can get the exact value of sin and cos from the sides, without a calculator.</p>
      ${TABLE}
      <p>120°, 135° and 150° are not in this table. So we first write the trig ratio with an angle that is smaller than 90°. Then we can use the table.</p>
      <p><b>Let's, for example,</b> work this out without a calculator:</p>
      ${box(ln("cos 83° · cos 52°", "− sin 83° · sin 52°"))}
      <p>This is a cos formula, because cos stands with cos, and sin stands with sin. In a cos formula the signs are opposite. There is a − between the two terms, so there is a + inside the bracket:</p>
      ${box(nw(`cos(${a("83°")} + ${b("52°")})`), nw("= cos 135°"))}
      <p><b>1. The quadrant.</b> 135° lies between 90° and 180°. So it is in quadrant 2.</p>
      <p><b>2. The sign.</b> In quadrant 2, only sin is positive. cos is negative there. So we write a − in front of our answer.</p>
      <p><b>3. The smaller angle.</b> In quadrant 2, we work out how far the angle is from 180°. 180° − 135° gives 45°. The name of the ratio stays the same, so cos stays cos:</p>
      ${box(nw(`cos 135° = ${hi("−")}cos 45°`))}
      <p><b>4. The value.</b> cos is A over H. In the column of 45°, the number next to A is 1, and the number next to H is √2. The − stays in front:</p>
      ${box(nw(`−cos 45° = −${frac("1", "√2")}`))}
      <p><b>Let's do the same with a sin:</b></p>
      ${box(ln("sin 68° · cos 52°", "+ cos 68° · sin 52°"))}
      <p>This is a sin formula, because sin and cos alternate. In a sin formula the signs are the same. So there is also a + inside the bracket:</p>
      ${box(nw(`sin(${a("68°")} + ${b("52°")})`), nw("= sin 120°"))}
      <p>120° is also in quadrant 2. sin is positive there, so we do not write a − in front. 180° − 120° gives 60°:</p>
      ${box(nw("sin 120° = sin 60°"))}
      <p>sin is O over H. In the column of 60°, the number next to O is √3, and the number next to H is 2:</p>
      ${box(nw(`sin 60° = ${frac("√3", "2")}`))}`,
  },
  trigSplit: {
    title: "Split an angle into two special angles",
    body: `
      <p><b>What is a compound angle?</b> It is two angles that are added or subtracted inside one sin or one cos, like ${nw(`sin(${A} + ${B})`)} or ${nw(`cos(${A} + ${B})`)}.</p>
      ${SPLIT}
      <p><b>What does this kind of question ask?</b> It asks for the exact value of the sin or cos of an angle such as 75° or 15°. An exact value is a fraction with roots, and not a rounded decimal from a calculator.</p>
      <p><b>What is a special angle?</b> ${SPECIAL.slice(3)}
${WHERE}
      <p><b>75° and 15° are not in this table.</b> But each of them is the sum or the difference of two angles that are in the table. We call this splitting the angle. We write the bigger angle first:</p>
${THREE}
      <p>For 15° you may choose either of the two ways. Both give the same value.</p>
      <p><b>Then we use a compound angle formula.</b> We have one trig ratio, and we want to write it in two terms. So we read the formulas from left to right. For sin, the signs are the same, and sin and cos alternate. For cos, the signs are opposite, and sin and cos are separate:</p>
${FOUR}
      <p><b>Let's, for example,</b> find the exact value of ${nw("cos 75°")}.</p>
      <p><b>1. Split the angle.</b> Write ${nw("45° + 30°")} in the place of 75°:</p>
      ${box(nw(`cos 75° = cos(${a("45°")} + ${b("30°")})`))}
      <p><b>2. Open the bracket with the formula.</b> This is a cos with a + inside the bracket, so there is a − between the two terms. ${A} is 45° and ${B} is 30°:</p>
      ${box(ln(`cos(${a("45°")} + ${b("30°")})`, `= cos ${a("45°")} · cos ${b("30°")}`, `− sin ${a("45°")} · sin ${b("30°")}`))}
      <p><b>3. Write the exact value of every ratio.</b> Read them in the columns of 45° and 30°. sin is O over H, and cos is A over H:</p>
      ${box(nw(`cos 45° = ${v2}`), nw(`cos 30° = ${h3}`), nw(`sin 45° = ${v2}`), nw(`sin 30° = ${h1}`))}
      <p>So the line becomes:</p>
      ${box(ln(`${v2} · ${h3}`, `− ${v2} · ${h1}`))}
${LAST("", "−", "4.")}
${ROOT("", "−", "5.")}`,
  },
  trigSplitReduce: {
    title: "Reduce first, then split the angle",
    body: `
      <p><b>What does "reduce" mean?</b> To reduce means that we write a trig ratio with an angle that is smaller than 90°. Its value stays the same.</p>
      <p><b>Why do we reduce first?</b> We want to write the angle as the sum or the difference of two special angles, because we know their exact values. The special angles are 30°, 45° and 60°. Even if we add the two biggest ones, 45° and 60°, we only get 105°. So we cannot get a big angle such as 165° in this way. But after we reduce the angle, we get 15° or 75°, and we can split both of them:</p>
${THREE}
      <p><b>How do we reduce?</b> First we find the quadrant of the angle, and then the sign. The quadrant tells us which trig ratios are positive. The ratios that are not positive there are negative, and then we write a − in front of our answer:</p>
      ${QUADRANTS}
      <p>Then we get the smaller angle. In quadrant 2 and in quadrant 3, we work out how far the angle is from 180°. In quadrant 4, we work out how far the angle is from 360°. The name of the ratio stays the same: sin stays sin, and cos stays cos.</p>
      <p><b>Let's, for example,</b> find the exact value of ${nw("cos 165°")} without a calculator.</p>
      <p><b>1. Reduce.</b> 165° is in quadrant 2, and cos is negative there. 180° − 165° gives 15°:</p>
      ${box(nw(`cos 165° = ${hi("−")}cos 15°`))}
      <p><b>2. Split the angle.</b> Write ${nw("45° − 30°")} in the place of 15°. The − stays in front:</p>
      ${box(nw(`−cos 15° = −cos(${a("45°")} − ${b("30°")})`))}
      <p><b>3. Open the bracket with the formula.</b> A compound angle formula writes one trig ratio in two terms. These are the four formulas:</p>
${FOUR}
      <p>Our ratio is cos, and there is a − inside the bracket. So we use the last one:</p>
      ${box(COS(hi("−"), hi("+")))}
      <p>${A} is 45° and ${B} is 30°. The − in front belongs to both terms. So we write square brackets around the two terms:</p>
      ${box(ln(`−cos(${a("45°")} − ${b("30°")})`, `= −[cos ${a("45°")} · cos ${b("30°")}`, `+ sin ${a("45°")} · sin ${b("30°")}]`))}
      <p><b>4. Take away the square brackets.</b> The − multiplies every term inside the brackets, so every sign inside changes. The first term was positive, and it becomes negative. The + in front of the second term becomes a −:</p>
      ${box(ln(`${hi("−")}cos 45° · cos 30°`, `${hi("−")} sin 45° · sin 30°`))}
      <p><b>5. Write the exact value of every ratio.</b> We know all the sides of a triangle with a special angle, so we do not need a calculator.</p>
      ${TABLE}
      <p>Read the values in the columns of 45° and 30°:</p>
      ${box(ln(`−${v2} · ${h3}`, `− ${v2} · ${h1}`))}
${LAST("−", "+", "6.")}
${ROOT("−", "+", "7.")}
      <p><b>What if the ratio is positive in its quadrant?</b> Then there is no − in front after we reduce. So we do not need square brackets, and no sign changes. We split the angle and open the bracket with the formula.</p>`,
  },
  trigFoldSplit: {
    title: "First one trig ratio, then split the angle",
    body: `
      <p>In this kind of question we use the compound angle formulas two times. The first time we read a formula from right to left, and the second time we read a formula from left to right.</p>
      <p><b>What is a compound angle?</b> It is two angles that are added or subtracted inside one sin or one cos. These are the four compound angle formulas:</p>
${FOUR}
      <p><b>Why do we need a formula two times?</b> ${NOT75.slice(3)}
      <p>The two angles in the question are not special. So we first write the two terms as one trig ratio, and that leaves only one angle. That one angle is also not special. But we can split it into two angles that are special.</p>
      <p><b>Let's, for example,</b> find the exact value of this expression without a calculator:</p>
      ${box(ln("sin 47° · cos 28°", "+ cos 47° · sin 28°"))}
      <p><b>1. From right to left: write one trig ratio.</b> sin and cos alternate, so we use a sin formula. In a sin formula the signs are the same, so there is a + inside the bracket. ${A} is 47° and ${B} is 28°:</p>
      ${box(ln("sin 47° · cos 28°", "+ cos 47° · sin 28°", `= sin(${a("47°")} + ${b("28°")})`), nw("= sin 75°"))}
      <p><b>2. Split the angle.</b> 75° is not special. But 45° and 30° are special, and together they give 75°:</p>
      ${box(nw(`sin 75° = sin(${a("45°")} + ${b("30°")})`))}
      <p>An answer of 15° is split in one of these two ways:</p>
      ${box(nw("15° = 45° − 30°"), nw("15° = 60° − 45°"))}
      <p><b>3. From left to right: write it in two terms again.</b> Now ${A} is 45° and ${B} is 30°. Every ratio in these two terms has a special angle:</p>
      ${box(ln(`sin(${a("45°")} + ${b("30°")})`, `= sin ${a("45°")} · cos ${b("30°")}`, `+ cos ${a("45°")} · sin ${b("30°")}`))}
      <p><b>4. Write the exact value of every ratio.</b></p>
      ${TABLE}
      <p>Read the values in the columns of 45° and 30°:</p>
      ${box(ln(`${v2} · ${h3}`, `+ ${v2} · ${h1}`))}
${LAST("", "+", "5.")}
${ROOT("", "+", "6.")}
      <p><b>What if the one angle is bigger than 90°?</b> Then we first write the trig ratio with an angle that is smaller than 90°, before we split. We call that reducing. First find the quadrant. The quadrant gives us the sign:</p>
      ${QUADRANTS}
      <p>An angle between 90° and 180° is in quadrant 2. sin is positive there, so a sin gets no sign in front. cos is negative there, so a cos gets a − in front. Then work out how far the angle is from 180°. That gives us the smaller angle, and we split that one.</p>
      <p>If there is a − in front, write square brackets around the two terms when you open the bracket with the formula. The − multiplies both terms.</p>`,
  },
  trigTwoExact: {
    title: "Add or subtract two exact values",
    body: `
      <p>In this kind of question there are two trig ratios, with a + or a − between them. Their angles are 75° and 15°, or the same angle two times.</p>
      <p>We cannot write these two ratios as one ratio with a compound angle formula. Those formulas need two terms with two ratios in each term, and here each term has only one ratio. So we work out the exact value of each ratio on its own. Then we add or subtract the two values.</p>
      <p><b>How do we get the exact value of one ratio?</b> ${NOT75.slice(3)}
      <p>75° and 15° are not special. But each of them is the sum or the difference of two special angles. So we split the angle, and then we open the bracket with a compound angle formula:</p>
${FOUR}
      ${TABLE}
      <p><b>Let's, for example,</b> find the exact value of this expression without a calculator:</p>
      ${box(ln("cos 15°", "+ cos 75°"))}
      <p><b>1. Work out the first value.</b> Write ${nw("45° − 30°")} in the place of 15°, and open the bracket with the formula:</p>
      ${box(nw(`cos 15° = cos(${a("45°")} − ${b("30°")})`), ln("= cos 45° · cos 30°", "+ sin 45° · sin 30°"))}
      <p>Read the exact values in the table. Then multiply top with top, and bottom with bottom. In both terms, √2 times 2 gives the bottom ${nw("2√2")}. So we write the two tops over that one bottom:</p>
      ${box(ln(`${v2} · ${h3}`, `+ ${v2} · ${h1}`, `= ${over22("√3 + 1")}`))}
      <p>We do not want a root at the bottom of our answer. So we multiply by ${nw(one2)}, which is equal to 1, so the value stays the same. On top, √2 multiplies both terms: ${nw("√2 · √3 = √6")} and ${nw("√2 · 1 = √2")}. At the bottom, √2 times √2 gives 2, and 2 times 2 gives 4:</p>
      ${box(ln(`${over22("√3 + 1")} · ${one2}`, `= ${frac("√6 + √2", "4")}`))}
      <p>So this is the first value:</p>
      ${box(nw(`cos 15° = ${frac("√6 + √2", "4")}`))}
      <p><b>2. Work out the second value in the same way.</b> Write ${nw("45° + 30°")} in the place of 75°, and open the bracket with the formula:</p>
      ${box(nw(`cos 75° = cos(${a("45°")} + ${b("30°")})`), ln("= cos 45° · cos 30°", "− sin 45° · sin 30°"))}
      <p>Write the exact values, multiply the fractions, and write the two tops over the one bottom:</p>
      ${box(ln(`${v2} · ${h3}`, `− ${v2} · ${h1}`, `= ${over22("√3 − 1")}`))}
      <p>Multiply by ${nw(one2)} again, so that there is no root at the bottom:</p>
      ${box(ln(`${over22("√3 − 1")} · ${one2}`, `= ${frac("√6 − √2", "4")}`))}
      <p>So this is the second value:</p>
      ${box(nw(`cos 75° = ${frac("√6 − √2", "4")}`))}
      <p><b>3. Write one fraction.</b> Both values have a 4 at the bottom. So we write the two tops over one 4:</p>
      ${box(ln(`${frac("√6 + √2", "4")} + ${frac("√6 − √2", "4")}`, `= ${frac("√6 + √2 + √6 − √2", "4")}`))}
      <p>If there is a − between the two values, then the whole second top goes in a bracket. The − changes every sign in that bracket.</p>
      <p><b>4. Put equal roots together.</b> Equal roots are like terms. Here we have √6 two times, and that gives 2√6. There is one + √2 and one − √2. Together they give 0, so √2 cancels:</p>
      ${box(nw(frac("2√6", "4")))}
      <p>√6 and √2 are different roots. If both of them are left on top, they stay two terms.</p>
      <p><b>5. Simplify.</b> Divide the 2 in front of the root and the 4 at the bottom by 2:</p>
      ${box(nw(`${frac("2√6", "4")} = ${frac("√6", "2")}`))}`,
  },
  trigDouble: {
    title: "Double angles: what they do for us",
    body: `
      ${DOUBLES}
      <p>On this card we look at the formula for sin. The double angle is green, and the single angle is blue:</p>
      ${box(doubleF("sin2"))}
      <p><b>Where does this formula come from?</b> ${ADDS("sin")}
      <p>Two angles that are added inside one sin are called a compound angle. The compound angle formula of sin splits this into two terms. In the first term sin stands first, and in the second term cos stands first:</p>
      ${box(ln(`sin(${X} + ${X})`, `= sin ${X} · cos ${X}`, `+ cos ${X} · sin ${X}`))}
      <p>The order of a multiplication does not matter. So both terms are equal to ${nw(`sin ${X} · cos ${X}`)}, and we have it two times:</p>
      ${box(ln(`sin ${X} · cos ${X}`, `+ cos ${X} · sin ${X}`, `= 2 sin ${X} · cos ${X}`))}
      <p><b>How do we expand a double angle?</b> When a question says "Expand", it asks us to write one trig ratio of a double angle in terms of the single angle. Let's, for example, expand ${nw("sin 50°")}.</p>
      <p>First write the angle as 2 × (something). Half of 50° is 25°:</p>
      ${box(nw(`sin 50° = sin(2 × ${blueT("25°")})`))}
      <p>Then use the formula. 25° stands in the place of every ${X}:</p>
      ${box(ln(`sin(2 × ${blueT("25°")})`, `= 2 sin ${blueT("25°")} · cos ${blueT("25°")}`))}
      <p>We are finished. On the right hand side we use the single angle 25°, and not 50°.</p>
      <p><b>How do we go back to one trig ratio?</b> When a question says "Write as one trig ratio", it asks us to work in the opposite direction. We read the formula from right to left. Let's, for example, write this as one trig ratio:</p>
      ${box(nw("2 sin 3θ · cos 3θ"))}
      <p>There is a 2 in front, and then sin and cos of the same angle are multiplied. So it looks exactly like the right hand side of the formula, and 3θ stands in the place of ${X}. The left hand side of the formula is ${nw(`sin ${XX}`)}. So our answer is one sin, and its angle is 2 times 3θ:</p>
      ${box(nw(`2 sin ${blueT("3θ")} · cos ${blueT("3θ")} = sin ${b("6θ")}`))}
      <p>If cos stands first and then sin, the answer is the same, because the order of a multiplication does not matter.</p>
      <p><b>What if the number in front is not 2?</b> The formula needs exactly a 2 in front of sin and cos. Let's, for example, write this as one trig ratio:</p>
      ${box(nw("4 sin x · cos x"))}
      <p>We write 4 as 2 times 2. One 2 stays with sin and cos inside a bracket, and the other 2 comes out in front of the bracket:</p>
      ${box(nw("4 sin x · cos x = 2 · (2 sin x · cos x)"))}
      <p>Now the bracket is the right hand side of the formula, with x in the place of ${X}. So the bracket is equal to ${nw("sin 2x")}. The 2 in front of the bracket stays in front:</p>
      ${box(nw("2 · (2 sin x · cos x) = 2 sin 2x"))}
      <p><b>Watch out:</b> ${nw("sin 2A")} is not the same as ${nw("2 sin A")}. We can test it with an angle that we know. If the single angle is 30°, then the double angle is 60°:</p>
      ${box(nw("sin 60° = 0,87 (rounded)"), nw("2 sin 30° = 1"))}
      <p>0,87 is not equal to 1. So we may never move the 2 from the angle to the front of sin. We must use the formula.</p>`,
  },
  trigDoubleCos: {
    title: "The three forms of cos 2A, and which one fits",
    body: `
      ${DOUBLES}
      <p>On this card we look at cos. These are the three forms of ${nw(`cos ${XX}`)}. The double angle is green, and the single angle is blue:</p>
      ${box(doubleF("both"), doubleF("cos"), doubleF("sin"))}
      <p>${nw(c2)} is a short way to write cos ${X} multiplied by cos ${X}. In the same way, ${nw(s2)} is sin ${X} multiplied by sin ${X}.</p>
      <p><b>Where does the first form come from, the one with both cos² and sin² in it?</b> ${ADDS("cos")}
      <p>Two angles that are added inside one cos are called a compound angle. The compound angle formula of cos splits this into two terms:</p>
      ${box(ln(`cos(${X} + ${X})`, `= cos ${X} · cos ${X}`, `− sin ${X} · sin ${X}`), ln(`= ${c2} − ${s2}`))}
      <p><b>Where do the other two forms come from?</b> For any angle, sin² and cos² of that angle add up to 1:</p>
      ${box(nw(`${s2} + ${c2} = 1`))}
      <p>With this rule we can write sin² in terms of cos², or cos² in terms of sin². Using the rule in this way is called "masked identities".</p>
      <p><b>The form with only cos in it.</b> The rule tells us that ${nw(s2)} is equal to ${nw(`1 − ${c2}`)}. We write that in the first form, in the place of ${nw(s2)}. It goes in a bracket, because the − in front belongs to all of it:</p>
      ${box(ln(`${c2} − ${s2}`, `= ${c2} − (1 − ${c2})`), nw(`= ${c2} − 1 + ${c2}`), nw(`= 2${c2} − 1`))}
      <p><b>The form with only sin in it.</b> The rule also tells us that ${nw(c2)} is equal to ${nw(`1 − ${s2}`)}. We write that in the first form, in the place of ${nw(c2)}:</p>
      ${box(ln(`${c2} − ${s2}`, `= 1 − ${s2} − ${s2}`), nw(`= 1 − 2${s2}`))}
      <p><b>Which form do we use?</b> All three forms are equal, so each of them gives the right value. The question tells us which one it wants:</p>
      <p>If the question says "in terms of cos only", then there may be no sin in our answer. So we use ${nw(`2${c2} − 1`)}.</p>
      <p>If the question says "in terms of sin only", then there may be no cos in our answer. So we use ${nw(`1 − 2${s2}`)}.</p>
      <p>If the question says "all three forms", then we write all three of them.</p>
      <p><b>Let's, for example,</b> write ${nw("cos 80°")} in all three forms. First write the angle as 2 × (something). Half of 80° is 40°:</p>
      ${box(nw(`cos 80° = cos(2 × ${blueT("40°")})`))}
      <p>Then write 40° in the place of every ${X}, in each form:</p>
      ${box(nw(`cos 80° = cos² ${blueT("40°")} − sin² ${blueT("40°")}`), nw(`cos 80° = 2cos² ${blueT("40°")} − 1`), nw(`cos 80° = 1 − 2sin² ${blueT("40°")}`))}
      <p><b>How do we go back to one trig ratio?</b> When a question says "Write as one trig ratio", we read the formulas from right to left. First we look at which form our expression looks like:</p>
      <p>If it starts with cos², and then comes a − with sin² of the same angle, then it is the first form.</p>
      <p>If it starts with 2cos², and then comes ${nw("− 1")}, then it is the form with only cos in it.</p>
      <p>If it starts with 1, and then comes ${nw("− 2sin²")}, then it is the form with only sin in it.</p>
      <p>The left hand side of all three forms is ${nw(`cos ${XX}`)}. So the answer is always one cos, and its angle is 2 times the angle in our expression. Let's, for example, write this as one trig ratio:</p>
      ${box(nw("1 − 2sin² 30°"))}
      <p>It starts with 1, and then comes ${nw("− 2sin²")}. So it is the form with only sin in it, and 30° stands in the place of ${X}. 2 times 30° gives 60°:</p>
      ${box(nw(`1 − 2sin² ${blueT("30°")} = cos ${b("60°")}`))}`,
  },
  trigDoubleValue: {
    title: "A double angle that gives a special angle",
    body: `
      <p>A double angle formula gives us the ability to write a trig ratio of a double angle, such as ${nw(`sin ${XX}`)}, in terms of the single angle ${X}. In this kind of question we work in the opposite direction. We start with an expression that looks like the right hand side of a double angle formula, and we write it as one trig ratio. Then we give the value of that one trig ratio.</p>
      <p>These are the double angle formulas. sin has one formula, and cos has three forms that are all equal. The double angle is green. The single angle is blue, and it is half of the double angle:</p>
      ${box(doubleF("sin2"))}
      ${box(doubleF("both"), doubleF("cos"), doubleF("sin"))}
      <p><b>Why does this help us?</b> The angle in the question is not special, so we do not know the exact value of its sin and cos. But 2 times that angle is an angle that we can work with, without a calculator.</p>
      <p><b>What is a special angle?</b> ${SPECIAL.slice(3)}
${inBlue(WHERE)}
      <p><b>Let's, for example,</b> write this as one trig ratio, and give its value:</p>
      ${box(nw("2 sin 15° · cos 15°"))}
      <p><b>1. Write one trig ratio.</b> There is a 2 in front, and then sin and cos of the same angle are multiplied. So this is the right hand side of the formula of ${nw(`sin ${XX}`)}, and 15° stands in the place of ${X}. 2 times 15° gives 30°:</p>
      ${box(nw(`2 sin ${blueT("15°")} · cos ${blueT("15°")} = sin ${b("30°")}`))}
      <p><b>2. Get the value from the table.</b> sin is O over H. In the column of 30°, the number next to O is 1, and the number next to H is 2:</p>
      ${box(nw(`sin 30° = ${h1}`))}
      <p><b>Let's do the same with a cos:</b></p>
      ${box(nw("cos² 22,5° − sin² 22,5°"))}
      <p>It starts with cos², and then comes a − with sin² of the same angle. So this is a form of ${nw(`cos ${XX}`)}. The angle after cos² and after sin² stands in the place of ${X}. We need 2 times that angle, so we add it to itself:</p>
      ${box(nw("22,5° + 22,5° = 45°"))}
      <p>So our one trig ratio is:</p>
      ${box(nw(`cos² ${blueT("22,5°")} − sin² ${blueT("22,5°")} = cos ${b("45°")}`))}
      <p>cos is A over H. In the column of 45°, the number next to A is 1, and the number next to H is √2:</p>
      ${box(nw(`cos 45° = ${v2}`))}
      <p><b>What if the double angle is bigger than 90°?</b> Then it is not in the table. So we first write the trig ratio with an angle that is smaller than 90°, and its value stays the same. We call that reducing. Let's, for example, take this expression:</p>
      ${box(nw("1 − 2sin² 75°"))}
      <p>It starts with 1, and then comes ${nw("− 2sin²")}. So this is the form of ${nw(`cos ${XX}`)} with only sin in it, and 75° stands in the place of ${X}. 2 times 75° gives 150°:</p>
      ${box(nw(`1 − 2sin² ${blueT("75°")} = cos ${b("150°")}`))}
      <p><b>First the quadrant, and then the sign.</b> The quadrant of an angle tells us which trig ratios are positive. The ratios that are not positive there are negative, and then we write a − in front of our answer:</p>
      ${QUADRANTS}
      <p>150° lies between 90° and 180°. So it is in quadrant 2, and cos is negative there. We write a − in front.</p>
      <p><b>Then the smaller angle.</b> In quadrant 2, we work out how far the angle is from 180°. 180° − 150° gives 30°. The name of the ratio stays the same, so cos stays cos:</p>
      ${box(nw(`cos 150° = ${hi("−")}cos 30°`))}
      <p>cos is A over H. In the column of 30°, the number next to A is √3, and the number next to H is 2. The − stays in front:</p>
      ${box(nw(`−cos 30° = −${h3}`))}`,
  },
};
