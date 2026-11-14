# G2 round 2, W10: Euclid reasons in Afrikaans (item 2.7)

Afrikaans sides only. 7 js files + 7 table files (T63, T67 to T72), 31 af-side tokens, every js change mirrored 1:1 in its table row.
Reasons in Blipwork are plain text (no reason chips, no answer keys), so no marking code needed changing.

## Per row

| Row | Changed (js / table) | Before | After |
|---|---|---|---|
| angle at centre | 14 / 14 | `<i>(Midpt∠ = 2 × Omtreks∠)</i>` | `<i>(Midpts ∠ = 2 x Omtreks ∠)</i>` |
| tangents, same point | 5 / 5 | `PA = PB <i>(raaklyne vanaf dieselfde punt)</i>` | `PA = PB <i>(rkl vanuit dies. pt.)</i>` (also inside the hint's quoted "PA = PB (...)") |
| converse cyclic quad | 3 / 3 | `<i>(teenoorst. ∠e van vierhoek OATB is supp)</i>` | `<i>(omgek. t.o. ∠e van kvh)</i>` (OMBN line, its OF line, OATB line) |
| converse co-interior | 1 / 1 | `∴ CD ∥ AB <i>(ko-binne ∠e suppl.)</i>` | `∴ CD ∥ AB <i>(omgek. ko-binne ∠e)</i>` |
| radii | 0 | already "radii" everywhere; "radiusse" appears nowhere | n/a |
| SAS | 0 | already "SHS" on every af side | n/a |
| hypotenuse | 1 / 1 | `Regte hoek, hipotenusa (skuinssy), sy ⟹ RHS` | `Regte hoek, skuinssy, sy ⟹ RHS` |
| reflex angle | 6 / 6 | `refleks ∠AOC = 2 · ∠ABC`; gtrig `θ 'n <b>refleks</b>-hoek` | `inspringende ∠AOC = 2 · ∠ABC`; `θ 'n <b>inspringende</b> hoek` (also "nie-inspringende hoek" x2, "Inspringend beteken net...", "die woord inspringend") |
| alternate segment | 0 | round 1 already left no "oorstaande", "oorst.", "afwisselende segment" | n/a |

Her forms now appear (js / tables): Midpts ∠ = 2 x Omtreks ∠ 14/14 · rkl vanuit dies. pt. 5/5 · omgek. t.o. ∠e van kvh 3/3 · omgek. ko-binne ∠e 1/1 · SHS 9/9 · inspringende 18/18 · t.o. ⊙ seg. 22/22 · skuinssy and radii: many, all chapters.

## Left alone, and why
- Prose about the theorems ("die middelpuntshoek is dubbel die omtrekshoek", "Twee raaklyne vanaf dieselfde punt buite die sirkel is altyd ewe lank", "teenoorstaande hoeke van 'n koordevierhoek is supplementêr"): full sentences, not reasons.
- `teenoorst. ∠e van kvh` (the forward theorem), `buite ∠ van vierhoek = teenoorst. binne ∠`, `omgekeerde raaklyn koord stelling`, `Omgekeerde Pythagoras`, `verw. ∠e`: not in the table.
- exp-siblings-exponent-expressions (T06) "om een refleks te keer": a reflex habit, not an angle. It is the only "refleks" left on an af side.

## Checks
- af_check --all: errors 0 / missing 3 / warns 90 (baseline before my work was also 90; no new warn).
- g2r2-proof --af-only: 14 files, 31 af tokens, English 0, code 0, problems 0, **AF-ONLY PROOF: YES**.
- verify-lazy-load 52/52. verify-exam 678/678 EN + AF. verify-exam-skills 41/41 EN + AF. verify-gtrig all green EN + AF (AF 1043677/1043677, 0 console errors). verify-dice-gtrig 141/141 EN + AF. verify-exam-modules 7373/7373. No Euclid-specific verify or dice page exists. No assertion needed changing.
- Final grep, af sides: hipotenusa 0, radiusse 0, oorstaande segment 0, Midpt∠ 0, SAS 0, refleks 1 (the habit above).

## For Megan
- Converse cyclic quad: "teenoorst. ∠e van vierhoek OATB is supp" became plain "omgek. t.o. ∠e van kvh" (the quad's name dropped). Fine?
- "seg.." (double full stop) shows where "t.o. ⊙ seg." ends a sentence (6 places in js, from round 1). Leave, or drop one dot?
