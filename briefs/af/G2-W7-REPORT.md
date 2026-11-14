# G2 round 2, W7: TAT-ASS and T / A / S on the Afrikaans side (Sat 14 Nov 2026)

Her rulings (AF-GLOSSARY rows "SOHCAHTOA" and "O / A / H (side letters)"): Afrikaans uses TAT-ASS, never
SOHCAHTOA / SOH / CAH / TOA, and the side letters are T / A / S (sin = T/S, cos = A/S, tan = T/A).
English is untouched.

## What changed
- **7 js files, 29 Afrikaans sides** (proof count), plus one small AF-only drawing helper.
  - `js/quests/questgt1-intro.js` (gt1 intro): the three SOH/CAH/TOA cards are now TAT-ASS cards
    (sin · teenoorstaande (T) · skuinssy (S), sin θ = T/S, and so on); above the first card the Afrikaans page
    draws her TAT-ASS layout: heading TAT-ASS, columns SIN / COS / TAN, top row T A T, a line, bottom row
    S S A, in the cards' blue / purple / green. The answer options are T/S, A/S, T/A, S/A; hint, answer label
    and the true/false item say TAT-ASS.
  - `js/quests/_gtrig.js`: new `tatAssTable()` (the drawing above). Only called when `getLang() === "af"`.
  - `js/quests/questgt3-special.js`: hint + solution step say TAT-ASS ("TAT-ASS: sin = T/S", "TAT-ASS kies die
    twee letters"). The T / A / S letters were already round 1's.
  - `js/concepts/gtrig.js` (concept card "waar die verhoudings vandaan kom"): TAT-ASS, and T/S, A/S, T/A.
  - `js/exam/gtrig-siblings-special-angles.js`: 2 sides, SOHCAHTOA → TAT-ASS.
  - `js/exam/gtrig-siblings-super-special-sums.js` (the flamingo sums): 20 sides, O/H, A/H, O/A → T/S, A/S, T/A,
    and SOHCAHTOA → TAT-ASS (3 places).
  - `js/quests/questt6-area.js` (sine-rule area): "sinÂ = T/S in die klein reghoekige driehoek".
- **Tables mirrored:** T44 (1 row), T53 (1), T54 (16), T62 (2), T64 (20).

## Three before / after
1. gt1 hint: "SOH · CAH · TOA: sin is O/H, cos is A/H, tan is O/A." → "TAT-ASS: sin is T/S, cos is A/S, tan is T/A."
2. Flamingo: "cos 57° = t/1 = A/H. Die sy langs 57° ..." → "cos 57° = t/1 = A/S. Die sy langs 57° ..."
3. gt3 step: "SOH: sin = T/S" → "TAT-ASS: sin = T/S"

## Left alone, and why
- Probability `P(H)` (heads) and `P(O)` (older) in questp6-trees.js / concepts/prob.js: not side letters.
- `js/exam/euclid-bookwork-proofs.js`: "Regte hoek, hipotenusa (skuinssy), sy ⟹ RHS" explains the RHS
  congruency letters, not a trig ratio. Listed below for Megan.
- Code comments that mention O-A-H / SOHCAHTOA, code names (`SOHCAHTOA_FRAMES`, `sohcahtoa`, `oahTable`), and
  every English side. The special-angles table (my TASsie vol trig) is round 1's and untouched.
- No triangle in the trig chapters draws O / A / H labels (grep of every `label:` in the trig files), so no
  drawing needed a letter switch.

## Checks
- `af_check --all`: before 0 errors / 3 missing / 91 warns; after **0 / 3 / 91**, no new warn.
- `g2r2-proof.mjs` (without --af-only): 12 files changed, af-side tokens 29, **English sides changed: 0**,
  code tokens changed: 2, problems 0. The two code-token files:
  - `_gtrig.js`: the new `tatAssTable()` function (AF-only drawing).
  - `questgt1-intro.js`: the import of `tatAssTable` + `getLang`, and frame 1 written as
    `${getLang() === "af" ? tatAssTable() : ""}${L(...)}`, so English gets "" in front: same string.
- English drawing before / after (`tools/_out/w7-en-compare.mjs`, same seeded rng against the foreman's
  snapshot): gt1 2800/2800, gt3 2800/2800, t6-area 2400/2400 English questions byte-identical (reveal frames
  included), `oahTable` identical at every stage: "EN OUTPUT IDENTICAL".
- `verify-lazy-load`: 52/52.
- verify-gtrig EN 1044096/1044096, AF 1043845/1043845 (0 console errors); verify-dice-gtrig 141/141 both;
  verify-exam 678/678 both; verify-exam-skills 41/41 both; verify-trig 36/36 (4320 generations clean) both; verify-dice-trig 83/83 both.
  All green, no assertion changed.
- Layout (headless, 360 px, `?lang=af`, DOM text, no screenshots; `tools/_out/w7-layout.*`): heading "TAT-ASS",
  rows "SIN COS TAN" / "T A T" / "S S A", line under the top row 2px; table right edge 205 px inside a card
  ending at 344 px; page scrollWidth 360 = viewport; 0 elements outside the screen; 0 page errors. Concept card
  reads "TAT-ASS werk net ..." and "sin θ = T/S = y/r · cos θ = A/S = x/r · tan θ = T/A = y/x". English run:
  the three SOH/CAH/TOA cards as before, no TAT-ASS table.

## Final grep (Afrikaans sides only, every js file except js/funfun)
Pattern: SOHCAHTOA, SOH, CAH, TOA, O/H, A/H, O/A, H/A, "O ÷ H", "O oor H", "(O)", "(H)", O-A-H, hipotenusa.
```
trig files (per-line scan of the af side):        0 hits
all js, every L(...)/afL(...) twin and every af: string: 19 hits =
  18 x P(H) / P(O) probability (heads, older)   -> not side letters
   1 x euclid-bookwork-proofs.js "hipotenusa (skuinssy)" (RHS congruency) -> for Megan
briefs/af T44/T53/T54/T62/T64 .af.json: 0 hits
```

## For Megan
- Euclid RHS line says "Regte hoek, hipotenusa (skuinssy), sy ⟹ RHS". Keep "hipotenusa" there to explain the
  H in RHS, or "skuinssy" only?
- gt1: on the Afrikaans page the three cards all start "TAT-ASS:" (the brief's "TAT-ASS: sin = T/S" pattern),
  under your TAT-ASS table. Fine, or would you rather they start SIN / COS / TAN?
