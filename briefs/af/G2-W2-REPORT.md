# G2 worker 2: item 2.1 "TASsie, not OATS" (13 Nov 2026)

## Files changed (Afrikaans sides only; English untouched)
- js/quests/_gtrig.js: the drawn table. In Afrikaans: heading "my TASsie vol trig", rows T / A / S, her numbers (T: 1, 1, √3 · A: √3, 1, 1 · S: 2, √2, 2). Same language switch as the rest of the file (afL + getLang).
- js/quests/questgt3-special.js: hint, answer line and solution steps say "my TASsie vol trig" and T / S (e.g. "In die 30°-kolom: T = 1 en S = 2").
- js/concepts/gtrig.js: "I'm lost" card: title, sentence, table rows T / A / S, example tan 30° = T/A.
- js/config.js: round blurb "Die twee driehoeke, my TASsie vol trig, en die masker identiteite."
- js/exam/gtrig-siblings-special-angles.js: 26 af sides: Oats/O-A-H became my TASsie vol trig; O/H, A/H, O/A became T/S, A/S, T/A.
- briefs/af/T53, T54, T62, T89 .af.json: same text, so a re-inject keeps it.

## Checks
1. af_check --all: errors 0, missing 3, warns 91 (was 99: 8 "Oats" English-leak warnings gone, none new).
2. w1-en-proof: problems 0. English drawing also compared directly (oahTable stages 0 to 5 and the table, before vs after): identical.
3. verify-gtrig, verify-exam, verify-dice-gtrig, EN and ?lang=af: all ALL GOOD (were green before too).
4. 360 px Afrikaans render: all six build stages and the concept card read T / A / S with her numbers, nothing spills.

## For Megan (one line each)
- SOHCAHTOA stays on Afrikaans pages, so one step now reads "SOH: sin = T/S". Keep that, or another wording?
- Other Afrikaans trig pages still use O / A / H letters (gt1 intro, flamingo sums, sine-rule area). Switch them to T / A / S too?
- Side note for the foreman: T54.af.json still has English "positive/negative" for questgt2-cartesian. A re-inject of T54 would undo worker 1's fix there.
