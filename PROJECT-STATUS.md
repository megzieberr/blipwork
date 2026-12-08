# Project status — updated 2026-12-08
v111 LIVE since 8 Dec (G2 + calculator fix + EN/AF button on); paused till early January 2027, when the new Gr11s get loaded. Read next: ▶ January

## Where we are
- **8 Dec: sw v111 LIVE (`a67fff9`, her "push it" 11:33):** G2 Afrikaans wording, the calculator cursor fix for zoomed
  screens, and the EN/AF header button ON (a 13px chip; default stays English). PenWorks' byte copy of calculator.js NOT done.
- **NEXT: early January 2027, her word (8 Dec 11:38).** She looks at Blipwork again then, and the 2027 Grade 11s get loaded.
  Nothing is due before that. The night task `blipwork-afrikaans-night` is SWITCHED OFF (8 Dec, her "switch it off"):
  its job ended (107 rows done, G2 live). Give it a new prompt before switching it on again.
- **verify-store: 6 fails from December on, a calendar thing in the TEST, not the app.** Same code passes with the clock
  on 14 Nov and fails on 4 and 8 Dec: the Blip sickness steps (skipDays loop, line ~2348) never reach stage 2. Not fixed.
- 12 hub chapters + 2 exam-only; 📝 Exam Focus 7 chapters / 360 cards; 🔔 push live; roster 19 (live read 2026-12-08).
- ⚠️ **EVERY SHIP: `python tools/sw_check.py` must print OK before the push** (it counts only a COMMITTED bump).
  Her own Chrome on localhost:5191 holds code 7 days (CLAUDE.md gotcha 10); the headless tools start clean.
  The harness needs `PYTHONUTF8=1` and `python -m http.server 5191` in the repo root.

## Decisions (last 15; the full list is in PROJECT-HISTORY.md)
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
- 2026-12-08 (hers, 11:14): "Finish it": keep the zoomed-cursor fix in calculator.js (then the PenWorks byte copy).
- 2026-12-08 (hers, 11:14): "show it": SHOW_TOGGLE on for everyone; default stays English.
- 2026-12-08 (hers, 11:14): "later" on the 49 HER-CALLS items; they no longer block building.
- 2026-12-08 (hers, 11:31): "push it": v111 live.
- 2026-12-08 (hers, 11:38): night task blipwork-afrikaans-night switched off; Blipwork rests till early January 2027.

## ⏳ Pending on Megan
- 💻 [January]: load the 2027 Grade 11s (with a session).
- 💻 ~10 min a batch [later, her word 8 Dec]: the 49 audit calls, `_docs/BLIPWORK-AUDIT-2026-10-18/HER-CALLS.md`.
- 💻 your call, after exams: re-run `supabase/cron.sql` on live (the 60 s timeout for the two push jobs).
- 📱 next homework you set in the daytime: the NOW push should land on the kids' phones at once (send-push v3, deployed
  18 Oct 12:52); if it does not, tell a session.
- 📱 [whenever]: any Afrikaans word you dislike as you play → tell a session the word and your word; it
  becomes a glossary row and `tools/af_glossary_apply.mjs --write` back-fills every chapter.
- 📱 3 min [whenever]: 📝 Exam Focus → one card: your Blip's outline in his body colour; the exponential card
  reads y = a·b^(x − p) + q.
- 🌐 1 line [your call]: hide megzieberr from the class name-picker (one SQL line, reversible).
- 💻 1 line [whenever]: remove the stale worktree `.claude/worktrees/recursing-payne-2f126b` (137 MB).

## Next up
- **▶ January (her word 8 Dec 11:38):** load the 2027 Gr11 learners (how: ask her; the roster is 19 today). Small jobs that
  wait for then: the PenWorks byte copy of js/calculator.js (`a789d32`); verify-store's December calendar fail (test only:
  the Blip sickness skipDays loop near line 2348 never reaches stage 2 from Dec on; passes with the clock on 14 Nov);
  the gt1 hint fraction ("is O" over "H"), EN + AF; the night task needs a new prompt before it runs again.
- HER-CALLS (49 items): batches of ~10 by chapter, her id + word or "leave it", one Opus worker per batch, one ship.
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
