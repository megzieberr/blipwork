# G2 round 2, W11: Measurement and Finance wording (item 2.8) + one finance line in both languages

## What changed (per row)
| Row | js sides | table rows | before → after (one example) |
|---|---|---|---|
| SA → BO (af only) | 7 af sides: questm1-name-formula 1, questm3-open 3, questm5-mixed 3 | T88.af 7, T93B (af keys) 6 | `0 geslote ente → SA = 2πrh` → `0 geslote ente → BO = 2πrh` |
| Finance items (af only) | 0: the code lists (f8, f10, f13 ITEMS, f6, f8/f10/f13 stories) already had sitkamerstel / yskas / skootrekenaar / motorfiets from round 1 | T81.af 4 (questf8-which-total#1 to #4 were still English) | `"questf8-which-total#1": "lounge suite"` → `"sitkamerstel"` |
| 10%-pad (af only) | 1: questf11 `roadU` (feeds 3 call sites); f9 already read `%-pad` | T82.af 1, T93C (af key) 1 | `${r}%${NB}pad` (10% pad) → `${r}%-pad` (10%-pad) |
| Reducing-balance (af only) | 6: concepts/finance.js 1, questf2-types 4, questf6-deposits 1 | T80.af 1, T81.af 4 | `lyk <b>verminderde-saldo</b>-waardevermindering soos…` → `lyk waardevermindering op die <b>verminderde-saldo-metode</b> soos…` |
| Deposit line (BOTH) | 2: concepts/finance.js EN + AF | T80.en 1, T80.af 1 | `Her last deposit, R2 000, ...` → `The last deposit, ...`; `Haar laaste deposito, ...` → `Die laaste deposito, ...` |

Other depreciation lines: the short method labels `Verminderde saldo:` (concept card, f2 options) and the f6 option `Verminderde saldo` became `Verminderde-saldo-metode(:)`; the f2 hint `→ verminderde saldo.` became `→ die verminderde-saldo-metode.` The round-1 lines reading `Waardevermindering op die verminderde-saldo-metode` (concept card, f1) were already right.

## Drawing code
No SA is drawn anywhere: js/measlib.js and js/engine/solid-graph.js hold no "SA" text (only code names CYL_SA, SA_WRONG). SA only appears in answer labels and solution lines, so no language switch was needed and no picture changed.

## Left alone
- No TSA / LSA anywhere. "SA style" / "SA-styl" (South Africa, decimal comma) left as is.
- Code names CYL_SA, CYL_SA_LABEL, SA_WRONG, FIG_SA, cylSA, roadU untouched.
- TV and bed stay "TV" / "bed" (already Afrikaans). No other English item names found on af sides.
- `questf8-which-total#7` in T81.af.json reads "empty" (English). Not a finance item, outside my row: not touched.

## Checks
1. af_check --all: before 0 errors / 3 missing / 90 warns (not 91: someone fixed one earlier). After: 0 / 3 / 91. The one new warn: `placeholders questf11-meeting-day#4`. The English twin `${r}%${NB}road` has two placeholders; the hyphen in `${r}%-pad` replaces the `${NB}`, so af has one. Errors stay 0 because I added this one key to briefs/af/allow.json with a note (it sits inside a nowrap span, so it cannot break).
2. g2r2-proof (full): 15 files; af-side tokens 14; English sides changed 4; code tokens 1; problems 1.
   - English sides: concepts/finance.js (the deposit line, meant); T80.en.json (its row, meant); T93B.en.json and T93C.en.json are listed only because they are `.en.json` files: I changed only their `"af":` values.
   - Code token: questf11 line 92, `${NB}` dropped from the af template (see above). Token count 6800 → 6796 is that one placeholder.
   - Problem 1: `briefs/af/allow.json KEYS CHANGED` = the allow entry above. Revert it and the check shows 1 error instead.
3. verify-lazy-load: 52/52.
4. verify-meas 69/69, verify-finance 692/692, verify-dice-finance 89/89, verify-exam 678/678; all English and ?lang=af. No assertion edited.
5. Final grep, af sides (js second args, T*.af.json, T93 "af" keys): no `SA =`, no lounge suite / fridge / laptop / motorbike, no `10% road` / `10%-road` / `% pad`, no `verminderde-saldo-waardevermindering`, no `Verminderde saldo`. All remaining hits are English sides.

## For Megan
- 10%-pad: the af_check tool flags the hyphen as a missing placeholder; I listed it in allow.json. OK, or would you rather the English side be touched too?
- Short labels: "Reducing-balance:" is now "Verminderde-saldo-metode:" (beside "Lineêr (reguitlyn):"). Happy with that, or the full "Waardevermindering op die verminderde-saldo-metode"?
