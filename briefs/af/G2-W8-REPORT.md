# G2 round 2, W8 report: Megan's own phrases, algebra side (item 2.6, first half)

Afrikaans sides only. Every change mirrored in its briefs/af table row (T*.af.json, T93A included).
About 40 js files touched (eqn, exp, finance, func, trig-graph, Euclid and exam cards, quests).

## Counts per phrase (af strings changed)

| Phrase | Count | Before → after (one example) |
|---|---|---|
| die bekkie swaai om | 72 | "deel deur 'n negatief draai die teken om" → "deel deur 'n negatief: die bekkie swaai om" |
| sit 'n wortel oor albei kante | 28 | "Neem die wortel van albei kante en hou die ±" → "Sit 'n wortel oor albei kante en hou die ±" |
| opgemaakte wortel | 7 | "'n gekwadreerde vergelyking kan 'n antwoord gee wat nie werk nie. Hy LIEG!" → "... kan 'n opgemaakte wortel gee. Hy LIEG!" |
| saammerk punte | 3 | "met 'n ca-regmerkie gemerk is" → "albei antwoorde saammerk punte is" |
| doodgetrekte = | 3 | "met 'n doodgetrekte gelykaanteken" → "met 'n doodgetrekte =" |
| vervolgens (Hence) | 45 | "Bepaal gevolglik die waarde van c." → "Bepaal vervolgens die waarde van c." |
| lukraak | 0 | both "at random" lines already said "lukraak"; no "ewekansig"/"willekeurig" left anywhere |
| agtertoe (finance timeline) | 10 | "word <b>terug</b> geskuif na" → "word <b>agtertoe</b> geskuif na" |
| gedefinieerd | 6 | "En dit moet steeds bepaald wees" → "En dit moet steeds gedefinieerd wees" |

"Hence" in exams had been "gevolglik"; every one opposite an English "hence" is now "vervolgens" (0 "gevolglik" left in js or tables). No "dus" was touched.

## Left alone, and why
- Plus/minus sign flips stay "teken": expanding brackets, p in DP(p ; q), conjugates, reduction formulae, "dividing by −1 flips the sign" in queseq1 (that is −x = 3, an equation).
- "Hence x + 2 inside" (func-hyperbola-and-exponential-2) is prose meaning "so", not the exam word: left.
- "defined by f(x) = ..." stays "gedefinieer deur" (a verb, not "has a value"). "amplitude is gedefinieer as" likewise.
- "false root" / "extraneous" stay on round 1's "hy lieg" wording (her separate ruling); only "invent" became "opgemaakte wortel".
- Fourth root of both sides (eqn-siblings-solution-count) stays "vierdemagswortel": not a square root.
- Plain "take the square root" of a number (distance, Pythagoras, P(H)) stays "vierkantswortel".
- exp-level4 "Hence explain why ..." has no table row (English is built with +); changed in js only.

## Checks
- af_check --all: 0 errors, 3 missing, 91 warns (same as before; no new warn).
- g2r2-proof --af-only: 170 af tokens changed, 0 English, 0 code. AF-ONLY PROOF: YES.
- verify-lazy-load: 52/52.
- Verify pages, EN and ?lang=af: all green: eq 25/25, exp 8/8, finance 692/692, func 75/75, gtrig all passed, tgraph 92/92, exam 678/678, exam-skills 41/41, dice-finance 89/89, dice-eqn 151/151 (prob not run: no prob text touched).
- No verify assertion pinned an old word; no test changed.
- Final grep (af sides): no "draai die teken om" / "teken omdraai" for an inequality, no "ca-regmerkie" / "ca-punte", no "deurgestreepte", no "gevolglik".

## For Megan
- Card title is now "Ongelykhede: bekkie omswaai & die bakkie". Happy with bekkie next to bakkie?
- "x < 3, teken onveranderd" became "bekkie onveranderd". Keep, or "die bekkie bly net so"?
- English "a struck ≠" now reads "'n doodgetrekte = (≠)". Fine?
