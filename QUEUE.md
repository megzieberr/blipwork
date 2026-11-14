# Blipwork Afrikaans queue (the brief is AFRIKAANS-PLAN.md; rows run top to bottom, up to three per night)

Legend: `☐` open · `⏳` claimed by a run (timestamp) · `☑` done (date) · `⏸` gate, waits for Megan · `⚠` note after a red run.
Whoever works a row writes `⏳` on it FIRST. A run that sees any `⏳` row stops.
A row = ONE table of at most ~4 000 English prose words (several small files may share a table; a file over the cap stands alone).
Words = English prose words inside string literals (slight overcount). Under 1 500 = a small row.

## Setup (one build per row; English output byte-identical after every row)
- ☑ 2026-10-16 S1 | `js/lang.js`: key `mhq.lang`, default `en`, getLang / setLang / onLangChange (Circle Quest's js/i18n.js pattern), the header button behind `SHOW_TOGGLE = false`, `?lang=af` / `?lang=en` URL override that sets the device; js/exam/lang.js reads it instead of its pinned "en"; the funfun mount passes it; verify pages accept `?lang=` | check: verify-wrap, verify-store, verify-exam, verify-finance unchanged in EN
- ☑ 2026-10-17 S2 | `tools/af_extract.mjs` + `tools/af_inject.mjs` (acorn; `npm i acorn` inside tools/; a table may list several files, keys prefixed by file name) + `tools/af_roundtrip_test.mjs` (inject af = en on js/quests/questnp1-spot.js: EN harness identical, file diff = wrappers only, then revert) | check: round-trip test green, verify-patterns unchanged
- ☑ 2026-10-17 S3 | `tools/af_check.mjs` (twins present, placeholders + tags identical, English stop-words, her wording rules, length ratio > 1.6 flagged) + `tools/af_glossary_apply.mjs`; self-test on js/exam/eqn-nature-of-roots.js and js/funfun/quests/q1-discover.js | check: both self-tests print the expected report
- ☑ 2026-10-17 S4 | split `js/concepts.js` into `js/concepts/<chapter>.js` with js/concepts.js re-exporting the same object | check: verify-store + verify-wrap unchanged, concept text byte-identical
- ☑ 2026-10-17 S5 | `AF-GLOSSARY.md` seeded from Fun Functions' AF strings (js/funfun), Circle Quest's js/i18n.js, maths-quest-grade7's vocabulary and every wording ruling listed in AFRIKAANS-PLAN.md; one line per term | check: every standing rule in the plan appears as a row
- ☑ 2026-10-17 S6 | PILOT: `js/quests/questnp1-spot.js` through the whole pipeline (extract → Opus translate → inject → af_check → verify-patterns EN + AF) | check: pipeline green, one commit
- ☑ 2026-10-17 18:36 G1 | Megan played questnp1 in Afrikaans on her phone (`?lang=af`, Chrome on Android, sw v98): "the wording of the questions looks fine" (her word, no fixes)
- ☑ 2026-10-17 S9 | (setup, one Opus worker; added 2026-10-17 19:46 on her 'yes, add it tonight'): verify-exam.html's 12 hub-navigation checks compare chapter names against English literals and fail under ?lang=af since T89; make them read the expected names from js/config.js (the app's own L(en, af) source) or compare chapter ids, cards found by id; no js/ change | check: verify-exam 678/678 in EN and ?lang=af

## Translation (her 2027 Gr11 teaching order; inside a chapter: concepts → hub rounds → exam cards)
### Hub tiles first (her ruling 2026-10-17 18:33: she sees each tile in Afrikaans when she opens a round to play, so a weird name is caught chapter by chapter, not at the end)
- ☑ 2026-10-17 T89 | hub tiles: js/config.js chapter names, round titles, blurbs | 225 items, 1 469 words | verify-wrap (moved up from "Everything else" 2026-10-17 18:35; done 18:50, Fable catchup session, one Opus translator ~60k; af_check clean, verify-wrap EN = baseline and AF green; G2 items it leaned on: mond-en-snor, vlerkies, onbepaald, inklinasiehoek, tweerigtingtabel, DP for TP)
### Exponents & Surds
- ☑ 2026-10-17 T01 | concepts: the `exp` block (js/concepts/exp.js after S4) | ~860 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T02 | hub rounds: queses1-laws … queses5-surds (5 files) | ~3 420 words | verify page: verify-exp.html
- ☑ 2026-10-17 T03 | hub rounds: queses6-conjugates … queses8-nosolution (3 files) | ~1 692 words | verify page: verify-exp.html
- ☑ 2026-10-17 T04 | exam: cards-exp, exp-conjugates-and-rationalising, exp-first-step-and-method (3 files) | ~1 818 words | verify-exam.html
- ☑ 2026-10-17 T05 | exam: exp-level4, exp-no-solution-and-strategy (2 files) | ~3 266 words | verify-exam.html
- ☑ 2026-10-17 T06 | exam: exp-siblings-exponent-expressions, exp-siblings-exponential-equations, exp-siblings-rational-exponents-numeric (3 files) | ~3 163 words | verify-exam.html
- ☑ 2026-10-17 T07 | exam: exp-siblings-rationalise, exp-siblings-surd-proofs, exp-siblings-surds (3 files) | ~3 173 words | verify-exam.html

### Equations & Inequalities
- ☑ 2026-10-17 T08 | concepts: the `eqn` block (js/concepts/eqn.js after S4) | ~1 255 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T09 | hub rounds: queseq1-zeroproduct … queseq3-kmethod (3 files) | ~3 307 words | verify page: verify-eq.html
- ☑ 2026-10-17 T10 | hub rounds: queseq4-fractions … queseq6-formula (3 files) | ~3 472 words | verify page: verify-eq.html
- ☑ 2026-10-17 T11 | hub rounds: queseq7-inequalities … queseq8-nature (2 files) | ~3 446 words | verify page: verify-eq.html
- ☑ 2026-10-17 T12 | hub rounds: queseq9-solution-count | ~681 words | verify page: verify-eq.html
- ☑ 2026-10-17 T13 | exam: cards-eqn, eqn-fractions-and-restrictions, eqn-inequalities-2, eqn-inequalities, eqn-k-method (5 files) | ~3 473 words | verify-exam.html
- ☑ 2026-10-17 T14 | exam: eqn-level4, eqn-nature-of-roots-2 (2 files) | ~3 512 words | verify-exam.html
- ☑ 2026-10-17 S8 | before T15 (setup, one Opus worker): tools/af_check.mjs reads an optional briefs/af/allow.json ({ rule: [file globs or keys] }); findings listed there become WARN, not ERROR; seed it with wording:em-dash for js/exam/eqn-nature-of-roots.js (her ruling 2026-10-17: her August em-dashes stay) | check: af_check on that file exits 0 with 31 WARN lines; negative copy still fails on other rules
- ☑ 2026-10-17 T15 | exam: eqn-nature-of-roots | ~3 382 words | verify-exam.html
- ☑ 2026-10-17 T16 | exam: eqn-siblings-delta-in-p, eqn-siblings-fraction-equations (2 files) | ~3 370 words | verify-exam.html
- ☑ 2026-10-17 T17 | exam: eqn-siblings-inequalities, eqn-siblings-k-equal-roots (2 files) | ~2 445 words | verify-exam.html
- ☑ 2026-10-17 T18 | exam: eqn-siblings-k-for-nature, eqn-siblings-nature-chain (2 files) | ~3 831 words | verify-exam.html
- ☑ 2026-10-17 T19 | exam: eqn-siblings-quadratic-solving | ~2 336 words | verify-exam.html
- ☑ 2026-10-17 T20 | exam: eqn-siblings-rational-exponents-k, eqn-siblings-simultaneous (2 files) | ~3 495 words | verify-exam.html
- ☑ 2026-10-17 T21 | exam: eqn-siblings-solution-count, eqn-siblings-surd-equations (2 files) | ~3 877 words | verify-exam.html

### Number Patterns
- ☑ 2026-10-17 T22 | concepts: the `pat` block (js/concepts/pat.js after S4) | ~511 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T23 | hub rounds: questnp1-spot … questnp7-geometric (7 files) | ~1 767 words | verify page: verify-patterns.html

### Analytical Geometry
- ☑ 2026-10-17 T24 | concepts: the `analytical` block (js/concepts/analytical.js after S4) | ~455 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T25 | hub rounds: questag1-formulas … questag7-mixed (7 files) | ~1 830 words | verify page: verify-analytical.html

### Functions
- ☑ 2026-10-17 T26 | concepts: the `func` block (js/concepts/func.js after S4) | ~734 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T27 | hub rounds: questfn1-families … questfn6-transformations (6 files) | ~3 719 words | verify page: verify-func.html
- ☑ 2026-10-17 T28 | hub rounds: questfn7-together | ~667 words | verify page: verify-func.html
- ☑ 2026-10-17 T29 | exam: cards-func, func-graphs-together, func-hyperbola-and-exponential-2, func-hyperbola-and-exponential (4 files) | ~3 442 words | verify-exam.html
- ☑ 2026-10-17 T30 | exam: func-level4 | ~3 087 words | verify-exam.html
- ☑ 2026-10-17 T31 | exam: func-line-and-parabola, func-siblings-asymptotes-domain-range (2 files) | ~2 920 words | verify-exam.html
- ☑ 2026-10-17 T32 | exam: func-siblings-average-gradient | ~2 532 words | verify-exam.html
- ☑ 2026-10-17 T33 | exam: func-siblings-axis-of-symmetry | ~2 173 words | verify-exam.html
- ☑ 2026-10-17 T34 | exam: func-siblings-distances, func-siblings-find-equation (2 files) | ~3 962 words | verify-exam.html
- ☑ 2026-10-17 T35 | exam: func-siblings-inequalities | ~2 264 words | verify-exam.html
- ☑ 2026-10-17 T36 | exam: func-siblings-intercepts-turning-point | ~2 163 words | verify-exam.html
- ☑ 2026-10-17 T37 | exam: func-siblings-intersection | ~2 992 words | verify-exam.html
- ☑ 2026-10-17 T38 | exam: func-siblings-nature-of-roots | ~1 689 words | verify-exam.html
- ☑ 2026-10-17 T39 | exam: func-siblings-reflections | ~3 175 words | verify-exam.html
- ☑ 2026-10-17 T40 | exam: func-siblings-shift | ~1 985 words | verify-exam.html
- ☑ 2026-10-17 T41 | exam: func-siblings-sketch | ~3 900 words | verify-exam.html
- ☑ 2026-10-17 T42 | exam: func-siblings-topup | ~2 253 words | verify-exam.html

### 2D Trigonometry
- ☑ 2026-10-17 T43 | concepts: the `trig` block (js/concepts/trig.js after S4) | ~588 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T44 | hub rounds: questt1-choose … questt7-mixed (7 files) | ~3 381 words | verify page: verify-trig.html

### Trig Graphs
- ☑ 2026-10-17 T45 | concepts: the `tgraph` block (js/concepts/tgraph.js after S4) | ~576 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T46 | hub rounds: questtg1-parents … questtg7-mixed (7 files) | ~1 528 words | verify page: verify-tgraph.html
- ☑ 2026-10-17 T47 | exam: cards-tgraph, tgraph-level4 (2 files) | ~2 962 words | verify-exam.html
- ☑ 2026-10-17 T48 | exam: tgraph-siblings-intersections-inequalities | ~3 186 words | verify-exam.html
- ☑ 2026-10-17 T49 | exam: tgraph-siblings-period-amplitude-range | ~3 535 words | verify-exam.html
- ☑ 2026-10-17 T50 | exam: tgraph-siblings-read-parameters | ~3 131 words | verify-exam.html
- ☑ 2026-10-17 T51 | exam: tgraph-siblings-shift-reflect | ~2 603 words | verify-exam.html
- ☑ 2026-10-17 T52 | exam: tgraph-siblings-sketch | ~2 603 words | verify-exam.html

### General Trig
- ☑ 2026-10-17 T53 | concepts: the `gtrig` block (js/concepts/gtrig.js after S4) | ~1 555 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 S10 | before T54 (setup, one Opus worker; added 2026-10-17 21:25 after T54 went red): verify-gtrig.html reads English wording out of the mc step text ("becomes …", "stays X" / "changes to X", "Quadrant: / Sign: / Ratio:"), so ?lang=af fails 2862 checks (2857 "could read a claimed ratio off the mc steps" in gt4 co*, gt5 pos/neg/coFn/rotationPool, gt7 item1-7; 5 "gt6.threeBoxes confirm side fills all three boxes"); make those checks read the English side (L's en) or accept both languages, like S9 did for verify-exam; no js/ change | check: verify-gtrig ALL GOOD in EN and ?lang=af, then T54 re-runs inject + af_check + harness from its saved .af.json
- ☑ 2026-10-20 S11 | HER CALL, RULED: "Run it" (Megan 2026-10-20 22:48) (added 2026-10-17 23:47 after T90 found it; not part of the second push): the seven dice test pages verify-dice-eqn / -exp / -finance / -func / -pat / -trig and verify-dice.html parse English question wording ("recompute mismatch"), so under ?lang=af they fail 72 / 8 / 24 / 36 / 40 / 24 / 22 checks although the English is byte-identical and the app renders the Afrikaans; make them read the English side or accept both languages, as S9 / S10 / S7 did (one Opus worker, about 200k); verify-dice.html:294 parseFreqRows drops rows that say exactly "Total" (:340 / :354 no-spoiler checks too), so js/quests/_shared.js freqTable "Total" and questp5's "Total" stay English until this row lands | check: all seven pages ALL GOOD in EN and ?lang=af, then give the two "Total" strings their twin (Totaal)
- ☑ 2026-10-17 T54 | hub rounds: questgt1-intro … questgt9-identities (9 files) | ~3 976 words | verify page: verify-gtrig.html
- ☑ 2026-10-17 T55 | hub rounds: questgt10-super-special … questgt13-undefined (4 files) | ~1 256 words | verify page: verify-gtrig.html
- ☑ 2026-10-17 T56 | exam: cards-gtrig, gtrig-level4 (2 files) | ~3 324 words | verify-exam.html
- ☑ 2026-10-17 T57 | exam: gtrig-siblings-co-functions | ~2 067 words | verify-exam.html
- ☑ 2026-10-17 T58 | exam: gtrig-siblings-general-solution | ~2 144 words | verify-exam.html
- ☑ 2026-10-17 T59 | exam: gtrig-siblings-identities-undefined | ~2 867 words | verify-exam.html
- ☑ 2026-10-17 T60 | exam: gtrig-siblings-identities | ~2 265 words | verify-exam.html
- ☑ 2026-10-17 T61 | exam: gtrig-siblings-reduction | ~2 108 words | verify-exam.html
- ☑ 2026-10-17 T62 | exam: gtrig-siblings-special-angles | ~2 444 words | verify-exam.html
- ☑ 2026-10-17 T63 | exam: gtrig-siblings-special-sums | ~2 521 words | verify-exam.html
- ☑ 2026-10-17 T64 | exam: gtrig-siblings-super-special-sums, trig-general-solutions (2 files) | ~3 848 words | verify-exam.html
- ☑ 2026-10-17 T65 | exam: trig-mixed-problems, trig-reduction-and-ratios (2 files) | ~1 577 words | verify-exam.html

### Euclidean Geometry (exam-only)
- ☑ 2026-10-17 T66 | concepts: the `euclid` block: NONE EXISTS (exam-only chapter, no concept cards), nothing to translate
- ☑ 2026-10-17 T67 | exam: cards-euclid, euclid-bookwork-proofs, euclid-circle-theorems (3 files) | ~1 965 words | verify-exam.html
- ☑ 2026-10-17 T68 | exam: euclid-level4 | ~3 960 words | verify-exam.html
- ☑ 2026-10-17 T69 | exam: euclid-siblings-chords-and-angles | ~4 735 words | verify-exam.html
- ☑ 2026-10-17 T70 | exam: euclid-siblings-cyclic-quads | ~5 790 words | verify-exam.html
- ☑ 2026-10-17 T71 | exam: euclid-siblings-tangents | ~4 566 words | verify-exam.html
- ☑ 2026-10-17 T72 | exam: euclid-tangents-and-cyclic-quads | ~1 071 words | verify-exam.html

### Algebraic Expressions (exam-only)
- ☑ 2026-10-17 T73 | concepts: the `algx` block: NONE EXISTS (exam-only chapter, no concept cards), nothing to translate
- ☑ 2026-10-17 T74 | exam: algx-level4 | ~2 860 words | verify-exam.html
- ☑ 2026-10-17 T75 | exam: algx-siblings-expand | ~1 915 words | verify-exam.html
- ☑ 2026-10-17 T76 | exam: algx-siblings-factorise-advanced | ~2 126 words | verify-exam.html
- ☑ 2026-10-17 T77 | exam: algx-siblings-factorise-basics | ~2 237 words | verify-exam.html
- ☑ 2026-10-17 T78 | exam: algx-siblings-fractions-add-subtract | ~2 216 words | verify-exam.html
- ☑ 2026-10-17 T79 | exam: algx-siblings-fractions-multiply-divide | ~2 363 words | verify-exam.html

### Finance
- ☑ 2026-10-17 S7 | before the first Finance row (setup, one Opus worker): js/quests/_finance-check.js reads prompts through the en side so verify-finance passes in ?lang=af; hoist the random draws out of questf8's templates (lines ~416-426, flagged impure by af_extract) into consts | check: verify-finance 692/692 in EN and ?lang=af, verify-dice-finance unchanged
- ☑ 2026-10-17 T80 | concepts: the `finance` block (js/concepts/finance.js after S4) | ~1 474 words + the two jug captions in js/concepts/_finance-pictures.js (leftovers  hand L()) | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T81 | hub rounds: questf1-words … questf9-car-or-no-car (9 files) | ~3 367 words | verify page: verify-finance.html
- ☑ 2026-10-17 T82 | hub rounds: questf10-in-or-out … questf13-one-equation (4 files) | ~3 094 words | verify page: verify-finance.html

### Statistics
- ☑ 2026-10-17 T83 | concepts: the `stats` block (js/concepts/stats.js after S4) | ~904 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T84 | hub rounds: quest01-calculator … quest08-mixed (8 files) | ~2 231 words | verify page: verify.html

### Probability
- ☑ 2026-10-17 T85 | concepts: the `prob` block (js/concepts/prob.js after S4) | ~532 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T86 | hub rounds: questp1-basics … questp7-replacement (7 files) | ~2 008 words | verify page: verify-prob.html

### Measurement
- ☑ 2026-10-17 T87 | concepts: the `meas` block (js/concepts/meas.js after S4) | ~569 words | counted by af_extract 2026-10-17
- ☑ 2026-10-17 T88 | hub rounds: questm1-name-formula … questm6-height (6 files) | ~1 632 words | verify page: verify-meas.html

### Everything else
- (T89 the hub tiles moved to the FRONT of the Translation section on her 2026-10-17 18:33 ruling; see "Hub tiles first" above T01)
- ☑ 2026-10-17 T90 | hub helpers + dice lines: _gtrig, _shared, _trig, dice-eqn, dice-exp, dice-finance, dice-func, dice-gtrig, dice-patterns, dice-stats, dice-stub, dice-trig (12 files; content slots only) | ~1 299 words | all verify-dice-*.html
- ☑ 2026-10-17 T91 | exam engines + skills.js (extractor scan, content slots only, expected small): circle-engine, function-diagram, quadtri-diagram, trig-diagram, skills (5 files) | ~997 words | verify-exam.html
- ☑ 2026-10-17 T92 | libs with learner prose reached by import (af_check --all shows the debt; most of it sits in leftovers, so hand-scan): js/measlib.js (wrongs, VOL_WRONG, SA_WRONG, CYL_SA_LABEL), js/finlib.js (COMPOUNDING), js/patternlib.js (classifyName), js/quests/_patterns.js (ord suffixes), js/tgraphlib.js (FN_NAME) and the other js/*lib.js | words: count with af_extract first | every text comparison across files checked by hand; all verify-*.html
- ☑ 2026-10-18 T93 | LEFTOVERS from the Saturday push 2026-10-17 (learner-facing English the extractor cannot see; one Opus worker, hand L() or a new helper/slot in af_extract, EN byte-identical): js/exam/exp-level4.js lines ~296-368 (15 lines built with RX()); js/exam/exp-siblings-exponent-expressions.js + exp-siblings-rational-exponents-numeric.js (10 lines via F() / RX() / RXN()); js/exam/exp-siblings-surd-proofs.js lines 165-172 (big-number card pieces); js/quests/queseq9-solution-count.js (21 lines: answer-rule blocks 131-144, prompt 180, rules card 270-300, prompts 315/321); js/quests/questfn2-line-parabola.js (turning-point steps 101-104, axis-of-symmetry 144-146, ternary feedback 30/35/83/170), questfn3 72/129, questfn4 80/137, questfn1#22/#27 FAMILY names shared with data ids (needs a code split); js/exam/cards-func.js lines 113-115 + 8 card pairs from HYP_T1 / HYP_T2 / PARABOLA; js/quests/questt1-choose.js lines 30-56 (16 worked-step lines) + the Area pad cell in questt6 areaSetupStep; js/exam/tgraph-siblings-period-amplitude-range.js (prompt 83, Range lines 105/117/156/168/219/260/365, Period lines 127/166/283/388); js/exam/tgraph-siblings-intersections-inequalities.js sketch labels 60/275/429; js/exam/tgraph-siblings-sketch.js line 323; js/quests/questgt11-six-types.js lines 43-48 (six type names); gtrig rounds 1-9 (24 lines: gt1:32, gt2:52/56/95/132-136/183-185, gt3:25, gt5:71-74, gt6:27-31/157/164) once T54 lands; data words that stay English inside AF sentences and need a code check: questag1 'distance', questag2 'zero', questgt2 'positive'/'negative', questnp7 'quadratic' | words: count with af_extract --dry per file first | every chapter's verify page
- ☑ 2026-10-20 T94 | (items 1, 2, 3, 7 landed by the Sun 18 Oct 22:10 night run, checked + committed Tue 20 Oct 08:20; items 4 + 5 moved to T95; 6 waits for S11) LEFTOVERS OF THE LEFTOVERS (found by the second push 2026-10-17/18; one Opus worker, hand L(), EN byte-identical, a verify page may be edited only to accept both languages): (1) js/screens.js Level 4 tile sub-line 'mixed hard questions — for when the basics sit': verify-exam.html:934 tests /mixed hard questions/ in English only, make it accept both, then wrap with 'gemengde moeilike vrae: vir wanneer jy die basiese werk ken' (T93B's ready text); (2) js/quests/quest02-centre-spread.js reason labels mean / median / mode / range and quest03-quartiles.js 'quartiles' + name.median: af_check must-equal blocks them because the same word is a skill / concept / tap-target id in the same file, so move the learner labels into a small label map (or a checker allow entry) and keep the ids; (3) js/exam/tgraph-siblings-read-parameters.js (4 labels) and tgraph-siblings-shift-reflect.js (1 label) still print 'period = …' in English; (4) js/finlib.js COMPOUNDING: key: values share text with the labels and js/quests/_finance-check.js:90-94 freqIn / freqByLabel match labels against the English twin's prompt, so split keys from labels there and in the finance rounds that print them; (5) js/quests/questnp7-geometric.js:132 offers L('quadratic','quadratic') as an option (an English word in Afrikaans; the id must stay, show a label); (6) the two 'Total' strings (js/quests/_shared.js freqTable, questp5) wait for S11; (7) js/quests/questf8-which-total.js ~127, the jug reminder line REMIND: verify-finance.html:725 compares it with English inside the page, make that check accept both languages, then wrap it (T93C's Afrikaans is in its report) | check: verify-exam 678/678, verify, verify-tgraph, verify-finance, verify-patterns, all EN + ?lang=af
- ☑ 2026-10-20 T95 | T94's two unreached items (one Opus worker, hand L(), EN byte-identical): (4) js/finlib.js COMPOUNDING: key: values share text with the labels and js/quests/_finance-check.js:90-94 freqIn / freqByLabel match labels against the English twin's prompt, so split keys from labels there and in the finance rounds that print them; (5) js/quests/questnp7-geometric.js:132 offers L('quadratic','quadratic') as an option (an English word in Afrikaans; the id must stay, show a label) | check: verify-finance 692/692, verify-dice-finance EN unchanged, verify-patterns 41/41, all EN + ?lang=af

## After the queue
- ⏸ G2 | (RULED by Megan 13 Nov 2026: AF-GLOSSARY.md + briefs/af/G2-BUILD-LIST.md; the build round runs in a session, NOT the night routine) (Megan 2026-10-20: after 16 Nov, once exams calm down) Megan's wording sweep across the glossary; `tools/af_glossary_apply.mjs`; full `af_check` over the repo; her "show it" turns `SHOW_TOGGLE` on; ship with the sw bump (sw_check OK)
