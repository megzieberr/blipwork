# G2 round 2, W5 report: "Blueprint" replaces "difference pyramid" (item 2.4)

Ruling followed: AF-GLOSSARY row "difference pyramid" (Megan G2, 13 Nov): both languages say Blueprint.

## What changed
- 7 English sides + 4 Afrikaans sides in 3 js files; mirrored in 5 tables.
  - js/config.js: 2 EN (chapter blurb, np3 blurb). AF already said "die Blueprint" / "Die Blueprint".
  - js/concepts/pat.js: 2 EN (patClassify, patQuadratic), 1 AF ("Bou die piramide" was left over from round 1).
  - js/quests/questnp3-quadratic.js: 3 EN, 3 AF (hints + solution reason still said "pyramid" / "piramide").
  - Tables: T89.en, T22.en, T22.af, T23.en, T23.af (same 7 EN + 4 AF rows).
- Done with one exact-match script (each string asserted to occur exactly once). No assertions changed.

## Before / after
1. "Build the <b>difference pyramid</b>: write the terms..." -> "Build the <b>Blueprint</b>: write the terms..."
2. "Bou die piramide en werk dan van onder na bo" -> "Bou die Blueprint en werk dan van onder na bo"
3. "bottom row of the pyramid" / "onderste ry van die piramide" -> "bottom row of the Blueprint" / "onderste ry van die Blueprint"

## Left alone, and why
- Measurement solid pyramids (meas.js, measlib.js, solid-graph.js, questm1/m2/m5/m6, config m6 blurb, T88): real solids, stay pyramid / piramide.
- Code: the `pyramid()` helper, `pyramidChecks`, and comments in pattern-graph.js, _patterns.js, questions.js, questnp1/np3/np6, dice-patterns.js. Not learner text.
- verify-patterns.html heading and verify-dice-pat.html log line: test-page wording, nothing pinned, nothing went red.
- AF rows/labels already match the ruling: "eerste verskille", "tweede verskille", 2a / 3a + b / a + b + c. The engine draws no row labels.

## Checks
- af_check --all: 0 errors, 3 missing, 91 warns (same as baseline, no new warn).
- g2r2-proof (full, no --af-only): problems 0. All 7 listed EN changes are Blueprint changes. It also lists js/calculator.js (token count 35317 -> 35338): NOT mine, another worker's file.
- verify-lazy-load: 52/52.
- verify-patterns 41/41, verify-dice-pat 96/96, verify-exam 678/678; all green in EN and ?lang=af.
- Final grep: no learner-visible "difference pyramid" / "the pyramid" / "die piramide" / "verskilpiramide" left in the pattern files or tables.

## For Megan
- "Blueprint" sits after "die" as a name with no article change ("die Blueprint"); fine as is unless you want it in quotes or bold everywhere.
