# G2 round 2, W6: "squish" (build-list item 2.5)

Ruling used: AF-GLOSSARY row "stretch, squash" (Megan G2, 13 Nov): squash = squish in both languages; stretch = "trek uit" in Afrikaans, stays "stretch" in English.

## What changed
- **English:** 22 squash -> squish changes in 13 js files (Functions + Trig graphs only), mirrored in 11 English table rows (T27, T40, T41, T45, T46, T48, T49, T51, T52, T89, T93B).
- **Afrikaans:** 47 "rek / gerek / druk ... saam / saamgedruk / saamdruk / platgedruk" spots rewritten across 15 js files, mirrored in T26, T27, T39, T40, T41, T45, T46, T48, T49, T50, T51, T52, T89 and T93B. (One row, the "120° skuif" step, has no row in T49.af.json; it was mirrored in T93B only.)
- Code tokens changed: 0. No tests needed changing.

## Before / after
1. config.js tg2 blurb: "Reflekteer die grafiek, rek dit, druk dit saam en skuif dit." -> "Reflekteer die grafiek, trek dit uit, squish dit en skuif dit." (EN: "Reflect, stretch, squish and slide the graph.")
2. tgraph-siblings-sketch trap: "PASOP: die 2 druk die grafiek saam, dit rek dit nie." -> "PASOP: die 2 squish die grafiek, dit trek dit nie uit nie."
3. questfn6 step: "Met k &gt; 1 skuif elke punt verder weg van die x-as: 'n vertikale rek" -> "...: dit trek die grafiek vertikaal uit"; "sou dit eerder na die as toe saamdruk" -> "sou dit eerder na die as toe squish".

## Forms used (veto any)
squish, gesquish, gesquishte (before a noun: "die gesquishte grafiek"), om dit te squish, squish dit nie | trek ... uit, trek dit nie uit nie, om dit ... uit te trek, uitgetrek, label "Trek vertikaal uit:"

## Left alone (different meaning: "combine into one", not a graph pressed flatter)
- algx-siblings-expand.js:345 (terms "squashed into one term"), eqn-siblings-inequalities.js:165 ("squash it into one fraction"), exp-siblings-exponential-equations.js:80 (product rule "squashes them into one"), exp-siblings-rational-exponents-numeric.js:84 ("two instructions squashed into one symbol"), func-siblings-nature-of-roots.js:128 ("two cutting points squash into one"), plus their af sides, and func-graphs-together.js:188 / func-level4.js:326 ("Druk die twee voorwaardes saam").
- euclid-siblings-chords-and-angles.js:1025 and euclid-siblings-cyclic-quads.js:633: "a bigger angle at the centre squashes the base angles down" (ambiguous, see question).
- Code comments (tgraph-siblings-intersections-inequalities.js:247, questtg2-params.js:4), archetype id "sketch-a-squashed-cosine...", object key `squash` in questtg7-mixed.js, and id "eqn.sib.rek.*".

## Checks
- af_check --all: errors 0, missing 3, warns 91 (same as before, no new warn).
- g2r2-proof (full, not af-only): 39 files, English sides changed 33 (22 js + 11 English tables), every one is squash -> squish only; code tokens 0; problems 0.
- verify-lazy-load: 52/52.
- verify-func 75/75, verify-tgraph 92/92, verify-exam 678/678, verify-dice-func 89/89, all green in English and ?lang=af.
- Final grep: no "squash" left in learner text except the left-alone lines above; no stretch-meaning "rek / gerek / druk saam / saamgedruk" left on af sides.

## For Megan
- Euclid (2 lines): "a bigger angle at the centre squashes the base angles down": make it "squishes", or keep squash?
- concepts/func.js list label "Vertikale rek:" became "Trek vertikaal uit:" (the other labels are nouns): OK?
- config.js fn6 blurb "Skuiwe, refleksies en rek" became "Skuif, reflekteer en trek uit" (all three as verbs): OK?
- func-siblings-sketch: "Sketse word dikwels so platgedruk" became "so gesquish" (a sketch drawn too flat): OK, or keep "platgedruk"?
- questfn6 hint: English says "stretch ... or shrink"; af now says "trek ... uit ... of squish dit". OK?
