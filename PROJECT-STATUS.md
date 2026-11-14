# Project status — updated 2026-11-14
Blipwork is live on sw mhq-v108; the whole G2 build list (rounds 1 + 2) is COMMITTED LOCALLY as `27cf236` with the bump to mhq-v109, NOT pushed; the switch is still hidden. Left: her "show it" (SHOW_TOGGLE on + ship). Read next: ▶ G2 ship

## Where we are
- **14 Nov 14:27 to 14:40: G2 COMMITTED LOCALLY, `27cf236` "AF: G2 wording round, rounds 1 + 2 (sw mhq-v109)" (her "Yes, finish G2").** 313 files: js content, briefs/af, AF-GLOSSARY.md, QUEUE.md, the status files, sw.js v108 → v109. NOT pushed (main is 2 ahead of origin with the 13 Nov night log). Left OUT on purpose and still uncommitted: `js/calculator.js` (another session's zoomed-cursor fix, 10:52), the graphify set-up files (.gitignore, CLAUDE.md, .claude/), AFRIKAANS-PLAN.md, FINANCE-ROUNDS-2-PLAN.md. ⚠ `python -X utf8 tools/sw_check.py` does NOT print OK yet: it names js/calculator.js as changed since the bump. Before any push: that fix is committed (or put back) by its own session, then ONE more bump (v110) and sw_check OK. `graphify update .` run after the commit.
- **14 Nov 10:43 to 12:45: G2 ROUND 2 DONE, UNCOMMITTED (her "run it" 10:49; 8 Opus workers, one at a time, each proved against a snapshot; about 1,47M worker tokens, week 78% to 81%).** Her a to h answers first (glossary rows 14 Nov: TAT-ASS for SOHCAHTOA, T / A / S for O / A / H everywhere, IKV for IQR; (c) (f) (g) OK as built, (d) plain lines stay plain, (h) "The last deposit"). W5 Blueprint (7 EN + 4 AF lines). W6 squish (22 EN sides, proved squash→squish only; 47 AF spots trek uit / squish; 7 "squash = join into one" left). W7 TAT-ASS table on gt1 (new AF-only `tatAssTable()` in js/quests/_gtrig.js) + T / A / S on 29 AF sides. W8 algebra phrases (bekkie 72, vervolgens 45, wortel oor albei kante 28, agtertoe 10, opgemaakte wortel 7, gedefinieerd 6, saammerk punte 3, doodgetrekte = 3). W9 graph / trig phrases (VH 47, opdeling 38, kurwe 17, sleutelpunte 13, styg op / land 11, hoekjag 6). W10 Euclid reasons (31 AF sides, her exact short forms). W11 BO, 10%-pad, verminderde-saldo-metode, the deposit line EN + AF (one entry added to briefs/af/allow.json for the 10%-pad placeholder, with a note). W12 leftovers (masker identiteit 34, reguitlyne 5, kolletjies 6, seg.. 6, IKV 46, other retired stems 27). FINISH CHECKS (foreman, 12:33 to 12:44): af_check --all 0 errors / 3 missing / 76 warns; verify-lazy-load 52/52; all 34 verify pages EN + `?lang=af` green except verify-feedback-papers' 4 known stale fails (same in both languages); foreman's own 360 px look at gt1 TAT-ASS, gt3, q3 IKV. Reports `briefs/af/G2-W5..W12-REPORT.md`; worker rules `briefs/af/G2-ROUND2-RULES.md`; proof tool `tools/_out/g2r2-proof.mjs` + `g2r2-snap.sh`; full run `tools/_out/g2r2-harness-full.txt`. 317 files dirty; no commit, no sw bump; test server stopped. ⚠ ANOTHER SESSION changed js/calculator.js at 10:52 (the zoomed-cursor fix): it is in this tree and is NOT part of G2, so the G2 commit must leave it out or her word must cover it. FOUND, not changed (both languages, on live): the gt1 hint's fraction drawer swallows "is" ("sine is O/H" shows "is O" over "H").
- **13 Nov 12:02 to 13:05: G2 ROUND 1 DONE, UNCOMMITTED (her "Run round 1"; 4 Opus workers, one at a time, each checked).** W1 auto-replace: 1531 + 14 hand-fixes + 7 onbepaald forms (kar/bak traps all fine). W2 TASsie table on AF sides (9 files). W3 'hy lieg' sentences (21 in 8 files). W4 teacher "her/she" dropped on learner text, EN + AF (143 lines, 57 files). af_check 0 errors / 3 missing / 91 warns; English proof = only W4's edits + W2's lang switch in _gtrig.js; verify pages green EN + AF. Reports: `briefs/af/G2-W1..W4-REPORT.md`; proofs `tools/_out/w1-en-proof.mjs`, `w4-en-proof.mjs`. 259 files dirty; no commit, no sw bump, test server may still run on 5191.
- **13 Nov 10:28 to 11:45: G2 RULED (her word on every flagged Afrikaans word).** 86 glossary rows tagged "✅ Megan G2 13 Nov 2026" in AF-GLOSSARY.md; the build list is `briefs/af/G2-BUILD-LIST.md`; the skim page `_docs/BLIPWORK-G2-SKIM.html`. af_glossary_apply DRY run: 1531 replacements in 191 files; NOTHING applied, nothing committed. Her 49 audit calls are still open (she chose G2 first today).
- **13 Nov 09:52: sw mhq-v108 `75ed290` LIVE: the calculator's screen text 2.4x bigger** (her ask in a PenWorks session: "my kids are struggling to see on the screen"; her "yes, size is perfect, you can ship" 09:51; her phone look 09:57 "it looks good"). CSS only: every LCD size multiplies by `--lcd-k` on `.calc-lcd` in css/styles.css; js/calculator.js untouched; verify-calc-casio 1055/1055 (its text-height limits now scale with `--lcd-k`), verify-calculator 77/77, verify-calc-sum-edit 30/30. The push carried the seven nightly AF log commits. Spec: `..\_docs\LCD-BIG-SPEC.md`. OPEN, on her yes only: in PenWorks' zoomed copy the cursor slips under the ◀ marker on a long line (calculator.js mixes zoomed and unzoomed sizes); the fix is made HERE first, then the byte copy. Not tried: iPhones on iOS 15 or older (the answer line may show too big).
- Still: `SHOW_TOGGLE` false, default "en", a phone shows Afrikaans only after it visited `?lang=af` once (her
  phone did, at the 18:36 tile sign-off) and `?lang=en` flips it back; learners see English.
- 12 hub chapters + 2 exam-only; 📝 Exam Focus 7 chapters / 360 cards; 🔔 push live; roster 19 (live read 2026-10-18, nobody hidden).
- ⚠️ **EVERY SHIP: `python tools/sw_check.py` must print OK before the push** (it counts only a COMMITTED bump).
  Her own Chrome on localhost:5191 holds code 7 days (CLAUDE.md gotcha 10); the headless tools start clean.
  The harness needs `PYTHONUTF8=1` and `python -m http.server 5191` in the repo root.

## Decisions (last 15; the full list is in PROJECT-HISTORY.md)
- 2026-10-17 (hers, 19:33): "yes please": fix af_inject (nested backtick templates inside `${...}`).
- 2026-10-17 (hers, 19:46): "yes, add it tonight": S9, verify-exam's hub checks read chapter names by id.
- 2026-10-17 (foreman, default keep): `??term??` is an af_check ERROR, so translators write the plainest safe word and LIST the term.
- 2026-10-17 (hers, 22:14): the Afrikaans on her phone is that device's remembered `?lang=af`; learners see English; the switch stays hidden.
- 2026-10-17 (hers, 22:20): anything needed from her goes in a `Waiting on you:` block at the END of every message.
- 2026-10-17 (hers, 22:39): Euclid rows read Circle Quest's js/i18n.js first, then the AF SAGs (SAG-REDES-DIGEST.md), then the glossary.
- 2026-10-17/18 (foreman, default keep): Circle Quest's reason bank wins over the SAG where they differ (GLOSSARY CALLs for G2).
- 2026-10-18 (hers, 01:20): "Ship sw v101 … The Afrikaans switch stays hidden." Shipped `f7d832b`.
- 2026-10-18 (hers, 01:36): audit is read only; fixes only where they need no input from her (background things she doesn't see).
- 2026-10-18 (hers, 11:36): the audit fix round, one Opus worker per chapter from FIX-ROUND-BRIEF.md, then one ship (sw v102 `9e4fda6`).
- 2026-10-18 (hers, 12:49): redeploy send-push with the CORS fix, Verify JWT stays off (v3 deployed 12:52).
- 2026-10-18 (audit, live read): f8–f13 are OPEN on live (all 99 quests open); the Term toggle is ON since 2026-10-06.
- 2026-11-05 (hers, 14:40 / 15:16): SHIFT FACT back ON (4 Oct ruling reversed for FACT only); the emulator overrules the manual.
- 2026-11-13 (hers, 10:28 to 11:45): G2 RULED in one sitting: 6 batches + the 261-word skim; written into AF-GLOSSARY.md; build list briefs/af/G2-BUILD-LIST.md.
- 2026-11-14 (hers, 10:49): Afrikaans uses TAT-ASS, never SOHCAHTOA; T / A / S everywhere, no O / A / H on an Afrikaans side; IKV for IQR; plain "werk nie" lines stay plain; "stappe" (not skuiwe); "The last deposit".

## ⏳ Pending on Megan
- ⛔ **FIRST, next Blipwork session, before ANY building** (her ruling 2026-10-18 12:57; her word 2026-10-22 07:41: she looks at these AFTER this exam week, so not before Tue 27 Oct) 💻 ~10 min per batch: rule on the
  49 audit items that need your word, `Desktop/Claude Code Projects/_docs/BLIPWORK-AUDIT-2026-10-18/HER-CALLS.md`
  (teaching and marking choices, your device words, "unsure" maths). How the session does it: open with this list, show
  it in batches of about 10 grouped by chapter, you say the id + your word (or "leave it"), one Opus worker applies each
  batch (both languages, harness green, one ship at the end). Building continues only after you have looked, or said
  "later". Tick this line when the list is empty.
- 💻 your call, after exams: re-run `supabase/cron.sql` on live (the 60 s timeout for the two push jobs).
- 📱 next homework you set in the daytime: the NOW push should land on the kids' phones at once (send-push v3, deployed
  18 Oct 12:52); if it does not, tell a session.
- 📱 2 taps [today]: close and reopen Blipwork twice on your phone so it picks up v103 (the Afrikaans leftovers + S11).
- ☑ S11 done 20 Oct, shipped in v103 (the dice test pages read Afrikaans through the English twin).
- 📱 [after exams, your 19:17 ruling]: play Blipwork start to finish with `?lang=af` (your phone already remembers it) and
  tell a session every word you dislike; close and reopen the app twice first so the phone picks up v101.
- 📱 1 tap [whenever]: your phone remembers Afrikaans from tonight's test; open
  megzieberr.github.io/blipwork/?lang=en once to flip it back (or keep it on for the play-through).
- ☑ 13 Nov: G2 wording ruled (replaces the AF-LOG reading item).
- ☑ 14 Nov 10:49: the round 1 word questions a to h answered and built.
- 💻 5 min [whenever, before the G2 ship; silence keeps what is built]: 18 small round 2 word choices, `briefs/af/G2-ROUND2-QUESTIONS.md` (say the number + your word).
- ☑ 14 Nov 14:27: G2 committed locally (`27cf236`, sw v109), not pushed.
- 💻 1 word [your call]: "show it" = turn the Afrikaans switch on and ship. Before the push, js/calculator.js (the other session's fix) must be committed or set aside, then one more bump.
- 📱 [whenever]: any Afrikaans word you dislike as you play → tell a session the word and your word; it
  becomes a glossary row and `tools/af_glossary_apply.mjs --write` back-fills every chapter.
- 📱 3 min [whenever]: 📝 Exam Focus → one card: your Blip's outline in his body colour; the exponential card
  reads y = a·b^(x − p) + q.
- 🌐 1 line [your call]: hide megzieberr from the class name-picker (one SQL line, reversible).
- 💻 1 line [whenever]: remove the stale worktree `.claude/worktrees/recursing-payne-2f126b` (137 MB).

## Next up
- ⛔ **FIRST: her 49 calls** (top line of Pending on Megan): the session opens with them before anything below is built.
- **▶ G2 ship (on her "show it" only):** G2 is committed locally (`27cf236`, sw v109). Steps: settle `js/calculator.js` with its own session (commit its fix, or leave it out), commit the graphify set-up files if they ride along, set `SHOW_TOGGLE` true, bump to v110, `python -X utf8 tools/sw_check.py` must print OK, full harness EN + `?lang=af`, push, confirm live. Her 18 small word choices (`briefs/af/G2-ROUND2-QUESTIONS.md`) can land before or after; each is a one-line af edit + its table row. Small open fix on her yes: the gt1 hint fraction ("is O" over "H"), EN + AF.
- **🇿🇦 Afrikaans queue (AFRIKAANS-PLAN.md + QUEUE.md + tools/AF-TOOLS.md + tools/af-push/):** TRANSLATION DONE.
  Open: T94 (seven small leftovers: the Level 4 sub-line behind verify-exam.html:934, quest02/quest03 reason labels tied to
  ids, two tgraph 'period = …' labels, finlib COMPOUNDING keys vs labels, np7's L('quadratic','quadratic') option, the two
  'Total' strings after S11, the f8 jug reminder line behind verify-finance.html:725); the routine from Sun 18 Oct 22:10
  takes T94 (one row, then it finds nothing open: S11 and G2 are gated). S11 = her call. Then G2: her wording sweep from the log's "for your list" and "GLOSSARY CALL" lines (extraneous,
  cross terms, Hence, midline, taking off / landing, the 90° split, landmark, decoy, WATCH OUT, trough,
  follow-through tick, wortel trek vs neem die wortel, tan branches takke vs vlerkies, the 137 "not yet hers"
  CAPS terms), `af_glossary_apply --write`, full `af_check --all`, `SHOW_TOGGLE` on, ship.
- **English maths slips found by the translators (both languages carry them, one Opus fix worker ≈ 150k):**
  `grep "MATHS SLIP" AF-LOG.md` (about a dozen after tonight: bookwork-proofs#24 two centres, circle-theorems#2 and
  chords#34 'halves', algx expand#49 'two squared brackets', factorise-basics#68, fractions#60 and #69, and the earlier six):
  delta-in-p#23 (2√3 apart), nature-chain#11 (−288), func nature-of-roots#22
  (a steep negative gradient cuts), reflections#87 (x = 1, y = 2), exp-level4#21 (0/0), questag7-mixed#43
  (centre vs midpoint both middelpunt); plus the per-row "report only" lines (loose wording, "her" with no
  name on learner cards, an internal card id shown in rational-exponents-k#22).
- **Her play-through with `?lang=af`** (after exams, her 19:17 ruling) can start chapter by chapter: sw v101 is
  live. Nightly routine commits ride with whatever ship comes next.
- **Parked cosmetic lists, her one-line call:** `briefs/finance-2/brief-3b-f10-review.md`, `brief-4b-f8-review.md`,
  `brief-5b-f12-review.md` and the f3 / f5 / f7 / f8 nits listed in STATUS-ARCHIVE.md 2026-10-11.
- **📝 Exam Focus round two PLANNED 2026-10-07** (EXAM-BUILD-DAY.md "ROUND TWO"): prep jobs first, then Paper 1
  chapters before Paper 2, one chapter per session. **Stats Quest calculator copy**, her word, fresh session.
- **Optional, default leave:** calculator leftovers, shell trim, fix-day follow-ups, es1 card 5's raw caret,
  the floating calculator button over option rows / the f12 timeline, "False —" in yes/no feedback;
  schema.sql cannot rebuild the DB from scratch (a mirror-back build or the next audit); Analytical and
  Probability dice chapters UNBLOCKED; Measurement / Trig Graphs dice blockers; carried nits (CRON_SECRET,
  dice-gtrig.js header, verify-dice-exp double banner, verify-feedback-papers 4 stale fails, gt2 lone "Cash").
- DECEMBER: the Gr12 layer planning session (not started; no plan file yet).

## How this file works (since 2026-08-30)
Head only. The full session-by-session history — every old entry, every old
Decisions list — lives VERBATIM in **STATUS-ARCHIVE.md** (append-only, newest at
the top). Keep THIS file short: when an entry here stops being current, move it to
the archive. Durable laws also live in CLAUDE.md and the auto-memory.
Diary (dated history and the full Decisions list) moved verbatim to PROJECT-HISTORY.md (git-ignored) on 2026-11-07.
