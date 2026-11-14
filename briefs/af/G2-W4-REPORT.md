# G2 worker 4 report: item 2.3, "her" on learner cards (13 Nov 2026)

**What changed.** 143 learner lines in 57 files no longer mention the teacher. Each one is fixed in English and in Afrikaans (291 phrase swaps). The matching briefs/af tables for 40 units (T02 to T93B) were updated the same way.

**Examples**
- "Her conversion hook: inside √ = top ..." / "Haar omskakeltruuk: ..." became "The trick: inside √ = top ..." / "Die trick: binne √ = bo ...". "Her hook:" and "Her memory hook" were changed the same way.
- "Two of her four moves, in the order she teaches them." / "Twee van haar vier stappe, in die volgorde waarin sy dit leer." became "Two of the four moves, in this order." / "Twee van die vier stappe, in hierdie volgorde."
- "She calls it the flamingo:" / "Sy noem dit die flamingo:" became "It is called the flamingo:" / "Dit word die flamingo genoem:".

**Left alone, on purpose**
- Finance word problems, where "she/her" and "sy/haar" are the person in the story.
- js/concepts/finance.js "Her last deposit": this is the saver in the worked example, not the teacher, but the saver has no name. Listed in case you want it changed.
- js/exam/_harness-stub.js: a test card that learners never see.
- Code comments and admin pages.

**Checks**
1. af_check --all: errors 0, missing 3, warns 91. These are the same totals as before my edits, and none of the warns are on a line I changed.
2. English proof (tools/_out/w4-en-proof.mjs): all 143 English changes match my edit list, with 0 others. The w1-en-proof problem list is my edits plus one more line: js/quests/_gtrig.js (worker 1's item 2.1 table-letter change). That change is code, not English wording.
3. All green in EN and ?lang=af: verify-eq, exp, func, gtrig, tgraph, exam, exam-skills, steps-ux, dice-eqn, dice-exp, dice-gtrig, dice-func. No assertions needed changing.
4. Final grep: no teacher her/haar/she/sy left in any learner text.

**For Megan**
- The brief suggested "die vier skuiwe", but the Afrikaans already says "stappe". I kept "die vier stappe". Should it be "skuiwe"?
- Some "she writes X" lines now say "write X", which tells the learner what to do instead of describing her. Please check this reads fine.

## Files
- js/exam/eqn-inequalities-2.js
- js/exam/eqn-inequalities.js
- js/exam/eqn-k-method.js
- js/exam/eqn-level4.js
- js/exam/eqn-nature-of-roots.js
- js/exam/eqn-siblings-delta-in-p.js
- js/exam/eqn-siblings-fraction-equations.js
- js/exam/eqn-siblings-inequalities.js
- js/exam/eqn-siblings-k-equal-roots.js
- js/exam/eqn-siblings-k-for-nature.js
- js/exam/eqn-siblings-nature-chain.js
- js/exam/eqn-siblings-quadratic-solving.js
- js/exam/eqn-siblings-rational-exponents-k.js
- js/exam/eqn-siblings-simultaneous.js
- js/exam/eqn-siblings-solution-count.js
- js/exam/eqn-siblings-surd-equations.js
- js/exam/exp-level4.js
- js/exam/exp-no-solution-and-strategy.js
- js/exam/exp-siblings-exponent-expressions.js
- js/exam/exp-siblings-rational-exponents-numeric.js
- js/exam/exp-siblings-surd-proofs.js
- js/exam/func-hyperbola-and-exponential-2.js
- js/exam/func-hyperbola-and-exponential.js
- js/exam/func-siblings-asymptotes-domain-range.js
- js/exam/func-siblings-distances.js
- js/exam/func-siblings-inequalities.js
- js/exam/func-siblings-intersection.js
- js/exam/func-siblings-shift.js
- js/exam/func-siblings-sketch.js
- js/exam/gtrig-level4.js
- js/exam/gtrig-siblings-co-functions.js
- js/exam/gtrig-siblings-general-solution.js
- js/exam/gtrig-siblings-identities-undefined.js
- js/exam/gtrig-siblings-identities.js
- js/exam/gtrig-siblings-reduction.js
- js/exam/gtrig-siblings-special-angles.js
- js/exam/gtrig-siblings-special-sums.js
- js/exam/gtrig-siblings-super-special-sums.js
- js/exam/lang.js
- js/exam/tgraph-level4.js
- js/exam/tgraph-siblings-intersections-inequalities.js
- js/questions.js
- js/quests/queseq1-zeroproduct.js
- js/quests/queseq2-special.js
- js/quests/queseq4-fractions.js
- js/quests/queseq5-square.js
- js/quests/queseq6-formula.js
- js/quests/queseq7-inequalities.js
- js/quests/queseq8-nature.js
- js/quests/queseq9-solution-count.js
- js/quests/queses1-laws.js
- js/quests/queses3-method.js
- js/quests/queses4-divorce.js
- js/quests/queses5-surds.js
- js/quests/queses8-nosolution.js
- js/quests/questfn7-together.js
- js/quests/questgt6-tip-chips.js
