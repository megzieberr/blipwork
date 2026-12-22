/* Concept cards: Grade 12 Sequences and Series (chapter id "seq12"), the
   "I'm lost" re-teach cards. Created 21 Dec 2026 with round sq1 (the
   chapter's first round worker, GR12-SETUP-SPEC.md R11 step 6); later
   rounds sq2 to sq12 add their cards here.
   English only: the EN/AF button is off for Grade 12, so these are plain
   strings with no L() twin. Megan's method from her Grade 12 booklet:
   Tₙ = a + (n − 1)d, d = T₂ − T₁, simplest form first (her TIP Chips).
   Example numbers are fresh, never from her booklet or a past paper. */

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
};
