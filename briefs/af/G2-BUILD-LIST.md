# G2 build list: Megan's wording rulings, Fri 13 Nov 2026 (10:28 to 11:45)

Her rulings are in AF-GLOSSARY.md (every row tagged "✅ Megan G2 13 Nov 2026"). This file lists what the
build round must do. Nothing below is applied yet. Afrikaans work = Opus, never Sonnet. One unit per worker.

## 1. The auto-replace (af_glossary_apply)
- Dry run 13 Nov 11:58: **1531 replacements in 191 files**, 38 terms. Run it dry first, read the per-term list,
  then `--write`, then `af_check --all`.
- CHECK BEFORE --write (meaning traps in the dry run):
  - `kar → karretjie` (154): a REAL car stays "motor"; only the timeline car is a karretjie.
  - `bak → bakkie` (84): only the inequality bowl; any other "bak" stays.
  - `trurat → reverse gear` (27), `kieslys → menu` (16): read a few in context.
  - `toegevoegde wortelvorm → toegevoegde wortel` (50): a TRIG conjugate is "die toegevoegde" instead.
  - `onbepaald → ongedefinieerd` (314): forms like "onbepaalde" are not caught; a worker sweeps them.
  - If a term misbehaves, empty its Retired cell and hand its rows to a worker instead.

## 2. Worker rewrites (no auto-replace possible)
1. **TASsie, not OATS** (her 28 Sep ruling, repeated today): the Afrikaans special-angles table shows rows
   T / A / S, heading "my TASsie vol trig", columns 30° 45° 60° (T: 1, 1, √3 · A: √3, 1, 1 · S: 2, √2, 2),
   exactly like her sheet. Never "Oats Are Healthy" on an Afrikaans side (5 files print it now).
2. **Extraneous answers:** no term. Rewrite the surd-equation sentences plainly, e.g. "Kwadrering kan 'n antwoord
   gee wat nie werk nie: hy lieg! Toets dus altyd albei antwoorde." Never "vals(e) wortel" / "ekstra antwoord".
3. **"Her" on learner cards, both languages:** drop it. "Her conversion hook: ..." becomes "The trick: ..." /
   "Die trick: ..." ("trick" stays English in Afrikaans). Same for "her four moves", "her wheel", "her name for it".
4. **Blueprint** replaces "difference pyramid" in the ENGLISH app too (7 places).
5. **squish** replaces "squash" in the ENGLISH app; Afrikaans says "squish" and "trek uit" (or "strek uit").
6. **Phrases with grammar:** "die bekkie swaai om" (flip the inequality sign), "sit 'n wortel oor albei kante"
   (square-root both sides), "opgemaakte wortel" (invent a root), "saammerk punte" (follow-through tick),
   "hoekjag", "middelste lyn" for midline (never "middellyn"), "opdeling" (the 90° split),
   "styg op / land", "agtertoe" (finance backward), "lukraak" (at random), "vervolgens" only where the English
   says Hence, "kurwe" for tan branches (vlerkies = hyperbola ONLY), "laagste punt", "sleutelpunte",
   "gedefinieerd", "doodgetrekte =", "VH" for the ABBREVIATION ref ∠.
7. **Euclid reasons:** "Midpts ∠ = 2 x Omtreks ∠", "rkl vanuit dies. pt.", "omgek. t.o. ∠e van kvh",
   "omgek. ko-binne ∠e", "radii", "SHS", hypotenuse = "skuinssy" everywhere (RHS too, never
   "hipotenusa (skuinssy)"), "inspringende hoek" (also the "refleks ∠" forms), alternate segment =
   "t.o. ⊙ seg." (auto-replace covers "oorstaande segment"; check "die oorstaande" chips).
8. **Measurement / finance:** "BO" for SA in formulas, Afrikaans item names (sitkamerstel, yskas, skootrekenaar,
   motorfiets), "10%-pad", "waardevermindering op die verminderde-saldo-metode".
9. **Stays English in Afrikaans:** All Strippers Take Cash, TIP Chips, divorce, rule of thumb, rise ÷ run,
   stepping stone, reverse gear, menu, Blueprint, squish, trick.

## 3. The 261 skim words (BLIPWORK-G2-SKIM.html in _docs)
Approved as they stand, except the ones she changed, which are now glossary rows.

## 4. Finish
Full `af_check --all`, the verify harness EN + `?lang=af`, sw bump + `python -X utf8 tools/sw_check.py` OK.
Then her "show it" turns `SHOW_TOGGLE` on and ships. Not before.
