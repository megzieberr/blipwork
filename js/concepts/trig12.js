/* Concept cards: Grade 12 Trigonometry (chapter id "trig12"), the "I'm lost"
   re-teach cards. Created 1 Jan 2027 with round ct1 (the chapter's first round
   worker, GR12-SETUP-SPEC.md R11 step 6); later rounds ct2 to ct12 add theirs here.
   English only: plain strings with no L() twin. Megan's method from her Grade 12
   booklet p.17 and 18: A is pink, B is green, and in the two cos formulas the two signs
   get a soft blue highlight, because they are opposite.
   ct1: trigSinAB, trigCosAB, trigFold. Their examples are sin(x + 40°), cos(5x − 2y), sin 8x with 5x,
   and 66° with 24°: never dealt (NEVER in js/quests/_trig12.js).
   A box here is class="formula tf" on purpose: ui.js breaks every " · " in a plain class="formula" box into a new line. */
import { PINK, GREEN } from "../quests/_trig12.js";

const nw = (t) => `<span class="nowrap">${t}</span>`;
const a = (t) => `<span style="color:${PINK}">${t}</span>`, b = (t) => `<span style="color:${GREEN}">${t}</span>`;
const A = a("A"), B = b("B");
/* her blue highlight on a sign */
const hi = (s) => `<span style="background:rgba(58,160,255,.38);border-radius:4px;padding:0 .3em;color:#fff">${s}</span>`;
/* the body font is narrower: a whole formula then fits on one line of a phone */
const box = (...lines) => `<div class="formula tf" style="color:var(--ink);font-family:var(--font-body);font-size:13.5px;line-height:1.75">${lines.join("<br>")}</div>`;
/* a long line may break before a sign, never inside a term */
const ln = (...parts) => parts.map(nw).join(" ");

const SIN = (s, x = A, y = B) => ln(`sin(${x} ${s} ${y})`, `= sin ${x} · cos ${y}`, `${s} cos ${x} · sin ${y}`);
const COS = (s, t, x = A, y = B) => ln(`cos(${x} ${s} ${y})`, `= cos ${x} · cos ${y}`, `${t} sin ${x} · sin ${y}`);
/* Janko, 1 Jan 2027: write it out in full. Never a short "To expand means: ..." line: clear beats short */
const SPLIT = `<p>Compound angles give us the ability to split a single trig function (which adds or subtracts 2 angles) into 2 terms. This works for sin and for cos, with slightly different rules.</p>`;
const COMPOUND = (fn) => `<p><b>What is a compound angle?</b> It is two angles that are added or subtracted inside one ${fn}, like ${nw(`${fn}(${A} + ${B})`)}.</p>${SPLIT}`;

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
      ${box(ln(`sin ${A} · cos ${B}`, `+ cos ${A} · sin ${B}`, `= sin(${A} + ${B})`), ln(`sin ${A} · cos ${B}`, `− cos ${A} · sin ${B}`, `= sin(${A} − ${B})`))}
      ${box(ln(`cos ${A} · cos ${B}`, `${hi("−")} sin ${A} · sin ${B}`, `= cos(${A} ${hi("+")} ${B})`), ln(`cos ${A} · cos ${B}`, `${hi("+")} sin ${A} · sin ${B}`, `= cos(${A} ${hi("−")} ${B})`))}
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
};
