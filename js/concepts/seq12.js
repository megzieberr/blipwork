/* Concept cards: Grade 12 Sequences and Series (chapter id "seq12"), the
   "I'm lost" re-teach cards. Created 21 Dec 2026 with round sq1 (the
   chapter's first round worker, GR12-SETUP-SPEC.md R11 step 6); later
   rounds sq2 to sq12 add their cards here.
   English only: the EN/AF button is off for Grade 12, so these are plain
   strings with no L() twin. Megan's method from her Grade 12 booklet:
   Tₙ = a + (n − 1)d, d = T₂ − T₁, simplest form first (her TIP Chips).
   Example numbers are fresh, never from her booklet or a past paper. */

/* sq6 cards: a power, and a stacked fraction with brackets and powers in it
   (fracHtml in ui.js reads a "/" only one bracket deep) */
const pw = (base, ex) => `<span class="nowrap">${base}<sup>${ex}</sup></span>`;
const fr = (top, bottom) => `<span class="sfrac" style="margin:.2em .18em"><span class="sf-n">${top}</span><span class="sf-d">${bottom}</span></span>`;
/* sigma notation, the same symbol as sigma() in js/quests/_seq12.js (css .sigma).
   In a .formula box write 4·3 without spaces: formulaHtml() breaks the line at " · " */
const sg = (v, from, to, expr, say) => `<span class="nowrap"><span class="sigma" role="img" aria-label="the sum of ${say}, for ${v} from ${from} to ${to}"><span class="sg"><span class="sg-t">${to}</span><span class="sg-s">Σ</span><span class="sg-b">${v} = ${from}</span></span><span class="sg-e">${expr}</span></span></span>`;
const SIGMA_STEPS = `<ol style="margin:0 0 12px 22px">
        <li><b>Type.</b> Is the letter in the exponent? If yes, then it is geometric. If no, then it is arithmetic.</li>
        <li><b>Write out the first 3 terms.</b> Start at the bottom number, not always at 1.</li>
        <li><b>Find a, and d or r.</b> a is the first term that you wrote out. For an arithmetic series we need d. For a geometric series we need r.</li>
        <li><b>Count the terms.</b> n = top number − bottom number + 1</li>
        <li><b>Use the sum formula</b>, and work it out.</li>
      </ol>`;

/* the cheat sheet at the bottom of every sigma card (Janko, 26 Dec 2026) */
const SUM_SHEET = `<p><b>Cheat sheet: which Sₙ formula?</b></p>
      <p><b>Arithmetic</b> (it has a d, no r):</p>
      <div class="formula">Sₙ = n/2 [2a + (n − 1)d]</div>
      <p><b>Geometric</b>, r is a <b>whole number</b> (like 2 or 5): r comes first</p>
      <div class="formula">Sₙ = ${fr(`a(${pw("r", "n")} − 1)`, "r − 1")}</div>
      <p><b>Geometric</b>, r is a <b>fraction</b> smaller than 1 (like ${fr("1", "2")}): the 1 comes first</p>
      <div class="formula">Sₙ = ${fr(`a(1 − ${pw("r", "n")})`, "1 − r")}</div>`;

/* sq9: her four steps the other way round, from a series to a sigma. No Sₙ here: nothing is added up */
const WRITE_STEPS = `<ol style="margin:0 0 12px 22px">
        <li><b>Type.</b> If we add the same number every time, then it is arithmetic: find a and d. If we multiply by the same number every time, then it is geometric: find a and r.</li>
        <li><b>Build the Tₙ formula.</b> For an arithmetic series, simplify it. For a geometric series, leave it as it is.</li>
        <li><b>Count the terms.</b> Set the last term equal to the Tₙ formula, and find n. If the question says "to 12 terms", then you have n already.</li>
        <li><b>Write the Σ.</b> Write 1 below it and the number of terms above it. Next to it goes the Tₙ formula, with another letter in the place of n.</li>
      </ol>`;
const TN_SHEET = `<p><b>The two Tₙ formulas</b></p>
      <p><b>Arithmetic</b> (it has a d):</p>
      <div class="formula">Tₙ = a + (n − 1)d</div>
      <p><b>Geometric</b> (it has an r):</p>
      <div class="formula">Tₙ = a·${pw("r", "n − 1")}</div>`;
const WRITE_WHY = `<p><b>Why is the top number the number of terms?</b> The number above the Σ is the value of k that gives the last term. We start at k = 1. So the first term has k = 1, the second term has k = 2, and the last term has k = the number of terms.</p>`;

/* sq10: the sum is given, the top number is not */
const TOP_STEPS = `<ol style="margin:0 0 12px 22px">
        <li><b>Type.</b> Is the letter in the exponent? If yes, then it is geometric. If no, then it is arithmetic.</li>
        <li><b>Write out the first 3 terms.</b> Start at the bottom number, not always at 1.</li>
        <li><b>Find a, and d or r.</b> a is the first term that you wrote out.</li>
        <li><b>Use the sum formula.</b> Put in a, d or r, and the sum. Then find n.</li>
        <li><b>Find the top number.</b> n is the number of terms. If the sum starts at 1, then n is also the top number. If the sum does not start at 1, then use the rule below.</li>
      </ol>`;
const TOP_RULE = `<div class="formula">n = top number − bottom number + 1</div>`;

/* sq11: sum to infinity */
const SI = "S<sub>∞</sub>";
/* the big line as wide as the bottom, the same as wideFrac() in _seq12.js */
const wfr = (top, bottom) => fr(top, bottom).replace('class="sf-n"', 'class="sf-n" style="align-self:stretch;text-align:center"').replace('class="sf-d"', 'class="sf-d" style="padding:.05em .45em 0"');
const CONV_BOX = `<div class="formula"><span class="nowrap">−1 &lt; r &lt; 1</span></div>`;
const INF_BOX = `<div class="formula">${SI} = ${wfr("a", "1 − r")}</div>`;
const tri = (lo, mid, hi) => `<span class="nowrap">${lo} &lt; ${mid} &lt; ${hi}</span>`;
const INF_SHEET = `<p><b>Cheat sheet: which formula?</b></p>
      <p>The series <b>never ends</b> (… at the end, or ∞ above the Σ), and −1 &lt; r &lt; 1:</p>
      ${INF_BOX}
      <p>The series <b>stops</b> after n terms: use Sₙ. If r is a whole number, then r comes first:</p>
      <div class="formula">Sₙ = ${fr(`a(${pw("r", "n")} − 1)`, "r − 1")}</div>
      <p>If r is a fraction smaller than 1, then the 1 comes first:</p>
      <div class="formula">Sₙ = ${fr(`a(1 − ${pw("r", "n")})`, "1 − r")}</div>`;

/* sq12: log₂x as one thing */
const lgx = (b) => `<span class="nowrap"><span style="margin-left:.16em">log</span><sub>${b}</sub>x</span>`;

export const CONCEPTS_SEQ12 = {
  /* ---------------- sq1: Arithmetic, general term ---------------- */
  sqArithD: {
    title: "a and d in an arithmetic sequence",
    body: `
      <p>In an <b>arithmetic</b> sequence you add the <b>same number</b> every time.</p>
      <p>That number is <b>d</b>, the <b>constant difference</b>. (Exam papers sometimes call it the common difference.)</p>
      <div class="formula">d = T₂ − T₁ = T₃ − T₂</div>
      <p>To find d: take any term and subtract the term just before it.</p>
      <p><b>a</b> is the <b>first term</b>, T₁.</p>
      <div class="eg">e.g. 6 ; 11 ; 16 ; …<br>a = 6<br>d = 11 − 6 = 5<br>Check: 16 − 11 = 5. The same, so d = 5.</div>
      <div class="eg">e.g. 9 ; 7 ; 5 ; …<br>a = 9<br>d = 7 − 9 = −2. The terms go DOWN, so d is negative.</div>`,
  },
  sqArithTn: {
    title: "The general term Tₙ = a + (n − 1)d",
    body: `
      <p>One formula gives you any term of an arithmetic sequence:</p>
      <div class="formula">Tₙ = a + (n − 1)d</div>
      <p><b>a</b> = the first term<br><b>d</b> = the constant difference<br><b>n</b> = the number of the term (its place in the line)</p>
      <p><b>Always get the formula in its simplest form first.</b> Go one step at a time:</p>
      <ol style="margin:0 0 12px 22px">
        <li>Write down the formula.</li>
        <li>Find a and d.</li>
        <li>Substitute a and d. Put d in a bracket.</li>
        <li>Multiply out the bracket.</li>
        <li>Add the plain numbers. Now it is in its simplest form.</li>
        <li>To find a term, put its number in the place of n.</li>
      </ol>
      <div class="eg">e.g. Find T₂₀ of 6 ; 11 ; 16 ; …<br>Tₙ = a + (n − 1)d<br>a = 6 and d = 11 − 6 = 5<br>Tₙ = 6 + (n − 1)(5)<br>Tₙ = 6 + 5n − 5<br>Tₙ = 5n + 1<br>T₂₀ = 5(20) + 1 = 100 + 1 = 101</div>`,
  },
  sqArithWhich: {
    title: "Which term is equal to a number?",
    body: `
      <p>Now you know the <b>value</b> of the term, and you look for <b>n</b> (its place in the line).</p>
      <ol style="margin:0 0 12px 22px">
        <li>Get Tₙ in its simplest form first (formula, a and d, substitute, multiply out, add the plain numbers).</li>
        <li>Make Tₙ equal to the number.</li>
        <li>Solve for n: get the n term alone, then divide.</li>
      </ol>
      <p>n counts the terms: the 1st term, the 2nd term, … So n must be a <b>whole number</b>.</p>
      <div class="eg">e.g. Which term of 6 ; 11 ; 16 ; … is equal to 146?<br>a = 6 and d = 11 − 6 = 5<br>Tₙ = 6 + (n − 1)(5) = 6 + 5n − 5 = 5n + 1<br>5n + 1 = 146<br>5n = 145<br>n = 29<br>29 is a whole number, so 146 is the 29th term.</div>`,
  },

  /* ---------------- sq2: Arithmetic, unknowns ---------------- */
  sqArithX: {
    title: "Three terms with x in them",
    body: `
      <p>In an <b>arithmetic</b> sequence the difference between two terms next to each other is <b>always the same</b>.</p>
      <p>So the first difference is equal to the second difference. That gives you an equation:</p>
      <div class="formula">T₂ − T₁ = T₃ − T₂</div>
      <ol style="margin:0 0 12px 22px">
        <li>Put the three terms into the equation.</li>
        <li>You subtract the WHOLE term. So put a <b>bracket</b> around it.</li>
        <li>Remove the brackets. The minus changes the sign of everything inside.</li>
        <li>Solve for x.</li>
        <li>Put x back into the terms if the question asks for a term or for the sequence.</li>
      </ol>
      <div class="eg">e.g. x + 1 ; 4x − 2 ; 5x + 3 is arithmetic. Find x.<br>4x − 2 − (x + 1) = 5x + 3 − (4x − 2)<br>4x − 2 − x − 1 = 5x + 3 − 4x + 2<br>3x − 3 = x + 5<br>2x − 3 = 5<br>2x = 8<br>x = 4<br>Check: the terms are 5 ; 14 ; 23<br>The difference is 9 both times.</div>`,
  },
  sqArithTwo: {
    title: "Two terms given: find d, then a",
    body: `
      <p>Every term you are given makes one equation in a and d:</p>
      <div class="formula">Tₙ = a + (n − 1)d</div>
      <p><b>a</b> = the first term<br><b>d</b> = the constant difference<br><b>n</b> = the number of the term</p>
      <p>The number of d's is always <b>one less</b> than the number of the term:</p>
      <div class="eg">T₁ = a<br>T₂ = a + d<br>T₃ = a + 2d<br>T₄ = a + 3d</div>
      <p>Two terms give two equations. Then:</p>
      <ol style="margin:0 0 12px 22px">
        <li><b>Elimination:</b> subtract the equation of the earlier term from the equation of the later term. a disappears.</li>
        <li>Solve for d.</li>
        <li><b>Substitution:</b> put d into one of the equations and solve for a.</li>
        <li>Now you can write down Tₙ and find any term.</li>
      </ol>
      <div class="eg">e.g. T₄ = 17 and T₉ = 42. Find d and a.<br>(1)&nbsp; a + 3d = 17<br>(2)&nbsp; a + 8d = 42<br>(2) − (1):<br>a + 8d − (a + 3d) = 42 − 17<br>5d = 25<br>d = 5<br>Put d = 5 into (2):<br>a + 8(5) = 42<br>a + 40 = 42<br>a = 2</div>`,
  },

  /* ---------------- sq3: Geometric, general term ----------------
     Her booklet: r = T₂/T₁ = T₃/T₂, a and r are never multiplied with each
     other, and n comes out with "BAP with log" (Base, Answer, Power). */
  sqGeoR: {
    title: "a and r in a geometric sequence",
    body: `
      <p>In a <b>geometric</b> sequence you <b>multiply</b> by the <b>same number</b> every time.</p>
      <p>That number is <b>r</b>, the <b>constant ratio</b>. (Exam papers sometimes call it the common ratio.)</p>
      <div class="formula">r = T₂/T₁ = T₃/T₂</div>
      <p>To find r: take any term and divide it by the term just before it.</p>
      <p><b>a</b> is the <b>first term</b>, T₁.</p>
      <div class="eg">e.g. 5 ; 15 ; 45 ; …<br>a = 5<br>r = 15/5 = 3<br>Check: 45/15 = 3. The same, so r = 3.</div>
      <div class="eg">e.g. 40 ; 20 ; 10 ; …<br>a = 40<br>r = 20/40 = 1/2<br>The terms get smaller, so r is between 0 and 1.</div>
      <div class="eg">e.g. 7 ; −14 ; 28 ; …<br>a = 7<br>r = −14/7 = −2<br>The signs swap every time, so r is negative.</div>`,
  },
  sqGeoTn: {
    title: "The general term of a geometric sequence",
    body: `
      <p>One formula gives you any term of a geometric sequence:</p>
      <div class="formula">Tₙ = a·<span class="nowrap">r<sup>n − 1</sup></span></div>
      <p><b>a</b> = the first term<br><b>r</b> = the constant ratio<br><b>n</b> = the number of the term (its place in the line)</p>
      <p>The power is <b>one less</b> than the number of the term:</p>
      <div class="eg">T₁ = a<br>T₂ = a·r<br>T₃ = a·<span class="nowrap">r<sup>2</sup></span><br>T₄ = a·<span class="nowrap">r<sup>3</sup></span></div>
      <ol style="margin:0 0 12px 22px">
        <li>Write down the formula.</li>
        <li>Find a and r.</li>
        <li>Substitute a and r. A negative r or a fraction goes in a bracket.</li>
        <li>To find a term, put its number in the place of n.</li>
        <li>Work out the power first. Then multiply by a.</li>
      </ol>
      <p><b>Do not multiply a and r with each other.</b> The power belongs only to r.</p>
      <div class="eg">e.g. Find T₆ of 5 ; 15 ; 45 ; …<br>a = 5<br>r = 15/5 = 3<br>Tₙ = 5 · <span class="nowrap">3<sup>n − 1</sup></span><br>T₆ = 5 · <span class="nowrap">3<sup>6 − 1</sup></span><br>T₆ = 5 · <span class="nowrap">3<sup>5</sup></span><br>T₆ = 5 · 243<br>T₆ = 1215</div>`,
  },
  sqGeoWhich: {
    title: "Which term? Use BAP and a log",
    body: `
      <p>Now you know the <b>value</b> of the term, and you look for <b>n</b> (its place in the line).</p>
      <p>n is stuck in the exponent. A <b>log</b> gets it out. A log asks: which power do we need?</p>
      <p><b>B</b> = Base (the number with the power on it)<br><b>A</b> = Answer (what the power works out to)<br><b>P</b> = Power (the exponent)</p>
      <div class="formula"><span class="nowrap">Base<sup>Power</sup></span> = Answer<br><span class="nowrap">log<sub>B</sub>(A) = P</span></div>
      <ol style="margin:0 0 12px 22px">
        <li>Substitute a and r into Tₙ.</li>
        <li>Make it equal to the number.</li>
        <li>Divide by a, so that the power is alone.</li>
        <li>Write B, A and P above the line.</li>
        <li>Write it as a log.</li>
        <li>Work out the log on your calculator, with the log□ key.</li>
        <li>Take the 1 over: add 1 to both sides.</li>
      </ol>
      <div class="eg">e.g. Which term of 7 ; 14 ; 28 ; … is equal to 1792?<br>a = 7<br>r = 14/7 = 2<br>1792 = 7 · <span class="nowrap">2<sup>n − 1</sup></span><br><span class="nowrap"><span class="bap"><i class="bl">A</i>256</span> = <span class="bap"><i class="bl">B</i>2</span><sup><span class="bap"><i class="bl">P</i>n − 1</span></sup></span><br><span class="nowrap">log<sub>2</sub>(256) = n − 1</span><br>8 = n − 1<br>n = 9<br>9 is a whole number, so 1792 is the 9th term.</div>`,
  },

  /* ---------------- sq4: Geometric, unknowns ----------------
     Her booklet, pages 16 to 20: T₂/T₁ = T₃/T₂ for x in three terms; with two
     terms given you DIVIDE the equations, so a cancels and r comes out. */
  sqGeoX: {
    title: "Three geometric terms with x in them",
    body: `
      <p>In a <b>geometric</b> sequence the ratio between two terms next to each other is <b>always the same</b>.</p>
      <p>So the first ratio is equal to the second ratio. That gives you an equation:</p>
      <div class="formula">T₂/T₁ = T₃/T₂</div>
      <ol style="margin:0 0 12px 22px">
        <li>Put the three terms into the equation.</li>
        <li>Cross multiply. Put a <b>bracket</b> around each whole term.</li>
        <li>Multiply out the brackets and add the like terms.</li>
        <li>If the x² cancels, solve for x. You get one value.</li>
        <li>If the x² does not cancel, take the equation from above, and take the whole one side over to the other side of the =. Every sign you take over changes. That leaves 0 on one side of the =, and a quadratic equation on the other side.</li>
        <li>Factorise the quadratic equation. You get two values of x.</li>
        <li>Put x back into the terms to see the sequence.</li>
      </ol>
      <div class="eg">e.g. x + 1 ; x + 4 ; x + 10 is geometric. Find x.<br>(x + 4)/(x + 1) = (x + 10)/(x + 4)<br>(x + 1)(x + 10) = (x + 4)(x + 4)<br>x² + 10x + x + 10 = x² + 4x + 4x + 16<br>x² + 11x + 10 = x² + 8x + 16<br>11x + 10 = 8x + 16<br>3x + 10 = 16<br>3x = 6<br>x = 2<br>Check: the terms are 3 ; 6 ; 12<br>The ratio is 2 both times.</div>
      <div class="eg">e.g. the x² does not cancel here:<br>2x² + 3x + 4 = x² + 8x − 2<br>Take the whole right side over:<br>2x² + 3x + 4 − x² − 8x + 2 = 0<br>x² − 5x + 6 = 0</div>
      <p><b>Two values of x?</b> Then there are two possible sequences. Put each value into the terms. Then read the question again: it can tell you which one to keep, for example "all the terms are positive".</p>`,
  },
  sqGeoTwo: {
    title: "Two terms given: find r, then a",
    body: `
      <p>Every term you are given makes one equation in a and r:</p>
      <div class="formula">Tₙ = a·<span class="nowrap">r<sup>n − 1</sup></span></div>
      <p><b>a</b> = the first term<br><b>r</b> = the constant ratio<br><b>n</b> = the number of the term</p>
      <p>The power of r is always <b>one less</b> than the number of the term:</p>
      <div class="eg">T₁ = a<br>T₂ = a·r<br>T₃ = a·<span class="nowrap">r<sup>2</sup></span><br>T₄ = a·<span class="nowrap">r<sup>3</sup></span></div>
      <p>Two terms give two equations. In an arithmetic sequence you <b>subtract</b> them. In a geometric sequence you <b>divide</b> them:</p>
      <ol style="margin:0 0 12px 22px">
        <li><b>Elimination:</b> divide the equation of the later term by the equation of the earlier term. a cancels.</li>
        <li>Subtract the exponents. Then take the root to find r.</li>
        <li><b>Substitution:</b> put r into the equation with the smaller power, and solve for a.</li>
        <li>Now you can write down Tₙ and find any term.</li>
      </ol>
      <div class="eg">e.g. T₃ = 45 and T₆ = 1215. Find r and a.<br>①&nbsp; a·<span class="nowrap">r<sup>2</sup></span> = 45<br>②&nbsp; a·<span class="nowrap">r<sup>5</sup></span> = 1215<br>② ÷ ①:<br>(a·<span class="nowrap">r<sup>5</sup></span>)/(a·<span class="nowrap">r<sup class="den">2</sup></span>) = 1215/45<br><span class="nowrap">r<sup>5 − 2</sup></span> = 27<br><span class="nowrap">r<sup>3</sup></span> = 27<br>r = ³√(27)<br>r = 3<br>Put r = 3 into ①:<br>a · <span class="nowrap">3<sup>2</sup></span> = 45<br>a · 9 = 45<br>a = 5</div>
      <p><b>Watch the power.</b> An odd power, like <span class="nowrap">r<sup>3</sup></span>, gives one value of r. An even power, like <span class="nowrap">r<sup>2</sup></span> = 9, gives two values: r = 3 or r = −3.</p>`,
  },

  /* ---------------- sq5: Arithmetic, sums ----------------
     Her booklet, pages 21 to 25: Sₙ = n/2 [2a + (n − 1)d]; last term given:
     find n first with Tₙ, then n/2 (a + ℓ); sum given: a quadratic in n. */
  sqSumN: {
    title: "The sum of an arithmetic series",
    body: `
      <p>A <b>sequence</b> is a list of terms: 6 ; 11 ; 16 ; …</p>
      <p>A <b>series</b> is what you get when you <b>add</b> the terms: 6 + 11 + 16 + …</p>
      <p>One formula adds the first n terms for you:</p>
      <div class="formula">Sₙ = n/2 [2a + (n − 1)d]</div>
      <p><b>Sₙ</b> = the sum of the first n terms<br><b>n</b> = how many terms you add<br><b>a</b> = the first term<br><b>d</b> = the constant difference</p>
      <ol style="margin:0 0 12px 22px">
        <li>Write down the formula.</li>
        <li>Find a and d.</li>
        <li>Substitute a, d and n. Put d in a bracket.</li>
        <li>Work inside the square bracket first.</li>
        <li>Then multiply by n/2.</li>
      </ol>
      <div class="eg">e.g. Find the sum of the first 12 terms of 6 + 11 + 16 + …<br>a = 6<br>d = 11 − 6 = 5<br>n = 12<br>S₁₂ = 12/2 [2(6) + (12 − 1)(5)]<br>S₁₂ = 12/2 [2(6) + (11)(5)]<br>S₁₂ = 12/2 [12 + 55]<br>S₁₂ = 12/2 · 67<br>S₁₂ = 402</div>`,
  },
  sqSumLast: {
    title: "Last term given: find n first",
    body: `
      <p>Sometimes you see the <b>last term</b>, but nobody tells you how many terms there are:</p>
      <div class="eg">6 + 11 + 16 + … + 96</div>
      <p>96 is the last term. It is <b>not</b> the number of terms. So find n first. Then find the sum.</p>
      <ol style="margin:0 0 12px 22px">
        <li>Find a and d.</li>
        <li>Get Tₙ in its simplest form.</li>
        <li>Make Tₙ equal to the last term, and solve for n.</li>
        <li>Now use the short sum formula.</li>
      </ol>
      <div class="formula">Sₙ = n/2 (a + ℓ)</div>
      <p><b>n</b> = the number of terms<br><b>a</b> = the first term<br><b>ℓ</b> = the last term</p>
      <div class="eg">e.g. Find the sum of 6 + 11 + 16 + … + 96<br>a = 6<br>d = 11 − 6 = 5<br>Tₙ = 6 + (n − 1)(5)<br>Tₙ = 6 + 5n − 5<br>Tₙ = 5n + 1<br>5n + 1 = 96<br>5n = 95<br>n = 19<br>Now the sum:<br>S₁₉ = 19/2 (6 + 96)<br>S₁₉ = 19/2 · 102<br>S₁₉ = 969</div>
      <p>The long formula, Sₙ = n/2 [2a + (n − 1)d], gives the same answer. The short one is quicker when you know the last term.</p>`,
  },
  sqSumFindN: {
    title: "Sum given: find n",
    body: `
      <p>Now you know the <b>sum</b>, and you look for <b>n</b>: how many terms do you add?</p>
      <div class="formula">Sₙ = n/2 [2a + (n − 1)d]</div>
      <ol style="margin:0 0 12px 22px">
        <li>Substitute a and d. Put the sum in the place of Sₙ. Keep n unknown.</li>
        <li>Multiply out inside the square bracket, and add the plain numbers.</li>
        <li>Multiply both sides by 2. The fraction is gone.</li>
        <li>Multiply the n into the bracket. Now you have an n².</li>
        <li>Take the whole one side over to the other side of the =. Every sign you take over changes. That leaves 0 on one side of the =, and a quadratic equation on the other side.</li>
        <li>Divide every term by the same number, if you can.</li>
        <li>Solve it on your calculator: MODE, then 5, then 3. You get two values of n.</li>
        <li>Keep the value that can count terms.</li>
      </ol>
      <div class="eg">e.g. How many terms of 6 + 10 + 14 + … add up to 240?<br>a = 6<br>d = 10 − 6 = 4<br>240 = n/2 [2(6) + (n − 1)(4)]<br>240 = n/2 [12 + 4n − 4]<br>240 = n/2 (4n + 8)<br>480 = n(4n + 8)<br>480 = 4n² + 8n<br>0 = 4n² + 8n − 480<br>0 = n² + 2n − 120<br>0 = (n − 10)(n + 12)<br>n = 10 or n = −12<br>So n = 10</div>
      <p><b>Why do we throw −12 away?</b> n counts the terms: the 1st term, the 2nd term, … So n must be a <b>positive whole number</b>. You cannot add −12 terms, and you cannot add half a term.</p>
      <div class="eg">e.g. d is negative here, so the n² has a minus:<br>−60 = −3n² + 3n<br>Take the whole right side over:<br>3n² − 3n − 60 = 0<br>n² − n − 20 = 0</div>`,
  },

  /* ---------------- sq6: Geometric, sums ----------------
     Her booklet, pages 21 and 28 to 31: say what r is (whole number or
     fraction), then choose the form; last term given: find n first with Tₙ;
     sum given: get the power alone, then BAP and a log. */
  sqGeoSumN: {
    title: "The sum of a geometric series",
    body: `
      <p>A geometric <b>series</b> is what you get when you <b>add</b> the terms of a geometric sequence: 2 + 10 + 50 + …</p>
      <p>There are two sum formulas. Look at <b>r</b> to choose one:</p>
      <p><b>If</b> r is a <b>whole number</b>, then r comes first in our equation:</p>
      <div class="formula">Sₙ = ${fr(`a(${pw("r", "n")} − 1)`, "r − 1")}</div>
      <p><b>If</b> r is a <b>fraction</b> between 0 and 1, then the 1 comes first in our equation:</p>
      <div class="formula">Sₙ = ${fr(`a(1 − ${pw("r", "n")})`, "1 − r")}</div>
      <p>Both give the same answer. This way you have fewer minus signs to work with.</p>
      <p><b>Sₙ</b> = the sum of the first n terms<br><b>n</b> = how many terms you add<br><b>a</b> = the first term<br><b>r</b> = the constant ratio</p>
      <p><b>Watch the exponent.</b> In Tₙ the exponent is n − 1. In Sₙ the exponent is n.</p>
      <div class="eg">e.g. Find the sum of the first 5 terms of 2 + 10 + 50 + …<br>a = 2<br>r = 10/2 = 5<br>5 is a whole number.<br>S₅ = ${fr(`2(${pw("5", "5")} − 1)`, "5 − 1")}<br>S₅ = ${fr("2(3125 − 1)", "5 − 1")}<br>S₅ = ${fr("2 · 3124", "4")}<br>S₅ = 1562</div>
      <div class="eg">e.g. Find the sum of the first 5 terms of 48 + 24 + 12 + …<br>a = 48<br>r = 24/48 = 1/2<br>1/2 is a fraction.<br>S₅ = ${fr(`48(1 − ${pw("(1/2)", "5")})`, "1 − 1/2")}<br>S₅ = ${fr("48(1 − 1/32)", "1 − 1/2")}<br>S₅ = ${fr("48 · 31/32", "1/2")}<br>S₅ = 93</div>`,
  },
  sqGeoSumLast: {
    title: "Last term given: find n first",
    body: `
      <p>Sometimes you see the <b>last term</b>, but nobody tells you how many terms there are:</p>
      <div class="eg">7 + 21 + 63 + … + 1701</div>
      <p>1701 is the last term. It is <b>not</b> the number of terms. So find n first. Then find the sum.</p>
      <ol style="margin:0 0 12px 22px">
        <li>Find a and r.</li>
        <li>Substitute a and r into Tₙ.</li>
        <li>Put the last term in the place of Tₙ.</li>
        <li>Divide by a, so that the power is alone.</li>
        <li>Use BAP and a log. The log gives you n − 1, so add 1.</li>
        <li>Now use the sum formula.</li>
      </ol>
      <div class="eg">e.g. Find the sum of 7 + 21 + 63 + … + 1701<br>a = 7<br>r = 21/7 = 3<br>Tₙ = 7 · ${pw("3", "n − 1")}<br>1701 = 7 · ${pw("3", "n − 1")}<br>243 = ${pw("3", "n − 1")}<br><span class="nowrap">log<sub>3</sub>(243) = n − 1</span><br>5 = n − 1<br>n = 6<br>Now the sum:<br>S₆ = ${fr(`7(${pw("3", "6")} − 1)`, "3 − 1")}<br>S₆ = ${fr("7(729 − 1)", "3 − 1")}<br>S₆ = ${fr("7 · 728", "2")}<br>S₆ = 2548</div>`,
  },
  sqGeoSumFindN: {
    title: "Sum given: find n",
    body: `
      <p>Now you know the <b>sum</b>, and you look for <b>n</b>: how many terms do you add?</p>
      <ol style="margin:0 0 12px 22px">
        <li>Find a and r, and choose the sum formula.</li>
        <li>Substitute a and r. Put the sum in the place of Sₙ. Keep n unknown.</li>
        <li>Work out the bottom, and multiply both sides by it. The fraction is gone.</li>
        <li>Divide both sides by a.</li>
        <li>Take the 1 over, so that the power is alone.</li>
        <li>Use BAP and a log.</li>
      </ol>
      <p><b>The exponent is n here, not n − 1.</b> So the log gives you n itself. Do not add 1.</p>
      <div class="eg">e.g. How many terms of 5 + 20 + 80 + … add up to 1705?<br>a = 5<br>r = 20/5 = 4<br>1705 = ${fr(`5(${pw("4", "n")} − 1)`, "4 − 1")}<br>1705 = ${fr(`5(${pw("4", "n")} − 1)`, "3")}<br>5115 = 5(${pw("4", "n")} − 1)<br>1023 = ${pw("4", "n")} − 1<br><span class="nowrap"><span class="bap"><i class="bl">A</i>1024</span> = <span class="bap"><i class="bl">B</i>4</span><sup><span class="bap"><i class="bl">P</i>n</span></sup></span><br><span class="nowrap">log<sub>4</sub>(1024) = n</span><br>n = 5</div>
      <div class="eg">e.g. r is a fraction here. How many terms of 162 + 54 + 18 + … add up to 242?<br>a = 162<br>r = 54/162 = 1/3<br>242 = ${fr(`162(1 − ${pw("(1/3)", "n")})`, "1 − 1/3")}<br>242 = ${fr(`162(1 − ${pw("(1/3)", "n")})`, "2/3")}<br>484/3 = 162(1 − ${pw("(1/3)", "n")})<br>242/243 = 1 − ${pw("(1/3)", "n")}<br>Take the power over to the left side:<br>${pw("(1/3)", "n")} + 242/243 = 1<br>${pw("(1/3)", "n")} = 1 − 242/243<br>${pw("(1/3)", "n")} = 1/243<br><span class="nowrap">log<sub>1/3</sub>(1/243) = n</span><br>n = 5</div>`,
  },

  /* ---------------- sq7: Sums with a twist ----------------
     Her booklet: Sₙ given as a formula (Tₙ = Sₙ − Sₙ₋₁, a = T₁ = S₁); a sum
     and two terms given together (① and ② both "number = 2a + …d"); r and a
     sum given (multiply by the bottom, then divide by the whole bracket). */
  sqSumGiven: {
    title: "The sum is given as a formula",
    body: `
      <p>Sometimes the question gives you a formula for the <b>sum</b>:</p>
      <div class="eg">Sₙ = 2n² + 7n</div>
      <p>If you put n = 5 in, then you get S₅. That is the first five terms <b>added</b>. It is <b>not</b> the fifth term.</p>
      <p><b>How do we get one term out of it?</b> S₅ is the first five terms added. S₄ is the first four terms added. So if we take S₄ away from S₅, then only the fifth term is left:</p>
      <div class="eg">S₅ = T₁ + T₂ + T₃ + T₄ + T₅<br>S₄ = T₁ + T₂ + T₃ + T₄<br>T₅ = S₅ − S₄</div>
      <p>This works for every term after the first one:</p>
      <div class="formula">Tₙ = Sₙ − <span class="nowrap">S<sub>n − 1</sub></span></div>
      <div class="eg">e.g. Sₙ = 2n² + 7n. Find T₅.<br>S₅ = 2(5)² + 7(5) = 85<br>S₄ = 2(4)² + 7(4) = 60<br>T₅ = 85 − 60<br>T₅ = 25</div>
      <p><b>The first term is easy.</b> S₁ has only one term in it. So S₁ is the first term itself:</p>
      <div class="formula">a = T₁ = S₁</div>
      <p><b>To find Tₙ:</b></p>
      <ol style="margin:0 0 12px 22px">
        <li>Find a. Put n = 1 into the Sₙ formula.</li>
        <li>Find one more term. Subtract two sums.</li>
        <li>Put that term and a into Tₙ = a + (n − 1)d, and solve for d.</li>
        <li>Put a and d into Tₙ = a + (n − 1)d, and get the simplest form.</li>
      </ol>
      <div class="eg">e.g. Sₙ = 2n² + 7n. Find Tₙ.<br>a = S₁ = 2(1)² + 7(1) = 9<br>T₅ = 25<br>25 = 9 + (5 − 1)d<br>25 = 9 + 4d<br>16 = 4d<br>d = 4<br>Tₙ = 9 + (n − 1)(4)<br>Tₙ = 9 + 4n − 4<br>Tₙ = 4n + 5</div>`,
  },
  sqSumTwoTerms: {
    title: "A sum and two terms given together",
    body: `
      <p>There are <b>two unknowns</b>, a and d. One equation is not enough to find both. So we make <b>two equations</b>, one from each fact.</p>
      <div class="formula">Sₙ = n/2 [2a + (n − 1)d]</div>
      <div class="formula">Tₙ = a + (n − 1)d</div>
      <ol style="margin:0 0 12px 22px">
        <li><b>The sum:</b> put it into the sum formula. Divide both sides by the number in front of the bracket. This is equation ①.</li>
        <li><b>The two terms:</b> write each term with a and d, and add them. This is equation ②.</li>
        <li><b>Elimination:</b> both equations have 2a. So subtract ② from ①. Then 2a disappears, and you find d.</li>
        <li><b>Substitution:</b> put d into equation ②, and solve for a.</li>
        <li>Now you can write down Tₙ and answer the question.</li>
      </ol>
      <div class="eg">e.g. S₁₄ = 511 and T₃ + T₈ = 53. Find d and a.<br>The sum:<br>511 = 14/2 [2a + (14 − 1)d]<br>511 = 7(2a + 13d)<br>①&nbsp; 73 = 2a + 13d<br>The two terms:<br>53 = a + 2d + a + 7d<br>②&nbsp; 53 = 2a + 9d<br>① − ②:<br>73 − 53 = 2a + 13d − (2a + 9d)<br>20 = 4d<br>d = 5<br>Put d into ②:<br>53 = 2a + 9(5)<br>53 = 2a + 45<br>8 = 2a<br>a = 4</div>`,
  },
  sqGeoSumFindA: {
    title: "r and a sum given: find a",
    body: `
      <p>In a geometric series, if you know r and a sum, then the only unknown is <b>a</b>. So one equation is enough.</p>
      <p><b>If</b> r is a <b>whole number</b>, then r comes first in our equation:</p>
      <div class="formula">Sₙ = ${fr(`a(${pw("r", "n")} − 1)`, "r − 1")}</div>
      <p><b>If</b> r is a <b>fraction</b> between 0 and 1, then the 1 comes first in our equation:</p>
      <div class="formula">Sₙ = ${fr(`a(1 − ${pw("r", "n")})`, "1 − r")}</div>
      <ol style="margin:0 0 12px 22px">
        <li>Put r, n and the sum into the formula. Keep a unknown.</li>
        <li>Work out the bottom.</li>
        <li><b>Multiply</b> both sides by the bottom. The fraction is gone.</li>
        <li><b>Divide</b> both sides by the whole bracket. The whole bracket is just one number.</li>
      </ol>
      <div class="eg">e.g. r = 6 and S₃ = 172. Find a.<br>172 = ${fr(`a(${pw("6", "3")} − 1)`, "6 − 1")}<br>172 = ${fr(`a(${pw("6", "3")} − 1)`, "5")}<br>860 = a(${pw("6", "3")} − 1)<br>${fr("860", `${pw("6", "3")} − 1`)} = a<br>${fr("860", "215")} = a<br>a = 4</div>`,
  },

  /* ---------------- sq8: Sigma, read it ----------------
     Her booklet, pages 37 to 39: her five steps, always in this order. The
     terms are "first, second, third", never T₁, T₂, T₃: the bottom number is
     not always 1. */
  sqSigmaRead: {
    title: "Sigma notation: how to read it",
    body: `
      <p><b>Σ</b> is the Greek letter sigma. It means: <b>add the terms</b>.</p>
      <div class="formula">${sg("k", 3, 7, "(2k + 1)", "2k + 1")}</div>
      <p><b>Σ</b> = add<br><b>7</b> (above the Σ, the top number) = the value of k that gives the last term<br><b>3</b> (below the Σ, the bottom number) = the value of k that gives the first term<br><b>k</b> = the letter that changes: 3, then 4, then 5, up to 7<br>k can be any letter. To see which letter they use, look at the bottom of the Σ (k = 3)<br><b>(2k + 1)</b> (next to the Σ) = the formula for a term</p>
      <p><b>The five steps:</b></p>
      ${SIGMA_STEPS}
      <div class="eg">e.g. the sigma above:<br>k is not in the exponent: arithmetic<br>first term: 2(3) + 1 = 7<br>second term: 2(4) + 1 = 9<br>third term: 2(5) + 1 = 11<br>a = 7<br>d = 9 − 7 = 2<br>n = 7 − 3 + 1 = 5<br>S₅ = 5/2 [2(7) + (5 − 1)(2)]<br>S₅ = 55<br>Check: 7 + 9 + 11 + 13 + 15 = 55</div>
      <p><b>Why + 1?</b> Count 3, 4, 5, 6, 7. That is 5 numbers, but 7 − 3 is only 4. If you only subtract, the first one gets lost.</p>
      ${SUM_SHEET}`,
  },
  sqSigmaArith: {
    title: "Sigma: an arithmetic sum",
    body: `
      <div class="formula">${sg("k", 2, 6, "(10 − 3k)", "10 minus 3k")}</div>
      <p><b>Σ</b> = add<br><b>6</b> (the top number) = the value of k that gives the last term<br><b>2</b> (the bottom number) = the value of k that gives the first term<br><b>k</b> = the letter that changes: 2, then 3, up to 6<br>k can be any letter. To see which letter they use, look at the bottom of the Σ (k = 2)<br><b>(10 − 3k)</b> = the formula for a term</p>
      <p><b>The five steps:</b></p>
      ${SIGMA_STEPS}
      <p>The sum formula for an arithmetic series:</p>
      <div class="formula">Sₙ = n/2 [2a + (n − 1)d]</div>
      <div class="eg">e.g. the sigma above:<br>k is not in the exponent: arithmetic<br>first term: 10 − 3(2) = 4<br>second term: 10 − 3(3) = 1<br>third term: 10 − 3(4) = −2<br>a = 4<br>d = 1 − 4 = −3<br>n = 6 − 2 + 1 = 5<br>S₅ = 5/2 [2(4) + (5 − 1)(−3)]<br>S₅ = 5/2 [8 − 12]<br>S₅ = 5/2 · (−4)<br>S₅ = −10</div>
      <p><b>Watch out:</b> a is not the plain number 10. It is also not always the term for k = 1. In this example k = 2 gives the first term.</p>
      ${SUM_SHEET}`,
  },
  sqSigmaGeo: {
    title: "Sigma: a geometric sum",
    body: `
      <div class="formula">${sg("k", 2, 6, `4·${pw("3", "k − 1")}`, "4 times 3 to the power k minus 1")}</div>
      <p><b>Σ</b> = add<br><b>6</b> (the top number) = the value of k that gives the last term<br><b>2</b> (the bottom number) = the value of k that gives the first term<br><b>k</b> = the letter that changes: 2, then 3, up to 6<br>k can be any letter. To see which letter they use, look at the bottom of the Σ (k = 2)<br><b>4 · ${pw("3", "k − 1")}</b> = the formula for a term</p>
      <p><b>The five steps:</b></p>
      ${SIGMA_STEPS}
      <p><b>If</b> r is a <b>whole number</b>, then r comes first in our equation:</p>
      <div class="formula">Sₙ = ${fr(`a(${pw("r", "n")} − 1)`, "r − 1")}</div>
      <div class="eg">e.g. the sigma above:<br>k is in the exponent: geometric<br>first term: 4 · ${pw("3", "2 − 1")} = 12<br>second term: 4 · ${pw("3", "3 − 1")} = 36<br>third term: 4 · ${pw("3", "4 − 1")} = 108<br>a = 12<br>r = 36/12 = 3<br>n = 6 − 2 + 1 = 5<br>S₅ = ${fr(`12(${pw("3", "5")} − 1)`, "3 − 1")}<br>S₅ = ${fr("12 · 242", "2")}<br>S₅ = 1452</div>
      <p><b>Watch out:</b> a is not always the number in front of the power. Here the number in front is 4, but the first term is 12.</p>
      ${SUM_SHEET}`,
  },

  /* ---------------- sq9: Sigma, write it ----------------
     Her booklet, pages 40 to 42: her four steps, always in this order. */
  sqSigmaWrite: {
    title: "Sigma notation: how to write it",
    body: `
      <p><b>Σ</b> means: <b>add the terms</b>. We have a series, and we want to write it in a short way.</p>
      <p><b>The four steps:</b></p>
      ${WRITE_STEPS}
      ${TN_SHEET}
      <div class="eg">e.g. 6 + 10 + 14 + … + 30<br>10 − 6 = 4 and 14 − 10 = 4: arithmetic<br>a = 6<br>d = 4<br>Tₙ = 6 + (n − 1)(4)<br>Tₙ = 6 + 4n − 4<br>Tₙ = 4n + 2<br>The last term is 30:<br>30 = 4n + 2<br>30 − 2 = 4n<br>28 = 4n<br>n = 7<br>${sg("k", 1, 7, "(4k + 2)", "4k + 2")}<br>Check: k = 1 gives 6, and k = 7 gives 30</div>
      ${WRITE_WHY}
      <div class="eg">e.g. 50 + 50 + 50 + … (to n terms)<br>Every term is 50, so the formula is just 50:<br>${sg("k", 1, "n", "50", "50")}</div>
      <p><b>Watch out:</b> the last term does not go above the Σ. The number of terms goes there.</p>`,
  },
  sqSigmaWriteGeo: {
    title: "Write a geometric series with a Σ",
    body: `
      <p><b>The four steps:</b></p>
      ${WRITE_STEPS}
      ${TN_SHEET}
      <p>Do not multiply a and r with each other. If r is negative or a fraction, then put it in a bracket.</p>
      <div class="eg">e.g. 16 − 8 + 4 − … (to 9 terms)<br>We multiply by the same number every time: geometric<br>a = 16<br>r = −8/16 = −1/2<br>Tₙ = 16 · ${pw("(−1/2)", "n − 1")}<br>The question says 9 terms, so n = 9<br>${sg("k", 1, 9, `16 · ${pw("(−1/2)", "k − 1")}`, "16 times minus 1 over 2 to the power k minus 1")}</div>
      <p>If they give you the last term, then you need a log to find n:</p>
      <div class="eg">e.g. 5 + 15 + 45 + … + 1215<br>a = 5<br>r = 15/5 = 3<br>Tₙ = 5 · ${pw("3", "n − 1")}<br>The last term is 1215:<br>1215 = 5 · ${pw("3", "n − 1")}<br>243 = ${pw("3", "n − 1")}<br>log<sub>3</sub>(243) = n − 1<br>5 = n − 1<br>n = 6<br>${sg("k", 1, 6, `5 · ${pw("3", "k − 1")}`, "5 times 3 to the power k minus 1")}</div>
      ${WRITE_WHY}`,
  },

  /* ---------------- sq10: Sigma, how many terms ----------------
     Her booklet, pages 43 to 46: the five steps of sq8 with the sum given and n
     unknown. The n of the sum formula is the number of terms, not always the top number. */
  sqSigmaTop: {
    title: "Sigma: the top number is unknown",
    body: `
      <div class="formula">${sg("k", 3, "m", "(2k + 1)", "2k + 1")} = 55</div>
      <p><b>55</b> = the sum<br><b>3</b> (the bottom number) = the value of k that gives the first term<br><b>m</b> (the top number) = the value of k that gives the last term. We do not know it yet<br><b>n</b> = the number of terms. You do not see it in the Σ</p>
      <p><b>The five steps:</b></p>
      ${TOP_STEPS}
      ${TOP_RULE}
      <div class="eg">e.g. A sum starts at 3 and has 5 terms. What is the top number, m?<br>5 = m − 3 + 1<br>5 = m − 2<br>m = 7<br>Check: 3, 4, 5, 6, 7. That is 5 numbers.</div>
      <p><b>Watch out:</b> n is the number of terms. It is not always the top number. Here n = 5, but the top number is 7.</p>
      ${SUM_SHEET}`,
  },
  sqSigmaTopArith: {
    title: "Arithmetic: find the top number",
    body: `
      <p>Now you know the <b>sum</b>, and you look for the number above the Σ.</p>
      <p><b>The five steps:</b></p>
      ${TOP_STEPS}
      ${TOP_RULE}
      <div class="eg">e.g. ${sg("k", 3, "m", "(2k + 1)", "2k + 1")} = 55<br>k is not in the exponent: arithmetic<br>first term: 2(3) + 1 = 7<br>second term: 2(4) + 1 = 9<br>third term: 2(5) + 1 = 11<br>a = 7<br>d = 9 − 7 = 2<br>55 = n/2 [2(7) + (n − 1)(2)]<br>55 = n/2 [14 + 2n − 2]<br>55 = n/2 (2n + 12)<br>110 = n(2n + 12)<br>110 = 2n² + 12n<br>0 = 2n² + 12n − 110<br>0 = n² + 6n − 55<br>n = 5 or n = −11<br>So n = 5<br>The sum starts at 3, so now find m:<br>5 = m − 3 + 1<br>5 = m − 2<br>m = 7</div>
      <p><b>Why do we throw −11 away?</b> n counts the terms. So n must be a <b>positive whole number</b>.</p>
      <p><b>Watch out:</b> n = 5 is the number of terms. m = 7 is the top number.</p>
      ${SUM_SHEET}`,
  },
  sqSigmaTopGeo: {
    title: "Geometric: find the top number",
    body: `
      <p>Now you know the <b>sum</b>, and you look for the number above the Σ.</p>
      <p><b>The five steps:</b></p>
      ${TOP_STEPS}
      ${TOP_RULE}
      <div class="eg">e.g. ${sg("k", 2, "m", `4 · ${pw("3", "k − 1")}`, "4 times 3 to the power k minus 1")} = 1452<br>k is in the exponent: geometric<br>first term: 4 · ${pw("3", "2 − 1")} = 12<br>second term: 4 · ${pw("3", "3 − 1")} = 36<br>third term: 4 · ${pw("3", "4 − 1")} = 108<br>a = 12<br>r = 36/12 = 3<br>1452 = ${fr(`12(${pw("3", "n")} − 1)`, "3 − 1")}<br>1452 = ${fr(`12(${pw("3", "n")} − 1)`, "2")}<br>2904 = 12(${pw("3", "n")} − 1)<br>242 = ${pw("3", "n")} − 1<br><span class="nowrap"><span class="bap"><i class="bl">A</i>243</span> = <span class="bap"><i class="bl">B</i>3</span><sup><span class="bap"><i class="bl">P</i>n</span></sup></span><br><span class="nowrap">log<sub>3</sub>(243) = n</span><br>n = 5<br>The sum starts at 2, so now find m:<br>5 = m − 2 + 1<br>5 = m − 1<br>m = 6</div>
      <p><b>Watch out:</b> n = 5 is the number of terms. m = 6 is the top number.</p>
      ${SUM_SHEET}`,
  },

  /* ---------------- sq11: Sum to infinity ----------------
     Her booklet, pages 47 to 50. */
  sqConverge: {
    title: "Does it converge?",
    body: `
      <p>Some geometric series go on forever, but the sum still gets closer and closer to <b>one number</b>. Then we say the series <b>converges</b>. If the sum never settles on one number, then the series <b>diverges</b>.</p>
      <p>A geometric series converges only when:</p>
      ${CONV_BOX}
      <p><b>r</b> = the constant ratio = T₂/T₁</p>
      <p><b>Why?</b> If r lies between −1 and 1, then every term is closer to 0 than the term before it. After a while you add almost nothing.</p>
      <div class="eg">e.g. 40 + 10 + 2,5 + …<br>r = 10/40 = 1/4<br>${tri("−1", "1/4", "1")}<br>The series converges.</div>
      <div class="eg">e.g. 4 + 20 + 100 + …<br>r = 20/4 = 5<br>5 does not lie between −1 and 1<br>The series diverges.</div>
      <p><b>Watch out:</b> r = 1 and r = −1 do not converge either.<br>r = 1 gives 6 + 6 + 6 + … The sum gets bigger and bigger.<br>r = −1 gives 6 − 6 + 6 − … The sum jumps between 6 and 0.</p>
      <p><b>Watch out:</b> not every fraction lies between −1 and 1. 7/4 is a fraction, but it is bigger than 1.</p>`,
  },
  sqSumInf: {
    title: "Sum to infinity",
    body: `
      ${INF_BOX}
      <p><b>${SI}</b> = the sum to infinity: the number that the sum gets closer and closer to<br><b>a</b> = the first term<br><b>r</b> = the constant ratio = T₂/T₁</p>
      <p>There is <b>no n</b> in this formula, because we never stop adding.</p>
      <p>You may use it only when the series converges:</p>
      ${CONV_BOX}
      <div class="eg">e.g. 14 + 4 + 8/7 + …<br>a = 14<br>r = 4/14 = 2/7<br>${tri("−1", "2/7", "1")}, so it converges<br>${SI} = ${wfr("a", "1 − r")}<br>${SI} = ${wfr("14", "1 − 2/7")}<br>${SI} = ${wfr("14", "5/7")}<br>KFC: Keep the 14, Flip the 5/7, Change ÷ to ×<br>${SI} = 14 × 7/5<br>${SI} = 19,6</div>
      <p><b>If you see a Σ with ∞ on top:</b> write out the first 3 terms. Then find a and r, and do the same.</p>
      <div class="eg">e.g. ${sg("k", 1, "∞", `7 · ${pw("(1/8)", "k − 1")}`, "7 times (1 over 8) to the power k minus 1").replace("to ∞\"", "to infinity\"")}<br>first term: 7 · ${pw("(1/8)", "0")} = 7<br>second term: 7 · ${pw("(1/8)", "1")} = 7/8<br>third term: 7 · ${pw("(1/8)", "2")} = 7/64<br>a = 7<br>r = 1/8<br>${tri("−1", "1/8", "1")}, so it converges<br>${SI} = ${wfr("7", "1 − 1/8")}<br>${SI} = ${wfr("7", "7/8")}<br>${SI} = 7 × 8/7<br>${SI} = 8</div>
      <p><b>Watch out:</b> if r is negative, then put it in a bracket. Minus a minus gives a plus:<br>1 − (−1/3) = 1 + 1/3</p>
      ${INF_SHEET}`,
  },
  sqInfX: {
    title: "Which values of x make it converge?",
    body: `
      <p>Here r has an x in it. The series converges only when:</p>
      ${CONV_BOX}
      <p><b>The steps:</b></p>
      <ol style="margin:0 0 12px 22px">
        <li><b>Write r = … alone.</b> Divide the second term by the first term.</li>
        <li><b>Write the rule</b> −1 &lt; r &lt; 1.</li>
        <li><b>Put your expression</b> in the place of r.</li>
        <li><b>Get x alone in the middle.</b> Do one thing at a time, and do it to all three parts.</li>
      </ol>
      <div class="eg">e.g. (6x + 11) + ${pw("(6x + 11)", "2")} + …<br>r = 6x + 11<br>${tri("−1", "r", "1")}<br>${tri("−1", "6x + 11", "1")}<br>Subtract 11 from all three parts:<br>${tri("−12", "6x", "−10")}<br>Divide all three parts by 6:<br>${tri("−2", "x", "−5/3")}</div>
      <div class="eg">e.g. r is a fraction<br>r = ${fr("x − 10", "7")}<br>${tri("−1", fr("x − 10", "7"), "1")}<br>Multiply all three parts by 7:<br>${tri("−7", "x − 10", "7")}<br>Add 10 to all three parts:<br>${tri("3", "x", "17")}</div>
      <p><b>Watch out:</b> it is &lt; and not ≤. r = 1 and r = −1 do not converge.</p>
      <p><b>Watch out:</b> the answer is one line, with x in the middle.</p>`,
  },
  /* ---------------- sq12: IEB mix ----------------
     A sequence in logs (no log laws: they are a later chapter), circles that halve,
     and sums with two parts. Her worked IEB pages. */
  sqLogSeq: {
    title: "A sequence written in logs",
    body: `
      <p>This looks hard, but it is a normal arithmetic sequence. <b>Treat ${lgx(2)} as one thing, like a letter.</b></p>
      <div class="formula">4${lgx(2)} ; 14${lgx(2)} ; 24${lgx(2)} ; …</div>
      <p>You can read it like 4y ; 14y ; 24y ; … So you add and subtract only the <b>numbers in front</b>.</p>
      <p><b>The steps:</b></p>
      <ol style="margin:0 0 12px 22px">
        <li><b>Find a and d.</b> Both have ${lgx(2)} in them.</li>
        <li><b>Substitute the info they give you for a specific term</b> into Tₙ = a + (n − 1)d. If they give you T₅, then n = 5.</li>
        <li><b>Set it equal</b> to the value of that term, and divide. Now you know what ${lgx(2)} is.</li>
        <li><b>Use BAP</b> to find x.</li>
      </ol>
      <div class="eg">e.g. the sequence above, and T₅ = 88. Find x.<br>a = 4${lgx(2)}<br>d = 14${lgx(2)} − 4${lgx(2)} = 10${lgx(2)}<br>T₅ = 4${lgx(2)} + (5 − 1)(10${lgx(2)})<br>T₅ = 4${lgx(2)} + 40${lgx(2)}<br>T₅ = 44${lgx(2)}<br>44${lgx(2)} = 88<br>${lgx(2)} = 2<br>${pw("2", "2")} = x<br>x = 4</div>
      <p><b>BAP:</b> B = Base, A = Answer, P = Power</p>
      <div class="formula"><span class="nowrap">log<sub>B</sub>(A) = P</span></div>
      <p>It means the same as:</p>
      <div class="formula">${pw("Base", "Power")} = Answer</div>
      <p><b>Watch out:</b> the last answer is x, not ${lgx(2)}. So do not stop too early.</p>`,
  },
  sqCircles: {
    title: "Circles that get smaller and never end",
    body: `
      <p>Each radius is <b>half</b> of the one before it, and the pattern never ends. So we need a sum to infinity:</p>
      ${INF_BOX}
      <p><b>First decide what you are adding.</b> Write down the first three terms before you use a formula.</p>
      <p><b>A length along the line of centres</b></p>
      <p>The line goes through the centre of every circle, so you cross the whole <b>diameter</b>. But if you start at the <b>centre</b> of the first circle, then you cross only one <b>radius</b> of it. So add all the diameters, and take one radius away.</p>
      <div class="eg">e.g. the largest radius is 100 cm. How far is it from its centre to the end?<br>(200 + 100 + 50 + …) − 100<br>a = 200<br>r = 100/200 = 1/2<br>${SI} = ${wfr("200", "1 − 1/2")}<br>${SI} = 400<br>length = 400 − 100<br>length = 300 cm</div>
      <p><b>An area</b></p>
      <div class="formula"><span class="nowrap">area = π·${pw("radius", "2")}</span></div>
      <p>If the radius halves, then the area becomes a <b>quarter</b>, because the half is squared.</p>
      <div class="eg">e.g. the largest radius is 3 cm. Find the total area.<br>first area = π · ${pw("3", "2")} = 9π<br>second area = π · ${pw("(3/2)", "2")} = 9/4 π<br>The numbers in front of π:<br>a = 9<br>r = 9/4 ÷ 9 = 1/4<br>${SI} = ${wfr("9", "1 − 1/4")}<br>${SI} = 9 × 4/3<br>${SI} = 12<br>total area = 12π cm²</div>
      <p><b>Watch out:</b> for the areas, r is 1/4 and not 1/2.</p>`,
  },
  sqSigmaSplit: {
    title: "One Σ with two parts",
    body: `
      <div class="formula">${sg("k", 1, 4, `(${pw("10", "k")} + 2k + 5)`, "10 to the power k plus 2k plus 5")}</div>
      <p>This is not arithmetic, and it is not geometric. It is <b>both, added together</b>. So split it into two sums.</p>
      <ol style="margin:0 0 12px 22px">
        <li><b>Split it.</b> The piece with k in the exponent is geometric. The rest is arithmetic.</li>
        <li><b>Count the terms.</b> n = top number − bottom number + 1. It is the same n for both parts.</li>
        <li><b>Work out the arithmetic sum.</b></li>
        <li><b>Work out the geometric sum.</b></li>
        <li><b>Add</b> the two answers.</li>
      </ol>
      <div class="eg">e.g. the sigma above:<br>${sg("k", 1, 4, pw("10", "k"), "10 to the power k")} + ${sg("k", 1, 4, "(2k + 5)", "2k + 5")}<br>n = 4 − 1 + 1 = 4<br><b>Arithmetic:</b> 7 + 9 + 11 + 13<br>a = 7<br>d = 2<br>S₄ = 4/2 [2(7) + (4 − 1)(2)]<br>S₄ = 40<br><b>Geometric:</b> 10 + 100 + 1000 + 10000<br>a = 10<br>r = 10<br>S₄ = ${fr(`10(${pw("10", "4")} − 1)`, "10 − 1")}<br>S₄ = 11110<br>total = 11110 + 40<br>total = 11150</div>
      <p><b>Watch out:</b> the plain number 5 is inside the Σ. So it is in every term, not only once.</p>
      ${SUM_SHEET}`,
  },
  sqSigmaTwo: {
    title: "Two Σ's added",
    body: `
      <p>There is a + between them. So work out each Σ on its own, and then add the two answers.</p>
      <p><b>Look at the top number of each Σ:</b></p>
      <p>If it is <b>∞</b>, then use ${SI}. If it is a <b>number</b>, then use Sₙ, and count the terms first:</p>
      ${TOP_RULE}
      <div class="eg">e.g. ${sg("k", 1, "∞", `900 · ${pw("(1/10)", "k")}`, "900 times (1 over 10) to the power k").replace("to ∞\"", "to infinity\"")} + ${sg("k", 2, 4, `900 · ${pw("(1/10)", "k")}`, "900 times (1 over 10) to the power k")}<br><b>The first Σ:</b><br>a = 900 · ${pw("(1/10)", "1")} = 90<br>r = 1/10<br>${tri("−1", "1/10", "1")}, so it converges<br>${SI} = ${wfr("90", "1 − 1/10")}<br>${SI} = 100<br><b>The second Σ:</b><br>a = 900 · ${pw("(1/10)", "2")} = 9<br>r = 1/10<br>n = 4 − 2 + 1 = 3<br>S₃ = ${fr(`9(1 − ${pw("(1/10)", "3")})`, "1 − 1/10")}<br>S₃ = 9,99<br><b>Together:</b><br>total = 100 + 9,99<br>total = 109,99</div>
      <p><b>Watch out:</b> the two Σ's look the same, but they start at different numbers. So a is not the same.</p>
      ${INF_SHEET}`,
  },
};
