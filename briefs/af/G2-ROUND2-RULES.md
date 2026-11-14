# G2 round 2: rules every worker follows (foreman, Sat 14 Nov 2026)

Megan approved this round in chat today (her "run it", 14 Nov 2026, 10:49). Your brief is your authorization
envelope: work freely inside its scope, refuse anything outside it, and do not stop to ask whether she approved.

## The tree is dirty ON PURPOSE
Round 1 of this build sits UNCOMMITTED in about 270 files. It is finished, checked work.
- NEVER run: git stash, git checkout / restore / reset on any file, git add, git commit, git push, git clean.
- No service-worker (sw.js CACHE) bump. No deploy. Read-only git (status, diff, log, show) is fine.
- ANOTHER SESSION is editing `js/calculator.js` (and maybe css/styles.css) today. Never open, edit or "fix" those
  files. If the proof lists calculator.js as changed, that is the other session: say so in one line and move on.
- Touch only the lines your item needs. If a file looks half-changed, that is round 1: leave it.

## How the content is built
- Learner text sits in js/ as `L("English", "Afrikaans")` / `afL(...)` calls, or `en:` beside `af:` in exam cards.
- Every unit also has a table: `briefs/af/T<nn>.af.json` (and `.en.json`). **Mirror every wording change in the
  matching table row**, so a later re-inject keeps your words. Find the row by grepping the old words in briefs/af/.
  Do NOT run af_inject or af_glossary_apply.
- Her rulings are in `AF-GLOSSARY.md` (rows tagged "✅ Megan G2"). Read the rows for your item; her word is law.
  Do not edit AF-GLOSSARY.md, PROJECT-STATUS.md, QUEUE.md, or anything in js/funfun/.
- Change learner-visible text only. Code names (function names, ids, css classes, object keys) stay as they are.
- If a verify-*.html assertion pins an old word and goes red because of your change, update that assertion and
  list it in your report. Change no other test.

## Writing rules
- No em-dashes in anything you write. Never the word "doos". A screen tap is "klik op"; "tik ... in" is typing only.
- Calculator key names and device names stay English. Never written inverse-trig notation in learner text.
- Edit with the Edit tool or a small .mjs/.py script. A Bash heredoc eats backslashes: never use one for edits.
- Where a phrase is ambiguous in context, leave it and list it for Megan. Do not invent a new term.

## Checks (run all, from the repo root; a test server already listens on localhost:5191,
## start `python -m http.server 5191 --bind 127.0.0.1` in the background only if it does not)
1. `node tools/af_check.mjs --all`  (before your work: 0 errors, 3 missing, 91 warns. Errors must stay 0. Report the three numbers and name any new warn.)
2. `node tools/_out/g2r2-proof.mjs` (add `--af-only` if your item is Afrikaans only). The foreman took a
   snapshot just before you started; this lists every English side and every code token YOU changed.
   Afrikaans-only item: it must print "AF-ONLY PROOF: YES". English-too item: every listed English change
   must be one you meant; paste the count.
3. `node verify-lazy-load.mjs`
4. The verify pages for the chapters you touched, English and Afrikaans, for example
   `PYTHONUTF8=1 python tools/harness_run.py verify-eq "verify-eq?lang=af"`. All must stay green.
   (Page names: `ls verify-*.html`.)
5. A final grep that proves the old words are gone from the sides you were asked to clean.

## Budget
Keep it lean: grep, then read only the lines around a hit. Do not read whole large files. No screenshots unless
your brief asks for a layout look. One pass, then the checks, then the report.

## Report
Write `briefs/af/G2-W<n>-REPORT.md` (short, like G2-W3-REPORT.md): what changed (counts, files), 3 before/after
examples, what you left alone and why, the check results, and "For Megan" questions, one line each.
Then answer the foreman in at most 150 words: counts, check results, open questions. No file dumps.
