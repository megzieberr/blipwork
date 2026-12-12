# Project status — updated 2026-12-12
Gr12 two-class setup LIVE 12 Dec (sw v112, send-push v4, play-tester login working); next is Janko's page, then the Gr12 rounds. Read next: ▶ Gr12 live steps

## Where we are
- **12 Dec: GRADE 12 SETUP SHIPPED (sw v112, her yes 13:08).** Plan = `GR12-LAYER-PLAN.md` (100 rounds, Term 1 = 42),
  spec = `GR12-SETUP-SPEC.md` (both untracked, local). The database change is LIVE on Supabase (classes, per-class open
  rounds and homework, play-tester flag); all 19 learners sit in Gr11 and see no change. `send-push` v4 (per class)
  deployed 13:11, byte-identical to the repo file, Verify JWT off. The client (login, hub, admin) went out with v112.
  No Gr12 round exists yet, so a Gr12 learner would see empty chapter shells; nobody is in Gr12 before January.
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
- 2026-12-08 (hers, 11:14): "later" on the 49 HER-CALLS items; they no longer block building.
- 2026-12-08 (hers, 11:31): "push it": v111 live.
- 2026-12-08 (hers, 11:38): night task blipwork-afrikaans-night switched off; Blipwork rests till early January 2027.
- 2026-12-12 (hers, 09:51): Gr12 layer = two classes like Circle Quest; Gr12 tabs: Paper 1, Paper 2, Grade 11 (rounds only), Circle Geo, Exam Papers.
- 2026-12-12 (hers, 09:51): Gr12 rounds are English only; she has no Afrikaans Gr12s in 2027.
- 2026-12-12 (hers, 09:55): Janko acts as her on this laptop for the Gr12 work while she is away from 21 Dec.
- 2026-12-12 (hers, 10:50): Janko ships; no round opens to learners while she is away; he gets a play-test login for his phone.
- 2026-12-12 (hers, 10:52): build order = setup, then Sequences, Inverses, Trig, Logs (teaching order); Term 1 = 42 rounds.
- 2026-12-12 (hers, 10:54 to 11:05): whole Gr12 year mapped, 100 rounds, every list kept as proposed; the Exam Papers upload waits for 2027.
- 2026-12-12 (hers, 11:05): Proportionality stays in Circle Quest; no Blipwork rounds for it.
- 2026-12-12 (hers, 11:41): Gr11 name list gets "Grade 12 learner? Tap here"; Blip gallery per class; learners move to Gr12 in January.
- 2026-12-12 (hers, 11:41): the EN/AF button is OFF for Grade 12 (English everywhere for them); Gr11 keeps it.
- 2026-12-12 (hers, 11:41 to 11:51): "build it", "run the migration, carry on": setup units C1 to C6 built, migration live.
- 2026-12-12 (hers, 12:34 / 13:05): "worker 7" (push per class, file only); the 3 live steps go to a fresh session.
- 2026-12-12 (hers, 13:08 / 13:26): yes to all three live steps; "ready" for the play-tester's row. All three done.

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
- **▶ Gr12 live steps (ALL THREE DONE 12 Dec 13:11 to 13:28 on her yes of 13:08; NEXT = Janko's page, then the rounds, see "Then:" below):**
  DONE 3: the play-tester's row went in 13:26:52 on her "ready"; he picked his password on his phone at 13:28. Proof:
  1 tester row, hidden, tester, gr12, password set, last active 13:28; students 20; Gr11 name list still 19, Gr12 list 0.
  Undo if ever needed: spec section 7, C9. No private seed file was written (`supabase/seed-tester-private.sql` is
  NOT gitignored in this public repo); the line lives in the untracked spec, R9.
  DONE 1: `send-push` v4 live, Verify JWT off, deployed source byte-identical to the repo file (32 342 bytes, same
  sha256), a POST with no password answers 401 forbidden, preflight 200. DONE 2: sweep green (verify-classes 85/85,
  verify-store 4070, inbox 220 / 86 / 131, funfun 160, exam 678, exam-skills 41, lazy-load 56/56, push 140/140, login
  98 requests, no new file), CACHE `mhq-v112` in `6f62781`, `sw_check.py` OK, pushed, Pages built 13:15; live Gr11 name
  list = 19 names (database: 19) plus "Grade 12 learner? Tap here"; live `?class=gr12` list is empty with "Grade 11
  learner? Tap here". Small things seen on the Gr12 list: the empty-class line reads "No names match" and the tab title
  still says "Grade 11". The original three steps, for the record:
  1. **Deploy `send-push` (Supabase only):** the committed `supabase/functions/send-push/index.ts`, Verify JWT OFF.
     Then fetch the deployed source and diff it against the file with a real diff tool; then one POST with no password
     must answer the auth error, not a boot error. Undo: redeploy `git show a17dcc8~1:supabase/functions/send-push/index.ts`.
     Not type-checked (no deno on the laptop); `node verify-push.mjs` is 140/140.
  2. **Ship (C8, GitHub):** verify sweep first (spec R2 proof 1 list, `verify-classes.html` 85/85, `node verify-push.mjs`,
     `node verify-lazy-load.mjs` 56/56), bump `CACHE` to `mhq-v112`, commit by explicit path (this status file rides
     along; never `git add -A`), `python tools/sw_check.py` OK, push. After: the live site serves v112 and the Gr11
     name list shows the same names plus the one small line. `verify-feedback-papers` has 4 OLD stale fails.
  3. **The play-tester's row (C9, Supabase, one SQL line):** the line is in spec R9, his login name in spec section 2
     answer 5 (NOT in this public file). Insert it only when he has his phone in hand and picks his password at once
     at `?u=1&class=gr12`: a row with an empty password can be claimed by whoever types the name first. Proof query: spec section 6, C9.
  Then: Janko's page (how he works with a session), then the rounds in teaching order (Sequences and Series first), ONE
  round per worker, checklist = spec R11, every round seeded closed, Janko play-tests each.
  Her calls, whenever: the four chapter colours (gold, blue, fuchsia, violet, borrowed: none was free); the "Enter
  chapter" button on an "Opening soon" card (old behaviour); the gap under the Trigonometry card in the Gr12 admin grid.
  Known: "Resolve" on a struggle clears it for both classes; `mhq_admin_data` has no class filter (the admin reads
  homework from `mhq_admin_class_data` only). Local fixtures: Gr12 `naledi_test` / `demo1234`, tester `tester_test`.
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

## How this file works (since 2026-08-30)
Head only. The full session-by-session history — every old entry, every old
Decisions list — lives VERBATIM in **STATUS-ARCHIVE.md** (append-only, newest at
the top). Keep THIS file short: when an entry here stops being current, move it to
the archive. Durable laws also live in CLAUDE.md and the auto-memory.
Diary (dated history and the full Decisions list) moved verbatim to PROJECT-HISTORY.md (git-ignored) on 2026-11-07.
