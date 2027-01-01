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
   A box here is class="formula tf" on purpose: ui.js breaks every " · " in a plain class="formula" box into a new line. */
import { PINK, GREEN, hi, OATS_TABLE } from "../quests/_trig12.js";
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
/* the four quadrants, each one in its own place */
const QUADRANTS = `<table class="q-table" style="font-family:var(--font-body)">${[[["2", "90° to 180°", "only sin is positive"], ["1", "0° to 90°", "sin, cos and tan are positive"]], [["3", "180° to 270°", "only tan is positive"], ["4", "270° to 360°", "only cos is positive"]]].map((row) => `<tr>${row.map(([q, d, s]) => `<td style="width:50%;color:var(--ink);font-weight:400"><b>Quadrant ${q}</b><br>${nw(d)}<br>${s}</td>`).join("")}</tr>`).join("")}</table>`;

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
      <p>The angles come from two triangles. Take an equilateral triangle with sides of 2, and cut it in half. Each half has angles of 30°, 60° and 90°, and its sides are 1, √3 and 2. Then take a square with sides of 1, and cut it in half from corner to corner. Each half has angles of 45°, 45° and 90°, and its sides are 1, 1 and √2.</p>
      ${TRIANGLES}
      ${TABLE}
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
};
