# G2-W12 report: leftover word forms on the Afrikaans sides (Sat 14 Nov 2026)

Afrikaans sides only. No English side, no code token changed (proof: AF-ONLY PROOF: YES).
Edits made by a small script (scratchpad, not in the repo); every change mirrored in the matching `T*.af.json` row.

## Counts per row (js changes / table rows)
| Row | js | Tables | Before → after |
|---|---|---|---|
| gemaskerde → masker identiteit | 34 in 11 files (gtrig concept, config, 6 exam files, gt3, gt9, gt11) | 32 (T53-T63, T89) | `'n gemaskerde identiteit op die teller.` → `'n masker identiteit op die teller.` |
| reguit lyne → reguitlyne | 5 in 5 files | 5 (T30, T32, T50, T52, T68) | `ADB en AEC reguit lyne` → `ADB en AEC reguitlyne` |
| number-line dots | 6 in queseq7 | 6 (T11) | `Gevulde sirkels by albei` → `Toe kolletjies by albei` |
| seg.. → seg. | 6 in 3 euclid exam files | 6 (T67, T68, T71) | `die hoek in die t.o. ⊙ seg..` → `die hoek in die t.o. ⊙ seg.` |
| IQR → IKV | 46 in stats concept, config, quest03, quest08 | 46 (T83, T84, T89) | `interkwartielvariasiewydte = Q3 − Q1 = ...` → `IKV = Q3 − Q1 = ...` |
| sweep, other retired stems | 27 in 11 files | 37 rows (T01, T04, T06, T22, T49, T80, T81, T83, T89, T93A.af) | `Wortelvormwette & slaggate` → `Wortelvormwette & uitvangplekke` |

Number-line detail (queseq7 "circles" item): "Oop/Gevulde sirkels by albei" → "Oop/Toe kolletjies by albei"; "Die sirkel se werk" and "die sirkel hol geteken" → "kolletjie"; "≤ by 2 → gevul" → "≤ by 2 → toe"; round 1's capital "'n Oop kolletjie" mid-sentence → "'n oop kolletjie".

Sweep detail: slaggat(e) → uitvangplek(ke) 7 (config 5 blurbs/titles, pat concept title, exp concept title); toegevoegde wortelvorme → toegevoegde wortels 2; neerslagtige eksponent → depressiewe eksponent 10; lokvoëls → lokvalle 1; samestellingsperiode(s) → saamgestelde periode(s) 5; mond-en-snor-diagramme → mond-en-snordiagramme 1; "Twee duimreëls" → "Twee rules of thumb" 1. Clean stems (0 hits): verskilpiramide, egskeiding, vervangingsmetode, onbepaald, oorstaande segment, refleks-hoek, ontmoetingsdag, trurat, interkwartielomvang, uitkomsruimte, kruisterme, vasgekeer/toegesluit, trog, lokaas, deurgestreepte, gekoppelde vraag, kieslys, aanbetaling. "vriendelik" (friendly), "gelyksydige" (equilateral) and "refleksie" (reflection) are other words: left.

## IKV
- English prints IQR → IKV (formulas, working lines, hints, answer label, the r-label `L("IQR", "IKV")`, config blurb, box-plot and shift cards).
- English writes it in full → full word kept (quest02 option, the r-labels "interquartile range", the tap-the-box prompt, "HALF the interquartile range").
- English writes both → both: stats concept title "Interkwartielvariasiewydte (IKV)", quest03 first prompt "Bereken die interkwartielvariasiewydte (IKV).", quest08 measure name "interkwartielvariasiewydte (IKV)". No "(IKV)" had to be added beyond what English already had.
- Final count: IKV 46 times in js, the full word 16 times (4 of them inside "semi-interkwartielvariasiewydte").
- af_check length warns from the long word: 17 before (round 1 said 9), **1 left**: quest03 `semi-interkwartielvariasiewydte` (English "semi-quartile range", no IQR, so left).

## Left alone
- `T93A.en.json` / `T93B.en.json` "af" keys: NOT mirrored. The proof counts any `.en.json` change as English, so I put both files back to the foreman's snapshot. They still hold old forms (also stale `interkwartielomvang`, `reguit lyn`) from before round 1.
- `T60.af.json` gtrig-siblings-identities#7 already differed from the js before my work ("net die eerste nodig" vs "net een daarvan nodig"); I changed only gemaskerde there.
- js/funfun/, calculator.js: not opened.

## Checks
1. af_check: errors 0 / missing 3 / warns 76 (was 91). New warn: `config#166 length 1.82 "Wortelvormwette & uitvangplekke"`.
2. `g2r2-proof --af-only`: 59 files, af tokens 113, English 0, code 0, **AF-ONLY PROOF: YES**.
3. verify-lazy-load: 52/52.
4. All green, EN and `?lang=af`: verify-dice (stats) 146, gtrig, func, eq, exam 678, exam-skills 41, exp, finance, patterns, tgraph, dice-exp, dice-finance, dice-gtrig, wrap. No assertion pinned an old word.
5. Layout, 360 px, `?lang=af`, real play screen (`tools/_out/w12-layout.py`, DOM only): every skill of q2, q3, q8 rolled 4 times, hint open, answered; 149 element hits holding IKV or the full word plus the 11 on the stats concept cards: 0 with scrollWidth > clientWidth, 0 past the right edge, page scrollWidth 360 = viewport, 0 page errors. (q3 tapBox measured on the question side only: the driver cannot tap.)
6. Final grep, af sides (js + T*.af.json): gemaskerde 0, reguit lyn 0, oop/gevulde sirkel 0, seg.. 0, and 0 for every swept stem.

## For Megan
- "die klassieke eksponentslaggate" became "eksponent uitvangplekke" (two words like your "teken uitvangplek"). OK?
- "sin²x + cos²x = 1 het twee gemaskerde tweelinge" became "het twee tweelinge, die masker identiteite:". OK?
- Finance concept heading "Twee duimreëls" became "Twee rules of thumb". OK, or a different wording?
- "semi-interkwartielvariasiewydte" (semi-quartile range) is still the long word. Keep, or a short form?
