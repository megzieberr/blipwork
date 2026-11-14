# STATUS ARCHIVE — the full session-by-session history of Blipwork

## 2026-11-14: moved out of the PROJECT-STATUS head, verbatim (G2 round 2 wrap, Fable)
- **▶ 5 Nov 15:18: sw mhq-v107 `ceacd2d` LIVE: SHIFT °'" = FACT (her 4 Oct "not school use" switch turned back on at her PenWorks ask 14:40; built here because calculator.js is the master): a shown whole-number answer 2 to 10 digits becomes its prime factors (1092 → 2²×3×7×13, 1234567 → 127×(9721)), SHIFT °'" again goes back; what it cannot factor is a Math ERROR (measured on her emulator 15:04 by Fable, with S⇔D leaving the list); commits c6a63cc + ceacd2d; brief `briefs/CALC-FACT-BRIEF.md`; spec 1055/1055; verify-calculator 77/77; sw_check.py needs `python -X utf8` on the cp1252 console; 0 unpushed. Open if she asks: x⁻¹ and ! after a tall thing, the RESULT line's roots as drawn signs.**
- **🕸️ Fri 2026-10-30 10:40: graphify INSTALLED for this repo only (her "set it up now for blipwork only").** A code map
  (which function calls which, which file imports which) built by a local parser, no AI tokens: `graphify-out/graph.json`
  = 5 515 nodes, 14 223 edges, 625 code files incl. supabase/*.sql, built in ~30 s from commit `bdd4d1e`. HOW TO USE
  (before touching a feature): `graphify affected "js/config.js"` = every file/function that depends on it, with line
  numbers; `graphify path "A" "B"`; `graphify explain "X"`; `graphify query "<narrow question>"` (broad questions
  return 1 000+ nodes, keep it narrow); `graphify god-nodes`. After code changes: `graphify update .` (local, free).
  WHERE: the tool lives in its own venv `C:\Users\megzi\.graphify-venv` + shim `C:\Users\megzi\bin\graphify.cmd` on her
  user PATH (bare `graphify` works in shells started AFTER the next app restart; until then call the full exe path, see
  CLAUDE.local.md). Installed files: `.claude/skills/graphify/` (the /graphify skill, project-scoped), `.claude/CLAUDE.md`
  (trigger line), a `## graphify` section at the end of CLAUDE.md, the PreToolUse nudge hook in `.claude/settings.local.json`
  (LOCAL ONLY, capped at 5 nudges a session; `.claude/settings.json` from the installer was removed so no personal path is
  committed). `.gitignore` now excludes graphify-out/, .claude/settings.local.json, CLAUDE.local.md (public repo = Pages
  serves everything). 10:29 her "Yes, name them": ONE Sonnet worker named all 217 communities from
  `graphify-out/_communities_for_naming.md` (digest script in the session scratchpad; names in `.graphify_labels.json`,
  applied with `graphify cluster-only .`, which reuses that file; graph.json carries 0 placeholders, GRAPH_REPORT.md and
  graph.html show the names). The bundled Desktop `claude.exe` (2.1.309) is NOT signed in, so graphify's own claude-cli backend is
  unusable until she runs /login there; a Sonnet worker is the route. NOT done: the 20 migration-*.sql files yield no symbols (INSERT/ALTER only, expected), the hook has not yet been
  seen firing inside a real session (simulated call: 450 ms, exit 0). The new/changed files (CLAUDE.md, .gitignore,
  .claude/CLAUDE.md, .claude/skills/graphify/) are UNCOMMITTED and ride with the next ship; no sw bump needed (no js/css).
- Decision moved out of the last-15 list: 2026-10-17 (hers, 19:17): after exams she plays Blipwork start to finish and gives feedback; the work stays invisible to learners meanwhile.

## 2026-10-18 01:20–01:22 — sw v101 ship: the whole Afrikaans translation goes live, hidden (Fable, same session as the second push)
- Her 01:20 "Ship sw v101: bump, sw_check, push. The Afrikaans switch stays hidden." Pre-flight: 38 commits ahead (174 files, +78 663 / −3 835), no supabase/migration file, the diff grepped for service keys / JWTs / personal emails (clean), untracked = the two local plan files. Bump `const CACHE = "mhq-v101"`, commit `f7d832b` (Fable trailer), sw_check OK, push (`78451b8..f7d832b`), 0 unpushed. Live proof: Pages built within 20 s; live sw.js reads mhq-v101; live js/lang.js SHOW_TOGGLE = false; index 200; live euclid-siblings-cyclic-quads.js and skills.js sha1 = local, live questf12-build-timeline.js sha1 = the committed blob b565c53fac56. No harness run after the bump: the final sweep at 00:11 had every page green and the only change since is the version string.
- Still hers: the phone play-through with ?lang=af (after exams), S11 (her call), the AF-LOG read, G2.

## 2026-10-17 22:24 – 2026-10-18 00:20 — THE SECOND PUSH: the rest of the Afrikaans queue in one evening (Fable foreman, Opus workers three at a time)
- Her 22:20 after the sw v100 ship: "what's waiting on me right now?" plus 23% of the week left till the Sunday-morning reset, and a rule: anything needed from her goes in a block at the END of the message (written into CLAUDE.md "How to talk to her" and the memory asks-go-at-the-end). The options given with cost: the whole queue (33 rows, 4% measured / 13% cautious), S10 + T54 only, or leave it. Her 22:24: "Run it: the whole queue tonight, S8 alone first, then waves of three, same kit as last night. Show me when it's done." The /go block was minted from her words and put at the top of every brief.
- Setup (22:24–22:30): AF-WORKER-BRIEF-2.md (the Saturday brief with tonight's block, 5b removed), S8 / S10 / S7 briefs, T54 injected by the foreman from its saved table so S10 could test against real Afrikaans, `commit_row.py` (tick + log + commit one row in one call). Wave 1 = S8 + S10 + S7 together (disjoint files, neither S10 nor S7 calls af_check; her "S8 alone first" was read as "S8 before any translation row"). Wave 2 (T15, T63, T64) went out when S8 reported, so five workers overlapped for about ten minutes at 22:33; from then on strictly three.
- S8 GREEN (45k): af_check reads briefs/af/allow.json; her August em-dashes in eqn-nature-of-roots are WARN (31 / 0, 31 ERROR without the file); --strict still fails them; T62 unchanged. S10 GREEN (75k): verify-gtrig finds the sign step as the mc with exactly + and − and the ratio step as the mc whose answer ends in sin/cos/tan, no English parse; gt6.threeBoxes accepts kloksgewys / antikloksgewys / sin en cos. T54 then: af_check 560/560 clean, verify-gtrig ALL GOOD EN 1043563 + AF 1043527 by the foreman; committed as its own row. T15 GREEN (20k): all 101 twins were hers (August), copied verbatim, inject "no changes". S7 GREEN (200k, over the brief's guess): route (a) with a twist, the English side runs in a hidden same-origin iframe (module-level L() tables run once at import, so an in-page twin would still be Afrikaans); financeTwins / twinDiff / twinSetRng / twinResetRng in _finance-check.js, verify-finance.html wired, questf8 JUGS / COINS draws hoisted (extractor impure 6 → 0, seeded output byte-identical). Foreman re-ran all three finance pages before committing.
- Her 22:39: "you'll check circle geo for the correct afrikaans wording ... and you still have the afrikaans sags document". The glossary already carried 45 Circle Quest rows; EUCLID-NOTE.md set the order Circle Quest js/i18n.js (360 pairs) → SAG Appendix G reasons from her SAG-REDES-DIGEST.md section 1 → glossary → plain word + list it. All six Euclid rows (T67–T72, 599 twins) came back green; the workers let Circle Quest's reason bank win over the SAG where the two differ ('∠e' not '∠ᵉ', 'Midpt∠ = 2 × Omtreks∠', 'raaklyne vanaf dieselfde punt'), logged as GLOSSARY CALLs.
- Translation rows: 30 of 30 green on first try except T81 (RED on the S7 twin check: it demanded the English em-dash count in the Afrikaans; 24 strings). The foreman dropped the em-dash count from twinShape in _finance-check.js (commit 7ffd403, harness-only), re-ran the three finance pages (692/692 EN + AF, 89/89 dice), committed T81. T82 passed on the fixed check and found the DATA DEBT (f12 deposit / withdrawal / repayment compared as data).
- Code rows (CODE-ROW-BRIEF.md: the worker may hand-wrap; EN byte-identical; data strings split from labels): T91 (skills.js 51 tile labels, 4 verify-exam checks accept both languages, 360 px fit measured), T90 (_gtrig / _trig / dice-stub, 17 strings; FOUND seven dice test pages already red under ?lang=af before tonight = S11, gated), T92 (7 libs: 21 wrapped + 6 split, ordinals -ste / -de, FN_NAME sin / cos / tan; finlib COMPOUNDING blocked by key = label), T93 in three halves: A exp / eqn / func (58 wrapped, 2 split, np7's AF answer bug fixed), B trig / tgraph / gtrig / stats / prob / analytical / meas (109 wrapped, 7 split, 'Skeefright' fixed, verify-gtrig gt6 headings accept both languages), C finance (128 wrapped, withdrawal label split from its id, road label p.j.). Leftovers of the leftovers = T94 (seven items, ☐).
- The night in numbers: 33 queue rows closed (3 setup + 30 translation, T93 as three halves) + the S7 fix + the kit = 37 commits on main, nothing pushed, no sw bump; twins 8 070 / 11 792 → 12 071 / 12 074 (the 3 left are in the finance test helper, never shown); final sweep all 36 pages green at 00:11 (14 chapter pages EN + ?lang=af incl. verify-exam 678/678, verify-gtrig 1043485 / 1043535, verify-wrap 56594 / 55014; the 8 dice pages EN); af_check --all 0 errors, 88 WARN; wall clock 22:24 → 00:20. Worker cost 20k–335k per row (the code rows were the heavy ones: 230k–335k), 36 workers in all.
- Found and parked: S11 (dice test pages parse English: dice-eqn 72, dice-exp 8, dice-finance 24, dice-func 36, dice-pat 40, dice-trig 24, verify-dice 22 AF failures, older than tonight; the 'Total' strings wait on it); the MATHS SLIP list grew to about a dozen English fixes; the GLOSSARY CALL list for G2 grew (hence: gevolglik / vervolgens / dus; cross terms vs middelterme; caged: vasgekeer / toegesluit; backward: agtertoe / terug; '10% pad' vs '10%-pad'; f8 ITEMS English vs f10 / f13 Afrikaans; SA vs BO; box = mond vs boks; at random = lukraak vs ewekansig; reflex: refleks-hoek vs Circle Quest's inspringende; Circle Quest vs SAG reason shapes).
- Process notes for next time: four workers ran a read-only git command against the never-list (no harm); the shared scratchpad let one worker overwrite another's helper file (give each worker its own folder); the "about 1 300 words" estimate for T90 was mostly code comments (118 real words).

## 2026-10-17 22:11–22:20 — sw v100 ship: the Saturday push goes live, hidden (Fable, catchup session)
- 22:11 /catchup on blipwork: the sweep flagged only known-deliberate items (the 64 unpushed Blipwork commits, the saved T54 table briefs/af/T54.*.json, the two plan files) plus the retired study-hub folder's one 96-day-old uncommitted file (not on the leave-alone list, mentioned once); the 16 Oct "Paper tabs UI restructure" session retitled "Blipwork — Paper 1 / Paper 2 hub tabs, sw v97".
- 22:14 her question before shipping: her Blipwork app shows Afrikaans, is that just her or the kids too? Answer from js/lang.js (the live copy is identical to local): one localStorage key "mhq.lang", default "en", set to "af" only by a visit with ?lang=af (her 18:36 / 18:56 tile sign-off on her Android did exactly that); no database column; SHOW_TOGGLE false. So her phone only; ?lang=en flips it back. Nothing to fix.
- 22:15 her "Ship sw v100: bump, sw_check, push. The Afrikaans switch stays hidden." Pre-flight: 64 commits ahead (255 files, +96 902 / −6 917), no supabase/migration file in the set, the diff grepped for service keys / JWTs / personal emails (clean), untracked = the four known local-only files. Bump `const CACHE = "mhq-v100"`, commit `d983c83` (Fable trailer), sw_check OK ("nothing under js/ or css/ has changed since that bump"), push 22:16 (`d9f5156..d983c83`), 0 unpushed. Pages build "built" within about 20 s; live sw.js reads mhq-v100, live js/lang.js still `SHOW_TOGGLE = false`, index.html 200, live js/exam/gtrig-siblings-special-angles.js sha1 657ca3e2fd64 = local. No harness boot run: the Saturday push had just run every chapter's verify page in both languages and verify-exam 678/678, and the only change since is the version string.
- Not done tonight, unchanged: S10 (her call, blocking T54), the six English maths slips, the routine's S8 → T15 → S10 → T54 order.

## 2026-10-17 19:05–21:45 — THE AFRIKAANS SATURDAY PUSH: 60 translation rows in one evening (Fable foreman, Opus workers three at a time)
- Her ask at 19:05 (catchup): her limit resets Sunday 07:00 with about a third of the week left, "can't we do most of the heavy lifting tonight?", and what are "the new branch session thingies" (worktree sessions). Real meter at 19:05: weekly all-models 66%, Fable 70%, 5-hour 35%. Estimate given: about 150k a row, 60 rows about 24% of the week, the whole queue (90 rows) out of reach. Worktree sessions were explained and NOT used: the harness is hard-wired to localhost:5191 (the main folder), so a worker in its own worktree would test the wrong files, and 60 branches would need merging. Instead: Opus workers (Agent tool, model opus) three at a time INSIDE this session, one row each (her one-unit rule), the foreman commits each green row on main. Her 19:14: "Run it: the probe first, then waves of three, up to 60 rows tonight". Her 19:17: after exams she plays Blipwork start to finish and gives feedback for fixes; everything stays invisible to learners.
- Setup (19:14–19:20): /go minted for the scope; `python -m http.server 5191` in the background; the worker brief on disk (the /go block + the plan's translator rules + the pipeline steps + a 12-line report format; translators never open code, the tools do); `afq.py` (claim / tick / red / log with line endings kept), `rows.py` (every T row resolved to files + verify page, 86 rows, 0 errors); night baselines for all eleven verify pages (all green).
- Probe: T01 (exp concepts, 22 twins, 131k, Fable read every line) GREEN; T02 (exp rounds 1–5, 548 items) RED on an af_inject bug: a backtick template nested inside `${...}` (`${upw(v, `-${n}`)}`) had its inner backticks escaped, so the twin would not parse. Her 19:33 "yes please": Fable fixed `afLiteral` in tools/af_inject.mjs (copy the code inside a placeholder verbatim, braces tracked; prose still escaped; validLit stays the safety net), unit-checked five cases, re-injected T02 from its saved table: af_check clean, verify-exp ALL GOOD EN + AF. Commit e62d038. The pattern sat in 15 more hub-round files (none of the exam or concept files), all of which then went through clean.
- Second snag (T04, 19:35): verify-exam under ?lang=af failed 12 hub-navigation checks that compare chapter names with English literals (T89's Afrikaans names). Interim rule for T04–T07: EN 678/678 and AF exactly the 12 known lines (recorded in a file, `harness_fails.py` lists them). Her 19:46 "yes, add it tonight": setup row S9, one Opus worker, 9 small edits to verify-exam.html (cards found by config name per id, Paper 1 / 2 order checks by id list, tile labels from js/exam/skills.js): 678/678 in EN and AF, confirmed by Fable's own run, commit bc105aa. The brief's step 5b was closed and every later exam row demanded the full green. S9 noted four nearby checks that still match English patterns and pass blind under AF (verify-exam lines ~910, 1519, 1723, 1727) and that the Level 4 sub-line "mixed hard questions" in js/screens.js is English in both languages.
- Third snag (T54, 21:21): verify-gtrig under ?lang=af failed 2 862 checks because the page parses English step wording ("becomes …", "stays X", "Quadrant: / Sign: / Ratio:"). T54's 560-key table is saved; its nine files were reverted; S10 (same fix as S9, for verify-gtrig) added before T54; her decision pending.
- Smaller rulings by the foreman (flagged, default keep): eqn#32 keeps its `&mdash;` HTML entity in the Afrikaans because the English writes the dash as an entity and af_check's tags rule wants entities matched (T08); `??term??` is an af_check ERROR, so workers write the plainest safe word and LIST the English term instead (brief updated after T01); S8 + T15 skipped tonight because S8 edits the checker every worker calls (the routine takes them in order); rows with leftovers were ticked as "done, PARTIAL" and the leftovers collected into T93.
- The night in numbers: 60 translation rows green (T01–T14, T16–T53, T55–T62: Exponents, Equations except T15, Patterns, Analytical, Functions, 2D Trig, Trig Graphs complete; General Trig except rounds 1–9); twins 378 → 8 070 of 11 792 items; 63 local commits on main (60 rows + af_inject fix + S9 + the tools kit), nothing pushed, no sw bump; meter at 21:33 roughly weekly 73%, Fable 76%; wall clock 19:17 → 21:42. Worker cost 120k–230k per row (bigger rows about 180k), Fable's own context 148k → ~420k. Every translator reported the glossary calls it made and the odd English it saw; AF-LOG.md holds one line per row with those ("for your list", "GLOSSARY CALL", "MATHS SLIP IN THE ENGLISH", "FOLLOW-UP ROW").
- Maths slips in the ENGLISH found by the translators (both languages carry them, her fix): eqn-siblings-delta-in-p#23 (roots −p ± √3 are 2√3 apart, not √3), eqn-siblings-nature-chain#11 (−288, not 288), func-siblings-nature-of-roots#22 (a steep negative gradient CUTS the graph, k = −3 gives Δ = 5), func-siblings-reflections#87 (asymptotes x = 1 and y = 2), exp-level4#21 (0 ÷ anything, 0/0 excepted), questag7-mixed#43 (centre and midpoint are both middelpunt, the Afrikaans gives the answer away), plus loose wording lines listed per row in the log.
- Glossary conflicts to settle in G2 (the rows disagree): extraneous (ekstra / vals), cross terms (kruisterme / middelste terme / middelterme), Hence (vervolgens / gevolglik), midline (middelste lyn / middellyn), taking off / landing (styg op / aan die opstyg / skiet op), the 90° split (opsplitsing / opdeling), landmark (sleutelpunte / baken / herkenbare punt), decoy (lokvoël / lokval), common difference (konstante / gemeenskaplike verskil), square brackets (vierkanthakies / vierkantige hakies), WATCH OUT (PASOP / PAS OP), trough (trog / laagste punt), follow-through tick (ca-punte / ca-regmerkie), wortel trek vs neem die wortel, tan branches (takke vs vlerkies).
- Tools kept: tools/af-push/ (afq.py, rows.py, harness_fails.py, the worker brief, the S9 brief, README). Sessions retitled: this one "Blipwork — Afrikaans Saturday push: 60 rows, S9 + S10"; the afternoon one "Blipwork — G1 play, T89 tiles, sw v98 + v99 ships".

## 2026-10-17 18:36–18:55 — G1 ticked, T89 hub tiles translated and shipped as sw v99 (Fable, same catchup session)
- 18:29 she asked which link and said she has an Android: the Safari line was a learner-iPhone note copied into her pending item; fixed in the status file, a user memory written (megan-phone-is-android), the Chrome link given on its own line.
- 18:33 her ruling: the hub tiles row T89 runs FIRST in the translation queue, so she sees each tile in Afrikaans when she opens a round and catches a weird name chapter by chapter; QUEUE.md moved the row above T01 (the routine takes the first ☐ row from the top, so the move is the whole change); committed and pushed as docs.
- 18:36 her word: "the wording of the questions looks fine, we can run the tiles now". G1 ticked in QUEUE.md, log line. The /go block was minted the foreman way (her yes in her message to the offer "one Opus worker plus a v99 ship") and shown in chat.
- T89 run, the routine's recipe by hand: `python -m http.server 5191` (the harness needs it; `PYTHONUTF8=1` for its ✓ banner on this laptop); af_extract --unit T89 js/config.js: 225 items (14 name, 98 title, 113 blurb), 1 469 words, no leftovers, three id-like lists skipped on purpose; baseline verify-wrap 56845/56845. One Opus translator (general-purpose agent, brief = the /go block + the plan's worker rules verbatim + a context paragraph + the output rule; cap 120k; ~60k spent, 173k with its own tool calls): 225 keys, no `??term??`, four calls it flagged (IQR written out, CP written out, DP for TP, "GROOT NEE-NEE"), three English oddities reported not fixed (#139 "bisector" alone, #204 missing colon, #134 curly apostrophe). af_inject: 226 wrapped, import added. af_check: clean, 1 WARN (the "are" in Oats Are Healthy). Fable read all 225 lines: one grammar fix (#18 "die moeilike ene" → "die moeilikes"), the rest kept; the glossary backs oppervlakreël, KGV (her own margin word for LCD), draaipunt/DP. Re-inject (1 replaced), af_check clean, verify-wrap EN 56663/56663 and AF 56483/56483, all passed, errs=[]: two more EN runs gave 56575 and 56740, so the count moves with the random draws and "all passed" is the signal. A scratch Playwright script imported js/config.js inside the real page at 375 px: all 14 names Afrikaans under ?lang=af, all English under ?lang=en, 0 console errors.
- Commit `5fecaac` "AF: T89 hub tiles (225 items, 1469 words)" (Opus 5.5 trailer, the row's files + QUEUE + log). Bump `const CACHE = "mhq-v99"`, commit `7bc7ece`, sw_check OK, push 18:53; Pages served v99 within a minute; live config.js carries `L("Finance", "Finansies")` and the lang.js import, SHOW_TOGGLE still false. Local server stopped. Debt line: twins 378 / items 11 792.
- Status file trimmed again (the 01:30 head-start bullet is a 6-line head now; its full text is in the 23:20 block below).

## 2026-10-17 18:18–18:30 — sw v98 ship: the Afrikaans head start goes live, hidden (Fable, catchup session)
- Her ask at 18:18: /catchup on the Blipwork translation work, "can I do the playtest now so we can continue". Catch-up: S1–S6 + the pilot green but S3–S6 only local, so a phone play with ?lang=af would have shown no Afrikaans; offered the v98 ship (GitHub only) or a local play; her "Ship it" at 18:20.
- Pre-flight: 9 commits ahead (8 AF/status + the bump), no supabase/migration file in the set, the diff scanned for emails, service keys and learner names (clean); the 13 js/concepts/<id>.js files load as ES module imports and the service worker caches js at runtime cache-first inside the versioned cache, so no precache edit was needed. Boot check: `python -m http.server 5191` in the repo root (the harness needs it) then `PYTHONUTF8=1 python tools/harness_run.py verify-patterns "verify-patterns?lang=af"`: both 41/41, 11 000 generations clean, errs=[]. Without PYTHONUTF8 the harness dies on its own ✓ banner (cp1252 console), a laptop quirk, not a red run.
- Bump `const CACHE = "mhq-v98"`, commit `98a02bd` via a message file, `tools/sw_check.py` OK, push 18:21 (d0aa6f4..98a02bd). Pages served v98 at 18:22:54 (a 15 s poll). Live checks 18:23: sw.js v98; js/quests/questnp1-spot.js carries "Watter soort patroon is dit" (3 hits); js/concepts.js, js/concepts/pat.js, js/lang.js (SHOW_TOGGLE = false), tools/af_check.mjs, AF-GLOSSARY.md all HTTP 200. Local server stopped afterwards.
- Bookkeeping: AF-LOG.md ship line; PROJECT-STATUS.md head, Where-we-are block, decision line, G1 pending item rewritten as a pure phone play; memory (project file, leave-uncommitted list, index) updated; the status file was 17.2 KB, so the 2026-10-10 / 2026-10-11 finance decision one-liners moved here (below) to get it back under the 15 KB gate.
- Decision one-liners moved here from PROJECT-STATUS.md on 2026-10-17 18:30 (finance part 2, 2026-10-10 to 2026-10-11; their full write-ups sit further down under those dates), verbatim:
- 2026-10-10 (hers, 17:55 / 19:10 / 19:19 / 18:02): Fable manages the finance workers, she
  play-tests each round; f8 NOT approved (total drawn like a payment), a payment CAN land on
  the total's day; one real learner's name removed from the plan file (public repo); the
  Stats Quest calculator copy waits (on hold).
- 2026-10-10 (mine, flagged): saving jug form was `deposits − withdrawal = A` (now archived);
  f13 writes exponents worked out, f9 keeps `3×4`; workers' commits carry the model's own
  co-author line.
- 2026-10-11 (hers, 11:22–12:02): real superscripts; f10 jug form = HOW SHE TEACHES IN 2027,
  archived, this year taught form only; words → timeline → equation, so Build the timeline =
  f12 and the one equation = f13; f8 = the jug ("lump sum" retired: it means ONE payment;
  the total = the one amount worth all the payments together on one day; coins = payments,
  jug = the total; words first, timeline after); she draws the jug PNG; a fresh session runs
  the build.
- 2026-10-11 (hers, 12:12): "Yebo, all looks good... run it": Fable dispatches the six-worker
  queue itself, one at a time, reviews each; the ship stays its own yes.
- 2026-10-11 (hers, 16:32): wrap now; she play-tests locally in a bit; a FRESH session ships.
- 2026-10-11 (foreman, flagged, default keep): f12 answers a down payment "nowhere" (never
  enters the account; matches f10/f13); f8's concept card rides on card 1 via `q.reveal` and
  "I'm lost"; checker briefs get a budget section after the first one spent 400k.
- 2026-10-11 (hers, 16:54–17:02, play-test): "lumpsum" is PHASED OUT, not cold-turkeyed: f8's
  first frame says "the total (the lumpsum)" plus one line that the lumpsum is the total and
  from now on we call it the total; nowhere else. f8 opens with a discovery slide, just the
  jug (tap: savings fills, the total at the END; tap: the loan drains, the total at the
  START), the questions after. f12: an answered step collapses; only the paragraph and ONE
  timeline stay. "The rest looks perfect."
- 2026-10-11 (hers, 18:12–18:13): the two f8 polish items (drain to empty; neutral caption
  once the chips appear) and the 2b list run BEFORE the ship; 3b / 4b / 5b stay parked;
  f12's auto-scroll (the paragraph scrolls off at the rates step) stays as is; then ship.
- 2026-10-11 (mine, flagged, default keep): `q.stepGraphPinned` / `q.collapseSteps` are opt-in
  engine flags (only f12 sets them; with both off every branch is the old code); in pinned
  mode the next-step scroll keeps the picture at the top; f8's reminder caption swaps on the
  drain's `animationend` (6 s fallback) with the caption height held; the 2b worker also
  made "times‑per‑year" unbreakable in f5/f3.
- 2026-10-11 19:12: SHIPPED sw v96 `a4621b5` (migration 19:04, sw_check OK, live checks
  19:15). `FINANCE-ROUNDS-2-PLAN.md` stays untracked/local (her 10 Oct call stands).

## 2026-10-16 23:20–2026-10-17 01:35 — Afrikaans head start: S1–S6 + the pilot, all green (Fable foreman, six Opus workers, one at a time)
- Her ask at 23:20: "run QUEUE.md rows S1 to S6 and the pilot tonight one Opus worker at a time, you review each, claim each row with ⏳ first, commits local on main, no push, no sw bump. Happy days?" S6 is the pilot, G1 her gate. Catch-up: the plan and queue were 15 minutes old, nothing built; the portfolio sweep flagged only known-deliberate items plus study-hub's modified status file (retired project, not touched). Cost line given before the first worker (≈1.2–1.8M tokens, 3–5 % of the week); the delegation block was minted the foreman way (she picked dispatch mode in her message) and pasted at the top of every brief.
- Her other session worked the same checkout in parallel (hub tabs Paper 1 / Paper 2, then the sw v97 ship at 00:18 that carried S1 + S2 live, hidden). No file overlap: every worker had an explicit touch list and committed with explicit paths only.
- S1 (180k): js/lang.js + the four wire-ups. Came back RED only because four verify-exam assertions documented the old pin to "en"; the worker left a tested patch, the foreman applied it as a review fix and re-ran the exam harness in EN and ?lang=af (673/673 both) and tools/lang_smoke.py (5/5). Judgement calls kept: uiStr() always English (the UI stays English), funfun's title read uses getLang(), the toggle mounts in chrome() before logout, a language change re-renders through app.go().
- S2 (314k): acorn extractor and injector. Design pinned by the foreman after reading the pilot file: same-text propagation (one English text = one key = one Afrikaans, so `k !== correct` comparisons survive), the option-list heuristic for top-level const arrays like KINDS, letters-only items, leftovers listed never wrapped, edits from the end backwards, idempotent. The worker went further: it follows local consts, pools and helper functions; an `L` name clash gets `afL`; impure templates (random draws inside `${}`) are refused; the raw af literal keeps the English quote character. Round trip: 64 wrappers, original bytes identical after unwrap, verify-patterns 41/41 EN + AF, lazy-load 52/52. Findings folded into the queue: S7 (finance checker reads English prompts), T92 (prose in js/*lib.js), T44's "Area" pad cell, nature-of-roots has 102 pairs not 129.
- S3 (269k): af_check with eight rules (missing / placeholders / tags / english-leak / wording / length / must-equal / numbers) and af_glossary_apply (Retired column, dry by default, --write applies). Self-tests found REAL things: her August Afrikaans in eqn-nature-of-roots has 36 em-dashes in 31 cards (and 14 in Fun Functions' q1-discover): correct findings, left as they are, a decision for her before T15 (default: commas or colons, words untouched). Negative copy with four planted faults: exactly four new ERRORs. `--all` is a report (exit 0), `--all --strict` blocks.
- S4 (166k): the 150 concept cards sliced by a script along the chapter markers into js/concepts/<id>.js, js/concepts.js assembles the same object and re-exports jugDiscover / BUILD_TIMELINE_EXAMPLE. tools/concepts_split_check.mjs: identical (150 cards, 313 properties, byte-identical card lines against the pre-split commit). Login screen 85 → 98 files, +9 KB (her parked lazy-load item). euclid and algx have no concept block: rows T66 / T73 closed. Concept rows now carry measured words (10 013 in total; the plan guessed 12 500).
- Foreman review commit a15f823: tools/harness_run.py's wait loop left on the first "n/n passed" sub-line and printed prose for verify-exam (it hid S1's red run); it now ends on the page's own banner. CLAUDE.md's two concept lines and the add-chapter skill point at js/concepts/<id>.js. Lesson for the session itself: the Bash tool's heredoc eats backslashes even quoted; such edits go through the Edit tool.
- S5 (271k): AF-GLOSSARY.md, 285 terms + 28 rules, mined from Fun Functions (B pairs dumped to a TSV), Circle Quest's i18n, the Grade 7 app, her five memory rulings and the Mindbourne glossary (finance / measurement only). It overruled two assumptions in the foreman's brief from her memory: a screen tap is "klik op" (Aug 2026), "tik … in" is typing; and did not ban "dele" for intervals. 137 rows are CAPS terms "not yet hers", 15 are PROPOSED (her own devices: beker, munte, karre, ontmoetingsdag …). Review fix: "sywaarts" pulled out of the Retired column (a sentence rewrite, not a word swap).
- S6 (117k, the translator alone): the pilot table of 52 strings, read in full by the foreman. Chips: rekenkundig (lineêr) / kwadraties / meetkundig / geen van hierdie. Two lines tightened ("Werk self die EERSTE verskille uit"; "in die patroon" in the ratio prompt), re-injected (2 af replaced, 62 equal), af_check clean, verify-patterns 41/41 EN + AF. The translator's worry about "the middle cell" is unfounded: that question always draws four terms.
- Routine prompt (~/.claude/scheduled-tasks/blipwork-afrikaans-night/SKILL.md) rewritten to the real commands: npm ci, af_extract --unit, the translator's output rule, af_inject <row>, af_check --unit <row> exit 0, harness in EN + ?lang=af with a baseline first, impure templates go RED with a hoist note, the Opus 5.5 trailer, the --all debt numbers on the night's last log line. S rows generalised so S7 runs as a setup row.
- Meter: weekly 31 → 37 %, Fable 35 → 41 %, the 5-hour window 24 → ~47 %. Six workers ≈ 1.3M tokens; nothing pushed by this session; 5 unpushed AF commits ride her next ship.

## 2026-10-16 23:45–2026-10-17 00:20 — Hub tabs: Paper 1 / Paper 2 replace Term 3 / Revision; SHIP sw v97 (Fable; no workers)
- Her ask at 23:45, with the Afrikaans session live on the same checkout: swap the Term 3 / Revision tabs
  for Paper 1 / Paper 2 with the rounds under them, "something quick?". Catch-up: sweep nothing new; the AF
  session had committed S1 and claimed S2 at 23:48 (tools/ only), so no file overlap; the one real risk was
  an uncommitted edit of mine being swept into an "AF:" commit, so: edit and commit in one go, no push.
- Build (Fable itself, ~20 lines): js/screens.js TABS p1 / p2 read the chapter's `paper` field, PAPER_TABS
  gives each tab its order (P1 exp, eqn, pat, func, finance, prob; P2 stats, analytical, gtrig, tgraph,
  trig, meas; unlisted ids follow in CHAPTERS order), byTerm renamed byPaper; the chapter `term` field
  stays, nothing reads it. verify-exam's tab checks retargeted plus order ticks (673 → 678/678);
  verify-store's cgeo-bypass regex renamed; one CSS comment. Checks: verify-wrap 56658/56658; verify-store
  only its six old dress-lock / care-day failures (AF-LOG notes them from before S1). Hub DOM + render at
  375 px (local backend, demo learner): two tabs per row, six cards each in order, no page errors. Commit
  `9ef7f91`, landed on top of the AF session's S2 commit `96f85ad`, neither touched the other's files.
- Paper 2 order: at the assessment I had guessed trig first; the paper's own order starts with Statistics,
  so that is what shipped (one list in PAPER_TABS if she ever wants it different).
- Her "ship it now" 00:13: bump `5cf9433` (mhq-v97), sw_check OK, push `9f073ba..5cf9433` (carries the 16 Oct
  docs commit, S1, S2 and the tabs). Live checks 00:20: sw.js v97 on the second poll; sw.js / screens.js /
  app.js / lang.js / styles.css / index.html byte-identical to HEAD; HTTP 200; the live hub at 375 px shows
  the two paper tabs in order, no page errors. Docs commit `73bc7cc` pushed after a second sw_check OK.
  AF-LOG.md got one "ship" line. Her 00:17: "it looks great".
- Memory: Blipwork block + description (v97), leave-uncommitted (0 unpushed), MEMORY.md line. Wrap-up rolled
  the sw v96 block out of PROJECT-STATUS.md (it was 15.8 KB; the 2026-10-11 entry below has it in full).
- Fable alone, no workers. Session title: Blipwork, Paper 1 / Paper 2 hub tabs, shipped v97.

## 2026-10-16 22:32–23:20 — Blipwork in Afrikaans: the plan, the queue, the nightly routine (Fable; no workers, nothing built)
- Catch-up: portfolio sweep nothing new except the non-git `mindbourne-gr4-textbook` folder (her ruling:
  local on purpose, nothing online → NON_GIT_BY_DESIGN + memory). Read the 15 Oct session's transcript
  ("Blipwork Afrikaans Grade 11 functions"): an Afrikaans Gr12 group asked for Blipwork in Afrikaans;
  that session measured ~250k words, sent them the Fun Functions link instead; her ruling there: UI
  English, maths Afrikaans.
- Measured the repo (prose words inside string literals, scripts in the session scratchpad): exam cards
  ~140k / 66 files, exam engine+other ~22k, hub rounds ~47k / 111, concepts ~12.5k, tiles ~1.4k,
  helpers+dice ~3.4k; ~225k in all. Found the dormant `{en, af}` schema in js/exam (her 21 Aug parking),
  Fun Functions fully bilingual (mount pinned EN), Circle Quest's js/i18n.js toggle pattern.
- Plan v1 (per-learner DB flag) → v2 after her answers (hidden device toggle, no migration; nightly
  routine; tiles Afrikaans) → v3 (two rows a night, rows packed to ≤ 4 000-word tables, start Sunday)
  after "done by the START of January" and "Saturday night is mine".
- Created: AFRIKAANS-PLAN.md, QUEUE.md (generated: S1–S6, G1, 91 translation rows in her 2027 Gr11
  teaching order, G2), AF-LOG.md; scheduled task `blipwork-afrikaans-night` (cron 0 22 * * *, fires
  22:10, bypass mode, no notifications; guards: start date Sun 18 Oct 21:30, night window 21:30–02:30,
  clean repo, no ⏳ claimed row; never push / sw / Supabase / English edits). Memory: AF block at the
  top of maths-homework-quest.md, MEMORY.md line, leave-uncommitted note.
- Cost calibration used: the 14 Oct audit (~750k tokens ≈ 2 meter points → ~375k ≈ 1% of a 20x week).
  A night ≈ 150–280k ≈ 0.4–0.75%; the S1–S3 head start ≈ 750k ≈ 2%.
- Fable context this session ≈ 150k, no workers. Docs committed locally (not pushed). Title: Blipwork
  Afrikaans translation plan.

## 2026-10-11 16:49–19:20 — Finance part 2: her play-test, three fixes, 2b, SHIP sw v96 (Fable; four workers, three checkers)
- Catch-up (portfolio sweep: nothing new; every flagged item on the known-deliberate list).
  Local server started on 5191 for her play-test (`localhost:5191/?local=1`). Session titles
  tidied (the 12:12–16:35 foreman session renamed).
- Her play-test notes (16:54 / 16:56 / 17:02): (1) "lumpsum" in brackets in f8's first
  paragraph plus one line that it IS the total and from now on we call it the total: phasing
  the word out, not cold turkey; (2) f8's first slide = just the jug, a discovery slide: tap →
  savings fill, the total sits at the END; tap → the loan drains, the total at the START;
  then the questions; (3) f12: an answered step collapses, only the paragraph and the
  timeline stay. "The rest looks perfect, you can make those fixes now please."
- Worker A (Opus, 248k, brief-7): `40e6d97`. The engine's `q.reveal` frames already hide the
  input until the last frame, so the slide is three frames in replace mode, no engine edit.
  `jugDiscover(mode)` in js/concepts.js (one jug, 63% of the card; coins and arrows in one
  column on the left because her handle is on the right); `.jug-discover` CSS; a delegated
  listener in questf8 makes a tap on the jug click Next; `tools/shoot_round.py` clicks
  `.reveal-next` until none is left (it stopped on "option count mismatch" before);
  `f8Diagnose(q, first)`; the "lump" ban in _finance-check.js carved out for frame 1 only;
  verify-finance 675 → 679. Library card "theTotal" gets the same bracket + line.
  Checker (Sonnet, 152k): nothing blocking; loan jug ends with a sliver (9%); frame 3's loan
  caption stays above a savings paragraph; hint on frames 1–2 names chips not yet shown;
  coin labels hug the ring (mock-up); floating calculator button (pinned).
- Worker B (Opus, 271k, brief-8): `52956bf`. Two opt-in flags in js/questions.js:
  `q.stepGraphPinned` (one host `div.q-graph.q-step-graph.pinned` under the prompt, replaced
  per step; `liveSvg`/`liveSpec` follow it) and `q.collapseSteps` (a done step folds to
  prompt + ✓ + the answer taken; options/pad/hint/graph hidden by CSS, never removed, so
  shoot_round's "last option group" still works); `bringIntoView(node, keep)` keeps the
  picture at the top in pinned mode; f12 sets both. Card 5 at 360 px: 2 675 → 1 041 px; all
  eight cards 902–1 137 px. verify-finance 679 → 687 (incl. f10 card 1 and f8 card 3 walks
  proving the flag-less path unchanged); verify-gtrig passes. Checker (Sonnet, 141k): nothing
  blocking; the paragraph scrolls off at the rates step (her 18:13: leave it); the calculator
  button covers the timeline's top-right corner at 360 (pinned, app-wide).
- Her 18:12: "do the two f8 fixes and 2b first, then ship it and wrap up please."
- Worker C (Opus, 179k, brief-9): `5840846`. Loan drain ends at 1.8% (frame 1's empty level;
  steps 87 → 61 → 35 unchanged); `remindAfterDrain` in questf8 on `animationend` of the loan
  level + a 6 s timer fallback, fades in `.jd-remind` ("Payments are coins. The total is the
  jug."), min-height held so the chips do not jump ~24 px at the 5 s mark (the worker's own
  catch: a learner could tap the wrong chip and the first answer counts); verify-finance 690.
- Worker D (Opus, 279k, brief-2b as parked): `926c86e`. Item A `liveText()` writes every
  `<sup>` back with its caret (`)^36`, `)^(−6)`, `)^(3×4)`; `.efrac` sups excluded; the
  exponent chapter's `x2` → `x^2` in snapshots, wanted); B/C1/C2 f5 gets `NB`/`nw`/`money`/
  `term`/`pa`, money + "N% p.a." unbreakable in prompts, worked lines, option labels with the
  thousands space, a "number never leaves its unit" DOM check at 200–360 px (proven to catch
  the old file); C3 carOrNoCar items each nowrap; C4 "T‑points" U+2011 in a nowrap span;
  C5 half‑yearly U+2011 in f9/f3/concept cards + finlib's "semi‑annually (half‑yearly)" at
  f5's call sites, checks read U+2011 as a hyphen; C6 `i<sub>eff</sub>` with a hand-written
  `sfrac`; D f13's car sentence unbracketed (f11 already was). verify-finance 692/692,
  verify-feedback-snapshot 131 → 136. Leftovers it saw: f3 card 4 "8%"/"p.a." and
  "(half-"/"yearly)" split (f3/f7 print finlib's plain-hyphen label); f7 "i_eff" underscores.
- Pre-ship checker (Sonnet, 182k; f5 both widths, f8 card 1, f13 snapshot): nothing blocking.
  f5 money whole everywhere; loan jug EMPTY at 5.6 s; the caption swaps between 4.6 and
  5.6 s with no chip jump (page height 2386 vs 2388); snapshot shows `(1 + 0,09/2)^(−4)`
  forms. Cosmetic: the reminder line wraps "the jug." alone at 360; f5 card 4 end label
  18 px past the T6 tick; f5 wrong panel's "same value" line before the claim it answers.
- Ship (her yes 18:12): live DB 19:04 `insert … on conflict do nothing` → f8–f13 false at
  94–99 (93 → 99 rows; quests grants: postgres + service_role only, unchanged). Files for the
  commit grepped against the 19 real first names in `students`: clean. Harness sweep on the
  final tree all green (finance 692, dice-finance 89, steps-ux 33, wrap, store 4074, snapshot
  136, inbox-learner 131, exam 673 read off `#banner`, lazy-load 52). `sw.js` v95 → v96;
  commit `a4621b5` (sw.js + briefs/finance-2 incl. brief-7/8/9 + the play-test plan + the
  mock-up PNG); `tools/sw_check.py` OK (it counts only a committed bump); push
  7d3fc3c..a4621b5. Live 19:15: sw mhq-v96 after 1 s; 8 files byte-identical; WebPs
  image/webp (16 560 + 2 108 bytes); live page at 375 px, no page errors.
- Slip, no damage: a `cat > file` without a heredoc in the ship command hung the shell waiting
  on stdin for 2 min; killed the stray `cat`, the rest of the chain then ran once, correctly
  (verified: one ship commit, one push).
- Cost ≈ 1.45M worker tokens (A 248k, B 271k, C 179k, D 279k; checkers 152k / 141k / 182k).
  Lesson kept: a capped checker lands at 140–180k; an engine-touching fix round ≈ 270k.
## 2026-10-11 12:07–16:35 — Finance part 2 BUILD DAY (Fable foreman; six workers; nothing pushed)
- Catch-up (portfolio sweep: nothing new), her jug PNG measured (2000×2000 RGBA, transparent
  background, one pure-black 35-px outline, body interior one sealed region x 243–1453 /
  y 122–1963, handle holes separate): verdict "it works", the app paints it via masks. Audience
  pinned: Curro Gr11 group, English, public repo. Her 12:12 "Yebo, all looks good... run it" =
  Fable dispatches the queue as agents, one at a time, estimate 2.2M–3.7M.
- Worker 1 (Sonnet, 151k): renumber one-equation f12 → f13 (git mv, exports, ids, `.f13-eq`,
  migration six rows 94–99 + schema mirror, verify-finance 586/586 unchanged). Fable review fix
  `a4872ea`: ~25 leftover `f12*` helper names in _finance-check.js / verify-finance → f13*.
- Worker 2 (Opus, 408k): Fix A `9f1a788`. `pow(base, exp)` in js/finlib.js; sups in f3–f7,
  f9–f11, f13 and the finance concept cards; `unsup()` so the checks parse the old caret form;
  `line-height:0` on sups in .opt/.q-prompt/.q-step-prompt/.sol-step/.fb-answer/.hint-box/
  .concept (measured: a sup grew a chip 49 → 52 px); f13's `unitPx` width model fixed (sup
  counted at 0.834, the "× (1 + …)" cut gone); 13 new "no visible caret" ticks → 599/599.
  Noticed outside scope: the teacher snapshot flattens a plain sup; es1 `x^½`; f5 "R2 000" split.
- Checker 1 (Sonnet, 408k, UNCAPPED: ran roll loops + DOM probes on its own): nothing blocking;
  cosmetic C1–C6 (f5 money splits, f5 unformatted option amounts, concept-card wraps, i_eff
  underscores, half-yearly hyphen) → brief-2b. Budget section added to CHECKER-BRIEF.md.
- Worker 3 (Opus, 389k): f10 `73c89c2` taught form only; archive md + pointer line in
  GR11-FINANCE-REDESIGN.md; cards inOrOutSaving / inOrOutLoan (steps chains, ☐ slot) /
  equationYesNo + the five older cards reworked (inOrOutWord → "where does it go in the
  equation?", tidyLoan → hirePurchasePrice); loans meet on T0; verify-finance 602/602.
  Fable looked at cards 1 and 3 on real shots: passes. Checker 2 (218k, capped mid-run):
  nothing blocking; F1–F5 → brief-3b.
- Worker 4 (Opus, 427k): f8 `ff3e5e1` the jug round. Her PNG copied to art-source/finance,
  `tools/jug_masks.py` (scipy.ndimage.label, Pillow floodfill trap avoided) → 512-px
  jug-outline.webp (16.5 KB) + jug-inside.webp (2.1 KB); CSS mask-image paints the outline
  lavender and the fill inside the body (loan full = 87%, under the rim); concept card = the
  mock-up; paragraph cards = steps chains of three mc (jug sentence → savings/loan → T0/end,
  timeline via `step.graphAfter`); recall cards four phrases; questions.js gained `note`/`why`
  per mc-step option; verify-finance 638/638 incl. 12 DOM checks of the concept card at
  360 px. Fable looked at card 1 both sides: matches the mock-up. Checker 3 (152k): nothing
  blocking; coin digits cramped, step-3 timeline small, hire-purchase price sentence → brief-4b.
- Worker 5 (Opus, 411k): f12 `2d55459` Build the timeline. questf13 refactored to export
  `F13_SCENES`/`f13Story`/`f13GraphOf` (6 000 seeded cards byte-identical); her five steps
  as mc + tokenpad frame ("☐ then ☐", chips "8% p.a."); each step's own graph = the correct
  state so far; `step.graphWide` (step pictures were capped at 280 px for gt8); down payment
  → "nowhere: it never enters the account" (f13's drawing has none; stacked cases are Mvelo's
  and David's day-of-A deposits); final spec deep-equals f13's; verify-finance 666/666.
  Fable looked at card 1 answered side (≈2 700 CSS px): passes, length = her call. Checker 4
  (167k): nothing blocking; David's stacked label without a leader, flagless headroom, pad
  decoy hint, 3 100-px cards → brief-5b.
- Worker 6 (Opus, 278k): Fix B `4736ce5`. `:root{--road-0..2}` (the three hexes moved from
  three hard-coded spots), `.eq-road-j{color:var(--road-j)}` on every car (inside `nw()`,
  outside `<sup>`), wrong options coloured by the same rule, 7 "colour is never a hint"
  checks + a one-source check + a broken-paint control → 675/675. Fable looked at card 1:
  sky cars on the sky road, orange on orange. Checker 5 (195k): nothing blocking; dimmed
  colours after answering (by design), f9 half-yearly hyphen (already in 2b).
- Live DB 15:30: 93 rows / max sort 93 / f1–f6 open / f7 closed. SHIP-PLAN-finance-2.md
  rewritten for six rounds. sw_check refuses (expected). tools/_out is git-ignored.
- Her 16:32: finishing videos, play-test in a bit, FRESH session before the ship. Wrap.
- Decisions, hers: 12:12 run it; 16:32 wrap, fresh session ships. Flagged, default keep: f12
  down payment "nowhere"; f12 keeps all step pictures; f8 concept card on card 1 via q.reveal;
  fix rounds parked (2b recommended before the ship: the snapshot regression).
- Cost ≈ 3.2M worker tokens vs 2.2M–3.7M quoted. Lessons: a Blipwork round build = ~400k;
  checkers without a budget line run 400k; the shared files (concepts.js, verify-finance.html,
  _finance-check.js) force builds and fix rounds to run one at a time.

## 2026-10-11 11:05–12:10 — Finance part 2 PLAY-TEST + f8 jug talk (Opus 5.5 → Fable mid-session; nothing built, nothing pushed)
- Catch-up: portfolio sweep clean apart from the known 15 unpushed finance commits; local server
  started on :5191 for her incognito play. Her first "I only see up until round 7" was just the
  map's scroll (headless check: all 12 cards render, 8–12 below the fold).
- Her play notes: f9 and f10 and f12 draw exponents as a literal caret (`^(3×2)`, `^4`); f11 clean.
  Cause measured: `formulaHtml` (js/ui.js:184) superscripts only a parked FRACTION exponent;
  f5–f7 write `^k` as text too. Fix = a finance `pow()` helper (recommended) or an app-wide rule.
- f10: she saw the jug form ("P(…)^24 − 6 000(…)^12 − 3 000 = 0, tidy it") and stopped: that is
  her 2027 teaching (after a proper discovery lesson); this year the class never did discovery,
  so the rounds keep the taught form only (total left, payments right). Not nuked: archived with
  a pointer so the 2027 build reuses it.
- Her new round: Build the timeline from a paragraph in five taps (last T → rate change or
  "no change" → rates on roads → the jug at T0 / the end → each coin on its T). First proposed
  after the equation round, then moved BEFORE it (words → timeline → equation), so timeline = f12,
  one equation = f13. f12/f13's equation options take their road colours.
- The f8 talk: "lump sum" means ONE PAYMENT in the textbooks, which is why her definitions kept
  breaking ("balance" breaks on loans, "biggest" breaks on withdrawals). Definition kept: the ONE
  amount worth the same as ALL the payments together on the same day; test: it stands alone on
  its side of the taught equation; in the paragraph it is the "has / borrows / wants" sentence.
  Picture: coins = payments, jug = the total (savings fill the jug, the bank hands a loan over as a
  full jug). Mock-up rendered at 390 px (`briefs/finance-2/f8-jug-mockup.png`): "absolutely
  perfect"; she draws her own jug (mine "very wonky").
- Hand-off: `FINANCE-PLAYTEST-2026-10-11-PLAN.md` (six-worker queue, ~2.2M–3.7M tokens, then the
  ship). A fresh session runs it as foreman; this one carried four screenshots + the mock-up.

## Decisions rolled from PROJECT-STATUS.md on 2026-10-10 23:00 (2026-10-03 and 2026-10-04 one-liners, verbatim)
- 2026-10-03 (hers): the in-app calculator must work EXACTLY like her fx-991ZA PLUS II;
  functions school learners won't use may be skipped. Priority: ALPHA, the arrow-edit wipe,
  trig, exponents, SHIFT SOLVE, MODE 7 TABLE, MODE 5 EQN.
- 2026-10-03 (hers): copy the FACTORY settings (her emulator was never changed; a reset
  confirmed Norm 2, TABLE asks f(X) and g(X), STAT FREQ off, d/c improper results).
- 2026-10-04 (hers): "/go ... see how far you get tonight with the usage limit ... shut the
  laptop down when you're done". Fable foreman, one Opus worker per build, local commits.
- 2026-10-04 (mine, flagged): the calculator stays ONE file (`js/calculator.js`, 945 → 3043
  lines) because Stats Quest copies it verbatim; a split into lazy modules is a
  separate optional build. Where the spec was silent the workers kept the old behaviour or
  the simplest reading and gave each choice its own test row; the list is in
  STATUS-ARCHIVE.md (2026-10-04) as "probe list".
- 2026-10-04 (mine, flagged): STAT read-offs are now real editable lines and show 10
  significant digits like the device (x̄ 3,33333333 → 3,333333333). Safe because the stats
  quests (`calcdo`) compare the NUMBER with a tolerance, never the text (checked, tested).
- 2026-10-04 (hers): "please push the new calculator" → sw v93 live, Blipwork only (she tests
  on her phone instead of a laptop try-out). GCD and LCM ARE wanted (reverses the §9 skip).
  Second emulator probe on her /go → spec §19.
- 2026-10-04 (mine, flagged): not measured = not built. STAT types 3 to 8, the two-variable
  Sum / Var / MinMax menus, INEQ for cubics and for one or no real root, ab/c, LineIO, Sci
  do nothing or give Math ERROR rather than a guessed screen. Skipped by her ruling: hyp,
  ENG, INS, ∫, CONST, CONV and friends. The short raised minus of the (−) key is NOT copied
  (house rule: the real minus sign).
- 2026-10-04 (hers): "you will be running as foreman for builds 9 and 10 ... you may start":
  Fable foreman, one Opus worker per build (402k + 272k tokens), local commits, no push.
- 2026-10-04 (mine, flagged): workers do NOT bump sw.js; one bump at ship time (v94 covers
  both builds). Third probe (spec §19.8) overruled three Build 9 guesses, fixed in the
  review: the cursor cell keeps its old value while typing; CLR Setup says Clear Setup? →
  Complete!; every CLR last screen says "Press [AC] key" (small k). Measured but NOT built:
  the STAT calculation screen's 0 bottom right. The workers' other unmeasured choices are
  listed in STATUS-ARCHIVE.md (2026-10-04, "probe list 2").
- 2026-10-04 (mine, flagged): on the device SHIFT 1 INSIDE the data editor is the short
  menu, so a read-off needs AC first. Blipwork's read-off quests start on the calculation
  screen and the concept card already says "type the values, AC"; any Stats Quest hint
  that goes straight from typing to SHIFT 1 must gain the AC at the copy.
- 2026-10-04 (hers): "yes, ship it, and then wrap up please" → sw v94 live, Blipwork only.
- 2026-10-04 (hers): **📥 inbox for the 💬 notes is WANTED; this replaces the 2026-09-05
  "no reply field" ruling** ("never rebuild the app around one learner" still stands).
  Typed reply / Bug fixed / Answered elsewhere. Anonymous notes: her tick only, no
  message. "Answered elsewhere" shows a short inbox line. Bug fixed = ready-made line +
  optional extra. Dot on the icon only, no push. Plan = INBOX-PLAN.md (nothing built).

- 2026-10-04 (hers): "you run them, one at a time" → Opus 5.5 foreman for the inbox (plan
  said Fable); "yes to both" → migration + sw v95 push.
- 2026-10-04 (mine, flagged): admin list gains `canReply` (student_id not null): a named note
  whose learner was removed is treated like an anonymous one (no textbox, own line). After an
  outcome her textbox comes back PRE-FILLED with her reply, so reply then Bug fixed keeps the
  text (what is in the box is what is sent). Inbox sheet labels: "From your teacher",
  "You wrote", "Your teacher's reply". Long names step the greeting 26 → 22 px.


## 2026-10-10 17:51 to 23:00: 💰 Finance rounds part 2 BUILT locally (Fable foreman, Opus workers, Sonnet checkers)
- Her words: "this is the build session for the finance rounds", "run it, thanks", "Can I leave
  you to manage the workers ... ping me to play test before you start building the next
  round, and then we ship at the end of the night?", 19:10 "this round [f8] is not approved, it
  literally does what I have been complaining the whole day about ... continue with the other
  rounds so long and then I play test them when I get back", 19:19 "A payment can land on the
  total's day, but they first need to be able to distinguish between the total and a payment,
  and that's what f8 was supposed to help with".
- Catch-up found `verify-finance.html` already existed (23 Aug, 146/146), so the plan's prep job
  F0 was stale; corrected in the plan and EXAM-BUILD-DAY at 22:45. Order ran f8, f9, f10, f12, f11.
- Per round: Opus builder (brief in the session scratchpad, /go block on top) → Sonnet checker
  at 390 + 360 px (screenshots stay in its context; writes a defect list) → fresh Opus fix
  worker → Fable reran verify-finance + verify-dice-finance each time.
- f8 `66498aa`: 5 tap skills (tap the money label; stacked same-day labels; label hit boxes) +
  3 recall; checker: 6 cosmetic → fix `12018be` (box air, no-break p.a./money, asides). Her
  verdict 19:10: NOT approved, see status. Also `6505cf1`: rateChange card "lump sum" → "a
  single amount".
- f9 `c6f5cec`: meeting-day flag + coloured rate roads in the engine, 8 skills; checker: 2
  blockers (HTML entity shown raw on the concept sheets because the concept renderer escapes
  `&`; car expressions breaking inside numbers at 360) → fix `7ecefa2` (literal U+202F, per-term
  nowrap wrapping, `?` + letter in accent with a ring, tinted rate labels, leader lines).
- f10 `55e5c6a`: jug form first then tidy, 8 skills, `out` withdrawals; worker corrected my
  brief's saving jug form; checker: cosmetic → fix `cf85183` ("=" glued to the term before it,
  stack leaders, kind-specific refrain, U+00A0 in concept cards, no `^1`).
- f12 `fc8efef`: 7 bank families as steps chains (mc equation with the plan's four decoys →
  calc 2 dp; hire purchase adds the price), timeline fades after card 3, `F12_FAMILIES`
  exported for the Exam Focus tile, keypad `maxDigits`; checker: cosmetic → fix `2d8ffe2`
  (number stays with its unit, 12 px equation font, two-car terms one unit with a "×"
  fallback ~8%, ring air 6 px).
- f11 `b39a7fa`: 6 skills, option `note` chips show each day's car count on reveal; unique
  fewest-cars day only; checker: cosmetic → fix `8ddb325` (stacked payment reads as its own amount,
  6 px label air everywhere, breakdown in the main step text, one-colour hint).
- Live DB read 20:58 (read-only): 93 rows, max sort 93, f1–f6 open, f7 closed, f8–f12 absent.
- Measured worker cost (task notifications): builders 309k / 294k / 343k / 445k / 354k; fixes
  163k / 289k / 308k / 364k / 333k; checkers 200k / 189k / 219k / 259k / 271k.
  ≈ 4.3M worker tokens against the 1.2M–2.2M quoted at 17:55 (fix rounds cost as much as
  builds); flagged to her at 20:58.
- Files in the session scratchpad (not the repo): brief-f8..f12 (+ -fix1), SHIP-PLAN-finance-2.md,
  migration-finance-quests-2.sql, wrapup-draft.md, the workers' Playwright drivers per round.

## 2026-10-07 09:53 to 11:50: 📝 Exam Focus round two PLANNED (Fable planning session, nothing built)
- Her words: "planning session for exam revision tab", "we can unhide 2D trig", "use this
  session just to plan the skills for all the remaining chapters", "you nailed it, write it
  down", "we can start with these 3 things in the next fresh session", "wrap it up here".
- Found fresh from the repo: round one = 7 chapters / 360 cards, every tile full (algx 37,
  exp 43, eqn 78, func 83, tgraph 36, gtrig 54, euclid 29); stats, finance, prob, meas,
  analytical, pat = 0 cards and NO skill list drafted anywhere; trig hidden with 1 card.
- Written: EXAM-BUILD-DAY.md "ROUND TWO" section (rulings, prep owed, tile map for finance 8
  / prob 8 / pat 9 / trig 6 / stats 8 / meas 6 / analytical 8 tiles, session queue);
  PROJECT-STATUS.md Next up + Decisions; memory maths-homework-quest.md AT A GLANCE.
- The three prep jobs (next fresh session, her word): (1) Probability SAG scope + IEB memo
  layouts into METHODS-probability.md Parts S and M (her 2026-09-04 rulings); (2) build
  verify-finance.html, the only chapter with no harness; (3) Analytical equation-of-line has
  no drill round (ag1 to ag7 skip it), decide a small analyticslib line helper.
- No code, config, SQL or sw touched. Both md files left uncommitted (planning docs, her
  standing preference). Cost: a short Fable thread, no workers.

## 2026-10-04 11:21 to 12:10: 📥 inbox built and shipped as sw v95 (session diary)
- Her words: "/catchup on blipwork, build the inbox", then "you run them, one at a time"
  (Opus 5.5 as foreman instead of the planned Fable), then "yes to both" (migration + push).
- Worker 1 (Opus, 186k): `db43d99` back end. Copy-forward base = migration-feedback-snapshot.sql
  §4; nothing later re-created it (the audit file only re-granted `_mhq_auth`/`_mhq_admin_ok`).
  Its calls: unknown id → 'missing'; exact status match; check order auth, status, missing, open,
  anon, empty; btrim of space/tab/CR/LF; anonymous = student_id null (covers removed learners);
  Undo leaves read_at alone; unseen counts only the 50 returned rows; inbox calls never touch
  last_active_at. Foreman rerun 201/201.
- Foreman review: the admin list's `anon` (display_name null) differs from the server's refusal
  test (student_id null) for a removed learner's named note → `canReply` key added in worker 2.
  The plan's "reply then fixed keeps the text" is done client-side: the textbox comes back
  pre-filled with her reply.
- Worker 2 (Opus, 172k): `d1c9a8c` admin page + canReply in migration, schema.sql, local backend
  (local adminRemoveStudent now mirrors on-delete-set-null). Auth line written without the old
  em dash. verify-inbox 220/220, new verify-inbox-admin 86/86. 375 px screenshot looked at: tall
  on a phone (Mark read keeps its own column), wraps cleanly, no sideways scroll.
- Worker 3 (Opus, 200k): `8c1c084` learner inbox (`js/inbox.js`, static import in screens.js).
  Uses the current "System Window" colours (the CSS header says Holo moved on); amber dot;
  greeting steps 26 → 22 px when the icon would wrap it; a no-break space before 👋; extra bottom
  padding so the floating 💬 never covers the last item. sw.js needed nothing but the bump.
  verify-inbox-learner 131/131; both screenshots looked at.
- Ship: live mhq_admin_feedback matched the snapshot copy before applying; migration
  `feedback_inbox_2026_10_04` via MCP; sanity checks + throwaway-learner smoke test green;
  CACHE v95 committed, then sw_check OK (it reads committed state), push `7d3fc3c`, Pages built,
  live files byte-identical. Old 2026-09-05/06 decision one-liners rolled into this archive.

## 2026-10-04 12:15 roll: Decisions 2026-09-05 and 2026-09-06, moved verbatim from PROJECT-STATUS.md
- 2026-09-05 (hers): **no class join code at first login, 4-char minimum
  passwords, default bcrypt cost, no login throttle = DELIBERATE** ("I know my
  kids"), not a security risk. CLOSED, never re-raise.
- 2026-09-05 (hers): low usage = mid-exams, she is deliberately not pushing;
  the 💬 box is one learner's channel answered on WhatsApp — no reply field,
  never rebuild the app around one learner. CLOSED.
- 2026-09-05 (hers): fix queue APPROVED IN SCOPE (see FIX-DAY-2026-09-05-PLAN.md);
  build-go, migrations and ship still need her word on the day.
- 2026-09-05 (hers): exponential concept card gets its p; one-line steepness
  reminder beside the steeper/flatter questions (reminder, not a lesson);
  gentle return for lapsed learners; **Blip outline follows the body colour:
  automatic outline, eyes follow.**
- 2026-09-05 (mine, flagged): the shop_items grants came back because a later
  migration re-created the table — new gotcha: recreating a table re-runs its
  revoke. `_mhq_is_qual_day` + `_mhq_health` keep an explicit service_role
  grant when sealed (send-push calls them). Her three cleanup calls default to
  LEAVE (art-source tracked, "Hayley's way" wording, root planning docs).
- 2026-09-05 (hers): fix-day ticks a to e all DEFAULT: gold on every submit stays;
  exponential written y = a·b^(x − p) + q; stage-3 shop/gallery lock stays on gentle
  return; the three cleanup calls LEAVE; Fable dispatches the workers (one Opus at a
  time). Term toggle switched OFF for exam season (2026-09-05).
- 2026-09-05 (mine, flagged): gentle return counts CALENDAR days (current_date minus
  last_active_at::date >= 7, UTC like every other date rule); it uses the Blip's
  nickname like the cookie hint does; the welcome line replaces the cookie hint for that
  one render; MOOD is not topped up. Invisible while the Term toggle is OFF, by design.
- 2026-09-05 (mine, flagged): the steepness reminder sits in HINT RUNG 1 (tap 💡, or
  auto-open in Boost), not on the face of the question. Exam Focus is EN-only (her
  2026-08-21 ruling), so the concept card has no AF twin. `func-siblings-sketch.js`
  still writes the hyperbola and parabola as (x + p) on purpose ("her p10 order").
- 2026-09-05 (mine, flagged): outline colour = body hue + 7°, full saturation, 67 %
  brightness, read in HSL. PNG items follow only when flagged `outlineFollows` (nine of
  44). Lemon's olive-gold outline and the backwards cap going whole-cap maroon on pink:
  both shown, both reversible one line each.
- 2026-09-05 (hers): "ship after 5, keep both": Builds 1 to 5 shipped as sw v91; Build 6
  in a fresh session as v92; lemon outline + backwards cap STAY.
- 2026-09-06 (hers): **"you run them, two workers, /go"**: Build 6 split into two Opus
  workers in sequence (Fable's recommendation, the service-worker half being the risky
  one); "ship it" → sw v92 live. "ship graph-quest" → gq-v35 live. paper-seed deleted.
- 2026-09-06 (mine, flagged): app code is CACHE-FIRST with a 7-day `x-sw-cached-at`
  stamp; navigations, every .html and js/app.js stay network-first; every network trip
  is a conditional request so the browser's own HTTP cache can never pin a pre-deploy
  file for a week; `?retry=` loads go network-first and are stored under the PLAIN url;
  no localhost bypass (worker 2's call, accepted: the preview pane refuses service
  workers and the headless tools start clean, so only her own Chrome could see a stale
  file, and CLAUDE.md gotcha 10 carries the fix); images unchanged.
- 2026-09-06 (mine, flagged): the plan's "login ≈ 15 files" was a guess. The five lazy
  boundaries give 83; the rest is the app shell that `js/app.js` still imports
  statically (blip.js, concepts.js, calculator.js, questions.js, the ten engines, the
  companion renderer, styles.css, the Blip sprite, two Google fonts). Trimming the shell
  is a separate build, her call, default leave.
- 2026-09-06 (mine, flagged): `verify-exam-skills`' stub fixture card 2 went level 1 → 3
  because the app now runs the REAL easiest-first rule over the fixture (the old stub
  replaced the sorted helper wholesale); the harness exercises more real code, not less.
  `QUEST_META` ships with `xpOnce` false everywhere (no quest has set it since
  2026-08-22); the drift check catches the day one returns.


## 2026-10-04 (Sun, 10:29 to 10:40): sw v94 shipped (Builds 9 + 10)

**Her words:** "yes, ship it, and then wrap up please".

**Ship.** Pre-flight: tree clean, 5 local commits in the range, no migration or supabase
file in it, public-repo scan of the added lines clean (no names, emails or keys). sw.js
CACHE mhq-v93 → mhq-v94, commit `1dc72c9` (written with `git commit -F`). With the bumped
tree: lazy_playthrough 18/18 (boot check), verify-calc-casio 1030/1030, verify-calculator
77/77; `python tools/sw_check.py` OK; push 48a2a91..1dc72c9. After the push (curl + gh
api): Pages build `built` for 1dc72c9 on the fourth poll (about 30 s), live index / sw.js
/ js/calculator.js / css/styles.css all 200, live sw reads mhq-v94, live calculator.js
md5 equal to `git show HEAD:js/calculator.js`. Blipwork only: Stats Quest NOT copied.
Test server started with Start-Process and stopped by the PID that held port 5191.

## 2026-10-04 (Sun, 09:30 to 10:29): calculator Builds 9 + 10, foreman run, third probe (LOCAL only)

**Her words:** "you will be running as foreman for builds 9 and 10, and then I just want you
to fix my casio emulator, it no longer allows me to enter numbers from my keyboard ... you
may start".

**How it ran.** Fable foreman, one Opus worker per build, one at a time, no /go block (she
did not run /go; each brief quoted her words as its authorization). Workers did not bump
sw.js. Before Build 10 was dispatched Fable reran verify-calc-casio, verify-calculator,
verify-calc-sum-edit, verify-steps-ux, verify-dice and verify-lazy-load fresh, pressed
about 35 device examples at 375 px with Playwright and looked at three screenshots; the
same again after Build 10 (28 examples, two screenshots).
- Build 9 `d40c276` (STAT editor + two-variable lists): verify-calc-casio 827 → 980.
  Worker 402k tokens.
- Build 10 `52bd8e1` (GCD / LCM + Argument ERROR, 12-digit cut, DEL in templates, the
  honest wrap test in verify-calc-sum-edit section 7): 980 → 1029, sum-edit 29 → 30. The
  worker ran its 49 new rows against the old calculator.js first: 45 failed, as they
  should. Worker 272k tokens.
- Review fixes `6b9739c` (Fable, small): the three third-probe corrections below; 1029 →
  1030. Final fresh run: 1030/1030, 77/77, 30/30, 33/33, 146/146, dice-eqn 151/151,
  dice-func 89/89, dice-trig 83/83, dice-pat 96/96, lazy-load 52/52.

**Third probe (computer-use, about 12 screenshots, written to spec §19.8).** While typing
in the STAT editor the cell keeps its old value (typed number bottom left only). CLR 1 is
`Clear Setup?` → `Complete!`; all three last screens say `Press [AC] key` with a small k
(§16's "Key" was a misread). The STAT calculation screen shows 0 bottom right after AC and
while typing; COMP does not. The first two were fixed in the review; the 0 is NOT built.

**Her emulator "takes no numbers from my keyboard".** Cause: Num Lock off. The laptop was
shut down after the overnight run and boots with Num Lock off
(`InitialKeyboardIndicators` = 0), so the number pad sent arrows. Num Lock switched on,
number-pad 1 2 3 proved with scan-code presses. The Pop-up Display was NOT the cause (first
guess, wrong); it was closed as a probe leftover. Reset All was pressed on the emulator
during the probe (factory settings, empty STAT table). Slip, harmless: a `kill` on the
bash job left the python test server on 5191 running; Build 10's worker found and reused
it, and it was stopped by its PID afterwards.

**Probe list 2 (spec silent, the workers' choices; each has a test row a probe can overturn).**
- STAT editor: = with nothing typed on the open row stays put (only ▼ ▲ wrap); the
  bottom-right value follows Fix; rows past the open row are blank, heading not lit, cells
  in the TABLE's small size; MODE, SETUP and SHIFT 9 drop a half-typed number, SHIFT 1
  leaves it, Ins and Del-A drop it; AC on any menu opened from the editor returns to the
  editor; CLR 1:Setup from the editor resets and returns to row 1 X, 3:All goes to COMP
  with the data gone, after Memory the cursor is in the X column; a SETUP change that
  removes FREQ moves the cursor to the last column; DEL on the open row does nothing; DEL,
  Ins and Del-A send the 1-VAR "data" event; Ins keeps the cursor on the new row, Ins on
  the open row adds a 0 row; Del-A lands on row 1 X; the short menu and Edit list have no
  title, 1:Type does nothing.
- A+BX: X | Y | FREQ uses FREQ's arrow rules over three columns, a new row gets FREQ 1;
  each pair counts FREQ times (FREQ 0 drops it); the two-variable lists have no title and
  use packed rows; sx and sy give 0 for one value; the `stat` event reports the
  two-variable number. Device rows: maxY = 8, σy = 2,165063509; the rest computed.
- GCD / LCM: Argument ERROR Goto puts the cursor at the end; LCM of a negative is
  positive; GCD(0;5 = 5, LCM(0;5 = 0, GCD(0;0) = 0; one argument is Syntax ERROR; `;`
  outside GCD( / LCM( is Syntax ERROR with Goto before the `;`; a root argument is
  Argument ERROR; an error inside an argument stays that error; arguments can be
  expressions; 2GCD(4;6 = 4 (implied ×); GCD( or `;` after a result starts a fresh line;
  they work on every typing screen (CALC prompt, f(X)=, EQN); SHIFT ) does nothing in the
  STAT editor, menus and the table view.
- 12-digit cut: the minus does not count; it lives in the one decimal formatter, so every
  Norm decimal gets it (EQN answers, prompts, SOLVE, read-offs); Fix is unaffected.
- DEL: the general rule applied to x^□, ³√, log□, Abs, ˣ√, 10^□, e^□ and the mixed
  number; a template spilled out of a fraction stays linked; same rule on f(X)=, prompts
  and EQN entry.
- Found and left: the STAT calculation screen's 0 bottom right; 1-VAR 5:Distr does
  nothing; SHIFT DEL acts as DEL in the editor; the FREQ tag lights only in 1-VAR; inside
  SOLVE every non-syntax error shows as Math ERROR; TABLE cells show ERROR for any error;
  dead leftovers (`.lcd-tab u`, `fromGrid`); ON can leave a half-typed number waiting.

**Moved out of the status head on 2026-10-04 11:00 (size gate), verbatim:**
- **Her phone test (09:07) found more, all measured on the emulator the same morning →
  CASIO-CALCULATOR-SPEC.md §19:** GCD/LCM missing; the STAT editor does not wrap, shows no
  clear cursor, and SHIFT 9 does nothing inside it; the four probe-list answers (2-var
  Sum/Var/MinMax lists, SOLVE asks only X = already right, 12-digit cut for tiny decimals,
  DEL template rules).
- **Before that, sw v92** (2026-09-06, fetch-verified: sw.js reads mhq-v92; js/lazy.js,
  js/quests/load.js, js/exam/load.js, js/exam/_registry.js all 200; live screens.js
  uses the loader; Pages build 34028439392 success). **Build 6 shipped on her "ship it":**
  two Opus workers in sequence (bf32dc8 lazy-load, 53ecab8 service worker), ship commit
  7d95d67, about 630k worker tokens, each reviewed by Fable with fresh runs before the
  next. Numbers (375 px, ?local=1): login 317 files / 5 354 KB → **83 / 1 627 KB**; a
  chapter +9 files, an exam chapter +21; with the worker warm, the third visit onwards
  costs **5 requests / 0 KB for all five screens**.
- New tools: `tools/count_requests.py` (cold request table), `tools/lazy_playthrough.py`
  (18 checks incl. the blocked-module retry), `tools/sw_offline_test.py` (25 checks:
  offline + eviction), `tools/sw_warm_requests.py`, `tools/sw_check.py`,
  `verify-lazy-load.mjs` (52-check loader/registry drift test). `PYTHONIOENCODING=utf-8`
  is required for `tools/harness_run.py` (documented in tools/README.md).
- **graph-quest gq-v35 LIVE** (2026-09-06, her "ship graph-quest"): the AF steepness
  reminder reaches the two standalone learners. **paper-seed deleted** by her 2026-09-06
  (the hub lists exactly four edge functions: collect-cq, paper-url, paper-admin,
  send-push).
- Previous ships: v91 (2026-09-05 fix day Builds 1–5: back-end seal + clamp, gentle
  return, exponential p + steepness reminder, Blip outline colour, WebP sprites; the
  audit + briefs in `AUDIT-2026-09-05.md` and `FIX-DAY-2026-09-05-PLAN.md`), v90 (look-back
  sheet), v89, v88, v87, v86. 12 hub chapters + 2 exam-only; 🎲 dice on 8 chapters;
  📝 Exam Focus 7 chapters / 360 cards; 🔔 push live, 9 accounts subscribed; roster 20,
  megzieberr visible in the picker by her ruling.

## 2026-10-04 (Sun, 08:35 to 09:30): sw v93 shipped; her phone test; second emulator probe

**Her words:** "please push the new calculator to blipwork, I want to test the functions in
the app itself on my phone please". Later: "you can take control of my laptop again and play
with the calculator ... here is your /go".

**Ship.** sw.js CACHE mhq-v92 → mhq-v93, commit `48a2a91` (written with `git commit -F`).
Before the push: verify-calc-casio 827/827 and verify-calculator 77/77 rerun fresh against a
local `python -m http.server 5191`, `node verify-lazy-load.mjs` 52/52, public-repo scan of the
11-commit range clean (no names, emails or keys), no migration in the range. After the push:
`python tools/sw_check.py` OK, Pages build `built` for 48a2a91, live index / sw.js /
js/calculator.js / css/styles.css all 200, live sw reads mhq-v93, live calculator.js md5 equal
to `git show HEAD:js/calculator.js` (the working copy differs only by CRLF). Blipwork only:
Stats Quest NOT copied. Slip, harmless: a PowerShell Stop-Process filter on
"http.server 5191" matched its own bash command line and killed that shell before the commit;
the server died too, the commit was simply redone.

**Her phone test, 09:07.** ALPHA GCD / ALPHA LCM do nothing; in the STAT editor ▼ on the
bottom row does not wrap to the top and there is no visible cursor row; SHIFT 9 gives no
Clear. Probe list answers: (1) 2-var Sum/Var/MinMax still do nothing, "why?"; (2) SOLVE asks
just "Solve for X"; (3) the device shows a fraction, then ×10⁻ⁿ when smaller; (4) DEL leaves
a blank fraction on the device. Her why: the kids struggle with calculator work and told her
they feel overwhelmed by the stats steps; the app is meant to make practice feel like a game.

**Second probe (computer-use on the fx-991ZA PLUS II emulator, about 60 screenshots).** All
results written to CASIO-CALCULATOR-SPEC.md §19 (19.1 GCD/LCM, 19.2 STAT editor, 19.3 2-var
menus, 19.4 SOLVE, 19.5 the 12-digit cut, 19.6 DEL template rules, 19.7 build plan). Code
read only to locate the gaps: `statNav` clamps (no wrap), `statKey` has no clr / mode / setup
and AC commits the typed digits, `renderTable` marks the cell with `<u>` only, the grid's
SHIFT 1 menu is the full six items with no Edit, no Argument ERROR anywhere. Nothing in the
app changed. Answer to her "why?": the 2-var menus were unmeasured, and the overnight rule
was not measured = not built.

**Decisions.** Hers: push v93 before a laptop try-out; GCD and LCM ARE wanted (reverses §9's
skip); the builds start in a fresh session. Mine, flagged: the plan splits into Build 9 (STAT
editor + 2-var menus) and Build 10 (COMP: GCD/LCM + Argument ERROR, 12-digit cut, DEL
rules), one Opus worker each; estimate under 1% of the weekly limit for both.

## 2026-10-04 (Sun, 00:00 to 02:40): calculator rebuild, all eight builds, overnight foreman run (LOCAL only)

**Her words:** "Is this a safe build to task you to run as foreman over night? ... Yes, here
is your /go ... see how far you get tonight with the usage limit ... Shut the laptop down
when you're done please." Weekly limit was at 93% with 7 hours to the reset.

**How it ran.** Fable foreman, eight Opus workers one at a time, one build each, briefs
carrying her /go block. Each worker appended a section to `verify-calc-casio.html` (keys
pressed through the rendered buttons, expected screens taken from the spec's device answers)
and committed locally. Before each next dispatch Fable reran verify-calculator,
verify-calc-sum-edit, verify-calc-casio, verify-steps-ux and verify-dice fresh, pressed 10 to
17 device examples itself at 375 px with Playwright, looked at the picture, and checked the
weekly limit. After Build 8: every verify page in the repo rerun (31 pages) plus
`node verify-lazy-load.mjs`, all green except verify-feedback-papers' 4 old stale fails.
Cost: weekly limit 93% → 96% for everything; workers 274k + 289k + 261k + 332k + 314k +
306k + 364k + 416k tokens.

**Build log.**
  - Build 1 DONE `d499268` (editing after =, ▲▼ history, ALPHA letters, STO/RCL/M+).
    Foreman rerun: verify-calculator 77/77, verify-calc-sum-edit 29/29, verify-calc-casio
    57/57; looked at 375 px. Worker 274k tokens, about 1% of the week.
  - Build 2 DONE `d5306e2` (brackets close themselves, fraction grab, ˣ√, Ans², error
    screens with Goto, fraction size limit, 10 digits, ×10 form, Norm 2). Foreman rerun:
    77/77, 29/29, verify-calc-casio 125/125, steps-ux 33/33, dice 146/146; 13 device
    examples pressed and looked at 375 px. Worker 289k tokens.
  - Build 3 DONE `5da210c` (two-term surds, all 15° trig exact, exact rational powers, odd
    roots of negatives, surd limit, π key and π forms). Foreman rerun: 77/77, 29/29,
    verify-calc-casio 202/202, steps-ux 33/33, dice 146/146; 14 device examples pressed and
    looked at 375 px. Worker 261k tokens. ⚠️ It also fixed a bug that is LIVE today:
    tan(20), tan(35) and every whole angle outside the 30/45 family give Math ERROR on v92.
  - Build 4 DONE `a91b1c7` (log, log□, ln, e, 10^□, e^□, ×10^x, x⁻¹, x!, x³, nCr, nPr, %,
    Abs, °'", mixed fractions, SHIFT S⇔D, Fix + 8:Norm). Foreman rerun: 77/77, 29/29,
    verify-calc-casio 314/314, steps-ux 33/33, dice 146/146; 17 examples pressed and looked
    at 375 px. Worker 332k tokens. Stats Quest copy must also take the new CSS rules
    (`.calc-logb-base`, `.calc-abs-body`, `.calc-comb`, `.calc-mixed-whole`, `.ind-fix`, plus
    the status-line and error-screen rules from Builds 1 and 2).
  - Build 5 DONE `2ee9255` (CALC with letter prompts, SOLVE with the three-line answer
    screen and Can't Solve). Foreman rerun: 77/77, 29/29, verify-calc-casio 381/381,
    steps-ux 33/33, dice 146/146; 12 examples pressed and looked at 375 px (all four device
    SOLVE answers match). Worker 314k tokens. New CSS: `.lcd-pr*`, `.lcd-solve`, `.lcd-sv-*`.
    Weekly limit 95% after five builds.
  - Build 6 DONE `c2ce649` (TABLE, MODE 7: f and g, Start/End/Step remembered, 3-row view,
    cut-off cells with the full value on the bottom line, 20-row limit). Foreman rerun:
    77/77, 29/29, verify-calc-casio 447/447, steps-ux 33/33, dice 146/146; 10 examples
    pressed and looked at 375 px (device example table matches; STAT grid unchanged).
    Worker 306k tokens. New CSS: `.lcd-tbl*`.
  - Build 7 DONE `a10c423` (EQN, MODE 5) + `c763daf` (two-page MODE menu, INEQ for
    quadratics with two real roots). Foreman rerun: 77/77, 29/29, verify-calc-casio 677/677,
    steps-ux 33/33, dice 146/146; 16 examples pressed and looked at 375 px (every device
    answer in spec 13 and 14 matches, incl. the "i" roots and X₁ 1, X₂ 3, X₃ 2 for the cubic).
    Worker 364k tokens. New CSS: `.lcd-eqn*`, `.lcd-ineq`, `.lcd-menu-list`,
    `.lcd-menu-boxed`, `.lcd-mi-n`. Weekly limit still 95%.
  - Build 8 DONE `a508b29` (STAT read-offs pasted onto an editable line, A+BX regression with
    A, B, r, x̂, ŷ, two-page SETUP, TABLE f-only setting, CLR flows, Reset All back to
    factory). verify-calc-casio 827/827; 17 examples pressed and looked at 375 px
    (A = 0, B = 1,9, r = 0,981155781, 5ŷ = 9,5 all match). New CSS: `.lcd-menu-packed`,
    `.lcd-hat`, `.lcd-done`. `calcdo` reads `{tok, value}` events and compares numbers with a
    tolerance; A+BX has its own mode name `REG` so it can never satisfy a 1-VAR goal.

**Probe list (spec silent, the workers' choices; each has a test row a probe can overturn).**
- Editing / ALPHA: ALPHA then AC, DEL, = or an arrow does nothing; SHIFT after ALPHA switches
  ALPHA off; ▲ shows after every = even the first; ▼ alone at the oldest entry; STO / M± right
  after a result store Ans and stay out of the history; errors are not added to the history.
- Fractions / display: `3` ▫/▫ then DEL deletes the whole fraction; S⇔D does nothing on a
  fraction too long to show; values between 10⁻⁹ and 10⁻⁶ show as long plain decimals
  (1÷3000000 = 0,0000003333333333); error-screen lines are left-aligned; Math ERROR Goto puts
  the cursor at the end; ON is ignored on an error screen.
- Exact maths: two unlike roots are ordered bigger-radicand first whatever the signs
  (√2−√3 shows −√3+√2); two negatives pull the minus in front of the fraction; surd limit is
  "radicand after simplifying below 1000" (√1200 = 20√3); (−2)^(⅓) is a decimal; ³√(−8) = −2
  but ˣ√ of a negative is Math ERROR; π2 is Syntax ERROR; Rad-mode sin(π÷6) is exact.
  Result roots are drawn without the bar over the number (the input line has it).
- Keys: nCr / nPr bind tighter than × ÷; ×10 with nothing before or after is Syntax ERROR;
  °'" mixed into other sums gives a plain decimal, seconds rounded to 2 decimals; the mixed
  template does not grab the number before it; Norm 1 behaves like Norm 2; with Fix on, STAT
  read-offs are rounded too.
- CALC / SOLVE: only in COMP; CALC on a line with no letters works like =; a typed SOLVE
  guess is stored in X; SOLVE leaves Ans alone; other letters use stored values without
  asking; log(X)=1 from 0 gives Math ERROR not Can't Solve; a too-long equation is cut off on
  the answer screen; double roots untested.
- TABLE: MODE 7 always opens empty; a cell that cannot be worked out shows ERROR; Step 0 is
  Math ERROR; the minus counts as one of the 6 cell characters; ▶ / ◀ do not wrap; Fix rounds
  the bottom line only; the 20-row limit also applies to f-only.
- EQN / INEQ: cubic order = smallest real root first, then the rest bigger first
  (`cubicOrder()`); a complex pair follows the real root, +i first; a singular system or a = 0
  is Math ERROR; menu text has no subscript n; ≥ and ≤ follow the measured < and > shapes.
- STAT: read-offs are decimals so S⇔D does nothing on them; ŷ / x̂ alone are Syntax ERROR;
  no pairs or all-equal X is Math ERROR; FREQ on is ignored in A+BX; SETUP page 2 shows no ▲;
  Reset Memory clears variables, M, Ans and history; a digit with no menu item does nothing.
- Found and left: nothing known. Found and fixed on the way: tan of any whole angle outside
  the 30/45 family gave Math ERROR (LIVE on v92); MODE 3 1 from TABLE left the cursor in a
  hidden box.

**Moved out of the status head on 2026-10-04 (size gate), verbatim:**
- **What changed under the hood:** `js/quests/load.js`, `js/exam/load.js` and
  `loadDicePool` fetch content on the tap (chapter open prefetches its seven);
  `js/funfun/` is imported only when the Functions chapter opens; `local-backend.js` only
  under `?local=1`; `js/lazy.js` retries a failed module under a fresh `?retry=` URL
  (browsers REMEMBER a failed import for the whole session, proved headless);
  `js/exam/_registry.js` holds the pure card rules both doors share; the three registries
  keep their sync exports for the 30 verify pages. `sw.js`: app code cache-first with a
  7-day stamp, navigations + every .html + js/app.js network-first, every network trip
  conditional (`cache: "no-cache"`), retries heal the plain entry, activate still evicts.

## 2026-10-03 (Sat night): Casio emulator probe for the calculator rebuild (Opus, nothing built)

**Her words:** "need to make the alpha button work, I also noticed that when you go back on
the calculator, like with the arrows, and try to fix one mistake, it wipes the whole
calculator screen ... THOROUGHLY play with the calculator ... functions that school
learners won't use are fine to skip ... no building tonight, just ... investigate". The
💬 feedback box also had a learner note (play:t6): "The alpha button dont work in calc".
Mid-session: "especially test the trig and exponents, as well as shift solve and the mode 7
table ... and mode 5 eqn"; "take your time ... rather do it thoroughly so I know it's
correct this time"; Norm 2 "is just the default setting"; "you can change any and all
settings ... worse case, I just reset it"; then bed, "wrap up and shut my laptop down".

**What happened:** drove her fx-991ZA PLUS II emulator via computer-use for about 40
minutes, about 160 screens. New driving tricks: Window > Pop-up Display gives a big LCD
copy (resize it with Alt+Space > Size, arrow keys); the pop-up's grid icon opens a KeyLog
window listing every key pressed; full screenshots at 0.4 scale are readable through the
pop-up. A factory reset at the end confirmed her emulator was on factory settings
(Norm 2, TABLE f and g, FREQ off). Emulator left in COMP mode after the reset.

**Root causes found in code (read only):** ALPHA has no handler at all (`press("alpha")`
falls through `compKey`); the arrow wipe is `compKey` resetting whenever `S.result` is set,
while `moveHoriz` never clears `S.result`. Other big gaps: no bracket auto-close
(`sin(30` = Syntax ERROR in Blipwork, ½ on the device), the fraction key does not grab the
previous operand as numerator, no SOLVE/CALC/TABLE/EQN/history/variables, several exact
forms differ (4^(−½), sin 15°, (−8)^(⅓)).

**Deliverable:** `CASIO-CALCULATOR-SPEC.md` (18 sections, device answers to test against,
gap list, eight-build order). Nothing in `js/` changed. Status file and spec committed
locally only, not pushed.

## 2026-09-06 — Build 6 shipped (sw v92): lazy-load + cache-first code (Fable foreman, two Opus workers)

**Her words that day:** "on blipwork... we are doing build 6 today" → catch-up; "you run
them, two workers, /go" (Fable's recommendation to split the plan's single 500–700k worker
into lazy-load first, service worker second, so the risky half only moved once the loading
was proven green); mid-morning "yes, ship graph quest" and "done" (paper-seed deleted in the
dashboard, confirmed by list_edge_functions: four remain); "ship it" for v92.

**Worker 1 (Opus, ≈408k tokens, 211 tool uses, commit bf32dc8):** `js/quests/load.js`
(93 ids → path + export, `loadQuest`, `loadChapterQuests`, `questRegistered`, sync
`QUEST_META` with `xpOnce` only, `loadDicePool`), `js/exam/load.js` (`loadExamChapter`,
`peekExamChapter`, async twins of the two registry helpers, `seedExamChapter`),
`js/exam/_registry.js` (pure list rules lifted verbatim so both doors share one copy),
`js/lazy.js` (`lazyImport`: first attempt plain URL, after a failure a fresh `?retry=N`,
because Chrome re-throws a remembered import failure without touching the network; proved
headless when the retry test went red), call-site changes in screens.js (chapter open
prefetches, the tap loads with the busy flag BEFORE the await, toast = the existing
"Can't reach the server" line), exam-play.js, assignment.js, dice-play.js, funfun-play.js,
api.js (top-level await, local-backend only under ?local=1). Harness: `verify-lazy-load.mjs`
52 checks; `tools/count_requests.py`; `tools/lazy_playthrough.py` 18 checks. verify-exam.html
polls for the "I'm lost" navigation; verify-exam-skills remaps the loader to its stub and the
fixture's card 2 went level 1 → 3 (the old stub bypassed the easiest-first sort). Numbers:
login 317 req / 5 354 KB → 83 / 1 627 KB; hub +1; chapter (stats) +9 / 62 KB; exam tab +0;
exam chapter (eqn) +21 / 399 KB. verify-feedback-papers red at HEAD too (181/185, same four
stale lines, proved in a throwaway worktree at 56c9fda). Fable's review: re-ran the drift
check, the counter and the play-through (identical numbers), read lazy.js, the api.js hunk,
the fixture hunk and screens.js 400–475. The "Couldn't start the dice round" toast was
pre-existing (in 56c9fda). Accepted without a review fix beyond one doc number (82 → 83).

**Worker 2 (Opus, ≈220k tokens, 75 tool uses, commit 53ecab8):** sw.js 115 → 257 lines:
`cacheKey()` strips `retry`; `stamped()` adds `x-sw-cached-at`; `fresh()` (unstamped =
old); `wire()` rebuilds every network request as `cache: "no-cache"` so the browser's own
HTTP cache under the worker cannot pin a pre-deploy file; `keep()` 200 only; install
precaches SHELL file by file (one bad path no longer loses the whole precache); activate
unchanged; `networkFirst` (navigations, every .html, js/app.js, every retry), `codeFirst`
(.js/.css, 7-day age, stale copy as offline fallback, rethrow on a real failure),
`assetFirst` unchanged. `tools/sw_check.py` (git log -G on the CACHE line, diff js/ css/
since it; refuses at HEAD naming worker 1's 11 files, OK on a scratch bump).
`tools/sw_offline_test.py` 25 checks (offline: played chapter opens, unplayed shows the
toast, retry heals the plain entry; eviction: bump → old cache gone, 106 entries refetched,
sw.js restored byte-for-byte). `tools/sw_warm_requests.py`: cold 129 req / 2 603 KB (the
14-file SHELL precache on top of worker 1's 114), warm 77 req / 7 KB (conditional
revalidations), steady 5 req / 0 KB. Judgement calls accepted by Fable: the no-cache wire,
all .html network-first, NO localhost bypass (documented as CLAUDE.md gotcha 10). Fable's
review: read sw.js 70–215, re-ran sw_check (refusal, 11 files) and the offline test (25/25).

**Ship (Fable, her "ship it"):** sw.js mhq-v91 → mhq-v92; commit 7d95d67 (bump + CLAUDE.md
83-file fix + the dispatch briefs appended to FIX-DAY-2026-09-05-PLAN.md); sw_check OK on the
bump commit; push; Pages run 34028439392 success (1m2s). Fetch-verified: sw.js v92, js/lazy.js
2 129 B, js/quests/load.js 11 807 B, js/exam/load.js 6 048 B, js/exam/_registry.js 4 109 B,
index.html 200, live screens.js contains the loader calls. A PowerShell poll saw 404s on
every path for two minutes while curl saw 200s throughout and the Pages API said "built":
a client/edge artefact, the site was never down. No migration today.

**graph-quest gq-v35:** 5986454 (AF steepness reminder) + dffa423 (bump) pushed; live sw.js
reads gq-v35 within three polls.

**Rolled out of PROJECT-STATUS.md on 2026-09-06, verbatim (no longer current):**
- Where we are, v91 entry: "**Live on sw v91** (2026-09-05 evening, fetch-verified: sw v91,
  a `.webp` sprite 200, the old `.png` 404, the new card text / welcome line /
  `--blip-outline` / her AF sentence all served). Fix day Builds 1–5 shipped on her "ship
  after 5", six commits 2c575ed…f7fabee: (1) back-end seal + score/XP clamp + data tidy,
  migration APPLIED; (2) gentle return for a 7+-calendar-day lapse, migration APPLIED
  (invisible while the Term toggle is OFF); (3) exponential card teaches
  y = a·b^(x − p) + q, steepness reminder in hint rung 1 of q1b + gradSteeper, EN + her AF
  wording; (4) Blip outline + eyes follow the body colour (lemon + backwards cap kept);
  (5) 176 companion sprites → WebP, 30.1 MB → 9.9 MB. Foreman: Fable; five Opus workers,
  ≈1.2M tokens, each reviewed by eye before the next. graph-quest 5986454 (the AF reminder)
  is committed but NOT pushed: her call (gq-v35). Build 6 (lazy-load + service worker) NOT
  started." Also: "2026-09-05 read-only audit (Fable): nothing broken; findings + her
  rulings in `AUDIT-2026-09-05.md`; the six briefs + her ticks + her wording in
  `FIX-DAY-2026-09-05-PLAN.md`."
- Pending items closed 2026-09-06: "💻 1 min: Supabase dashboard → Edge Functions → delete
  `paper-seed`" (she did it; list_edge_functions shows four); "🌐 1 line: 'ship graph-quest'
  → gq-v35" (shipped, live). The v91 phone check (outline, exponential card) was folded
  into the v92 phone check.
- Next up items closed: the "SHIP CHECKLIST for this fix day" (v91 shipped 2026-09-05); the
  "Build 6 ... in a FRESH foreman session as sw v92" item (shipped 2026-09-06).

## Decisions 2026-08-30 → 2026-09-04 (rolled out of PROJECT-STATUS.md on 2026-09-05, verbatim)
- 2026-08-30 (hers): **the game outside Exam Focus must be playable on the
  phone alone — guided discovery, puzzles, "not feel like they are actually
  doing math". Exam Focus stays the pen-and-paper place.** This is the bar
  every future round is audited against.
- 2026-08-30 (hers): intense multi-step questions get SPLIT into build-steps
  ("so the kids actually build the questions, not try to do everything in
  their head") — t3–t7 done that day under it.
- 2026-08-30 (hers): dead-code deletions were delegated to the auditor's
  judgment; PROJECT-STATUS.md is head + archive from now on.
- 2026-08-30 (mine, flagged): tokenpad frames may stack any single-"/" side
  as a fraction and wrap sides only before a sign; `_trig.js` shuffles are
  seeded. Both follow existing laws rather than making new ones.
- 2026-09-02 (hers): methods-day queue approved (fix batch + worked
  methods), foreman dispatches the workers, and "ship it" at the end.
- 2026-09-02 (mine, flagged): Escape-to-close = a synthetic click at the
  scrim, so it can never disagree with the background tap; verify-dice's
  tokenpad piece-count splits on ANY whitespace (the pad joins with U+2009
  THIN SPACE — invisible in an editor, lost in copy-paste); np6 +
  concepts.js rewritten under her standing Gr11 Tₙ = an + c ruling.
- 2026-09-02 evening (hers): cookie hint approved ("yes go ahead, and add
  the hub dot too") — this reverses the BADGE half of the 08-08 "no cookie
  badge on the hub" line; feeding still lives only in the room.
- 2026-09-02 evening (mine, flagged): the bubble stays visible when
  groceries are on the tray — a kid feeding groceries but never the cookie
  is exactly the hint's audience. Cost: bubble clips ~7px of the 5th mood
  heart in that state, and with a 20+ char nickname clips the wrapped name
  tail (that long-name overflow predates this change). Her call if she
  wants it polished or the bubble suppressed on a loaded tray instead.
- 2026-09-03 (hers): feedback day approved off the kids' first real notes —
  calc memory build, q2 dig+fix, snapshot plan+build, then "ship it".
- 2026-09-03 (mine, flagged): a feedback snapshot is CONTENT, not identity —
  stored for anonymous notes too, same law as `context`; the capture strips
  name-bearing chrome AND strikes the learner's own name/username out.
- 2026-09-03 (mine, flagged): calculator state persists until page RELOAD
  (like a real fx-991ZA put down); no reset between questions, and on a
  shared device the next kid may see the previous kid's arithmetic — judged
  harmless, same as sharing a physical calculator.
- 2026-09-04 (hers): **q2's parabola always-turning-point repetition STAYS**
  — "it's a good skill to practice".
- 2026-09-04 (hers): **the app WRITES no inverse-trig notation.** Questions,
  hints, cards and memos say "SHIFT tan" — the words they say in class;
  the inverse step is never written in working ("too many fights with
  teachers over this"). Calculator key faces keep the real fx-991ZA
  labels. Any tan⁻¹ returning in learner-visible text is a regression.
- 2026-09-04 (hers): all seven open analytical flags ruled — recorded at
  the TOP of METHODS-analytical.md Part P (a build session reads that block
  first); ag5's perpendicular-bisector content draws question shapes from
  the surveyed paper-bank mds, never re-opening the paper PDFs.
- 2026-09-04 (hers): gt6.butWhy gets the same ask-then-confirm treatment
  as the two F1 recall cards.
- 2026-09-04 (mine, flagged): new `q.revealAfter` = teaching frames held
  back to the feedback panel; the method panel keeps its "Answer:" header
  only when the method is stepless. Side effect surfaced to her and kept:
  the five stats calcdo panels are now pure key-press recipes — the value
  is read off the learner's own calculator.
- 2026-09-04 (mine, flagged): ui.js's Escape listener is guarded with
  `typeof document !== "undefined"` — every node harness imports ui.js via
  _shared.js and had crashed since d736522.
- 2026-09-04 evening (hers): **Probability follows the SAG + the IEB memo
  methods** ("I just follow the SAGs and memo methods"); no booklet memo
  exists, the app computes its own answers; "given that" is laid out the
  way the memos do it. Prep before build: one page-cited read of the SAG
  section + the surveyed papers' probability memo pages into
  METHODS-probability.md.
- 2026-09-04 evening (hers): the learner's swipe-back request is approved
  for build (one Opus worker, graph-quest, sync + ship on her word).
- 2026-09-04 evening (mine, flagged): swipe-back is a visible "◀ Vorige"
  button, not a swipe gesture (a swipe fights the drag controls and the
  phone's edge-swipe); the finished screen is KEPT and shown inert, never
  re-rendered, so she sees the option she tapped and the feedback she got.
- 2026-09-04 evening (hers): "ship it" → sw v90 live (look-back sheet).
- 2026-09-04 evening (mine, flagged): the redo feature CANNOT replay the exact
  question (unseeded dealing, interactive items carry closures), so REDO-PLAN.md
  proposes same skill with fresh numbers, no XP, device-local basket; her five
  rulings are pending.


## 2026-09-05 — READ-ONLY AUDIT DAY (Fable) + fix-day plans written

Her ask: "audit day... thoroughly and properly... did we mess up, front end and back end,
any clean up duty, pedagogical suggestions... read only for now." Full record:
`AUDIT-2026-09-05.md`; the plans that came out of it: `FIX-DAY-2026-09-05-PLAN.md`.
Nothing in the app, the repo or the database was changed today; two memory files and
these status files are the only writes. Verdict: nothing broken. Verified clean: live on
v90, 0 log errors/24 h, cron 9/9, no secrets, RLS + grants right on 18/19 tables, six node
harnesses green, sweep.py 2 = 1 414 renders A=0 D=0 real C=0, no console errors on live,
no learner names in tracked files, no dead JS files. Findings: shop_items grants came back
when a migration re-created the table; ten helper functions anon-executable; schema.sql
not standalone (3 drift, 7 migration-only, 13 server-only); first load = 307 files/5.0 MB
before login; sprites 19.6 MB; 1.2 GB screenshots + unpacked git + 101 MB art-source in a
public repo; docs still say self-signup; exponential concept card has no p (a learner's
note caught it); steepness never defined; 11/20 Blips sick + 8 shop-locked mid-exams.
Her rulings today (one-liners in PROJECT-STATUS Decisions): login design deliberate
(CLOSED); usage low because mid-exams (CLOSED); feedback box = one learner on WhatsApp, no
reply field (CLOSED); fix queue approved in scope: seal + mirror + clamp, cleanup, WebP,
lazy-load, p card, steepness reminder, gentle return, outline follows colour (automatic,
eyes follow). Build-go, migrations and ship still wait for her word on the day.
Session housekeeping: yesterday's "Blipwork catchup" session renamed to
"Blipwork — v90 look-back sheet ship + probability rulings"; the preview tool started the
nwu-summaries server by mistake (wrong launch.json from the ~/.claude cwd) and was stopped.

### Rolled here from the status head today (were current until 2026-09-05)
- **Live on sw v89** (2026-09-04, her "ship it"; foreman day, 5 Opus workers
  ≈ 1,25M agent tokens, all four fix rounds + both digests reviewed
  first-hand before committing): 💬 feedback snapshots show stacked
  fractions as ONE readable line in the admin fold; the 📖 method panel
  says the answer once and never opens with it (gtrig F2 + the eq9
  duplication); gtrig's three self-answering recall cards (gt2.wheelWord,
  gt6.threeBoxes, gt6.butWhy) now ASK with blanks and hand the filled-in
  frame back AFTER the answer (new `q.revealAfter` in js/questions.js);
  gt10's nested-fraction decoy is one bar deep (`flipRatio`, same value,
  the classic upside-down error); and ALL learner-visible tan⁻¹/sin⁻¹/cos⁻¹
  notation is gone — the app speaks **"SHIFT tan"** (her ruling; calculator
  key faces stay the real fx-991ZA). ui.js's Escape listener wears a
  typeof-document guard so the node verify-*.mjs harnesses run again.
  Harnesses re-run by the foreman: verify-gtrig 1 043 655/1 043 655,
  verify-dice 146/146, verify-feedback-snapshot 131/131, dice suite green;
  cards read by eye at 375 px. **No SQL today.**
- **Both wave-4 digests are in.** METHODS-analytical.md's Part P now opens
  with her seven 2026-09-04 rulings — the Analytical chapter is UNBLOCKED
  (ag5 mines the surveyed paper-bank mds, ag6 stays, both β routes stay,
  x₂−x₁ formula card, either quad-proof route full marks).
  METHODS-probability.md is NEW: her 41-page Term 3 booklet digested
  (14 ink theory pages, 26 blank exercise pages, NO memo pages, 30 flags;
  transcription spot-checked against rendered pages). The Probability
  chapter waits ONLY on her two answers under Pending.


This file is PROJECT-STATUS.md's history, moved here whole on the
2026-08-30 audit day (her ask: the status file had grown to 280 KB and
every session was paying to read it). Nothing was deleted — every entry
below is verbatim, newest first, including every past "Decisions" list
(still append-only: never edit an entry here, only add new history to
the TOP of this file when the head file is trimmed again).

Read PROJECT-STATUS.md first; come here only when you need the story
behind a standing rule or an old build.

## 🏗️ 2026-09-02 — METHODS DAY (Fable foreman; S1 Sonnet + S2/S3 Opus ≈ 1,26M agent tokens)
*(rolled here from the head file on 2026-09-04)*
- **S1 fix batch (d736522):** `.ch-card` reserves the 💬 FAB's corner column
  (padding-right 56 px, fixes all hub tabs at once); ONE generic Escape
  handler in js/ui.js closes the topmost `.modal-scrim` by dispatching a
  synthetic click AT the scrim — every sheet's own background-tap guard
  (incl. treasure.js's busy gate) is reused, never duplicated; feedback.js's
  ad-hoc Escape listener removed.
- **S2 (141b015):** worked methods for Patterns 3→39/44 + Finance 8→22/51,
  built INSIDE each gen() from the same rolled values; 9 180 regenerated
  questions proven byte-identical to HEAD.
- **S3 (2d6ba9c + 7e72063):** methods for eqn/exp/func/trig/gtrig off
  METHODS-algebra.md, METHODS-trig and her functions digest; np6's Grade-12
  a + (n−1)d leak fixed in hint/answerLabel AND js/concepts.js's
  patConsecDiff "I'm lost" card (her standing Tₙ = an + c ruling decided
  it); verify-dice.html finally learned "steps" (136/136, red since the
  split day); gt3's `const top` renamed cellTop/cellBot before `${top}`
  could ever print "[object Window]". 32 560 regenerated questions
  byte-identical vs HEAD; the np6/concepts wording is the day's ONE
  sanctioned learner-visible text change.
- Foreman review was first-hand throughout: every diff read, 9 phone
  screenshots read by eye, every harness re-run locally AND against the
  live URL after the ship.

---
# From the 2026-08-30 head, moved here 2026-09-02 at the methods-day wrap (verbatim)

## 🔍 2026-08-30 — THE AUDIT DAY (all local, sw v84 in tree)
Her brief: sweep for dead/stale code (my judgment), split the too-intense
2D Trig questions into build-the-answer steps, audit every round against
"phones only, guided discovery, must not feel like homework", split this
status file, and list the promised-but-not-done work.

**2D Trig t3–t7 are STEP CHAINS now** — the same treatment she gave round 2
on 08-27 ("they build the equation step by step each time"), same laws:
question/diagram/numbers unchanged, the worked solution became the answered
steps, MCs untouched. New shared builders in `js/quests/_trig.js`
(sines-on-top ratio, substituted cosine rule, rearranged cosine rule as a
REAL stacked fraction, area rule); t7's chains open on "which rule fits?".
Proof: **verify-trig-steps.mjs NEW 50/50** (4 200 chains, every step marked
through the app's own checkStep), verify-t2-steps 25/25, verify-trig.html
36/36, verify-dice-trig.html 83/83, all five rounds shot at 375 px and READ
— zero horizontal overflow, frames render as her stacked fractions.

**Three latent bugs found and fixed** (all pre-dated today):
1. 🎲 dice 2D-Trig showed "📖 Show me the method" on t2's step chains —
   play.js renders that link BEFORE step 1, so it handed the chain's answers
   over. dice-trig.js now has dice-gtrig's `methodEligible()` steps clause.
2. verify-dice-trig.html had been RED since 08-27 — its INPUT_LAW never
   learned "steps" (nobody re-ran it after t2's rebuild). It now validates
   chains and asserts no chain ever carries a method link.
3. `_trig.js` shuffled chips/options with raw `Math.random` — the only file
   in js/quests off the seeded `rng()`, so a dice round's seeded resume
   could re-order options. Both shuffles now ride js/rng.js.

**Tokenpad layout grew up** (js/tokenpad.js + css): a frame side holding one
"/" renders as a real stacked fraction (generalised from her 08-27 ☐/☐
ruling); long sides wrap ONLY before a + or − sign (the app-wide wrap law).
Before this, the cosine frames clipped off both edges of a phone.

**Dead-code sweep verdict: the repo is clean.** Full reference-graph scan +
unused-export scan. Deleted: `design/design-lab.html` (initial-commit design
experiment, superseded by the SL restyle) and `design/gtrig-briefs/review-png/
decode.py` (one-off build-day helper). Everything else flagged turned out
deliberate and documented (banked art, applied-migration history, her
art-source masters, harnesses). Library helpers with no callers were left
alone — deleting working maths helpers is churn, not cleanup.

**Phone-feel audit of the rest of the game:** every other chapter already
plays phone-only (mc/tap/calc/steps — no free text anywhere). Six rounds
elsewhere still carry the "whole working in one box" disease, milder:
stats q3 (outlier boundary), finance f6 (hire-purchase total) + f7
(eff↔nom), functions fn7 (max length), measurement m6 (find H — 3 skills),
probability p6 (tree combos). Same treatment is a per-chapter call for HER
— she has played and approved those chapters as they are.

## 🏗️ 2026-08-30 (later) — SPLIT DAY: the six flagged rounds are chains too
Foreman day on her "run it" (~0,9M agent tokens, inside the 0,8–1,2M
estimate). Three Sonnet sessions, each foreman-reviewed before the next:
- **S1** stats q3 outBound (IQR → build-the-boundary pad → number) +
  prob p6 exactlyOneHead / biasedFindOther; mcStep/calcStep promoted to
  `_shared.js` (trig re-exports); dice-stats steps guard; verify.html
  grew its FIRST per-quest dispatch (62/62, 6 960 gens) + verify-prob
  52/52. Foreman catches: probability steps pin **tol 0,001** (the
  0,015 calcStep default is a trig allowance — it would have accepted
  0,25 for a true 0,24); one hint rewritten to state the arithmetic.
- **S2** finance f6 hpTotal (balance → which-formula → total) + f7
  effCalc (n → set-up → whole conversion in ONE go; her one-equation
  law kept, no rounded intermediate anywhere); dice-finance guard;
  verify-finance 146/146 + verify-dice-finance 89/89; the session
  itself fixed two latent harness bugs (corrupt() crash on steps, a
  method check that would false-flag every chain).
- **S3** functions fn7 maxLength (AB → which-parabola, dedupe-guarded →
  turning x → max) + measurement m6 ×3 (Pythagoras built on the pad;
  pyramid offers the FULL base as the tempting chip; mirror accepted
  only where addition commutes); dice-func guard; verify-func 75/75,
  verify-meas 69/69, verify-dice-func 89/89. Foreman trim: one hint
  spoke design-language ("decoy chip") — now learner words.
Every harness re-run by the foreman first-hand; every new chain
screenshotted at 375 px and READ. ✅ **SHIPPED same evening on her word
(sw v85, push 590b0b4)** — v85 confirmed live in ~30 s and all five
changed chapter harnesses run GREEN against the live URL (62/62 ·
52/52 · 146/146 · 75/75 · 69/69).
✅ Same evening, her ask: `tools/shoot_round.py` REBUILT as an
answer-aware walker (e98dc94) — it exposes each mounted question on
`window.__SHOOT_Q__` via the def it already builds, answers
mc/yesno/calc/tokenpad and whole chains correctly, and advances on
"Continue →". The old version waited for a "Next" button that never
existed, so it silently re-shot question 1 forever — distrust any
older claim that it "walked" a round. Unsupported kinds (tap, calcdo,
gtrig widgets) stop the round with a plain warning.

---
# Project status — updated 2026-08-28 (🧮 CALCULATOR ROUND 4 — `=` steps DOWN the column, sw v83 SHIPPED + LIVE-VERIFIED 2026-08-28; earlier: round 3 Sum menu + editable data table; round 2 full fx-991ZA face + maths engine; 🔔 notifications live and proven)

## 🧮 2026-08-28 — CALCULATOR ROUND 4: `=` steps DOWN the column (7051711, sw v83, live-verified)

**We had it backwards, and Stats Quest was teaching the mistake.** With FREQ on, our
`=` hopped the cursor across to the FREQ column. Megan sent four photos of her real
fx-991ZA PLUS II: `=` walks **down the X column**, row 1 → 2 → 3. The machine fills the
whole X column first, each row's frequency defaulting to 1; FREQ is a separate trip with
▶, then ▲ back up to row 1.

`commitCell()` now steps down and stays in its column whether FREQ is on or off, and
clamps so it can never run past the one open row.

**The tests were wrong the same way the app was — which is exactly why they passed.**
Two checks in `verify-calc-sum-edit.html` typed `x = f =`, a sequence that only worked
because of the hop. Rewritten to the device's real sequence, plus two new checks that
pin the corrected behaviour. A third failed afterwards for a different reason: its setup
left the cursor in the FREQ column, so its `▶` wrapped. Fixed the test, not the app.

**Do NOT "fix" the ▶ wrap.** Coming out of the FREQ column, ▶ jumps to the NEXT row's
X column. That looks wrong and is right — Megan confirmed it against the real machine:
*"that's how the real calculator works as well."* There is a comment saying so in
`js/calculator.js`.

Proof: `verify-calculator.html` **77/77** (no regression), `verify-calc-sum-edit.html`
**29/29**. Live-verified on megzieberr.github.io/blipwork — sw `mhq-v83`, the new
behaviour present, the old branch gone.

Copied to Stats Quest and its md5 record updated. Grade 11 gets the fix for free.


## 🧮 2026-08-28 — CALCULATOR ROUND 3: Sum menu + an editable data table (e5c9fdb, sw v82, live-verified)

Built while making **Stats Quest** (`Desktop\Claude Code Projects\graad9-statistiek`),
her Grade 9 calculator drill, which copies `js/calculator.js` verbatim. Her rule for that
project: the calculator is fixed in Blipwork FIRST, verified here, then copied — so Blipwork
stays the master and Grade 11 gets the same fixes for free.

**Three additive changes. Nothing that already worked behaves differently.**
- `SHIFT 1 → 3 (Sum)` was drawn on the LCD but the key did nothing. It now opens
  **1:Σx² / 2:Σx** and `statValue()` computes both.
- The data table had **no cursor movement** — up/left/right were inert, so a captured value
  could only be appended to, never corrected. Arrows now move between rows and (FREQ on)
  between the x and FREQ columns, clamped to the existing rows plus the one open row.
  `commitCell()` split into `writeCell()` (writes, no move) + `commitCell()` (writes, steps
  on), so `=` and `▼` keep their exact old behaviour. The selected cell now shows the value
  already in it.
  **New `edit` milestone**, fired only when an existing cell is overwritten — a quest that
  asks a learner to CHANGE a value can't check the end state alone, since wiping the table
  and retyping reaches the same end state without using the skill.
- `setup.data` now takes `{x, f}` pairs as well as plain numbers, so a question can start
  with a frequency table already captured. Plain numbers behave exactly as before.

**Every menu order was read off the real fx-991ZA PLUS II emulator, key by key** — including
the one that would have been wrong from memory: in Sum, **Σx is option TWO** (option 1 is Σx²).
Overtyping a row REPLACES it (2;4;6 → row 1 set to 9 gives Σx = 19, not 21); the row count
does not grow. STAT/Var/MinMax confirmed unchanged from what the file already had.

**Proof (from the LIVE url, not assumed)** — `verify-calc-sum-edit.html` **26/26** (new file,
covers all three plus the guard that a plain capture must NOT look like an edit) and the
existing `verify-calculator.html` **77/77**, both run against
`https://megzieberr.github.io/blipwork/`. sw v81 → v82. No console errors.

⚠️ Known, deliberately NOT fixed: the ▼ key is 37×18px on a 375px phone. Unchanged from
round 2. If it should be bigger, that's a Blipwork change both apps inherit.


## 🧮 2026-08-27 (late evening) — CALCULATOR ROUND 2: BUILT, FOREMAN-REVIEWED, SHIPPED (83e9331, live-verified)

Foreman day (Fable designed and reviewed, Sonnet typed; her /go scope: keypad
re-map + maths engine + verify page, no deploy/migrations). The working tree
held the build until her “you can ship it” — shipped 83e9331 same evening;
Pages build “built” on that commit, live sw.js serves mhq-v79, live calculator.js
carries the new engine (all checked from the live URL, not assumed).

**Her rulings tonight**
- Full fx-991ZA PLUS II face, drawn key-for-key from her photo + the official
  emulator — but only the needed keys WORK: fractions, √/³√, x²/x³/x^,
  sin/cos/tan + inverses, brackets, S⇔D, Ans, Deg. Her words: "we don't need
  all the functions... that will be a waste... but I do want it to LOOK the
  same." Dead keys (CALC, ∫, log, ln, hyp, GCD/LCM, M+, ×10^x...) depress and
  do nothing — do not "finish" them.
- No embedding the Casio emulator in the app: it is Windows-only, licensed
  software — legally and technically impossible on a public web app. Explained,
  accepted; the faithful rebuild IS the plan.

**What was built (all uncommitted, sw bumped to v79 in the diff)**
- js/calculator.js — keypad re-mapped to the real face (6-col function block,
  round d-pad, number block with DEL/AC beside the 9, gold SHIFT + red ALPHA
  micro-labels); tokenised 2-D entry model (fraction/√/power templates with
  device-true cursor moves); exact-first evaluator (BigInt rationals + k√n
  surds, float fallback); special-angle trig in degrees (sin 45 → √2/2);
  S⇔D exact↔decimal (comma, 10 sig digits); Ans; Deg/Rad in SETUP with the D
  indicator. STAT flows byte-identical — their verify checks never went red.
- css/styles.css — LCD stacked fractions/radicals/superscripts, ZA green
  DEL/AC, horizontal-scroll-in-LCD (page never grows a scrollbar).
- verify-calculator.html — NEW, 71 checks: all 50 keys vs an independently
  typed spec table, dead/wired behaviour, stats regression, and the
  device-verified engine scenarios.

**Device parity is PROVEN, not assumed.** The official emulator on her laptop
was driven live (computer-use: keyboard works always; clicks work once the
window has been moved by a first keypress) before the build to capture
behaviour, and again after to spot-check. Two mismatches it exposed were fixed
the same evening: (1) an operator pressed right after `=` chains as `Ans+`,
not a fresh line; (2) ◀/▶ step INTO an existing fraction/root/power template
(the 1/25 probe), never over it. ⭐ Reusable trick: the emulator is a fully
scriptable ground-truth oracle — screenshots capture it fine, but zoom/regions
do NOT (layered window), so read the full screenshot.

**⚠️ SAME-NIGHT LIVE BUG, FOUND BY HER, FIXED + RESHIPPED (ed4bcec, sw v80):**
19sin(77)/sin(51) typed WITHOUT × rendered correctly but evaluated as 19/sin(51)
— adjacent factors were silently dropped (the fraction/radical/power sub-parses
never asserted full token consumption). Fixed as a class: one shared
parseSubExpr guard (unparseable adjacency now = Syntax ERROR, silent drops
structurally impossible) + implicit multiplication binding TIGHTER than
explicit ×÷ (device-verified: the real fx-991ZA auto-brackets 6÷2(1+2) to
6÷(2(1+2)) and returns 1). Her case now gives 23,82182003; sin(30)sin(60)
stays exact √3/4. verify-calculator 77/77. ⭐ Test-design lesson: the original
71 checks all used single factors — always include an implicit product in
calculator acceptance cases.

**ROUND 3, her play-test asks, same night (359f886, sw v81, live-verified):**
(1) A step's input pad collapses the moment the step is answered — prompt,
entered value and ✓ stay; instant display:none so the sw v77 scroll-target
math stays honest; mc/mcmulti options deliberately stay visible (the
highlighted choice IS the answer display). (2) The 🧮 button gets a floating
twin pinned top-right whenever the header one scrolls out of view
(IntersectionObserver, safe-area aware, clear of the 💬 FAB; the observer
self-disconnects). Foreman review fix folded in: openCalculator() double-open
guard (the float sits above the calc scrim — two taps used to stack two
calculators). verify-steps-ux.html NEW at 33/33; 77/77 and 134/134 unchanged.
⚠️ Pane note for future sessions: IntersectionObserver never fires in the
preview pane — verify-steps-ux drives the captured callback with synthetic
entries; the real-scroll probe there is informational only.

**Deliberate scope cuts:** ˣ√ (SHIFT of x^) stays dead; cube roots evaluate to
decimals (no exact ³√ type). Both fine for Gr11 — revisit only if a quest
needs them.

**Verify (run by the foreman first-hand, not subagent say-so):**
verify-calculator.html 71/71 · verify-dice.html 134/134 · keypad geometry +
colours checked via DOM at phone width (calc 327px wide, zero key overflow).

(Cleared 2026-08-27 late evening: the "photograph your Casio" pending item —
she sent the keypad photo, and the emulator answered every remaining label
question. The "reopen app twice for sw v78" item is superseded by the v79
ship.)

### ⏳ Pending on Megan
- 📱 2 min [whenever]: close + reopen Blipwork twice (sw v81), then play any
  steps question — answered pads should vanish and the 🧮 should float
  top-right when you scroll.

(Cleared 2026-08-27 night, confirmed by her: the calculator itself works on
her phone — she play-tested the 2D trig steps round live, found the
implicit-× bug, and confirmed the v80 fix: “kay, it works”.)

### Next up
- ⚠️ (carried) THE VERY BIG BUILD she has in mind — still unnamed, ask what it
  is before picking anything else.
- (carried) Wave-4 dice; fix batch (💬 FAB overlap on Exam Focus, sheet Escape
  key, gtrig cosmetics); worked-method content batch; CRON_SECRET tidy-up
  offer.

## Decisions (2026-08-27 late evening, appended)
- Full Casio face, needed-keys-only wired (her ruling; see above).
- No emulator embed — licence + platform; rebuild instead.
- Exact-first display (stacked fractions/surds) because the real device shows
  them; decimal fallback mirrors the device. quartilesExclusive and comma
  decimals remain canon.


<!-- previous header: # Project status — updated 2026-08-27 (evening) (🔔 NOTIFICATIONS ARE LIVE AND PROVEN ON HER PHONE — setup finished end to end; 📐 2D Trig round 2 rebuilt as step chains with a stacked-fraction builder, sw v76) -->


## 🔔 2026-08-27 (evening) — THE PUSH SETUP, FINISHED AND PROVEN

The PUSH-SETUP walkthrough parked since July is **DONE**. Proof, not hope: a
real notification arrived on her phone and she confirmed seeing it.

    { "ok": true, "mode": "test", "devices": 1, "sent": 1, "removed": 0 }

**What is now live**
- `migration-push-homework.sql` — APPLIED (the three announce columns,
  `last_push_kind`, and `mhq_admin_set_announce`).
- `pg_cron` 1.6.4 and `pg_net` 0.20.3 — installed.
- Edge function `send-push` — deployed by her via the browser editor,
  **verify_jwt = false** (confirmed from the API, not assumed).
- Four secrets set by her: both VAPID keys, VAPID_SUBJECT, CRON_SECRET.
  ⚠️ The VAPID pair is FRESH, generated 2026-08-27 — NOT Circle Quest's. The
  private half has never been in a chat, a file, or this repo.
- `VAPID_PUBLIC_KEY` set in js/push-config.js, so the 🔔 card is no longer
  dormant. sw v76 live.
- Two cron jobs, active and verified placeholder-free:
  `blipwork-morning-homework` at `0 5 * * *` (held homework) and
  `blipwork-blip-reminder` at `0 15 * * *` (evening nudge, then Blip).
- ONE device subscribed: hers. **The kids have not opted in yet** — the next
  real step, and it needs a message from her, not code.

**Three things learned the hard way — all now written into PUSH-SETUP.md**
1. ⚠️ **cron.sql needs FOUR replacements, not two.** Her 07:00 job was perfect
   and the 17:00 job still contained `<PROJECT_REF>` and `<CRON_SECRET>`. It
   would have POSTed to a nonsense URL every evening, silently, forever. Part 7
   now says "four" in bold, and its check looks for leftover placeholders
   instead of merely counting jobs.
2. ⭐ **The CRON_SECRET is the recoverable secret.** She lost hers between
   setting it and needing it again, and thought she had broken something. She
   had not: it is only a shared password between two things she owns. New
   value, overwrite the secret, re-run cron.sql. (The VAPID private key is the
   one that genuinely cannot be recovered — a different animal.)
3. ⭐ **Claude can fire the test itself, and should offer to.** The Test panel
   (renamed from Invoke) needs a hand-typed header and is the fiddliest step in
   the guide. Instead: read the cron job's OWN command, `replace()` the body
   with a test flag, `execute` it. The secret is read and rewritten entirely
   inside Postgres and never enters a chat. It also proves the REAL path rather
   than a lookalike, because it IS the scheduler's command.

**Repair worth reusing:** the broken 17:00 job was rebuilt by copying the
working 07:00 job's command and swapping only the mode — again inside Postgres,
so her secret stayed put. Guarded by a check that the source job had no
placeholders, so a bad job could not be cloned into a second bad job.

**Her ruling:** the active t2 homework was marked `announced_at = now()` so the
07:00 job does NOT tell the class "📚 New homework!" about homework set on the
26th. The first notification a class ever receives decides whether they leave
notifications on, and it should not open with something untrue. Net effect: t2
gets no notification at all; the WhatsApp picture button is the tool for
nudging them about it.

**Dashboard drift, both fixed in the guide:** "Create a function" is now
**Deploy a new function → Via Editor**; "Invoke" is now **Test**.

---

## 📱 2026-08-27 (evening) — HER PHONE PLAY-TEST: 3 FIXES (sw v77, v78)

She played round 2 on her phone the moment it went live and found three
things in about ten minutes. All three shipped the same evening.

1. **⚠️ NOTHING HAPPENED WHEN SHE PRESSED SUBMIT.** Her words: *"nothing
   happened after I clicked submit and it took me a minute to realize I need
   to scroll down"*. A steps question with a diagram is taller than a phone
   screen, so the next step is born below the fold — Submit looks broken, at
   the exact moment the learner has just answered correctly. mountSteps now
   brings each newly-revealed step into view, and the verdict at the end.
   **This fixed every steps round in the app** — the gtrig rounds have had it
   since 2026-08-22 and nobody had said so.
   ⭐ **NEVER TRUST A SMOOTH SCROLL.** The first version of the fix tested
   green on logic and moved the page ZERO PIXELS: `scrollTo({behavior:
   "smooth"})` is animation-driven and is a silent no-op wherever
   requestAnimationFrame does not run — this project's own preview pane
   included (see [[browser-pane-raf-io-dead]]). A scroll that quietly fails
   to happen IS the bug being fixed, so the code re-checks after 350ms and
   jumps instead. Proven both ways: at 375×812 every transition scrolls and
   lands the next step 250–400px down; at 375×2200, where nothing is below
   the fold, it correctly does not move at all.

2. **The known side belongs IN the numerator.** Her correction: *"we put the
   16 on top of the fraction, in the numerator, next to the sin"*. Unbracketed,
   `16 · sin 68° / sin 59°` renders as 16 MULTIPLYING a fraction, because the
   formula renderer takes only the token immediately before the slash. Same
   value, wrong notation — not how she teaches it, not how it is written in an
   exam. Bracketing the numerator fixes it (the renderer already absorbed
   bracketed groups; that is why the `16/(sin·sin)` distractor always drew
   right). Applied to both rearrange steps AND the three worked solutions, so
   nothing on screen disagrees with anything else.

3. **The "Reminders on" banner became a 🔔 in the room header**, between ❓ and
   👥 — "next to the question mark", her words. Once reminders are on, that
   card was a paragraph whose only function was an off-switch, on the screen
   she opens most. That screen no longer scrolls at all; the banner was the
   only thing pushing it over.
   ⭐ **THE OFFER STAYS A CARD, deliberately.** 'on' and 'blocked' are
   STATUSES and fit in an icon. 'off' is not a status, it is an INVITATION,
   and an invitation shrunk to an unlabelled icon is one no child will ever
   accept. Turning off asks for confirmation — it is the only control and one
   tap from a curious thumb.

**⚠️ GITHUB PAGES ERRORED THREE TIMES IN A ROW** (duration 0, message just
"Page build failed", GitHub status all-green). Same signature as the
2026-08-06 saga. Nothing was wrong with the commits — the same tree had built
green minutes earlier. `POST /pages/builds` did not clear it; an EMPTY COMMIT
did. For ~15 minutes the site was a version behind while "git push" had
reported success. **Pushed ≠ live. Always curl the live sw.js version.**

---

## 📐 2026-08-27 — 2D TRIG ROUND 2 REBUILT AS STEP CHAINS (sw v75, then v76)

Her ask: *"I feel like it is too intense. It simply gives the triangle, and then
the kids need to do ALL the steps and just type in the final answer… I think we
should change it so that they build the equation step by step each time."*
Round 2 was the live homework, due the 28th, and only 2 of the class had
finished it. That was her stated reason.

**THE QUESTION AND THE DIAGRAM ARE UNCHANGED** — her explicit instruction. Each
chain is the question's OWN `solution` list, turned from something shown
afterwards into something answered.

- `findSide` → 3 steps; `findThirdSide` and `wordSide` → 4 (they earn the third
  angle first). Shape: [angle] → BUILD → rearrange (mc) → type the number.
- **whichForm and setupRatio are UNTOUCHED** — "The multi-choice questions are
  perfect".
- **The build step is her option B**: assemble, not recognise. tokenpad gained a
  FRAME MODE — a slotted skeleton plus chips, next box glowing. Free-form tokens
  were rejected: seven taps on a phone, two of them a divide and an equals, and
  forgetting the equals would mark a child wrong for punctuation.
- **Marking did not change**: still kind "tokenpad", still checkStep. The
  mirrored set-up is accepted because the sine rule is symmetric; only
  sines-on-top is refused, and the prompt says "sides on top" out loud.
- **Then she asked for a real stacked fraction**, and was right: the mc options
  directly below were already stacked, so the pad was a second spelling of the
  same maths on one screen. Reuses .sfrac/.sf-n/.sf-d — .sf-n's border-bottom IS
  the app's fraction bar. `align-items:stretch` so the bar spans the wider row.

**Four real bugs, none of which reading the code would have found**
1. ⚠️ **Isosceles triangles.** With Â = B̂, sinB̂/sinÂ = 1, so the "sines
   swapped" distractor became character-for-character the correct answer — two
   identical options, one marked wrong. A child tapping right maths and being
   told no. Generators now require three distinct angles.
2. The third angle is the decoy chip, so Ĉ = Â put the same chip on the pad
   twice. Same guard, plus a dedupe in sineSetupStep.
3. ⚠️ **The empty boxes had no border.** The CSS used `var(--line)`, which does
   not exist here — an unknown colour voids the whole `border` shorthand. Found
   by reading COMPUTED STYLE off the live page, never by reading the file. The
   house tokens are `--brd` / `--brd-2` / `--accent`, radius `--r-md`.
4. The filled frame wrapped mid-fraction. Each side of the "=" is now one
   unbreakable unit, so it can only ever fold at the equals sign.

**verify-t2-steps.mjs (NEW)** — 1200 generated questions, every step marked
through the app's OWN checkStep(). Proves each chain is BUILDABLE (every piece
of the answer is actually on the pad — an unbuildable question would be
unanswerable with no way for a learner to tell), both symmetric fills pass,
classic wrong fills fail, no duplicate chips, exactly one correct option with
distinct labels, and the final number matches the sine rule recomputed
independently. Played end to end in a browser at 375px, clean runs and
deliberately-wrong runs.

### ⏳ Pending on Megan
- 📱 1 min [whenever]: close and reopen the app twice to pick up sw v78
  (the scroll fix, the numerator notation and the 🔔 header bell).
- 📱 5 min [whenever, blocks the calculator build]: photograph your Casio —
  one straight-on shot of the whole keypad, one close-up of the function keys
  so the little SHIFT labels above them are readable.

(Cleared 2026-08-27 evening, confirmed by her: round 2 played on her phone
— "looks good"; the stacked fraction and all three play-test fixes verified
on the live site.)

(Cleared 2026-08-27 evening, both confirmed by her: the WhatsApp homework
picture downloads and looks right — "looks adorable" — and the class opt-in
message has been sent. Watch `push_subscriptions` for the kids arriving; until
they tap Allow, only her phone receives anything.)

### Next up
- ⚠️ **SHE HAS "A VERY BIG BUILD" IN MIND** (her words at wrap-up,
  2026-08-27). Unspecified. ASK WHAT IT IS before picking anything else off
  this list — it may reorder all of it.
- **Calculator emulator round 2** — BLOCKED ON HER PHOTOS, and rightly so.
  The in-app calculator today does stats only: no √, no x², no sin/cos/tan,
  no inverses, no DEG mode, no brackets. Three blank keys exist, which is far
  fewer than the brief needs — this is a keypad re-map, not an add. The whole
  point is that learners practise THE EXACT KEY SEQUENCE on HER calculator, so
  guessing where SHIFT-sin sits would teach the wrong keystrokes and be worse
  than having no calculator at all. Her own brief says photograph it first,
  plan, get her nod, then build. She declined a plan skeleton on 08-27
  ("no need, got a very big build in mind").
- Wave-4 dice (AG waits on her 14 F-flags, Probability needs material,
  Measurement engine ruling, Trig Graphs mechanic).
- Next fix batch (💬 FAB overlap on Exam Focus at scrollY 0, sheet Escape key,
  gtrig cosmetics), calculator emulator round 2, worked-method content batch.
- Optional tidy-up she was offered and has not taken: move the CRON_SECRET into
  the database so cron.sql holds no secret and she never has to keep it.
- The step-chain treatment now exists and works. t4/t5 (cosine rule) are the
  obvious next candidates IF SHE ASKS — do not assume. t2 was changed because
  she watched the class stall on it, not because chains are better in general.

### 📌 Decisions (append-only, 2026-08-27 evening)
- **The kids' opt-in is one switch for all three notification kinds, and the
  card's copy says so.** It used to promise only "a nudge when Blip's hungry".
  An opt-in that under-promises is still a lie.
- **A daily reminder may repeat; it must never nag.** The day-7+ wording is the
  safety valve that replaced the old permanent silence.
- **Suppress rather than send a slightly-untrue first notification.**
- **Secrets are read and rewritten INSIDE Postgres, never through a chat.** Both
  the test ping and the broken-job repair used this. Reuse it.
- **Measure the computed style, do not read the CSS.** `var(--line)` looked
  perfectly fine in the file.
- **A status can be an icon; an invitation cannot.** Why the 🔔 replaced the
  ON banner but the opt-in OFFER stays a full card.
- **Never trust a smooth scroll** — verify it moved, and jump if it did not.
- **Pushed is not live.** Three Pages builds failed silently tonight. Curl the
  live `sw.js` before saying anything shipped.
- **Her play-test found more than the harnesses did.** 1200 generated
  questions and 25 automated checks all passed on a round whose Submit button
  appeared to do nothing. Machine checks prove the maths; only a person on a
  real phone proves the round is usable.

---

# (previous head) Project status — updated 2026-08-27 (🔔 NOTIFICATIONS — new-homework push + the Blip nudge made DAILY, sw v74 LIVE but DORMANT; migration written, NOT run; the PUSH-SETUP walkthrough is the only gate left)

## 🔔 2026-08-27 — THE NOTIFICATIONS BUILD (her ask, commit `9b84686`, sw v74)

Her ask, verbatim: *"the kids are asking for daily notification reminders,
maybe every time blip needs his cookie and when new homework is assigned"*.
Three kinds of notification now, ONE opt-in switch, still ONE PER LEARNER
PER DAY.

**Her three rulings this session** (asked before building, answered mid-build):
1. Blip nudges **daily**, not the old transition-only days 3/5/6.
2. Homework set late **holds until the next morning**.
3. The **evening "still to do" nudge** is wanted as well.
4. And, asked separately: **"homework beats blip"** when both want the same day.

**What shipped**
- **Blip is daily.** `levelForDaysUnfed` speaks every day from day 3, and the
  permanent day-7 silence is GONE. ⚠️ The reason that silence existed has not
  gone away — a daily alarm to a disengaged kid is how you get notifications
  blocked forever — so it is answered in the WORDING instead: from day 7 the
  message stops escalating and becomes two soft no-pressure variants that
  alternate. **If notifications start getting switched off, that is the knob.**
- **📚 "New homework!"** the moment she saves in admin. admin.js calls
  send-push with the ADMIN PASSWORD (`mhq_admin_ok_rpc`, the lock paper-admin
  already uses) — the CRON_SECRET never touches a browser, and no new secret
  exists anywhere. Outside **07:00–19:00 SA** it HOLDS: `announced_at` stays
  null and a NEW 07:00 cron job drains the queue in the morning.
- **Evening nudge** at 17:00 the day before a due date, only to learners with
  no `box_grant` for that assignment — the same "done" test mhq_get_state uses.
  Needs no "already nudged" column: due_on = tomorrow is true on exactly one day.
- **The opt-in card's wording changed.** It promised "a nudge when Blip's
  hungry"; it now names homework out loud. A child who tapped it for Blip and
  then got buzzed about maths would be right to feel tricked.
- **cron.sql now schedules TWO jobs** (07:00 morning, 17:00 daily).

**⚠️ IT IS LIVE BUT DORMANT.** Every new path is gated on `VAPID_PUBLIC_KEY`,
still `""`. Nothing calls the new RPC or the edge function until PUSH-SETUP.md
is worked through. That is why it was safe to push AHEAD of the migration —
the usual ship-skill handshake was consciously skipped for that reason.

**The migration obeys the copy-forward law by not copying anything forward.**
`migration-push-homework.sql` is ADDITIVE ONLY: three nullable columns on
`assignments`, one on `push_subscriptions`, one new RPC. It redefines NOTHING —
`mhq_admin_set_assignment` is left exactly as it is, and admin.js makes a
second additive call instead. Validated against LIVE inside a **rolled-back
transaction** (4 columns, search_path pinned, anon execute, wrong password
rejected → 'auth'), then live re-checked: untouched, 0 columns added.

**Verification — and the bug it caught**
- **verify-push.mjs (NEW, 105 checks).** It does NOT test a copy: it SLICES the
  marked pure block straight out of `send-push/index.ts` and runs it under
  Node's type-stripping. Marker comments in that file are load-bearing; the
  harness exits loudly if they or any named decision go missing.
- **It found a real bug.** The notification said *"by 3 September"* while the
  learner's pinned card says *"by 3 Sep"*. Same day, two different-looking
  answers. Now compared against `js/assignment.js`'s own `dueLine` over 370
  dates — the app is the source of truth; copy it, don't improve on it.
- All five admin outcomes driven in a real browser (sent-plural, sent-singular,
  held-till-morning, nobody-subscribed, and function-not-deployed → silent,
  homework still saves). Both card states clean at 375px. verify-wrap
  (304962) and verify-exam-modules (7374) still green.
- **NOT proven, and cannot be locally:** that a notification reaches a phone.
  That needs the keys, the deployed function and a real device — Part 8.

**Known, accepted:** if the sender dies mid-announce, `announced_at` stays null
and the 07:00 job may announce again — at-least-once. A kid could see it twice.
Rare, capped by the one-a-day budget, left alone rather than adding machinery.

**Live-verified 2026-08-27:** Pages built green on `9b84686`; the live site
serves sw `mhq-v74`, the new admin code, the new card wording, and
`VAPID_PUBLIC_KEY = ""` (i.e. correctly still dormant).

### ⏳ Pending on Megan
- 💻🌐 **25 min [blocking]: the PUSH-SETUP.md walkthrough** — the ONLY gate
  left before the kids get notifications. Keys → 4 secrets → 2 Supabase
  toggles → paste the function → run 2 migrations → run cron.sql → test on
  your own phone. Do it WITH Claude; it is all dashboard clicking.
- 🌐 1 min [whenever]: admin → Today's homework → "⬇ Picture for the WhatsApp
  group" → check the PNG lands in your downloads. (Design already approved.)
- 📱 1 min [whenever]: close-and-reopen the app twice (sw v74).

### Next up
- 📐 **Another 2D Trig round** — her ask this session, discussed after the
  notifications. The chapter has t1–t7 today, ending on "Mixed problems"; t8
  needs HER call on the topic (do NOT guess her content).
- Carried: next fix batch (💬 FAB overlap on Exam Focus at scrollY 0, sheet
  Escape key, gtrig cosmetics), wave-4 dice (AG waits on her 14 F-flags,
  Probability needs material, Measurement engine ruling, Trig Graphs
  mechanic), calculator emulator round 2, worked-method content batch.

### 📌 Decisions (append-only, 2026-08-27)
- **Notifications: one per learner per day, homework > nudge > blip.** Her
  words: "homework beats blip". Expressed as ONE predicate,
  `outranksDailyBudget()`, read at all three call sites — the rule has exactly
  one place to be read, changed or tested.
- **Nothing is ever sent 19:00–07:00 SA.** Her "hold off until the next
  morning". The hold has no queue table: `announced_at is null` IS the queue.
- **A daily reminder may repeat; it must never nag.** The day-7+ wording is
  the safety valve that replaced the old permanent silence.
- **One opt-in switch covers all three kinds, and its copy says so.** An
  opt-in that under-promises is still a lie. If a fourth kind is ever added,
  that copy changes with it.
- **Additive-only beats a careful redefinition.** The cleanest way to obey the
  copy-forward law is not to copy anything forward — new columns + a new RPC,
  and the existing function untouched. Also avoids the overload trap (extra
  parameters would create a SECOND function, not replace the first).
- **Edge-function logic is tested by SLICING the real file**, not by keeping a
  parallel copy. PUSH-SETUP has her PASTE index.ts into the Supabase editor,
  so it must stay ONE file — a `./logic.ts` import would never reach the
  server. Marker comments make the slice safe.
- **Duplicated learner-facing wording must be diffed against the app**, not
  eyeballed. The "3 September" vs "3 Sep" bug is why verify-push compares
  every date against `js/assignment.js` rather than against a fixed list.

---

# (previous head) Project status — updated 2026-08-26 (📕 HOMEWORK RED BOOK restored — mhq_get_state had lost assignment/boxes/trinkets on 08-21; full copy-forward audit of ALL 72 live functions: everything else clean)

## 📕 2026-08-26 — the invisible homework (fixed, migration `restore_state_keys`, NO sw bump — server-only)

Her report: homework set in admin ("2. Sine rule: sides", due 08-27) but no
floating red book in Blip's room. **The book was innocent — the learner app was
never told.** `migration-cq-bridge.sql` (2026-08-21 14:02) redefined
`mhq_get_state` from a pre-phase-3 base, and dice + mood-cravings (same day)
copied the gap forward. Since 08-21 the learner payload was missing THREE keys
the client still reads: `assignment` (hub homework card + desk badge), `boxes`
{pending, mystery} (treasure box UI), `trinkets` (the shelf). The kids joined
08-24, so for them these features had simply never shown. EARNING was intact
the whole time (mhq_submit_quest kept box_grants + milestone_grants) — only the
showing was lost. Megan's own Lv-10 mystery box sat invisible since 08-21.

**Fix:** current live body + the three restored blocks
(supabase/migration-restore-state-keys.sql, applied). Proven end-to-end with a
throwaway learner inside a rolled-back transaction: payload carries
assignment{t2, done:false, her note}, boxes, trinkets, and all newer keys
(tray/mood/craving/cqLinked/dice) untouched. SECURITY DEFINER + pinned
search_path + grants unchanged. No client change — the app already renders all
three. Learners see the red book + homework card on their next app open.

**Full audit (her ask: "make sure nothing else got lost")** — every one of the
72 live functions hash-compared against every version in every migration file:
- **The only live loss was mhq_get_state** (fixed above). All feature markers
  verified live: submit_quest pays homework + milestone boxes; open_box knows
  milestone/trinket/mystery; equip has all room slots; exam pay 50 present;
  funfun recomputes via _mhq_dice_xp @ 0.7 bar; admin_data has
  assignment/doneCount/dicePlays; feedback anonymity intact.
- **schema.sql (the mirror) was itself stale**: its mhq_submit_quest was the
  OLD pre-phase-3 body — almost certainly the stale base the 08-21 rebuild
  copied from. Mirror re-synced from live (submit_quest materially, 7 more
  cosmetically); now hash-identical to live for 49 functions. The other 9 live
  bodies are comment-trimmed foreman-applied variants of the newest repo text
  (semantics verified equal by marker).
- Client ↔ live: all 39 RPCs the app calls exist; all 3 edge calls exist;
  paper-seed confirmed a 410 tombstone; papers bucket private, 0 storage
  policies, 8 rows = 8 objects (the B papers, added via paper-admin). Quests
  table ↔ config.js: 93 = 93 both directions. app_config keys all present.
  Advisors: 0 errors (warns = the known by-design anon-RPC classes).
  mhq_signup absence is deliberate (roster-login drop). The exam_*/keepalive
  functions belong to sept2024-check + the keepalive pinger sharing this
  Supabase project — blipwork never touches them.
- NOT a loss, already-known parked item: push reminders (pg_cron never
  installed, cron.sql placeholders unfilled, 0 subscriptions) — that's the
  PUSH-SETUP walkthrough still waiting, as recorded below.

## 📕 (same evening) — the book stands ON the desk now (sw v72, commit `6e97b36`)

Her phone showed the restored book floating in mid-air off the desk's corner.
Root cause: the 08-09 offset was a judgement call the build note itself said
was "worth one look on her phone before it ships" — and that look never
happened, because homework was never active between the room build (08-09)
and the state-key loss (08-21). Tonight was the badge's FIRST real render.
New offsets `{widthPct:21, right:25, top:5}` composited against ALL FOUR desk
arts (basic/techy/princess/nerdy — the badge rides whatever desk is equipped)
and DOM-verified with the real furnitureLayer code, not just the compositor.
verify-store's get_state mirror-check retargeted to
migration-restore-state-keys.sql (the new carrier in the cq-bridge → dice →
mood-cravings → restore chain); **4040/4040 green**. Live-verified: Pages
serves sw v72 + the new offsets.

Also answered (her question): "Replace homework" NEVER makes two — the DB's
partial unique index allows one active row. But a replacement is a NEW
assignment identity: done-ticks reset, and a learner who already passed can
earn a second box by passing again. Fine at this scale; just know it.

## 💬 (same evening) — WhatsApp homework picture (sw v73, commit `7231f53`)

Her ask: a shareable "you have homework" PNG for the class WhatsApp group.
New button under admin → Today's homework: **"⬇ Picture for the WhatsApp
group"** — only visible while homework is set. Draws the CURRENT assignment
as a 1080×1080 System-Window card (canvas, client-side): her red book art,
"You have homework!", quest + chapter in the chapter's colour, the gentle
due line (dueLine now EXPORTED from js/assignment.js so the picture can
never say something the learner's card doesn't), her note in quotes, and
"Open Blipwork — it's pinned at the top". No emoji in the drawn text
(canvas kerning around colour emoji is unreliable — first render proved
it); shrink-to-fit guards on the quest line and the 80-char note. Verified
by capturing the real button's output PNG and LOOKING at it; verify-store
green (~4039). Replacing homework and re-downloading bakes the new details
automatically.

### ⏳ Pending on Megan
- 📱 1 min [whenever]: close-and-reopen the app twice (sw v73) — the red book
  should now STAND on the desk. The homework card + your 🎁 level-10 mystery
  box (invisible since the 21st) are already there from the morning's fix.
- 🌐 1 min [whenever]: admin → Today's homework → "⬇ Picture for the WhatsApp
  group" → check the PNG lands in your downloads and share it to the group.
  (She saw the sample card in-session 2026-08-26 — "very cute! i love it!" —
  the design is APPROVED; only the download-on-her-machine step is unproven.)

### Next up
- Nothing queued from today — the day was fix + audit + the WhatsApp card,
  all shipped. Carried from earlier sessions: next fix batch (💬 FAB overlap
  on Exam Focus at scrollY 0, sheet Escape key, gtrig cosmetics), wave-4
  dice (AG waits on her 14 F-flags, Probability needs material, Measurement
  engine ruling, Trig Graphs mechanic), calculator emulator round 2,
  worked-method content batch, PUSH-SETUP walkthrough (~25 min together).

### 📌 Decisions (append-only, 2026-08-26)
- ⚠️ THE COPY-FORWARD RULE IS NOW A LAW: before redefining ANY live function,
  diff against the LIVE definition (`pg_get_functiondef`), never against
  another migration file and never against schema.sql on trust. schema.sql is
  re-synced from live in the same commit as any function change.
- Audit method that found this (keep for reuse): md5 of live `prosrc`
  (CR-stripped) vs the body between the $$ of every definition in every
  supabase/*.sql, newest-per-function; then feature-marker `position()` checks
  for the no-match set. Script pattern lives in this session's scratchpad;
  cheap to rebuild.

---

# (previous head) Project status — updated 2026-08-25 (evening) (🍊 THE GIANT ORANGE fixed + shipped, sw v71 — a kid's screenshot, same-day turnaround)

## 🍊 2026-08-25 (evening) — the stranded drag-ghost (fixed, sw `mhq-v71`, commit `0f6efd0`)

A learner's screenshot showed a full-size orange frozen over the closet in
Blip's room ("is that supposed to happen?"). Diagnosis, proven with a
before/after reproduction: **feedFood's eating-moment refresh rebuilds the
room ~2s after a feed; if the kid is already dragging the NEXT tray tile,
the rebuild deletes the tile and its pointerup listeners with it** — but the
drag ghost lives on `document.body`, so it outlived the screen, frozen at
the finger's last position (harmless; close-and-reopen clears it). The
SMALL orange on the floor in the same screenshot was the craving bubble
working as designed (Terminator craved oranges that day).

Fix: drag-feed.js's mid-drag listeners moved onto `window` (with a
pointerId guard so a second finger can't steer the drag) — never move them
back onto the handle; plus renderBlip sweeps stray `.feed-ghost` nodes and
clears `body.feeding-drag` on every render. Two never-relax checks added to
verify-store's drag section (mid-drag removal + second-finger isolation);
harness 4028 → **4035**, all green. Old code failed the new repro, new code
passes. Live-verified: sw v71 served, both fixed files live, 0 console
errors on boot.

### ⏳ Pending on Megan
- 📱 1 min [whenever]: tell the kid the frozen orange is harmless — close
  and reopen the app and it's gone; the fix reaches everyone on v71.

---

# (previous head) Project status — updated 2026-08-25 (⚠ semicircle leak in Fun Functions quest 5 FIXED + shipped, sw v70; the kids had been meeting Technical Maths graphs since 08-23)

## ⚠ 2026-08-25 — the Grade 11s were seeing SEMICIRCLES (fixed, sw `mhq-v70`)

Found from the graph-quest side while making the standalone's `?nosemi=1` link stick
for a second Technical Maths-free learner. **`q5-signs.js`'s `productSign` called
`randSemicircle()` with no gate at all**, so "Plus en minus" drew a semicircle in
**12,3% of its rounds — half of every play of quest 5** — even though funfun-play.js
passes `semicircles:false`. Live here from the mount on 08-23 until today. Semicircles
are Grade 12 Technical Maths; the IEB Grade 11s do not do them.

Every other direct `randSemicircle()` call site was correctly gated (q3's three are
`techOnly` skills, q7's sits behind `TECHOK`, qF's behind `familiesFor()`). q5 was the
only leak.

**Why both harnesses stayed green:** each tested the flag by reading the question TEXT
for "halfsirkel"/"semicircle"/"x² + y²", and q5's product rounds call their two curves
"f" and "g" and never name the shape. The words were clean; the picture was not.
`verify-funfun.html` now scans the DRAWN curves of all 15 quests (210 deals) —
**never-relax**, and it lives in THIS repo so a bad sync from graph-quest cannot
quietly put the leak back. Harness 215 → **216**.

Fixed in graph-quest (commit `91bf32b`), carried here by `tools/sync-to-blipwork.py`
— `js/funfun/` is GENERATED, never hand-edited. Green after the sync:
verify-funfun 216/216, verify-funfun-backend 160/160, verify 54/54.

# Project status — updated 2026-08-24 (evening) (💬 FEEDBACK + 📄 PAPERS LIVE on sw v69 — the kids' two asks, shipped same day; app is GO for the kids)

## 🌙 2026-08-24 (evening) — KIDS-READY AUDIT, PILL FIX (v68), FEEDBACK + PAPERS (v69)

Three things in one session, in order:

**1. Pre-launch audit (her ask: "anything that will break before I send it to my
kids?")** — all green: advisors 0 errors (the anon-RPC WARNs are the app's design),
roster exactly 20, exam pay 50/5 confirmed in the live function, sw precache
complete. Verdict delivered: send it. Only closed round at the time: eq9.

**2. Hub pill fix, sw v68 (commit `9966664`)** — she closed Statistics/Finance/
Probability for her kids and the chapter cards still wore the hardcoded green
OPEN chip. The pill now reads the live open-count: ≥1 round open → green "Open",
none → grey "Soon" (matches the "Opening soon" line). Live-verified. Also
CONFIRMED (not changed): a chapter with zero open rounds shows NOTHING inside —
the dice card too; renderChapter's early return guarantees it. The "dice never
gated" rule only applies inside a chapter with at least one open round.

**3. 💬 Feedback + 📄 Papers (her "go ahead and build it"), build commit `575540c`
(1 Opus builder, ≈0.32M, brief sessions/FEEDBACK-PAPERS-BRIEF.md), ship commit
`f8a8f2e`, sw v69.** What the learners get:
- A 💬 button on every logged-in screen → "Send a note to your teacher", named
  (default) or anonymous. ⚠️ ANONYMITY IS REAL: an anonymous row stores NULL
  student_id + NULL display_name — nothing to trace, ever. Everyone still
  authenticates (spam-proof). Context ("play:gt5") rides along either way.
  On play/examPlay/funfunPlay the button is an in-flow pill ("💬 Tell your
  teacher") because a fixed circle always lands on a full-width control at 375px.
- A 📄 Papers hub tab (beside Circle Geo): grouped list, Open → 60-min signed
  URL from the paper-url edge function. PDFs live in the PRIVATE `papers` bucket
  (zero storage policies; edge functions with the service role are the only
  route to a byte). The repo never holds a PDF.
- Admin: Feedback section (unread count, "Anonymous" rows, context chip, mark
  read) + Papers section (list, Remove, title/topic/PDF upload → paper-admin).

**Server work, all applied/deployed by the foreman and sanity-verified:**
migration `feedback_papers` (bucket private ✓, zero papers policies ✓, wrong-pw
refusals ✓, wrappers mhq_auth_ok/mhq_admin_ok_rpc sealed to service_role ✓,
search_path pinned on all six ✓, tables unreachable by anon ✓). paper-url +
paper-admin deployed (verify_jwt on). **The two September practice papers are
UPLOADED** (Sept-T1/T2-Practice-QP from Eksamen Vraestelle\Gr11 IEB Nov\Sept
Practice, byte-exact, titled "September Test 1/2 — Practice Paper" under
General) — via a tokened ONE-TIME seeder function that is now redeployed as a
410 (her admin password never passed through chat). Probes: public URL on a
private object → 400; paper-url wrong creds → auth; dead seeder → gone.

**Foreman review (own eyes, not the builder's say-so):** verify-feedback-papers
185/185 · verify-store 4033 all green (clean-cache cure applied) · full 375×812
walk — hub FAB clear at 5 scroll offsets, play-screen pill in-flow and last,
named send stored WITH name, anon send stored with NOTHING, papers stub +
offline toast, admin sections render. Live after push: sw v69, both flags true,
FAB + Papers tab on the live hub, 0 console errors.

### ⏳ Pending on Megan
- 📱 3 min [whenever]: close-and-reopen the PWA twice (v69) → 💬 send one named
  test note → 📄 Papers → open a practice paper (the signed-URL download is the
  one path only a real login can prove — everything else is verified).
- 🌐 1 min [whenever]: admin → Feedback (see your note, mark it read) + Papers
  (see the FOUR entries listed).

### Update (same evening): her two follow-ups DONE
- **The two practice MEMOS are uploaded** (her "yes, upload the memos too") —
  same tokened-seeder pattern, neutralized again after. Papers now holds 4
  entries (4 rows, 4 objects, byte-exact): each memo sorted directly under its
  paper (sort 10/11/20/21).
- **eq9 is OPEN** — she opened it herself in admin; verified is_open = true on
  live. Every round in the app is now open.

### Next up
- Next fix batch: fixed 💬 overlaps the Level 4 tile on the Exam Focus grid at
  scrollY 0 (nav tile, recoverable — builder measured it); sheet's Escape key
  can go dead after close-and-reopen (desktop only); the gtrig cosmetics list
  from the wave-3 report.
- schema.sql funfun mirror gap → spawned as a task chip (2026-08-24).
- Carried: wave 4 dice (AG/prob/meas/tgraph), calculator buttons (kids asked).

## 📌 Decisions (append-only, 2026-08-24 evening)
- Hub pill reads the live open-count; grey "Soon" when a chapter has no open
  rounds (her find — she was the first to ever close one).
- Dice stays reachable ONLY via a chapter with ≥1 open round (existing
  behaviour, now documented as the ruling: fully-closed chapter = nothing).
- Feedback anonymity is storage-level: an anonymous note keeps no identity, and
  the admin copy says so in plain words. Everyone authenticates to send.
- Papers live behind login: private bucket + service-role edge functions; PDFs
  never enter the public repo. List RPC never exposes storage paths.
- One-time seeding pattern for uploads-on-her-behalf: tokened throwaway edge
  function, neutralized to 410 immediately after — her admin password is never
  typed into chat.

---

# (previous head) Project status — updated 2026-08-24 (afternoon) (🎲 DICE WAVE 3 SHIPPED — General Trig dice LIVE on sw v67; Janko removed from the roster)

## ☀️ 2026-08-24 (afternoon) — SHIP + LIVE-VERIFIED (her "you can ship it") + JANKO REMOVED

Her three same-turn rulings, all in before the flip:
- **gt3.quadrantal IN** — "fine as a drill"; the permanent 3-option ask is accepted.
- **gt6.chip3 IN, decoy AS WRITTEN** — "keep it, they lose marks if they don't show
  the reduction". Do not reword it.
- **Janko removed from the live roster** (her ask): deleted via the same statement the
  dashboard's remove runs; he had 0 XP, 0 progress, 1 auto-created blip row
  (cascade-cleaned). Verified after: 0 janko rows anywhere. The 08-23 pending item
  "remove Janko" is DONE.
- **Lize removed too** (her follow-up ask, same session): same statement, same shape
  (0 XP, 0 progress, 1 blip row cascade-cleaned), verified 0 rows left. Roster now
  **20** (19 learners + her megzieberr account).

Pool went 65 → **67 entries** (harness ledger re-closes with 0 pending); `DICE_CHAPTERS`
+ gtrig, sw → **v67**; commits `424c385` (ship) after `0c4d11d` (build), pushed.
**Live-verified in the browser, not just curled:** Pages serves sw v67 / the pool file /
the flag; on the live site under `?local=1` (offline backend, no learner rows) the 🎲
card sits on General Trig "Always open", a real 5-question round dealt, question 1
(tap-the-quadrant, gt2.onlyOne) answered correct, +15 XP FIRST TRY paid, scrollW 375,
feedback matched the pool. One transient 503 in the console, gone from the network log
(all 200s) — the same benign CDN-propagation blip as the last two ships.
Harness runs after the 67-flip, all mine on a clean cache: verify-dice-gtrig 141/141 ·
verify-store 4034 · (earlier, same session: verify-gtrig ~1.037M fully green ·
verify-dice 134 · verify-dice-func 89).

### ⏳ Pending on Megan
- 📱 5 min [whenever]: close-and-reopen the PWA twice (sw v67), then one 🎲 General
  Trig round on the phone — feel a steps chain and the 5-question length.
- (carried) 📱 the wave-2 phone rounds (Equations / Exponents & Surds / Functions)
  if not yet done.

### Next up
- Wave 4 candidates: Analytical Geometry (digest done, waits on her 14 F-flag
  answers), Probability (needs her material for its METHODS digest), Measurement
  (engine ruling), Trig Graphs (Soek-die-fout mechanic in graph-quest).
- Flagged in the build report, pre-existing, none touched: gt2.wheelWord +
  gt6.threeBoxes reveal their own answer (free marks dealt cold); gt10.readRatio's
  reciprocal decoy is an unreadable 3-level fraction stack; method panel opens with
  "Answer:"; a gt8 step hint can print twice. Candidates for the next fix batch.

## 📌 Decisions (append-only, 2026-08-24 afternoon)
- gt3.quadrantal's permanent 1-in-3 is accepted as a drill (her ruling).
- gt6.chip3's arguably-true decoy stays AS WRITTEN — the wrongness is skipping the
  reduction; learners lose marks for that in an exam (her ruling).
- ⚠️ Local-harness verification now has a THREE-part cure, all required before
  trusting any harness page on the bare local server: unregister the service worker
  + delete CacheStorage + `fetch(file, {cache:"reload"})` over EVERY served file
  (walk the directory listings). This session saw 3 phantom fails on an already-
  fixed bug from the heuristic HTTP cache alone, after the sw was already gone.

---

# (previous head) Project status — updated 2026-08-24 (midday) (🎲 DICE WAVE 3: GENERAL TRIG BUILT + FOREMAN-REVIEWED, LOCAL ONLY — ship waits on her word)

## 🎲 2026-08-24 (midday) — GENERAL TRIG DICE POOL (Fable foreman, 1 Opus agent under her "you can delegate an agent", commit `0c4d11d`)

Agent spend ≈ 0.32M Opus, inside the ~0.5M estimate. **Committed LOCALLY only —
nothing pushed, `DICE_CHAPTERS` untouched, sw still v66, no SQL (dice is pure client).**

**The pool** (`js/quests/dice-gtrig.js`): **65 entries** = 93 audited skills − 19
collapsed duplicate-generator slots − 7 (gt1 out, her go on audit rec C: gt2+gt3 in)
− 2 pending her (below). `kind = skillId`; every `gen()` reused verbatim so all 44
CARE guards ride along; `roundLength = 5` (foreman call — a gtrig question is up to
eight taps; house-median 7 is a one-character change). Method rule POOL-SIDE per the
audit: no 📖 on any steps chain (the link renders before step 1 and would hand over
the whole chain); 15 non-steps entries with real working carry it. No shared player
file touched (only `dice-pools.js` registration + one pre-approved assertion fix).

**Foreman review (all fresh, on a CLEAN cache):** verify-dice-gtrig **141/141** ·
verify-gtrig **fully green for the first time** (~1.037M checks, 0 console errors —
the stale 4→54 exam-card count was the build's one pre-approved fix) · verify-dice
134/134 · verify-dice-func 89/89 · crops read (steps chains, quadtri sketch, "noref"
tapcross, results card — all clean at 375px, roundLength 5 visible).
⚠️ Local-harness trap hit AGAIN, worse than before: a stale **sw (mhq-v65)** still
controlled localhost:5191 AND the browser's heuristic HTTP cache served pre-fix
modules even after the sw was unregistered — verify-dice-func showed the already-
fixed 6-decimal intercept bug as 3 phantom fails. Cure: unregister sw + delete
CacheStorage + `fetch(f, {cache:"reload"})` over EVERY file (walk the bare server's
directory listings), then reload. Do all three before trusting any local harness.

**Held out of the pool pending her one-liners (each a one-line re-add in KEEP):**
- `gt3.quadrantal` — can only ever offer 3 options (values are −1/0/1); fine as a
  drill or leave out?
- `gt6.chip3` — one decoy (`[sin A°]² = sin²A°`) is arguably true as written; its
  wrongness is "you didn't reduce first". Reword, keep, or leave out?

**Flagged by the build, pre-existing, none touched** (full list in
`sessions/DICE-GTRIG-BUILD-REPORT.md`): gt2.wheelWord + gt6.threeBoxes show their
own answer in their reveal frame (free marks when dealt cold); gt10.readRatio's
reciprocal decoy renders as an unreadable three-level fraction stack (crop + zoom
saved in tools/_out/dice); the always-available method panel opens with "Answer:";
a gt8 step hint can print twice after a failed submit.

### ⏳ Pending on Megan
- 💬 1 word **[blocking]**: "ship" → I flip `DICE_CHAPTERS` to add gtrig, bump sw to
  v67, push, live-verify. No SQL.
- 💬 2 one-liners [whenever]: gt3.quadrantal in/out + gt6.chip3 reword/keep/out (above).
- 📱 5 min [whenever, after ship]: one 🎲 General Trig round on the phone (sw v67;
  close-and-reopen the PWA twice first) — feel a steps chain and the 5-question length.

### Next up
- The ship (above). Then wave 4: Analytical Geometry (digest done, waits on her 14
  F-flag answers), Probability (needs her material for its METHODS digest),
  Measurement (engine ruling), Trig Graphs (Soek-die-fout mechanic in graph-quest).
- Her carried items from wave 2: gtrig discovery ruling is now SETTLED (C); the AG
  F-flags and the worked-method content batch still open.

## 📌 Decisions (append-only, 2026-08-24 midday)
- gt1 stays OUT of the dice pool; gt2 + gt3 are IN (audit §6 option C — her go via
  "you can delegate... just build", after the recommendation was put to her twice).
- gtrig dice `roundLength = 5`, not the house-median 7 (a gtrig question is up to
  eight interactions; rounds should feel comparable across chapters). One-character
  revert if she prefers 7.
- The method link is pool-side for gtrig: never on a steps chain until js/play.js
  gates it; the wrong-answer panel still shows the full solution.
- `reduceThenRead()` stays out of every pool (her 2026-08-22 cut, re-ratified).

---

# (previous head) Project status — updated 2026-08-24 (morning) (🎲 DICE WAVE 2 SHIPPED — sw v66 live, Equations/Exponents & Surds/Functions all playing on the live site)

## ☀️ 2026-08-24 (morning) — SHIP + LIVE-VERIFIED (her "Yes, you can ship")

`DICE_CHAPTERS` flipped to add `eqn`/`exp`/`func`, sw bumped to v66, verify-store
4034/4034 clean after the flip, committed (`df17cc5`) and pushed. GitHub Pages built;
`sw.js` serves `mhq-v66` live, all three new pool files 200. **Live-verified in the
browser, not just curled:** opened Equations & Inequalities on the live site under
`?local=1` (offline backend, no learner rows touched), the 🎲 Dice round card is
"Always open", a real round dealt `x^(1/7) = 4/9` (a fresh eq9 roll), answered it,
graded correct, +15 XP paid, feedback text matched the pool exactly. One transient
console 503 seen and re-checked after a hard reload — not reproducible in the network
log (everything else 200), matches the same benign CDN-propagation pattern logged at
the last ship, not caused by tonight's change.

### ⏳ Pending on Megan
- 📱 5 min [whenever]: close-and-reopen the PWA twice (sw v66), then one 🎲 round each
  in Equations, Exponents & Surds, Functions on your own phone (foreman only walked
  Equations, in-browser).
- 💬 a few one-liners [whenever]: gtrig dice — gt1–gt3 discovery rounds in or out (my
  recommendation: gt2+gt3 in, gt1 out)? + the AG digest's 14 F-flags when she has coffee.

---

# (previous head) Project status — updated 2026-08-24 (early hours) (🎲 DICE WAVE 2 BUILT + FOREMAN-REVIEWED, LOCAL ONLY — Equations, Exponents & Surds, Functions pools ready; General Trig audited; Analytical Geometry DIGESTED. Ship waits on her word)

## 🎲 2026-08-23/24 (overnight) — DICE WAVE 2 + TWO SCOUT JOBS (Fable foreman, 5 parallel Opus agents under her /go "run the three green chapters, audit the general trig and maybe digest Analytical Geometry")

Agent spend ≈ 1.67M Opus (EQ 0.40 · ES 0.36 · FN 0.35 · GT-audit 0.27 · AG-digest 0.29),
inside the ~2.5M estimate she approved. **Committed LOCALLY only — nothing pushed, no
migration needed (dice is pure client). The ship is one word away (see Pending).**

**The three pools (each foreman-reviewed: my own harness runs + my own 375px crop reads):**
| chapter | id | entries | kinds | roundLength | method links | harness (my run) |
|---|---|---|---|---|---|---|
| Equations & Inequalities | `eqn` | 68/78 (8 STATIC + eq9's 2 teach-first out) | 67 | 8 | 0 | dice-eqn 151 · eq 25 + 31 200 gens + 1 200 sketches |
| Exponents & Surds | `exp` | 43/52 (9 STATIC out) | 39 | 6 | 0 | dice-exp 78 · exp 8 + 20 800 gens |
| Functions | `func` | 40/40 (audit said 38 — §7 missed fn3.expRange + fn5.compareBoundary) | 40 | 6 | 2 | dice-func 89 + 49 796 verifyFunction asserts · func 75 + 6 000 gens |
Stats verify-dice 134/134 unchanged after every session (my runs). scrollW 375 on every
crop across all three chapters; zero page errors.

**CARE parametrising (the wave-2 rule):** 30 skills now roll that were fixed numbers —
eq 11 (the 12th, eq7.flipApply, was already parametric), es 19 (pool 24 → 43, the audit's
prediction exactly). Wording/mechanic/teaching point kept everywhere; es2's ten traps and
four fix-its keep the SAME misconceptions with rolled numbers. Functions needed none —
its 16 CARE were guard-carrying figure gens that ride along verbatim. Static harnesses
green before AND after with zero assertion changes (they were fully generative).

**Session finds, each fixed in-chapter and re-proven:** fn line sketches printed
6-decimal intercepts (~1 in 5 rolls; label now 2dp + lineIntercepts forces whole-number
x-intercept); es likeSurds could print "1√a" (coefficient guard b ≥ 2); eq expSameBase
decoy printed "by 3 3 times" (count now a word: "by 3 twice").

**🔍 General Trig audited for dice** (`sessions/DICE-AUDIT-gtrig.md`): 93 skills — 49
CLEAN, 44 CARE, 0 STATIC, **0 blocked**: the dice player is type-agnostic (zero q.type
hits in dice.js/dice-play.js/play.js — mountQuestion renders everything, verified).
Pool shape when built: 74 entries, roundLength 7. One real gap: "📖 Show me the method"
would spoil a steps-chain (renders before step 1) — one-line play.js gate, or no methods
on chains. Pre-existing find: verify-gtrig.html:1379 hardcodes "exactly 4 skill cards"
(now 54) — the ONLY red in 1 037 165 checks, Exam Focus grew past it.

**📍 Analytical Geometry DIGESTED** (`METHODS-analytical.md`, 1 266 lines): her 31-page
PDF (the "228 pages" in the attach header was bad metadata — I verified 31 myself) → 29
named methods, every one page-cited, + her vocabulary appendix, 14 F-flags, and a
"Digest vs app" section. I spot-checked p16/p24/p25 against the digest myself — exact.
**The AG dice/exam blocker is now CLEARED pending her F-flag answers.** Headlines: ag6
(7 skills, triangle areas via altitudes) teaches a method her notes never use (hers:
prove the right angle, ½ × the two ⊥ sides — F10); ag5's perpendicular-bisector round
has no grounding past one definition card (F5); equation-of-line, 4th-vertex, angle-at-
a-vertex, prove-quads (9 of her 10 cards) and quad areas are in her notes but absent
from the app.

### ⏳ Pending on Megan
- 💬 1 word **[blocking]**: "ship" → I flip `DICE_CHAPTERS` to add eqn/exp/func, bump sw
  to v66, push, live-verify. No SQL.
- 📱 5 min [whenever, after ship]: one 🎲 round each in Equations, Exponents & Surds,
  Functions on the phone (sw v66; close-and-reopen the PWA twice first).
- 💬 a few one-liners [whenever]: gtrig dice — gt1–gt3 discovery rounds in or out (my
  recommendation: gt2+gt3 in, gt1 out)? + the AG digest's 14 F-flags when she has coffee.

### Next up
- **The ship** (above), then wave 3 candidates: gtrig (audited, ready, needs her
  discovery-rounds ruling + the steps-chain method gate), Analytical Geometry (digest
  done — needs her F-flag answers, then pool + possibly `calc` enabled for the chapter,
  since AG currently ships mc-only), Probability (still needs its METHODS digest — same
  overnight recipe as AG once she supplies material).
- Worked-method content batch, now bigger: eqn 0/68, exp 0/43, func 38/40 dice questions
  carry no 📖 link because their vetted solution is answer-only (correct under the method
  rule). Her call whether/when; language = METHODS-algebra.md / her Functions digest.
- Foreman ruling recorded: `dealRound` MAY deal two same-kind entries in one round
  (seen: two es2 traps, different numbers). Left as-is — drill, not a bug; an
  at-most-one-per-kind rule in js/dice.js is a one-line tuning option if she ever minds.
- Small pre-existing cosmetics logged, none touched: es1.fractional's authored answer
  writes `x^½` (caret + glyph — the ui.js caret rule doesn't catch it; next fix batch);
  an orphanable bracket in es8's steps text; 4 function-graph engine nits (secant
  overshoots frame corner, y-axis letter displaced in crowded windows, point label vs
  arrowhead, p=q=0 asymptotes over axes); fn7.avgGradient's method prints `2 − −2`
  where her papers would write `2 − (−2)` (one word, her call).

## 📌 Decisions (append-only, 2026-08-24 early hours)
- eq9's two teach-first skills stay OUT of dice pools (their drill twins are in; a
  lesson mustn't land mid-round and "Try a similar one" would replay it). Pattern for
  any future teach-first skill.
- Same-kind repeats within one dealt round are ACCEPTED (parametrised numbers make them
  distinct drills); the coverage-first pass already spreads kinds.
- The 8 eq + 9 es STATIC skills never roll — hand-authored worked-example banks are
  content, not parameters (DICE-AUDIT's line, ratified in both pool headers).
- Functions' real skill count is 40, not the audit's 38 — DICE-AUDIT §7 to be corrected
  when next touched.
- The AG methods law is now `METHODS-analytical.md` (page-cited to her PDF); where the
  app's ag rounds disagree with it, the digest wins once she rules on the F-flags.

---

# (previous head) Project status — updated 2026-08-23 (night) (📈 FUN FUNCTIONS MOUNT PART 2 SHIPPED — the 15 quests play inside the Functions chapter, sw v65, migration APPLIED to live)

## 📈 2026-08-23 (night) — FUN FUNCTIONS MOUNT PART 2, SHIPPED (Fable foreman, 2 Opus sessions under her /go, commit `f0768f8`)

Part 1 (the adapter seam) shipped in graph-quest earlier tonight (gq-v31); this is
the blipwork half, built exactly per `graph-quest\MIGRATION-PLAN.md` (her four calls,
none re-asked) + `FUNFUN-PART2-BRIEF.md` (the build brief, committed). Agent spend
≈ 0.49M Opus (S1 plumbing 0.22M · S2 screens 0.27M), under the 0.6–0.8M estimate.

**What a learner sees:** in the Functions chapter, a 📈 Fun Functions strip with the
15 quest tiles in map order (grandfathered unlocks ported; ✓ + best-% per tile).
Tapping a tile plays that quest — climb, sweep, paint, drag — inside blipwork, in
English, semicircles OFF, then a results card (📈, %, score, +XP/+💎) and the tile
updates. Dashboard: one `📈 N` class-plays chip on the Functions row.

**The engineering shape (for the next session):**
- `js/funfun/` = SYNCED COPY of graph-quest (generated by
  `graph-quest/tools/sync-to-blipwork.py`, 35 files + manifest — NEVER hand-edit;
  fixes go in graph-quest, then re-sync).
- Isolation = a SHADOW ROOT (`js/funfun-play.js` `funfunShadow()`): 60 class names
  collide between the two apps (measured), so Fun Functions lives in its own sealed
  DOM with its stylesheet linked inside. Host overrides in the shadow: `.view`
  min-height 0 (seam fact a) and the mount's own `‹ Map` link hidden (foreman call —
  blipwork's back bar does the same teardown; the standalone keeps its link).
- Server side: `supabase/migration-funfun.sql` — table `funfun_progress` + four RPCs
  (`mhq_funfun_state/met`, `mhq_submit_funfun`, `mhq_admin_funfun`). ⚠️ deliberately
  NO rewrite of `mhq_get_state`/`mhq_admin_data` (the copy-forward danger). XP is
  recomputed server-side from the `answered` outcome record on the static-round
  economy (`_mhq_dice_xp`), clamp 1000 → 25% on replays-after-done, pass bar 0.7
  (graph-quest's, NOT blipwork's 0.8 — the bar the learner actually played against),
  flat 10 💎. Client never names an amount.
- `?local=1` mirror in `js/local-backend.js` (LS key `mhq.funfun`); kill switch
  `FUNFUN_ENABLED` in config.js; results show SA decimal comma (`3,5 / 6`).

**MIGRATION ✅ APPLIED TO LIVE by Claude (her "yes, you can run it"), then
`/migration-check`-verified:** 4 RPCs auth-gated + granted, 2 internals revoked,
RLS on, anon can't touch the table, and learner rows byte-identical before/after
(students/progress/blips md5 hashes + total XP 9980, 22 students).

**Live-verified after push:** Pages built `f0768f8`, sw **mhq-v65** served, funfun
files 200, review fixes present in the live JS, and a real quest mounted+playing on
the live site under `?local=1` (offline backend — no learner rows touched). One
transient CDN 503 on an unchanged file during propagation; clean on reload.

**Foreman review notes (both sessions' work verified fresh, not taken on report):**
harnesses `verify-funfun.html` 215 · `verify-funfun-backend.html` 160 · dice 134 ·
func 75 · store ~4030 all green in the foreman's own browser; the play loop walked
at 375px. ⚠️ Local-testing trap hit AGAIN tonight: python's bare http.server sends
no Cache-Control, so the browser serves heuristically-cached STALE modules without
even revalidating — `fetch(url, {cache:"reload"})` per file, then reload, is the
cure. Live GitHub Pages sends real headers; learners are not exposed.

### ⏳ Pending on Megan
- 📱 5 min **[whenever]**: close-and-reopen the PWA twice (sw v65) → Functions →
  📈 tile 1 (Discover) → play it to the end → results card pays → tile shows ✓/%.
- 📱 (carried) per chapter: one 🎲 round each in Finance, Number Patterns, 2D Trig.

## 📌 Decisions (append-only, 2026-08-23 night)
- **Shadow DOM is the mount isolation** — not a curated CSS reset list (60
  collisions measured; a list would rot). `funfunShadow()` is the one shadow setup;
  verify-funfun.html imports IT, never a copy.
- **Fun Functions pass bar inside blipwork = 0.7** (graph-quest's own), while static
  rounds keep 0.8 — two bars, deliberate, documented in the migration header.
- **`mhq_get_state`/`mhq_admin_data` untouched** — funfun gets its own four RPCs.
- **The mount's `‹ Map` link is hidden host-side** (there is no map in blipwork;
  one back affordance, blipwork's own). Standalone unaffected.
- **Half-credit scores print with the SA decimal comma** (`3,5 / 6`) — blipwork's
  own content convention, wins over "English decimal point".
- **`sessions/funfun-walk/` is gitignored** — walk screenshots stay out of the
  public repo, same rule as tools/shots.

## 🎲 (earlier that evening) DICE ×3 SHIPPED — Finance, Number Patterns, 2D Trig dice LIVE on sw v64, + the two Euclid cosmetics + four review fixes

## 🎲 2026-08-23 (late) — THREE DICE CHAPTERS + COSMETICS (Fable foreman, 3 parallel Opus sessions under her /go)

Her brief: the two small Euclid cosmetics first, then "the dice rounds". Her question "isn't
this a nice task for parallel agents?" — yes: one Opus session per chapter, same working
tree, stub pools pre-registered by the foreman so no session touched a shared file.
Agent spend ≈ 1.0M Opus (F 0.34M · P 0.32M · T 0.35M) inside the 1.5–2M estimate.
**SHIPPED on her "yes, you can ship"**: commit `2262d23`, pushed, Pages built; live-verified
sw v64 served, the three pool files 200, `DICE_CHAPTERS` live, 🎲 card on all three chapters,
a real round opened on each on the live site (offline backend) with zero page errors.

**The two cosmetics (foreman, before the build)**
- "O" read like a zero: the centre label was painted BEFORE the chords/wedges, so every
  amber wedge at O dimmed it and ate its halo. `renderDiagram` now emits it after the
  angles — position unchanged on all 371 Euclid figure states (measured), paint order only.
- Index "1" under the "O" on the cyclic-quad walk: a keener global step-out was tried and
  REJECTED (it also moved t2q4 and sib.ca.q4, and on both the moved O read as the arc's).
  Instead a spec opt-in `oLabel: "outside"` on SPEC_BW3 only — 5 states move (reveal + 4
  walk steps), 366 identical. Question side untouched. Harnesses 673 · 7374 · 5819 · 41.

**Dice pools (each: reuse every skill.gen() verbatim — CARE guards ride free; `kind` =
skillId unless a true near-duplicate; roundLength = median skills-per-quest)**
| chapter | id | entries | kinds | roundLength | method links | harness |
|---|---|---|---|---|---|---|
| Finance | `finance` | 51/51 | 49 (f5.rateChangeSegment→f3.exponent, f3.monthlyRate→f3.ratePerPeriod) | 7 | 10 | verify-dice-finance 89/89 + NEW verify-finance 146/146 |
| Number Patterns | `pat` | 44/44 | 44 | 7 | 3 | verify-dice-pat 96/96 (verify-patterns 41/41 unchanged) |
| 2D Trig | `trig` | 36/36 | 36 | 5 | 19 | verify-dice-trig 82/82 (verify-trig 36/36 unchanged) |
- Finance's one hardcoded skill `f5.anyPoint` now rolls (P/rate/T/k; false one roll in
  three, two misconception wordings; solutions follow FINANCE-METHOD.md). `f7.whichGrowsMore`
  rolls its rate. `f5.expression` prints "R2 000" like its own timeline.
- **THE METHOD RULE (new, all pools):** "📖 Show me the method" appears ONLY where the
  solution holds real working (2+ steps, a reason, or a sentence that isn't just the
  answer). The builders' default `[{ s: answer }]` would have made the link a spoiler
  button. Split: Finance 10/51 · Patterns 3/44 · Trig 19/36 have a method; the rest show
  no link (the answer still shows on a wrong answer).
- `tools/shoot_dice.py` (foreman): walks a REAL dealt round at 375 px by resuming from
  the save (production regenerate path), shooting question / method / feedback / steps /
  results. Works without the hub flag. 404 crops read across the three chapters + my own;
  scrollW never above 375; zero page errors.

**Shared-file fixes the sessions surfaced (foreman review fixes, each proven)**
- `js/play.js`: the method panel ran the formula prettifier over the WHOLE markup, so
  `.sol-step`'s flex row got 3–6 children — "height = 2 ·Area / base = 8,49½" on the phone.
  Hit 29/58 shipped Stats skills too. Now per-step (fmt(s.s), fmt(s.r), fmt(answerLabel)),
  exactly like questions.js. Read on screen: stacked fractions, whole steps, reasons on
  their own line.
- `js/engine/triangle-graph.js`: a sharp angle's label went "behind" the vertex at 23 px —
  where the vertex letter already sits at 16 px. 23% of t2.findSide rolls printed "40°"
  over "A" (pre-existing in static play). Names shown → label now passes the letter; the
  frame-edge fallback stacks it under the letter. **General Trig untouched by construction:
  every gtrig spec is `hideNames: true` and both branches key on that flag.** Sweep: 15
  figure skills × 400 rolls → 0 collisions, 0 off-frame, 0 on a side label.
- `js/questions.js`: "Answer: X" followed by X again as a lone step (every pure-recall mc,
  app-wide, static too) — the default single answer-only step is dropped; real working
  untouched.
- `js/ui.js`: "the 7th term" broke as "7 / th" (a number becomes an inline-block; browsers
  may break after an atomic inline). Ordinal suffixes now ride with their number. verify-wrap
  50 693/50 693.
- `np5.readWhichTerm`: the graph labelled the turning point T₃ — the answer to "which
  term?" (her no-spoilers rule). `termParabola` takes a pointLabel; that skill passes "".
  `readValue` keeps T₍k₎. `np1.tapFirstDiff` got a real Hint (was the generic fallback).

Harnesses at the end (all fresh, after every change): verify-dice 134 · dice-finance 89 ·
dice-pat 96 · dice-trig 82 · finance 146 · patterns 41 · trig 36 · gtrig 6 · wrap 50 693 ·
store 4033 · exam 673 · exam-modules 7374 · exam-fractions 5819 · exam-skills 41 — all green.
Hub: 🎲 card on exactly finance / pat / trig / stats, none elsewhere (checked at 375 px).

### ⏳ Pending on Megan
- 📱 5 min **[whenever]**: close-and-reopen the PWA twice (sw v64), then Finance → 🎲 one
  round; Number Patterns → 🎲 one round; 2D Trig → 🎲 one round — the phone-test per
  chapter (her rhythm). No SQL to run.

### Next up
- **Worked-method content batch?** 99 of the 131 new dice skills ship without a method
  link because their vetted solution is just the answer. Patterns: ~20 already carry the
  working in their `answerLabel` (cheap promotion, her wording). Finance's must follow
  FINANCE-METHOD.md. Her call whether/when.
- Dice: Trig Graphs waits on the shared Soek-die-fout mechanic (graph-quest); Probability
  and Analytical Geometry need their METHODS digest first; Measurement's engine blocker
  (curated safe-proportion lists) needs her ruling before its turn; Exponents/Equations
  have 9 + 8 STATIC skills that simply stay out of the pool.
- Calculator emulator round 2 (carried). Two-circle riders: the circle engine knows ONE
  circle (`cx, cy, R` singletons; points = degrees on THE circle; tangents/centre label/
  harness all assume it) — one engine session (second centre+radius, points on circle 2,
  contact-point tangent, second O label, verifyDiagram on both) before any rider is written.
- Trig's open question: the method panel opens with "Answer: …" before the working —
  inherited from the Stats recipe, all four pools; fine while the link only shows on real
  working, but she may prefer steps-only.
- `f5.anyPoint` is false one roll in three (the session's default) — retune to ~half if
  she'd rather.

## 📌 Decisions (append-only, 2026-08-23 late)
- Three dice chapters built in PARALLEL (her question, my yes): independent pool files,
  shared registrations stubbed by the foreman first. Pattern for any future multi-chapter day.
- A "Show me the method" link appears only on real working — never on an answer-only
  solution (foreman rule, ratified by the three sessions' coverage reports).
- Centre-label placement: a per-spec opt-in (`oLabel`) over a global rule change, after
  measuring the global change moved two approved figures for the worse.
- Triangle engine fixes key on `hideNames` so General Trig's approved figures never move.
- The centre "O" is painted after the wedges, everywhere (paint order is not a layout change).

---

# (previous head) Project status — updated 2026-08-23 night (🧹 FIX DAY shipped — sw v63: exponent fractions, line-break nuggets, Euclid reasons/arcs, bookwork proofs WALK on the sketch)

## 🧹 2026-08-23 (night) — FIX DAY (Fable, her phone finds; one Opus agent under her /go)

Her ruling at the start: this session fixes only; the next build starts in a fresh session.
Two commits, shipped together on her "ship it": `5a62019` (fixes, sw v63) + `fb1f3dc`
(bookwork walk). Live-verified: sw v63 served, `js/exam/_walk.js` 200, new wording live.

**Her finds → what was actually wrong → fixed**
- `x^(2/5)` rendered as `x^(` + stacked fraction + `)` (es7, exam cards, concept cards).
  `fracHtml` now turns a fraction that IS a caret exponent into `<sup class="sf-exp">`;
  CSS raises/shrinks it (checked on the real es7 round at 375 px).
- "Horizontal asymptote" wrapping mid-label — that one bullet held two facts (split). But
  the hunt behind it found six renderer bugs in `js/ui.js`, each on many cards:
  × ÷ inside the fraction regex's À-ž letter range (`2/3 × −3/2` → "3 ×" as denominator);
  trailing `. , ; :` and `{ }` orphaning on the next line; `÷` not a glue op; `^(…)`
  breaking after the caret; `word = value` splitting (`Lower = | 20 − 18`, `gradient | = 0`,
  `x̄ > | median`); `∠`/`△` and precomposed `Â Ô Ĉ` unknown to the scanner (`∠ | ABC`).
  Round/square brackets deliberately NOT glued (verify-wrap rule 3: nowraps balance).
- Concept cards: spaced ` · ` is the formula-block one-identity-per-line separator, so
  `Tₙ = a · rⁿ⁻¹`, `xᵃ · xᵇ`, `√a · √b`, `½ · base · height` were chopped into lines —
  tightened. Replacement e.g. was born without numbers (`still /20` → 7/20, 6/19). Inline
  `.formula` spans wrapped once (were boxed three times). All 144 cards rendered at 375 px
  and READ (tools: scratchpad concept_sweep.py — not in repo).
- Euclid: reason `sum of ∠s in △` → **`int. ∠s of △`** everywhere (30; quads untouched;
  harness accept-list + EUCLID-ACCEPTABLE-REASONS.md updated). Rider 1 arcs: O₁ O₂ O₃ = 20
  as asked; B₁ 32 / B₂ 40 (NOT 20 — two narrow wedges can't hold digits below ~30 px, she
  may still want a say); circle-engine centre label now steps outside a crowded ring at O.
- **Bookwork proofs walk WITH the sketch** (session G3, `sessions/G3-bookwork-walk-steps.md`):
  memo blocks may carry `hl` (reveal-shaped); `js/exam/_walk.js` resolves step k's picture
  = last hl ≤ k, else question; answer without hl = reveal. Opt-in per part — riders are
  pixel-identical through a walk. All four proofs authored; ticks arrive with "OA = OB",
  not the construction (no spoilers); tangent–chord's `90° − x` wedge lit but unlabelled
  (label landed under the O). Harness 9i checks the walk states; `tools/shoot_walk.py`
  captures every step (crops in tools/diags-walk, git-ignored).

Harnesses at ship: verify-exam 673/673 · modules **7374/7374** (+75) · fractions 5819/5819 ·
wrap 304 611/304 611 · exam-skills 41/41 · sweep.py A = 0, D = 0. Agent spend ≈ 0.29M Opus.

### ⏳ Pending on Megan
- (nothing — she checked the bookwork walk + spot-checks on her phone, 2026-08-23 night, all approved)

### Next up
- Today's build (she postponed it to a fresh session) — her brief to come.
- Cyclic-quad proof step 1: index "1" sits near the "O" (cosmetic, same spot as the
  approved "2x"); `.diag .pl` "O" reads like a zero at 375 px (pre-existing).
- Dice rounds for other chapters; calculator emulator round 2; two-circle riders (banked).

## 📌 Decisions (append-only, 2026-08-23 fix day)
- Caret exponents that are fractions render as superscript fractions; other `^(…)` stay as
  written (her call to revisit if she wants `2^(x+4)` superscripted too).
- A formula block's spaced ` · ` means "separate identity"; multiplication dots are tight.
- Bookwork walk pictures are cumulative and never light what the sentence hasn't said yet.
- Rider arcs: digits need ≥ ~30 px arcs on narrow wedges; uniform-small is for wide wedges.

---

# (previous head) Project status — updated 2026-08-23 evening (🏁 EXAM FOCUS FULL — 360 cards / 7 chapters LIVE, sw v62, XP 50/5 + eq9 migrations applied)

## 🏁 2026-08-23 — THE EXAM FOCUS BUILD DAY (Fable foreman, 13 Opus sessions, her /go)

Her brief: "by the end of today I want the exam focus to be full and complete" — every missing
skill from the SAGs + paper bank, siblings for every tile, Opus only, cost not the constraint.
Gap check first (SAGs pp 42–52 + `GR11-IEB-PAPER-BANK.md` + surveys), her eight rulings, then
the build. Plan + tile map: `EXAM-BUILD-DAY.md`; briefs: `sessions/`; SAG reasons:
`EUCLID-ACCEPTABLE-REASONS.md`.

**SHIPPED 2026-08-23 evening on her "yes, ship it": sw v62 live, both migrations applied + verified (pays_50/pays_5 true, eq9 closed, anon grant intact), live site serves all 360 cards with no page errors.**

**What exists now (harness 673/673, modules 7299/7299, fractions 5819/5819):**

| chapter | tiles | cards | notes |
|---|---|---|---|
| Algebraic Expressions (NEW exam-only `algx`, 🧩 mint) | 6 | 37 | Gr10 revision — her "where the 30%-ers earn marks"; first in the Exam Focus tab |
| Exponents & Surds | 7 | 43 | +rational-exponents-numeric, +surd-proofs |
| Equations & Inequalities | 12 | 78 | +quadratic-solving, +surd-equations, +simultaneous, +solution-count (eq9's tile) |
| Functions | 13 | 83 | +sketch, +intersection, +average-gradient, +reflections; 48 → 83 |
| Trig Graphs (NEW in Exam Focus) | 6 | 36 | her equations-only period/amplitude/range round is tile 1 |
| General Trig | 9 | 54 | +special-angles, +identities-undefined; identities + super-special-sums filled |
| Euclidean | 5 | 29 | 4 bookwork proofs (reveal draws the construction) + 17 chained riders + Level 4 |
| 2D Trig | — | hidden | `"trig"` out of `EXAM_CHAPTERS`; card + skills entry kept |

Every chapter ends in a full-width amber **Level 4 ★ — the brave round** tile; every ★ part
moved there (level wall = harness Part 13). Cards inside a tile run easiest first.

**Engines today:** trigg + quadtri wired into Exam Focus (`js/exam/trig-diagram.js`,
`quadtri-diagram.js`, schema dispatch); vertical-line captions (`x = k`, vertical asymptotes)
moved to a band UNDER the picture in both graph engines (her phone ruling — drills too);
circle-engine: additive `construction` field (reveal draws the proof's construction), bare-digit
angle labels auto-render small + inside their arc (`al-idx`), Euclidean found values go in the
colour KEY beside the circle (approved by her — wedges too small for "110°").

**Also today (her afternoon ask):** drill round **eq9 "Two, one or no solution?"** in Equations
from her 2-page notes (teach first → 10 picks: two (±) / one / none; `queseq9-solution-count.js`,
concept card `eqSolutionCount`), migration `supabase/migration-eq9-solution-count.sql` seeded
CLOSED (sort 93 — 80–92 are gtrig), + its Exam Focus tile.

**XP:** 50 XP + 5 💎 per card (config mirror done; `supabase/migration-exam-xp-50.sql` WRITTEN,
NOT RUN — goes in at ship).

Spend: ≈ 7M Opus tokens across 13 sessions + 3 fix sessions + foreman reviews (her ruling:
"don't worry about the cost").

### ⏳ Pending on Megan
- 📱 10 min [whenever, after ship]: Exam Focus → Algebraic Expressions → Factorise tile → two
  cards; Euclidean → Tangents → one full rider; Trig Graphs → Period/amplitude/range → one card.
- 🌐 1 min [whenever]: admin → open eq9 "Two, one or no solution?" for the learner who asked.

### Next up
- Her phone round findings (she reviewed sheets in chat today — all approved bar the three
  fixes, which are in).
- `.diag .pl` centre label "O" reads like a zero at 375 px (pre-existing font; cosmetic).
- Dice rounds for other chapters; calculator emulator round 2 (both carried from 08-23 morning).
- Euclidean two-circle riders impossible until circle-engine draws a second circle (banked).

## 📌 Decisions (append-only, 2026-08-23 build day)
- Exam scope uncertain (T2 "functions" = trig graphs or ordinary?) → BOTH built; over-prepare.
- Algebraic expressions = its own exam-only chapter, basics-first in the tab order
  (`EXAM_TAB_ORDER` in config).
- Levels 1–3 on normal tiles; every ★ lives on the chapter's Level 4 tile; no ★ note there.
- Euclidean Exam Focus stays pen-and-paper (NOT the interactive CQ rounds); one sketch per
  rider, 4–6 chained parts, found values accumulate in the KEY beside the circle; reasons are
  the SAG short forms verbatim; angle index digits small + inside the arc.
- Vertical-line captions under the picture, never on the sketch.
- Trig memos = textbook method, her story in hints/esplains; interval notation never (B8).
- XP 50 + 5 per card. 2D Trig hidden until it has exam content.
- eq9 pays XP every play (a drill she sends the learner back to), seeded closed.

---

# (previous head) Project status — updated 2026-08-23 morning (📈 STAGE 2 + whole-app sweep LIVE — sw v60 after her phone round)

## 📈 2026-08-22 → 23 — STAGE 2: function sketches in Exam Focus, 48 Functions cards, whole-app sweep (Fable foreman day, her "spend more to make the graphs look good")

sw v57 (the formula line-break sweep) was already live when the day started. Then, in order,
with every sketch read as a 375-px PNG by the foreman before the next session ran:

1. **Function-graph engine wired into Exam Focus** (`js/exam/function-diagram.js`,
   `_schema.js` type-dispatch, `exam-play.js`, `css/exam.css` dark-ink-on-white overrides).
   A `diagram.spec.type === "function"` routes to `js/engine/function-graph.js`; every spec
   is measured by `verifyFunction` at validation time (a point off its curve fails the
   harness). The four seeded Functions questions got their sketches.
2. **Engine polish** (`function-graph.js`): ONE placer for every label — axis letters,
   curve names (placed on the curve's normal), asymptote captions (`asymptotes[].label`),
   vline captions (`vlines[].label`), point labels — all dodge axes/curves/dashed lines/
   each other; weighted least-bad fallback; a labelled point must sit ≥ 0,5 units inside
   the window. Audit over 2 268 figures: 1 861 label faults → 158 (all in random chapter
   graphs with no free slot), 0 in exam specs.
3. **31 sibling cards** from her digest (`js/exam/func-siblings-*.js`, 8 files): every
   Functions tile now has 6 cards (17 → 48). Every card has a to-scale sketch.
4. **THE REVEAL RULE** (now in `_schema.js`'s diagram comment): the question side never
   shows the answer; the reveal side ALWAYS DRAWS it — asymptote/axis/tangent/`y = k`
   answers as dashed captioned lines, shifted graphs as a second tone-b curve with its own
   captioned asymptotes, inequality answers as shaded strips bounded by the cut lines,
   lengths as the segment at its true x. Highlight sets accept `curves`, `asymptotes`,
   `vlines`, `shades`, `points`, `segment`, `bare`.
5. **Wording pass**: 11 "from (a)" back-references on split cards reworded to state the
   fact; `formulaHtml` no longer nowraps a PROSE bracket.
6. **WHOLE-APP SWEEP (her bedtime ask, done by Fable itself)** — every chapter, every
   round, 25 generated questions per skill + every concept card, rendered through the real
   pipeline at 375 px and checked by `scratchpad/sweep.py` (now in `tools/sweep.py`):
   - **stacked fractions are UNIVERSAL**: `fracHtml` runs at every insertion boundary
     (questions.js `fmt`, modal cards + titles, play.js method box); `q.stackFractions` /
     `c.fractions` are no-ops kept for history. Tree-diagram branch probabilities are
     stacked in SVG by `tree-graph.js` itself. Prose slashes (`add/subtract`, `Left/right`,
     `yes/no`) stay slashes; `0°/360°` axis labels stay; `rise/run`, `O/H` stack.
     Fraction regex learned: decimal commas (`0,08/12`), `i_nom/n`, `f(x)/g(x)`,
     `sin 30°/cos 60°`, `a/sinĈ`, `1/x⁻ᵃ`, groups containing `<sub>` tags, a coefficient
     before a bracket (`3(n + 1)/4` → 3·[stack]), fractions right after a `>` tag.
   - **recogniser misses closed**: `cos(90° + x) = −sin x` is ONE unit (a right-hand side
     may open with a minus — her `90 + x` case); `ax² + bx + c`, `an² + bn + c`, `MN·MP`
     letter runs are atoms; `½`-style fractions are numbers; `sinM̂`/`cosA` are function
     atoms; `→ ⟹ ∴` chain a worked line; juxtaposition after a number (`½ ab sin C`,
     `5 cm`) glues; 2-letter English words never become atoms.
   - **the real CSS safety net**: `.fml .nowrap` is a shrink-to-fit inline-block with
     normal white-space + max-width:100% — one line whenever it fits, wraps INSIDE only
     when wider than the screen (overflow-wrap under nowrap was inert; 150 overflows → 0).
   - Final sweep: 0 split expressions, 0 real slash fractions, 0 page overflows; the 257
     remaining "breaks" are prose sentences using `=`/`×` as words.
7. sw v57 → **v58**.
8. **Her morning phone round → v59** (three finds, all fixed at the root): `f(x) &gt; g(x)`
   broke at the sign — authored HTML writes `>` as `&gt;` (now an operator) and `f(x)`/`g(x)`
   sat in their own `<b>` tags (inline tags are now TRANSPARENT to the scanner; pieces are
   rebuilt with the tags inside, balanced). A number pattern `−5 ; −10 ; −15` is one unit
   (`;` chains like `=`). fn7's "maximum length of AB" never stated f and g — it does now.
   Bonus: `fmtComma` emits the real minus everywhere (`g(x) = −1`, `y ≥ −3` were hyphens);
   `parseNum` accepts both signs.

Spend: ≈ 2,5M agent tokens across 8 sessions + foreman reviews (her ruling: don't stress
the tokens, make the graphs look good).

### ⏳ Pending on Megan
- 📱 5 min [whenever]: Exam Focus → Functions → any tile → play two cards through to the
  reveal, then one General Trig round and one Stats round (fractions) — say what looks off.
- 🌐 1 min [whenever]: remove Janko from the roster before the kids get access.

### Next up
- **Dice rounds for every other drill chapter** (her ask 2026-08-23). Dice is live for Stats
  only (`DICE_CHAPTERS = ["stats"]` in js/config.js); each further chapter needs its recipe
  pool in `js/quests/dice-pools.js` + the seeded `genAt` path, then the flag. Per chapter,
  PNG-reviewed like today. Order her call (suggest: finance → prob → eqn → exp → gtrig →
  func → meas → trig → tgraph → analytical → patterns).
- **Calculator emulator, round 2 (her ask 2026-08-23):** re-map her real calculator (the
  Casio she teaches on — photograph/keymap it again first) and add to the in-app calculator
  (`js/calculator.js`): x², √, sin/cos/tan (+ their inverses and the DEG mode), and brackets,
  with the same key order and display behaviour as the real thing. Reason: many rounds need
  calculator work and learners should practise the exact key sequence. Plan first, her nod,
  then build; the existing LCD/`MEAN_GLYPH` conventions stay.
- Siblings for eqn → exp → gtrig the same way (6 per tile, reveal rule, PNG review);
  Identities + Super Special Sums first cards.
- Small sketch nits to re-look at with her: `ineq.q2`'s three crowded x-axis labels;
  `sh.q3(b)`'s `(0 ; −3)` at a three-line crossing; `dist.q1(c)` draws the full line AB
  (no diagonal-segment primitive yet).
- XP: 75 XP + 10 💎 per card × 48 Functions cards — her call whether to re-tune (migration).
- `css/exam.css` is missing from `sw.js`'s SHELL precache list (spotted, not touched).

## 📌 Decisions (append-only, 2026-08-23)
- ARITHMETIC PATTERNS teach the Grade 11 shortcut ONLY: Tₙ = an + c, a = the constant
  difference ("start with 3n"), c = T₀ = T₁ − d (step back one). The a + (n − 1)d formula is
  Grade 12 and must not appear in Gr11 content (her ruling, phone round 2026-08-23; v60).
- A reveal DRAWS what it found (lines dashed + captioned, shifted graphs as a second curve,
  inequalities as painted strips). Question side never leaks the answer.
- Stacked fractions everywhere, app-wide; prose word-pairs keep their slash.
- An expression never splits across a line; only a piece wider than the screen may wrap
  inside itself.
- Every sketch state gets looked at as a PNG before it ships (the PNG harnesses live in
  `tools/`).

---

# (previous head) # Project status — updated 2026-08-22 late (📐 FORMULA LINE-BREAK SWEEP built + reviewed, sw v57 LOCAL — ship waits on her word)

## 📐 2026-08-22 (late) — FORMULA LINE-BREAK SWEEP, app-wide (stage 1 of exam skills approved)

Her phone: `x² / − 16` split across lines in Equations round 4's MCQ, and `√(2² · 3 · / 5²)`
split inside a bracket in the surds memo. She paused stage 2 (function sketches): "first do a
whole app sweep and fix all these lines". Also ruled: Exam Focus skill rounds "flow better
now"; the tiny stacked ¾ in an exponent STAYS.

Cause: `formulaHtml` (js/ui.js) only protected trig chunks and was opt-in per quest. Built
(Sonnet, Fable foreman brief + review, 416k agent tokens — over the 150–250k estimate):
`formulaHtml` is now a tag-aware scanner for ANY maths expression → `<span class="fml">`
(inline-block: moves to the next line WHOLE; wraps inside only if wider than the screen)
with `.nowrap` pieces (sign + operand, bracket groups, √ groups, stacked fractions, exponents
never split). Applied universally: questions.js `fmt` (all quests), modal concept cards,
play.js method box, doubletick pass prompts (gt8 — was a real gap). fracHtml stays opt-in.
sw v57. No SQL, no source strings changed. Commit `bda60e1`.

Proof (Fable's own runs): `node verify-wrap.mjs` 257 750/257 750; `verify-wrap.html` at
375 px in the browser 23 335/23 335 (⚠️ first run showed 0/0 — the OLD sw v56 served the
cached ui.js; unregister SW + clear caches before trusting any local harness page);
forced 240 px break of the surds line lands exactly before `+ √(2² · 3 · 5²)`; stacked
fractions inside `.fml` render one-line, aligned. verify-exam-fractions 821/821, all other
harnesses green per the builder.

Known harmless wart: lone letters in prose ("a calculator", "e.g.") get an invisible `.fml`
wrapper. Not touched: `rangeStr()` in funclib/tgraphlib emits a literal `<` as text — works
by browser tolerance; worth a tidy some day.

### ⏳ Pending on Megan
- 💬 1 word [blocking]: "ship" → push sw v57 live (no migration).
- 📱 3 min [whenever, after ship]: reopen PWA, Equations round 4 + Exam Focus → surds card
  1 → Walk; then one General Trig round with fractions.

### Next up
- **Stage 2 — Functions**: function-sketch engine (parabola/hyperbola/exponential/line, to
  scale) + 5–6 sibling cards per skill from the digest; then eqn → exp → gtrig; Identities +
  Super Special Sums first cards. Wording pass on the four "from (a)" cards.
- Janko (her brother) added to the live roster 2026-08-22 (username `janko`, visible, sets
  his own password on first login) — SHE removes him via the dashboard before the kids get
  access. Teacher dashboard has no add-learner button (only remove/reset); adding = one SQL
  insert or `mhq_admin_add_student`.

## 📌 Decisions (append-only, 2026-08-22 late)
- A maths expression is one unit: moves whole; breaks only at = or before a sign; never inside
  brackets/√/exponents/fractions. App-wide, not per chapter.
- Stacked fraction in an exponent (x^¾) approved.
- Function sketches come AFTER this sweep ships.

---

# (previous head) Project status — updated 2026-08-22 night (📝 EXAM FOCUS → SKILL ROUNDS, stage 1 ✅ SHIPPED, sw v56 live)

## 📝 2026-08-22 (night) — EXAM FOCUS BECOMES SKILL ROUNDS (stage 1), local only

Her play-test verdict: practice-paper questions dropped whole into the app felt "too
sudden" — no title saying what skill is being practised, no sketch, one lonely 5-part
question. Her drawing (EXAM-SKILLS-BRIEF.md has it): chapter → SKILL TILES → straight into
one short card → Done / Hint / **Walk me through it** → after marking, **Another one!** /
**That's enough for now**. Fable foreman, Opus (content) + Sonnet (UI) in parallel, ≈530k
agent tokens, foreman review on the combined tree with own harness runs + own 375 px walk.
Commits `cf2b175` (cards) → `a3f0d6e` (UI, sw v56) → `2c6eabe` (review fixes).

Built: `js/exam/skills.js` (27 skills: eqn 7 · exp 4 · func 8 · gtrig 6 · trig 1 · euclid 1)
+ `cards-*.js` turning the 21 seeded questions into **54 cards** by part (dependent parts
stay together as (a)/(b) — her ruling; 15 cards carry a hand-written `intro` with the
given information; all 77 source parts covered; hyp.t2q3 (c) deliberately on two cards).
Skill tiles 2-col grid, "worked k of n"; Identities + Super Special Sums tiles read "coming
soon" (no cards yet). Walk = memo one block per "Next step →", last step pays like Done.
Another wraps with a toast. **Every play starts fresh** (foreman ruling: a card is a drill —
replaying yesterday's card must let you try again; server still pays once). Stacked fractions
chapter-wide via fracHtml/formulaHtml at render time; 9 source strings hand-stacked, harness
`verify-exam-fractions.mjs` reports 0 bare slashes. Euclidean = one continuous round. 2D Trig
paused (one card, nothing new). Old topic list screen deleted.

Harnesses: verify-exam 260/260 · verify-exam-modules 353/353 · verify-exam-skills 41/41 ·
verify-exam-fractions 821/821 · verify-gtrig 1 036 917 green. No SQL, nothing pushed.

**SHIPPED the same night on her "you can ship it"**: pushed `cf21691` to main, GitHub Pages
serving sw **v56** + js/exam/skills.js confirmed by curl. No migration (none needed).

### ⏳ Pending on Megan
- 📱 3 min [whenever]: close + reopen the PWA (v56), Exam Focus → Functions → feel a card,
  Walk, Another, Enough on your phone.
- 💬 1 line [whenever]: x to the ¾ renders as a tiny stacked fraction in the exponent
  (Equations → Rational exponents & k-method, card 1) — keep, or back to x^(3/4)?

### Next up
- **Stage 2 — Functions first**: 5–6 sibling cards per skill from her digest
  (graph-quest/reference/GR11-FUNCTIONS-NOTES-DIGEST.md) + a function-sketch engine so
  hyperbolas/parabolas get a drawing (the hyperbola with no sketch was the pain point).
  Then eqn → exp → gtrig (+ Identities, Super Special Sums get their first cards).
- Wording pass: a few split cards still say "from (a)" / "in (b)" in hints/memos where
  that part is now on another card (list in the Session A report inside
  EXAM-SKILLS-BRIEF.md's commit, cards: hyp.t2q3 b, lp.q1 d/e, nor.q3 a/b, fr.q1 d). Intro
  supplies the fact each time; it's only wording.
- ⚖️ XP: server pays 75 XP + 10 💎 per completed card id — 54 cards pay 2,6× what 21
  questions did. Needs a migration to change; her call.
- Hayley's way card once she sends the wording · practice-paper mode UI.

## 📌 Decisions (append-only, 2026-08-22 night)
- Exam Focus = skill rounds, not whole paper questions. Chapter → skill → cards.
- Dependent parts stay on one card; independent parts split.
- Learner decides when to stop: Another one! / That's enough for now. No finish line.
- Every play of a card starts fresh; server pays once ever.
- Euclidean stays one long round; 2D Trig paused until after September scope.
- Stacked fractions everywhere in Exam Focus — no slashes.
- "Walk me through it" stays: same memo, one step per tap, last step counts as Done.

---

# (previous head) Project status — updated 2026-08-22 evening (🔄 GENERAL TRIG LIVE + her phone-review fixes SHIPPED, sw v55; rounds 5–7 reordered)

## 📱 2026-08-22 (evening) — HER PHONE PLAY-TEST → 15 fixes, shipped (sw v55, commit a215e28)

She play-tested every round on her phone and sent 15 findings; Fable fixed them directly
on her ask ("can you maybe fix this yourself?"). Rulings now law: **discovery rounds 1–3
pay XP every play** (questions rotate — the xp-once rule is gone); **rounds 5–7 = TIP
Chips → variables → numbers** (ids unchanged; live `sort` swapped via
`migration-gtrig-reorder.sql`); **boundary values follow the plain sign rule** (cos = 1
→ tick I AND IV); **round 10's no-sketch items cut** ("the whole exercise is to read
from a sketch"). Built: stacked fractions chapter-wide (`js/ui.js fracHtml`, per-quest
`stackFractions`, no slashes anywhere); formula chunks never wrap, trailing brackets
like "(90° ± θ)" start on a new line (`formulaHtml`); concept-card identities one per
line; the solution panel's reason column wraps (it pushed the page sideways); a chain
that needed a retry gets a calm amber "Got there" verdict, never the red block; **round 8:
the learner MAKES the two ticks** (two colours, one cross — `doubletick`) then fills the
sketch with ONE keypad, each side appearing on the drawing (`sketchfill`); the bow tie is
a real bow tie; angle/side labels placed by wedge width / true perpendicular; round 3
value questions show the O-A-H table. verify-gtrig 1 037 352 green, every other harness
unchanged-green. Live migration `gtrig_reorder`: learner tables byte-identical.
⚖️ She likes round 10 (super special sums) — keep that shape.

### ⏳ Pending on Megan
- 📱 3 min whenever: re-feel round 8 (make the ticks, fill the sketch) and round 4's
  triangle on your phone — close and reopen the PWA first (v55).

### Next up
- **Exam Focus "walk me through it"** (her ask 2026-08-22): a third button next to
  "Done! Show me the answer" / "I'm stuck" that reveals the existing memo ONE step at a
  time with a Next button. No new content — same memo, paced. Small build.
- Hayley's way card once she sends the wording · practice-paper mode UI · overnight #2.

---

# (previous head) Project status — updated 2026-08-22 (🔄 GENERAL TRIG: all 13 rounds ✅ SHIPPED, sw v54, migration applied — rounds seeded CLOSED, open them in admin as you teach)

## 🔄 2026-08-22 (day, unattended) — GENERAL TRIG CHAPTER BUILT, stages 1–4, local commits only

Fable foreman (unattended, her /go in GENERAL-TRIG-FOREMAN-BRIEF.md), Opus ×2 + Sonnet ×2
build agents (≈1,67M agent tokens), every stage foreman-reviewed with own harness runs,
own 375 px plays and rendered sketches LOOKED at. Full report: **GENERAL-TRIG-BUILD-REPORT.md**
(start there — its top paragraph is the between-lessons read). Commits `d6a4b52` →
`bbea71b` → `c711f81` → `dbb81d5`. Chapter `gtrig` "General Trig" on the Revision tab,
13 rounds gt1–gt13 in her order; new plumbing (`steps` chains, her tick `tapcross`,
`tokenpad`, `quadtri` engine with verify(), `reveal` frames, trig-graph `bands`, `mcmulti`);
discovery rounds 1–3 pay XP once (`xpOnce` + `xpToSubmit` in play.js); the two trig exam
questions moved under a General Trig tab in Exam Focus with "I'm lost" → gt5 / gt11 (her
phone ruling mid-build); Mixed Problems stays under 2D Trig. verify-gtrig.html 1 058 724
checks green; all other harnesses unchanged-green. Her laptop died once mid-stage-3 —
nothing lost (commits), stage relaunched.
**SHIPPED the same evening on her "Yes, you can ship"**: migration `gtrig_quests` applied via MCP — students/progress/blips hashes byte-identical before and after (21 / 27 / 3 rows), the 79 existing quest rows byte-identical, 13 new gt rows all closed; sw v53 → **v54**; pushed to main.

### ⏳ Pending on Megan
- 💻 1 min when teaching starts: open gt1 in admin (all 13 are seeded CLOSED).
- 📱 3 min after the ship: feel round 1 (circle frames) and round 8 (triangle appears
  after the quadrant tap) on your phone.
- 💬 1 line whenever: round 12 treats `sin 3A = cos 60°` as "no reference angle" (your
  p60 type ⑥) — fine, or only when both sides carry the variable?

### Next up
- Open gt1 in admin when teaching starts; Hayley's way card once she
  sends the wording; practice-paper mode UI · overnight #2 content run.

---

# (previous head) Project status — updated 2026-08-22 (📝 EXAM FOCUS: 21 questions / 5 chapters incl. EUCLIDEAN exam-only chapter ✅ SHIPPED, sw v53)

## 🚀 2026-08-22 (morning) — BUILD DAY SHIPPED: register + Euclidean chapter + trig digest (sw v53, commit 537d863)

Fable foreman, Sonnet registration + Opus Euclid/digest/Esplain agents, her "Yes! You can
ship". Live now: Exam Focus = eqn 9 · exp 3 · func 4 · trig 3 · **euclid 2** (exam-only
chapter: `EXAM_ONLY_CHAPTERS` in config.js, never in hub/dice/admin; eligible on its flag
alone; NO "I'm lost" by her ruling). CQ engine ported as `js/exam/circle-engine.js`
(verbatim + additive `o.mark:"square"`; highlight helpers); `diagram` is a validated
schema field; per-part figure with that part's highlights. Harness 176/176 browser,
353/353 node; foreman looked at every figure render. `METHODS-trig.md` (her 68 pages;
six named general-solution types; 18 flags — F3/F12/F13/F14/F18 want one line from her
when convenient) + `TRIG-DRILL-ROUNDS-PLAN.md` (her 13 rounds verbatim). Trig exam
Esplains/hints rewritten in her voice, memos untouched (her ruling: method = textbook).
Also today: both Sept practice QPs re-laid to her layout rulings (every question on a
new page; ≤2 algebra parts per page) — ruling recorded in GR11-PAPERS-PROJECT.md.
No SQL today. ⚠️ `*.pdf` now gitignored — her notes scans sit in the repo folder.

### ⏳ Pending on Megan
- 🖨 whenever: print the two Sept practice papers (Sept Practice folder).
- 💻 2 min [whenever]: five one-liners for METHODS-trig flags (rationalising convention,
  "Hayley's way" wording, R3 triangle-derivation wording, p53 duplicate family, p04 word).
- 📱 3 min [whenever]: open Exam Focus → Euclidean Geometry on your phone and feel the
  diagrams + highlighting (foreman-looked, not phone-felt).

### Next up
- Trig drill rounds chapter (her 13 rounds) — needs a design pass + migration; then the
  two trig exam modules' lostQuest point at it.
- Practice-paper mode UI · overnight #2 content run.

---

# (previous head) Project status — updated 2026-08-22 early hours (📝 EXAM FOCUS SPEC CORRECTED + OVERNIGHT RUN #1 ✅ DONE, local commit only)

## ⚖️ 2026-08-21 LATE NIGHT — THE CORRECTIONS SESSION (read EXAM-FOCUS-PLAN.md's Corrections before ANY exam work; it SUPERSEDES the session-E head below where they clash)

Megan came in in tears after a day of sessions defending "rulings" SHE NEVER MADE.
Direct hearing with Fable → EXAM-FOCUS-PLAN.md rewritten. The three corrections,
now law: **(1) "NO Euclidean chapter" was never her ruling** — CQ owns circle-geo
drills, but Euclidean EXAM questions belong in Exam Focus (diagrams via a port of
CQ's `engine.js`, which already has `o.hl` marker-pen highlighting; tap-interactivity
banked for next year). **(2) No "digest-first rule" ever existed — exam focus AND
dice** (the session-E note "digest-first stays dice-only" below is superseded) —
her methods govern exactly three chapters via files that all already exist:
algebra `METHODS-algebra.md`, finance `FINANCE-METHOD.md`, functions
`graph-quest\reference\GR11-FUNCTIONS-NOTES-DIGEST.md`. Everything else: standard
Gr11 methods, her memo STYLE universal. **(3) Per-question vetting gate REMOVED** —
weeks of Gr12/physci papers proved the engine; the harness is the gate, she
spot-checks at will. Also ruled: one-pipeline-two-outputs (print paper + seeded
modules; "by topic" + "practice paper" doors), 5 questions/topic to start, Sept
scope first, ENGLISH ONLY incl. print (AF = December), overnight sessions are the
standing production mode. Her three METHODS flag answers recorded in that file:
F1 no solution · F2 ± only when solving · F5 both roads, hers leading.

## 🌙 2026-08-22 (early hours) — OVERNIGHT RUN #1, Fable foreman + 2 Opus writers ✅

Full report: `OVERNIGHT-1-REPORT.md` (start there). Delivered: **Sept T1 + T2
practice tests** (50 marks each, QP + colour memo PDFs + blueprints + re-runnable
verify scripts) in `Desktop\Eksamen Vraestelle\Gr11 IEB Nov\Sept Practice\`, and
**17 exam modules in `js/exam/`, all UNREGISTERED** (5 = T1 paper, 4 = T2
non-Euclidean, 6 fresh top-ups incl. nature-of-roots #5 on the perfect-square-Δ
skeleton; 2 Euclidean modules + CQ diagram specs wait in
`js/exam/_pending-engine-port/`). Every number derived twice by independent routes;
module harness 325/325; foreman re-derived both papers by hand. One print-memo digit
fixed (83,4466→83,4465, final answer was always right). ⚠️ Durable finds: **nothing
in the app teaches reductions/general solutions** (trig chapter is 2D-trig only) —
2 trig modules carry safe lostQuest placeholders (verified: degrades to no link,
never a throw); **no euclid chapter exists** and `examChapterEligible()` requires an
open quest, so Euclidean seeding needs her ruling; `js/exam/index.js`'s header still
carries the stale "NO Euclidean, her ruling" comment — fix on registration day.

### ⏳ Pending on Megan (this run)
- 💻 2 min **[blocks Euclidean seeding]**: pick the Euclidean home (small euclid
  chapter vs gate exception) — see OVERNIGHT-1-REPORT.
- 💻 1 min **[blocks 2 reteach links]**: want reduction/general-solution drill
  rounds built, or ship those two questions linkless?
- 🖨 whenever: print the two papers (say if trig graphs should swap into T2 — a
  5-mark swap is pre-designed — or if the folder should move to Graad 11 Curro).

### Next up
- Day session: seed + register the 15 non-Euclidean modules (file headers carry the
  exact steps; 6 pilot-era harness assertions need updating).
- Day build: port CQ engine.js + wire the 2 pending Euclidean modules (2 known gaps
  in their README). Then practice-paper mode UI.
- Overnight #2: menu at the bottom of OVERNIGHT-1-REPORT.md.

---

# (previous head) Project status — updated 2026-08-21 (FOREMAN DAY #5 ✅ SHIPPED end to end: dice-sibling fix + 💙 MOOD/CRAVINGS + 📝 EXAM FOCUS pilot + session E rulings, sw v52)

## 🔧 2026-08-21 (even later) — SESSION E: her three live-review rulings, SHIPPED (sw v52)

She walked the shipped pilot on her phone the same night: dice "Try a similar
one" **confirmed working**, mood/cravings **confirmed** ("I fed blip, it's
adorable"), exam focus "looks amazing" — with three change rulings, built as
session E (commit `a82f011`) and foreman-reviewed (verify-exam 130/130, my own
walk: link lands inside eq8's real round):
1. **English-only for now** — EN/AF toggle CUT (too much AF work without
   proper material; AF returns next year). Schema: `af` optional; the pilot's
   dormant AF stays; future seeding composes EN-only.
2. **"I'm lost" reteaches** — required `lostQuest {chapter, quest}` per
   question (pilot → eq8); a quiet link under Done/Stuck jumps into that round,
   shown ONLY while the round is open. Exam focus never opens a closed round.
3. **Exam focus follows the teacher's gates** — chapter eligible = build flag
   AND ≥1 open quest (`examChapterEligible()` in screens.js, used by tab,
   cards, both nav guards and the player). Checked live: all eq1–eq8 are open,
   so the tab stays visible for her.
Also her model confirmation (option A): ONE hub Exam Focus tab holding every
chapter's paper questions, chapter → topic → question. And the plan's content
law is corrected in **EXAM-FOCUS-PLAN.md's ADDENDUM** (read it before ANY
exam-focus content session): content = practice-paper questions from the bank
recipe; her built memo corpus is the method authority; EVERY chapter eligible
— the digest-first rule stays dice-only.

---

# (earlier the same night)

## 🛠 2026-08-21 (late night) — foreman day #5: four sessions, reviewed + SHIPPED

Fable foreman, four Sonnet builds (~1.46M agent tokens, inside the 1.5–2M
estimate she approved). Commits `d08100e` → `a097bcc` → `d0bc37c` (foreman
review fix) → `c252197` → `ce5e491` → the ship commit. Every session
foreman-reviewed with fresh proof: mechanical copy-forward diffs, own harness
runs on clean ports, own 375px walks.

**THE SHIP (her "yebo", same night):** both migrations applied to live via MCP
(`mood_meter_and_cravings`, `exam_focus_infrastructure`). Learner-row hashes
(students/blips/progress) **byte-identical before and after** (21 students,
3 blips, 24 progress, 4,760 XP); mood columns landed default-closed on all 3
blips. migration-check all-PASS: both new helpers revoked from anon AND
PUBLIC (acl = postgres + service_role only), both learner RPCs open, zero
unpinned search_path in the whole schema, no direct anon table reads.
Throwaway-learner smoke on live, deleted after with counts+hashes verified
back to baseline: craved food (mielie) paid +2 mood, broccoli +1, cookie +1
(mood 0→2→3→4), decay formula 5→3→0, exam q1 parts a–c paid 0, part d paid
exactly 75 XP + 10 💎 (gold arithmetic verified to the item prices), replay
paid 0, wrong password refused. sw v50 → **v51**, pushed, live-verified.

**A — dice "Try a similar one" FIXED.** Her live find: the button skipped to a
different concept (mean wrong → std dev next). Root cause: session-0b's
`onSibling` shortcut deliberately advanced in dice mode while the label
promised a similar one. Now it re-presents the SAME skill salted (fresh
values), and **first-answer-counts** governs XP/record: retries are free
practice, can't farm, and the fix also closed a real pre-existing hole where a
calcdo wrong→retry-correct overwrote the saved false and paid full XP.
Resume-mid-retry traced safe (save checkpoints on the first answer).
verify-dice 114 → **134** checks.

**B — 💙 MOOD METER + CRAVINGS** (her 1+2 pick from the morning's food
brainstorm — bought food finally DOES something). Hearts 0–5 per blip by the
nickname; overnight −2; cookie +1, any food +1, the day's craved food +2
(craving = deterministic per blip per day via hashtext, server-side in ONE
helper so it can't be spoofed; only from tiers the learner has unlocked, never
soup/medicine/treat). Craving = thought bubble by Blip (tap → food sheet,
hidden while he refuses food); craved feed plays the existing *excited*
moment + floating +2. Mood ≥4 → occasional spontaneous wink/hop (existing
moments only, NO new art); ≤1 → quieter. Mood touches NOTHING mechanical —
growth stays cookie-only, XP/gold untouched. Server: 2 columns on blips,
helpers `_mhq_mood_effective`/`_mhq_craving`, re-creates
mhq_get_state/mhq_feed/mhq_eat_food/mhq_care (4th = the care-day +1, a
flagged deviation the foreman accepted). Foreman review fix `d0bc37c`:
execute REVOKED on both new helpers (the _mhq_roll_loot precedent — B forgot).
⚠️ mhq_feed's body was restyled (v_-prefixes dropped) — verified functionally
identical to its base line by line; future copy-forwards of mhq_feed should
base on THIS migration's copy. verify-store ~3,990 → **~4,030**.

**C — 📝 EXAM FOCUS infrastructure** (EXAM-FOCUS-PLAN.md session 0), shipped
flag-off. Hub tab (only renders when EXAM_CHAPTERS is non-empty) → chapter →
topic ("worked N of M") → question → the part player: pen-and-paper opener,
ONE part at a time with the chain kept visible, Done!/I'm-stuck buttons, hint
local-only (never reported — no policing), colour-memo reveal (✓a/✓ca/✓s/f
tick pills per method line, ANSWER bar, amber trap card), the two marking
laws under every memo, ★+bank-the-marks note on ACTIVE level-4 parts (note
correctly disappears once revealed), Esplain 🤔, EN/AF toggle in the tab
header remembered per device (`mhq.examLang`). Supabase: `exam_progress`
table + `mhq_exam_state`/`mhq_exam_open_part` (⚠️ brief said "three RPCs" —
two exist, completion+pay folded into open_part, correct reading). Pay = 75
XP + 10 💎 per completed question ONCE ever (her kickoff ruling; server
literals, config `EXAM` block is display mirror, harness cross-checks).
mhq_get_state deliberately NOT touched (A/B already re-created functions
today — C stayed order-safe). New harness verify-exam.html.

**D — pilot topic seeded: eqn / nature-of-roots** (foreman's pick inside her
September-T1 steer; Functions is blocked by her own digest-first rule — no
methods digest exists for it). Four fresh questions (11/12/13/13 marks, 4
parts each, easy → hard, ★ tails on q3/q4), composed from GR11-IEB-PAPER-BANK
archetypes with all-new numbers, memos in her METHODS-algebra.md language
(B11 table wording, B12's three k-shapes, ∴ habit), EN+AF throughout.
**Foreman re-derived every number by hand — all correct** (Δ = 25/28/16−8k/
16+4k/p²−4p+8; k = −4 with root 2; the k<2 ladder; largest-integer k = 0
after k=1 rejects; (p−2)²+4 never-equal proof). Neither of the digest's two
open flags is touched. `EXAM_CHAPTERS = ["eqn"]` is COMMITTED ON — safe
because the class is not yet invited; her phone test gates everything
further. verify-exam **101**, scope-wall + independent-recompute checks in.

### Decisions (2026-08-21 evening, hers unless marked)
1. Fix the dice similar-one bug FIRST; fold mood+cravings into the day.
2. Mood design = brainstorm options 1+2 (mood meter + craving of the day).
3. Exam pay: **75 XP + 10 💎, once per question ever** (kickoff pick).
4. EN/AF toggle: **tab header, remembered on device** (kickoff pick).
5. Dispatch mode: Fable ran the agents (day gate = the ~1.5–2M estimate).
6. **Her picker name stays UNHIDDEN until the app is completely done** — the
   re-hide moved out of [blocking]; do it with the go-live/invite work.
7. Foreman defaults awaiting her nod (retune = one line each): mood numbers
   (cap 5, decay 2/day, gains cookie 1 / food 1 / craving 2 / care 1);
   craving also excludes treat (unearnable otherwise); mood/craving hit is
   household-wide (matches feed_count's shape); pilot topic choice; the eqn
   scope wall sourced from eq1–eq8 + METHODS Part E (bank has no eqn wall).

### ⚠️ Known / accepted
- **Exam RPC trust model = mhq_submit_quest's exact model** (client-named
  question ids; submit_quest even takes client-named XP ≤1000/call — checked
  during review). Same dev-tools-farming watchpoint class she ruled on for
  dice: raise once WITH DATA if the shop distorts, don't nag, don't harden
  one door while the older bigger one stays open.
- Local python test servers throw one benign "unknown error fetching script"
  (service-worker registration) — environmental, not app code; live Pages
  registers fine.
- verify-store's schema↔migration byte-compare now tracks
  migration-mood-cravings.sql as the latest carrier of those function bodies.

### ⏳ Pending on Megan
- ~~dice "Try a similar one"~~ — **CONFIRMED working by her, same night.**
- ~~mood/cravings phone look~~ — **CONFIRMED by her, same night** ("adorable").
- 📱 3 min **[before more exam chapters ship]**: proper examiner pass on the
  four nature-of-roots questions (EN only now) — maths, wording, memo lines.
  Her UX verdict ("looks amazing") is in; this is the content vet.
- 📱 1 min **[blocking dice chapter 2]**: the remaining half of the dice test —
  close a 🎲 round mid-question, reopen, same question should return.
- 💻 2 min **[whenever]**: the two METHODS-algebra calls (√9 = ±3 box; which
  road first for rational exponents / surd equations) — no longer blocking
  exam content (memo corpus is the authority there), still worth answering.
- 🌐 **[at go-live, not before]**: re-hide `megzieberr` in the picker (her
  ruling today: stays visible until completely done).

### Next up
- **THE OVERNIGHT EXAM-CONTENT BATCH (her stated plan)**: separate session(s)
  build exam focus content for every chapter with the paper recipe
  (GR11-IEB-PAPER-BANK.md + survey + her built memo corpus as method
  authority). ⚠️ Read EXAM-FOCUS-PLAN.md's ADDENDUM first — EN-only, required
  lostQuest per question, fresh numbers, scope walls. One session per chapter;
  suggested order: Term 3 first (stats/finance/prob/trig/meas, ~1.2–1.8M
  tokens) then the rest (full sweep ~2.5–3.5M). Flags per chapter flip after
  her examiner pass; the class invite stays the real gate.
- Dice chapter 2 = Trig Graphs (after her resume phone-check; needs the shared
  Soek-die-fout mechanic coordinated with graph-quest).
- Mood numbers retune if her phone-feel disagrees with the defaults.

---

# (previous head) Project status — updated 2026-08-21 night (🎲 DICE DAY + playtest fixes ✅ SHIPPED, sw v50)

## 🔧 2026-08-21 (night) — her playtest's four fixes, SHIPPED same evening (sw v50)

Her phone test passed except four finds, all fixed + foreman-verified
(verify-dice **114/114**, verify-store all green, both my own runs):
1. **Dice retry dealt identical values** — genAt() gained an attempt `salt`
   (0 = old hash byte-for-byte, so resume untouched); play.js passes
   attempt−1. ⚠️ The foreman brief's root cause was WRONG — "similar one"
   advances fine; the bug was the same-index re-present paths (calcdo "Try
   again" + the "I'm lost" return). The fix session refuted-and-fixed.
2. **👁 password eye** on all 4 password inputs (first-login pair, ?u=1,
   admin) — her ask after nearly locking herself out setting a password blind.
3. **x̄ macron skew** — calculator.js's `.lcd-ov` border-top recipe extended
   app-wide (`xbarHtml()`), every render boundary incl. MC option labels.
4. **Blip's cookie teleport** — MEASURED root cause: `.blip-happy`/`.blip-refuse`
   keyframes set `transform` without the stage's `translateX(-50%)`, replacing
   (not composing) the centring for the animation's duration — a 45.75px jump
   = exactly half the stage width. Every keyframe step now carries the
   translate (matching `.feed-target-over`'s existing precedent). Zero jump
   after; sprite frames proven innocent (centroids sub-pixel stable).
Also that evening: **her picker name unhidden for playtests** (see Pending —
re-hide before the class invite) and the ⚠️ record fix: the second hidden
adult account is **`lize`**, not "Michaela M" as the bridge-day notes said.

---

# (previous head, same day) Project status — updated 2026-08-21 evening (🎲 DICE DAY ✅ SHIPPED, sw v49)

## 🎲 2026-08-21 (evening) — THE DICE PILOT, SHIPPED (sw v49)

Foreman day (4th run): Fable briefed/reviewed, three Sonnet builds + one Opus
digest, ~1.55M agent tokens (re-approved mid-day when the first estimate
proved 2× light). **`migration-dice.sql` applied to live via MCP**, sw v48 →
**v49**, pushed. The 🎲 dice deals freshly generated rounds — **Statistics
only** (`DICE_CHAPTERS = ["stats"]` is the switch; every other chapter off).

**What shipped, in order:**
- `DICE-AUDIT.md` (0a): all 530 skills classified — 370 CLEAN / 143 CARE /
  17 STATIC. Headline: Blipwork already rolls fresh numbers per play; the
  dice's real job is dealing outside the teacher-gated sequence. Trig Graphs
  (45/46 CLEAN) is pilot #2; ⚠️ Measurement has a real engine blocker (fixed
  label offsets → curated "safe proportions" lists) — her call before its turn.
- `METHODS-algebra.md` (Opus digest, 196 handwritten pages): 28 skills in her
  own language (TIP Chips, guns/helmets, divorce, KFC), page-cited, memo tick
  cues, 15 flags (2 need her: the `√9 = ±3` box vs her practice; two-roads
  ordering for rational exponents + surd equations), 12 not-covered items.
- Dice infrastructure (0b): seeded regeneration (mulberry32; save = seed +
  skillIds + index, NEVER serialized questions — resume regenerates), rng
  indirection in `js/rng.js` (static play byte-identical), coverage-first
  dealing in `js/dice.js`, stat-free player branches in `play.js`, always-on
  "Show me the method" link (`q.method`), admin 🎲+count cell,
  `verify-dice.html`. `_mhq_dice_xp` mirrors config.js's 10×min(streak,3)+5.
- Statistics pool (1): all 58 skills REUSED from quest01–08 (guards ride
  free), roundLength 7 (median), kind = skillId (58 kinds, coverage in 9
  rounds), method text 58/58 from existing solution arrays.

**Foreman review, fresh-proof:** copy-forward diffs of the re-created
`mhq_get_state` (base: migration-cq-bridge) and `mhq_admin_data` (base:
migration-phase3 — schema.sql's copy was ALREADY stale pre-day, missing
`assignment`) verified mechanically — only the dice blocks differ. My own
harness runs on a clean origin: verify-dice **111/111**, verify-store
**"all 3990 checks passed"** (a session-1 report line saying "4/3998 wobble"
was the known count-wobble, misworded — nothing red). Math.random sweep: quest
generation fully routed; remaining direct calls deliberate (deal shuffle,
confetti, local-backend loot).

### Decisions (2026-08-21, hers unless marked)
1. Fable dispatched the build agents; mid-day spend re-approval ~1.4–1.7M.
2. Dice round length = same as the chapter's static rounds (7 for stats).
3. Dice is STAT-FREE learner-side; dashboard gets 🎲 + play count only.
4. **EXAM-FOCUS-PLAN.md written and fully ruled** (the fear-first pen-and-paper
   tab; colour-memo reveal; ⚖️ "Esplain" is her term, NOT a typo; XP yes; no
   Euclidean chapter — CQ covers it; progress remembered; EN+AF pairs).
   She runs that build "tomorrow".
5. Foreman default she ratified at ship: dice XP pays per-question
   streak-capped (every play like a first play) — full-XP ruling, no replay
   discount.

### ⚠️ Known / accepted
- A dev-tools kid could stuff a fake save to farm dice XP/gold — same surface
  class as replay-farming; her DICE-PLAN watchpoint stance applies (raise
  once WITH DATA if the shop distorts; do not nag).
- Stale service workers poisoned test origins THREE times today (5213
  included). Recipe: unregister SW + delete Cache Storage + cache-reload every
  changed file + full navigation, or a genuinely new port.
- `dice-stub.js` stays as a harness-only fixture, unreachable from the app.

### ⏳ Pending on Megan
- 📱 3 min **[blocking dice chapter 2]**: open Blipwork → Statistics → tap 🎲
  → play a round → close mid-round and reopen (same question should return).
- 🌐 1 min **[blocking — BEFORE the class is invited]**: re-hide her picker
  name (one SQL line: `update students set hidden = true where username =
  'megzieberr'`) — unhidden 2026-08-21 evening at her request FOR PLAYTESTS
  ONLY. The other hidden account (`lize`) was never unhidden. Any session
  doing the go-live/invite work must check this first.
- 💻 2 min **[whenever]**: two METHODS-algebra calls — the `√9 = ±3` box, and
  which road shows first (rational exponents; surd equations).

### Next up
- **Tomorrow (her word): the exam focus build day** — EXAM-FOCUS-PLAN.md is
  ready; kickoff details = XP amount, EN/AF toggle placement.
- Dice chapter 2 = **Trig Graphs** after her phone test — needs the Soek die
  fout mechanic coordinated with graph-quest (build once, share).
- Later: Measurement's engine-label decision; Finance needs a verify harness
  before its dice turn; f5 `anyPoint`/p6 `atLeastOneHead` need generalizing.

---

# (previous head) Project status — updated 2026-08-21 (CQ BRIDGE DAY ✅ SHIPPED, sw v45)

## 🌉 2026-08-21 — THE WHOLE CQ↔BLIPWORK BRIDGE DAY, SHIPPED (sw v45)

Foreman day (3rd run): Fable planned/briefed/reviewed, four Sonnet agents
built, Fable shipped. All three migrations applied via MCP
(`roster_login_picker_replaces_signup` → `cq_bridge_watermark_and_credit` →
`price_the_free_tier_and_close_gaps`), **the 19-learner roster seeded from
CQ via MCP** (both adult test accounts excluded, her ruling; spellings
copied verbatim, verified 1:1), the `collect-cq` edge function deployed
(verify_jwt OFF — the client's `sb_publishable_` key is not a JWT; the
function's real auth is the username+password bcrypt check inside).
verify-store ended **~3,999 green** (3,747 at day start). Learner-data
checks: blips/progress counts and gold/xp sums byte-stable through all
three migrations; students changed only by design (new columns, 2 test
rows hidden, 19 seeded rows).

**What the app now is:** login is the CQ-style NAME PICKER (self-signup is
gone, `mhq_signup` dropped); the hub has a third **⭕ Circle Geo** tab with
an "Open Circle Quest" out-link; a **💎 Collect** button pays CQ XP as
diamonds at `app_config.cq_rate = 30` (delta/watermark design — replays
and future CQ chapters flow through forever, remainder banks); and
**nothing in the cosmetic shop is free any more** (8–15💎 starter band,
butterfly-wing 60/L4 fills the wings gap, gold-shades 130/L8 is Eyes'
first rare; all 63 rows re-sorted price-ascending per slot).

### ⏳ Pending on Megan
- ~~the collect-cq secrets~~ — **DONE same day** (she set both in the
  Blipwork project; full paid-collect smoke test then ran green: 100 CQ XP
  → 3💎, replay → 0, +35 XP → 1 more with the remainder banked exactly;
  throwaways deleted from both sides, counts verified back to baseline).
- ~~📱 the go-live eyeball~~ — **DONE 2026-08-21** (she reopened the PWA
  through v45–v48 and confirmed: picker shows the 19 names and none of hers,
  `?u=1` works, ⭕ tab opens CQ, no "Free" in the shop). Nothing pending.

### Decisions (2026-08-21, all hers unless marked)
1. **Dispatch mode: Fable ran the build agents** (her call at day start —
   the /go block + ~500-700k estimate was the day's fan-out gate).
2. **Michaela M is the second adult** — excluded from the roster with Megan.
3. **RATE 30** (≈203💎 median learner on first collect) — approved at ship.
4. **The price table** (8–15 starter band + the two gap moves) — approved.
5. Foreman defaults she ratified by shipping: ex-free cosmetics ENTER the
   treasure-box loot pool (price>0 is the one rule); gold-shades joins the
   milestone rare pool; butterfly-wing/gold-shades moved girly/gangster →
   basics (their old collections' "?" cards would have hidden the new
   levels).
6. **`?u=1` login fallback** (session-1 review rider): hidden test accounts
   are otherwise unreachable from a fresh device. URL-only, no UI hint.
7. ⚠️ `migration-roster-login.sql` is **ONE-SHOT** — a re-run after the
   seed would hide the whole class from the picker (header says so now).

### Even later (sw v47/v48) — admin wide view, her two layout calls
- v47: admin container 800px → laptop width (min(96vw,1500px)); learner
  chip clusters flow side by side; action buttons stack vertically.
- v48: the Quests open/close chapters sit NEXT TO each other as compact
  grid cards (330px min) — toggles beside their rounds, ~⅓ the scrolling.
- Her question answered, no change made: kids can't rename usernames or
  display names, BY DESIGN (display name = the picker/roster label; the
  username shows in the gallery per her old ruling; the CQ bridge keys on
  cq_name so renames could never break it anyway). The kids' outlet is
  the Blip nickname. A playful-gallery-handles idea = its own future
  design talk, name filter included.

### Later the same day (sw v46) — admin restyle + tour fix
- **Admin dashboard restyled to the G7 pattern** (session 5, her ask after
  seeing the comma-list): learner rounds render as per-chapter chip
  clusters (green passed / orange tried / grey untouched, tooltip = chapter
  · title · best% · played date), and Quests open/close is grouped per
  chapter with "N / M open" + Open all / Close all (client-side loop over
  the existing per-quest RPC — no chapter RPC exists, none added).
- ✅ **Tour-survives-logout FIXED** (session 6): root cause was the overlay
  mounting on `<body>` above `#app`'s z-index with no teardown on
  navigation. `closeActiveTour()` now runs at the top of `app.go()` — every
  navigation clears a live tour. A nav-driven close counts as "seen", same
  as skip. Auto-fire-once + ❓ replay unchanged.
- ⚠️ Process note: session 5's agent REFUSED a mid-session task relayed by
  SendMessage even with approval described — a fresh spawn with the /go
  block at the top of the brief worked. Mid-session scope extensions want
  a new stamped brief, not a chat relay.

### Known issues / for a future session
- ⚠️ **Port 5191's browser cache poisons module loads** (bit two agents AND
  the foreman today): fresh screens.js + stale config.js = SyntaxError
  "does not provide an export named CQ_URL", or worse, silently stale
  behaviour that mimics data bugs. Recipe: `fetch(url,{cache:'reload'})`
  EVERY changed file (transitive imports too), then full navigation; or
  use the maths-quest-s3 config (port 5213) for a clean origin.
- chunky-chain (L7) still hides behind gangster's L20 collection card —
  pre-existing quirk, deliberately not touched by the pricing pass.
- ~~The smoke test of the full paid-collect path waits on the secrets~~ —
  **DONE same day**, all paths now tested live: auth / not_linked /
  cq_down / paid / replay-pays-zero / remainder-banks.

---

# (previous head) Project status — updated 2026-08-12 (ROOM DECOR + CLOSETS + EGG ✅ SHIPPED, sw v44)

## 🚪🥚 2026-08-12 (later) — SIX CLOSET DESIGNS, THE EGG, AND HATCH AT LEVEL 20

Three of her asks in one pass, all live. `migration-closets-and-hatch-20.sql`
applied via MCP (`closet_designs_and_second_blip_level_20`), sw v43 → **v44**.
`verify-store.html` green at **3,748 checks**. Learner rows byte-identical
again (2 students, 2 blips, 24 progress, 4,580 XP); active furniture 41 →
**47**, door slot 9 → **15**.

**1. Her six closets are wired.** `tools/key_item.py` (new) cuts a SINGLE
Tripo export off its background — a different job from `tripo_sheet.py`,
which keys a magenta SHEET and slices it. It floods from the border rather
than thresholding, so an off-white door panel in the middle of a picture on
an off-white background survives; the flood only removes background that is
CONNECTED to the edge. Five keyed at tol 40; the emo one needed 100 because
its backdrop is a lavender gradient, and it is stable from 100 to 160, which
is what says the flood is stopping at the outline rather than eating in.

⚠️ **EACH CLOSET'S SEAT WAS SOLVED, NOT COPIED.** `door` attach.y 0.542 is
specific to `door.png`'s own bottom edge — she caught that closet hanging
TWICE. Four of the six sink into the floor at 0.542, so each was solved
against the right wall's floor line until its FRONT FACE sits flush, then
verified: nerdy 0.529, sport 0.537, starry 0.533, flower 0.506; lines and
emo landed on the slot default and carry no override. The three with legs
or a plinth also float BETWEEN their feet, which is correct — the seat is
measured on the front face, never on the lowest pixel.

⚠️ **THE "NEVER ADD A SECOND DOOR PNG" RULE WAS REWORDED, NOT BROKEN.** As
written it forbade this outright. The ruling was always about COLOURS —
door-mint and door-coral are one drawing tinted, and must stay that way. A
patterned closet is a different piece of furniture that happens to share the
slot, like a canopy bed against a wooden one. **Colour → tint. Design → its
own file.** verify-store now asserts BOTH halves separately, so neither can
drift into the other.

**2. The hatch prompt is an egg beside the nickname** (her ruling). It was a
full-width card under the room — a heading, a line of copy and a button —
which made a quiet optional thing look like the most important item on the
screen and shoved the room up the page whenever it appeared.

⚠️ **TWO THINGS WENT WRONG BUILDING IT, both silent, both worth knowing.**
First: the egg was appended to `.room-name-wrap`, and `mountNameEditor`
calls `clear(container)` on EVERY render — so the egg rendered once and
vanished the moment the name drew. No error, just no egg. It now lives in a
new `.room-name-row` wrapper as a SIBLING, so the name editor can keep
clearing its own box. Second: the first CSS held the name still with a
negative margin, which pulled the egg 35px ON TOP of the name (measured, not
eyeballed). It is now `position:absolute; right:100%`, out of flow entirely
— verified that the name sits at the same offset with the egg present and
removed, so it will not jump when a second Blip is hatched.

**3. The second Blip now needs level 20** (was 10). Her call: 10 arrives too
soon now the curve caps at 40 and the milestone boxes land at 10/20/30/40.

⚠️ **THE GATE LIVED IN THREE PLACES AND ONE WAS ALREADY WRONG.**
`js/config.js secondBlipLevel` is the client's copy, `js/local-backend.js`
reads it, and `mhq_claim_second_blip` is what actually enforces — but
`js/blip.js` hard-coded `level >= 10` instead of reading the constant, so
after any change the card could appear at a level the server would refuse.
Fixed in the same pass; blip.js now reads the constant.

**Nobody lost anything**: checked on live BEFORE applying — 0 second blips
existed and the highest learner level was 10. Worth knowing that her own
test account sits exactly on level 10, so it *was* being offered a second
Blip and now is not until 20.

### Not done / punted
- **The closet prices and levels (40–120 💎, Lv 3/7/10/13/16/20) are mine,
  not hers** — she gave no numbers for these. Priced above the colours
  (10–20) because a colour is a tint of the closet you already own and a
  design is a new one. One line each to retune.
- The egg's 22px size and its bob are a first pass, never seen on a real
  phone.

---

## (earlier the same day) ROOM DECOR — sw v43

## 🛋️ 2026-08-12 — SHELVES, BEAN BAG, WALLPAPER + THREE THEMED SETS — ✅ LIVE

"Next up §3" built, placed by Megan, applied and pushed the same day.
**`supabase/migration-room-decor.sql` IS applied to live**
(`room_decor_shelves_beanbag_wallpaper_themed_sets`, via MCP), sw bumped
v42 → v43, everything pushed. `verify-store.html` green, **3,595–3,596
checks** (was 2,972; the few-check wobble is the documented milestone-loot
branch, see the S4 note). Zero console errors on every walk.

**Learner rows verified byte-identical before and after** — students-core,
blips and progress hashes all unchanged (2 students, 2 blips, 24 progress,
4,580 XP). Active furniture 18 → **41**; cosmetic 63, food 47 and trinket 6
untouched. Live smoke test with a throwaway learner (deleted after): the
payload reads 41/63/47, buy + equip works on all four new slots and on the
emo bed, unequip empties an optional slot, an unowned shelf is refused, a
trinket is still both unbuyable and unequippable, and the level gate fires
at Lv 1.

### ✅ PLACEMENT SETTLED BY MEGAN, same session
She opened Furniture mode and placed the three new slots herself, then
pasted the numbers back — the same loop that settled the four room-build
slots and the 41 accessories. Applied verbatim:

| slot | anchor | attach | widthPct |
|---|---|---|---|
| shelf-left | 0.5, 0.5 | **0.137, 0.383** | **16** |
| shelf-right | 0.5, 0.5 | **0.862, 0.403** | **16** |
| beanbag | 0.5, 0.95 | **0.457, 0.537** | **17** |

Her arrangement is better than the guess in every direction: both shelves
came DOWN in size (26 → 16, so they read as shelves rather than as planks),
the left one dropped and the right one rose so the two sit at different
heights instead of mirroring each other, and the bean bag moved right across
the room — from the front-left floor into the BACK CORNER, tucked behind
where Blip stands rather than beside him.

⚠️ **She sized only the WOODEN pair, and widthPct is per PIECE.** The other
three shelf designs kept the provisional 26 and would have rendered 60%
wider than the shelf she had just sized — same object, same spot, two
different sizes. All four drawings are 400px wide at the same scale, so all
eight are now 16. **That is an inference from her measurement, not a number
she gave**; the panel shelf is the one to look at first, because its art is
348px tall against the others' ~305, so at the same width it hangs lower.

**Her two calls this session:** two shelf slots, one per wall, **placed by
her** (the art already came as `-left`/`-right` pairs, so the slots match the
drawings); and the themed-set levels, where she asked for a recommendation
and took it — **nerdy Lv 4 · sport Lv 11 · emo Lv 18**, which puts a new room
look at 1 · 4 · 8 · 11 · 14 · 18, the same rhythm the food tiers run on.

### What shipped
- **`supabase/migration-room-decor.sql`** (new, UNRUN) — four new slots
  (`shelf-left`, `shelf-right`, `beanbag`, `wall`) through the known dance in
  BOTH places (`shop_items_slot_cat_check` AND `mhq_equip`'s key list), plus
  **23 rows**. Mirrored in `schema.sql` and `js/local-backend.js`.
- **It re-creates only `mhq_equip`.** `mhq_buy_item` already accepted
  category 'furniture' (S5v2 widened that guard) and `mhq_get_state` already
  builds `furnitureShop` from every furniture row, so both were left alone —
  every copy-forward of those bodies is a chance to silently un-ship S4b's
  tray. Two functions untouched is the smaller, safer change.
- **Three themed sets** = nine ordinary rows on the EXISTING bed/desk/window
  slots. No slot, no constraint change; independent of the four new slots if
  those ever have to be rolled back.
- **Wallpaper swaps the room shell**, proven geometry-safe on 2026-08-09.
  Five shells (plain + 4), one equipped at a time.
- **`tools/preview_room.py`** learned the new slots, the wallpaper swap and
  the three new sets (`--shelf-left`, `--shelf-right`, `--beanbag`, `--wall`).
  ⚠️ Its two regexes both had `\w+` where a slot name goes, so hyphenated
  slots silently did not parse and the shelves just vanished from the
  preview — no error, just an incomplete room. Fixed; worth knowing before
  the next slot with a hyphen in it.

### Decisions and judgement calls (rule 9 — recorded, not silently redesigned)
1. **⚠️ SHELVES AND THE BEAN BAG HAVE NO FREE DEFAULT — the first furniture
   slots that can legitimately be EMPTY.** Every slot S5v2 shipped falls back
   to a price-0 piece, so it is never bare. A bed you cannot remove makes
   sense; a shelf you cannot take down does not. `shelf-wood-left/right` ARE
   price-0 rows, which makes their absence from `DEFAULT_FURNITURE` look like
   an oversight — so it is stated in three places and asserted in
   `verify-store.html`, because the "fix" is a one-line edit that would
   silently make shelves permanent the moment a learner bought one.
   `roomFurniture()` now returns **null** for those slots and `js/blip.js`
   skips them.
2. **`wall` is an ordinary equip slot that draws NO layer.** Server-side the
   distinction does not exist and must not — a wallpaper is bought, owned and
   equipped exactly like a bed, so it inherits the level gate and the
   ownership test for free. Only the client knows: `roomShellSrc()` swaps the
   `.room` background and `wall` is deliberately absent from
   `FURNITURE_SLOTS`, which is the paint order for LAYERS. Putting it there
   would append a picture of a whole room on top of the room.
3. **⚠️ THE SHELVES PAINT BEFORE THE DOOR, and the door moved from first to
   fourth in the paint order to make that true.** A shelf hangs ON the right
   wall; the closet STANDS on the floor in front of it. If they overlap the
   closet has to win, or a plank floats in front of the furniture standing in
   front of it. Asserted, so a future tidy-up of that list fails loudly.
4. **A shelf is priced PER SIDE, not per pair** (60/90/120 each), because the
   two walls are independent slots — which is what lets a room mix two shelf
   designs, the whole reason she asked for two. The pairs are asserted to
   share a price and a level so half a shelf can never unlock.
5. **⚠️ THE `-left`/`-right` SUFFIX IS THE WALL, NOT A MIRROR FLAG.** Measured
   off the alpha before wiring anything: every `-left` piece slopes UP to the
   right (the left wall's rake — the same one all six windows carry) and
   every `-right` piece slopes DOWN to the right. There is no `flipX`
   shortcut and none is wanted; mirroring would mirror the wood grain and the
   brackets too. Asserted both ways.
6. **⚠️ THE WALLPAPER FILE NAMES DO NOT DESCRIBE THE DRAWINGS.** Tripo named
   the exports before anyone looked at them: `room-shell-sky.png` is the TEAL
   one with moons and clouds, `room-shell-cloudy.png` is the dark navy one
   with line-drawn mountains. So `wall-moons` reads `room-shell-sky.png` and
   `wall-mountains` reads `room-shell-cloudy.png`, on purpose. Open the PNGs
   before "correcting" either mapping.
7. **Shelves and wallpaper gate PER ITEM, not per collection** (`perItemGate`
   in collections.js) — a shelf is a pair of rows that must never unlock on
   different levels, so all eight live in one group whose `unlockLevel` is
   the FIRST gate. Both set `noMysteryCard`: their free tier is Lv 1, so the
   locked-card branch could never fire on them anyway. verify checks those
   two as a floor and every other collection as an equality.
8. **The bean bag is one piece at Lv 6 / 90💎 with no free version** — a
   single ornament, not a surface that has to be filled. That breaks the
   "every slot has a free way in and a real choice" assertion, so it is
   declared in a `SINGLE_PIECE_SLOTS` list rather than the assertion being
   loosened; a slot that accidentally ends up with one item still fails.
9. **The dressing room shows a FULL room even where the app would show a bare
   wall.** Its `others` map now falls back to each slot's first catalogue
   piece, because a shelf you cannot see is a shelf you cannot place. It
   differs from the app deliberately: it is a placement tool, not a preview.

### The themed sets' sizes are still first guesses
The three sets reuse the shipped sets' `widthPct` (41 bed / 33 desk / 20
window) because their drawings measure the same — all six windows are
~320×375 and the new desks share basic-desk's aspect to three decimals — and
they sit at her existing bed/desk/window placement, which is already settled.
Not re-checked on a phone; worth a glance.

Measured, so the look is honest: **every new piece is 0 pixels outside
the shell's silhouette** (checked against the shell's alpha, not a computed
floor line — the lesson from the wrong desk-overhang claim). The left
shelf's BOUNDING BOX starts at x 0.000, but its drawn pixels are all inboard
of that corner, which is the same "the bbox corner is empty space" fact that
made the desk claim wrong.

### Verified
- **`verify-store.html` green, 3,595–3,596** over repeated runs. New coverage:
  all 23 SQL rows cross-checked against the client mirror on price/minLevel/
  slot; the migration names each new slot in BOTH the constraint and
  mhq_equip; the paint order, including shelves-before-door; every piece has
  a label, art and exactly one collection whose gate matches its row; all 41
  furniture PNGs and all 5 shells fetch 200; `roomFurniture` returns null for
  the three optional slots and falls back for the rest, including for an
  unknown id; `roomShellSrc` falls back to the plain shell for an empty slot,
  an unknown id AND a non-shell furniture id; the shelf pairs share a price
  and a level; the four shelf designs use eight distinct drawings with no
  flipX; and, against the backend, **buy → equip → unequip on all eight
  slots**, with the bean bag bought past its Lv 6 gate using crystals the
  test learner actually earned.
  - ⚠️ **Two of my own new assertions were wrong first** and are worth the
    note: the bean bag failed "every slot sells something free at Lv 1" and
    "every slot sells 2+ pieces" — both true of every other slot, neither
    true of a single deliberate ornament. Fixed by declaring the exception,
    not by weakening the rule.
  - ⚠️ **A REPLAY PAYS 25% XP, and it broke a check.** A one-shot
    `submitQuest(..., xp: 1700)` was meant to land the test learner on level
    6 (1,600 XP) and landed on level 2 — the learner had already replayed
    q1-q3, so it banked 425. The loop now submits until the level is reached,
    bounded. Any future test that needs a level must not compute it as one
    XP number.
- **Walked at 375px** (`?local=1`, fresh signup, **zero console errors, zero
  broken images**): a brand-new learner's room shows exactly the four
  original pieces, bare walls, plain shell — the empty-slot rule working;
  buying and equipping a wooden left shelf, a glossy right shelf, the bean
  bag, the cloud wallpaper and the nerdy bed puts all five in the room at
  once, every image loaded, every piece inside the room box, painted in the
  asserted order; the panel shows Basics/Nerdy/Techy/Sporty/Wallpaper/
  Shelves/Bean bag/Door colours open at Lv 11 with Princess and Midnight as
  "?" cards at Lv 14 and Lv 18, and the per-item cards carry their own
  "unlocks at level 13/16/19/22"; and taking the shelves, bean bag and
  wallpaper back out really does leave bare walls and the plain shell.
- **Looked at it.** Four full rooms composited with `tools/preview_room.py`
  (screenshots still time out in this pane) — basic, nerdy, sporty and
  midnight, each with a different shelf design on both walls, the bean bag,
  and three of the four wallpapers. Shelf rakes match their walls in every
  one; nothing leans, nothing floats, nothing is cut off.

### Not done / punted
- **Her six new CLOSET designs are cut but NOT wired** (emo, flower, lines,
  nerdy, sporty, starry — `art-source/tripo/*closet*.png`, generated from
  this session's prompts). Measured: **all six carry the shipped door's rake**,
  so every one drops onto the right wall with no re-roll. The flower one
  already exports with a transparent background; the other five need keying,
  and the emo one needs the most care because its background is a gradient
  rather than one flat colour. Wiring them is rows + labels + a slice pass,
  no new slot and no constraint change — the door slot already exists.
  ⚠️ They would be the first doors that are NOT the one tinted drawing, so
  the "never add a second door PNG" rule in furniture.js needs rewording
  rather than breaking: the nine COLOURS stay one tinted file; a patterned
  closet is a different design, which is a different item.
- The 23 prices are first guesses, like every other price in the app; they
  belong in the "price the free tier before go-live" pass already on the list.
- The wallpaper shells are 139–234 KB against the plain shell's 51 KB
  (patterned walls do not quantise small). One is loaded at a time, and it is
  the one asset on screen 100% of the time — accepted, not ideal.

---

# Project status — earlier entry: 2026-08-09 (ROOM=HOME + POLISH + TUTORIAL SHIPPED, sw v42)

## 🚀 2026-08-09 (later) — THE WHOLE DAY SHIPPED: foreman day, three build sessions

Foreman pattern (2nd run, same shape as the 2026-08-08 room build): Fable
planned + reviewed, Sonnet built, Megan dispatched. **No SQL today** — the
whole day is client-side, so the ship was commit + push only. All three
sessions reviewed green before the next started; `verify-store.html` ended
at **2,972 checks green**, zero console errors on every walk.

**Session 1 — the room becomes the home screen** (full write-up in the next
section). Review fixes on top (commit `04b889b`): a DONE assignment no
longer badges the desk (the card's own header ruling — "no nagging repeat
once it's done" — applied to a cue that can only nag), and
`verify-store.html` now wipes `mhq.*` localStorage before every run —
stale local-backend state (a leftover pending milestone box) was making 3
box checks read false-red in a used browser, a diagnosis that cost real
review time today. Clean-slate-per-run is always correct on a dev page.

**Session 2 — the phone-walk polish list** (commit `e9746f8`), all four of
her 2026-08-08 21:30 rulings: food + cosmetic cards are small tiles
(~3-per-row at 375px, name clear of the art; furniture cards deliberately
stay big — a bed needs the room); **buying wears it immediately** (client
chains the existing `api.equip` after a successful buy — cosmetics AND
furniture; at dress-lock stage ≥ 2 the chained equip skips QUIETLY, and
verify asserts the specific `BLIP_TOO_SICK` code so nothing else slips
past that quiet-skip); the sheet footer is **pinned** on every sheet (one
shared sheet builder — `.room-sheet` overflow moved onto
`.room-sheet-body`, the `min-height:0` flex gotcha documented in the CSS);
food got the cosmetic shop's tab strip (Fresh · Bakery · Hot meals · Braai
· Sweets · Drinks, locked tiers keep their "?" card on their own tab).
Walked live at 375px: bought Sleepy eyes → worn same render; bought the
wooden bed → in the room same render; apple buy kept the sheet open, tray
tile appeared.

**Session 3 — the room tutorial** (commit `27e0a84`). WhenWorks'
`app/tour.js` mechanism PORTED, not reinvented (`js/companion/tour.js`):
spotlight hole + bubble, no rAF anywhere, steps drop themselves when
their anchor is off-screen (the tray step only exists when the tray has
food), versioned seen-flag `mhq.tourSeen` (inside the verify wipe
namespace on purpose, so verify always exercises the first-run path).
Auto-fires ONCE on first landing (her ruling — the ambush is intentional
here, unlike WhenWorks R11), never again; the ❓ replay button lives
permanently next to the gallery button. Six steps on an empty tray, seven
with food. Review note: the pane's synthetic clicks were flaky and its
spotlight-rect reads lag mid-transition — chased hard, concluded
measurement artifacts of THIS pane (three clean probes advanced
perfectly, style-attribute reads always correct, and it's the same code
WhenWorks parents use daily); **her real-phone tap-through is the final
confirmation** (in Pending).

**Art day (commits `f2e0f79`, `3724633`):** her 2026-08-09 Tripo drop
sliced and committed — bean bag, 4 shelf designs × both walls (all 8
slopes MEASURED correct per wall), emo/nerdy/sport bed+desk+window (all
orientations measured against the shipped pieces), and **4 wallpaper
shells that PROVED the shell-swap approach**: Tripo held the room's
geometry to 99.7% silhouette overlap with floor lines aligned (checked by
edge-overlay), so wallpaper = alternative `room-shell-*.png`, no tint
trick needed. The nerdy desk came back as a wrong-rake corner L-desk and
was re-rolled to a straight desk (correct rake, measured). Assets sit in
the repo UNWIRED — the shelves/beanbag/wallpaper build session does the
`mhq_equip` constraint dance. Wallpaper shells are 139–234 KB vs the
plain shell's 51 KB (patterned walls don't quantise small; one equipped
at a time, acceptable). Slicing scripts in the session scratchpad, keyed
on border-median flood (the 1080×1350 Tripo exports have off-white
backgrounds — plain white-threshold keying reads them as 100% subject).

## 🏠 2026-08-09 — THE ROOM BECOMES THE HOME SCREEN (Next up §1)

Her ruling, verbatim intent: *"blip's room is the first thing the kids see
when they open the app, then when they click on the study desk, that
takes them to the blipwork quests."* Committed, **not pushed** — the ship
happens later from the foreman session, per her scope fence for today.
`verify-store.html` green, **2927/2927** (was 2918; +9 net — a new section
plus the documented per-run wobble in the milestone-loot checks, see the
S4 note below in this file).

**Routing flip:**
- `js/app.js` `boot()` and `js/auth.js` `finishLogin()` both now
  `go("blip")` instead of `go("hub")` — login/refresh lands in the room.
- The chrome "Blipwork" brand tap (`js/app.js`) now goes `blip` too — the
  logo means "go home", and home is the room. The HUD Lv/💎 chip already
  went to the room; left alone.
- `js/blip.js`'s ← back arrow is **removed** (home has no back) — the 👥
  gallery button is the only thing left in that corner. The hub's own ←
  keeps going to `hub` unchanged (the chapter screen still needs it), and
  the hub's pulsing Blip button is untouched — it already called
  `go("blip")`, so it needed no code change to become "the way back to
  the room".

**The desk is the way to the maths, replacing its old "open the furniture
panel" job** (bed and window keep that job — the desk piece itself is
still shoppable from there, nothing lost). `js/blip.js`'s furniture-tap
loop special-cases `slot === "desk"`: a bare `app.go("hub")`, aria-label/
title now read *"— open your maths quests"*. **⚠️ Deliberately never
wrapped in a `health.locks` check** — every other room action gates on
Blip's sickness stage, this one must not, so homework stays reachable
even bedridden (stage 3, all three locks true). Verified live: forced
the local backend to stage 3 (`adminSetTerm` + `__BLIP_DEV__.skipDays`)
and the desk still opened the hub.

**Homework badge on the desk.** New `homeworkBadgeLayer()` in
`js/companion/furniture.js`, appended to the desk's own `.room-furn` div
only when `hasActiveAssignment(app)` (new export in `js/assignment.js`,
factored out of `renderAssignmentCard`'s own "nothing to pin" check so
the two can never silently drift apart). **The art exists** —
`art-source/tripo/badge.png` (her red book + "!") was already sitting in
the repo, unused; cropped to its alpha bbox and downsized to
`assets/companion/homework-badge.png` (235×400, 85 KB). Hides itself on
a failed image load (`img.onerror` → `badge.remove()`) — no drawn
placeholder, no broken-image icon, so the feature would have shipped
safely even if the art had never turned up. Positioned as a CHILD of the
desk's own box (`right:-6%; top:-8%; width:28%` of the desk element, new
CSS `.room-furn-badge`) rather than separate room-fraction maths, so it
automatically rides along if the desk ever moves — nothing to keep in
sync by hand. **Placement is a judgement call, not measured against a
live phone** — checked with `tools/preview_room.py`'s own compositing
math (screenshots time out in this pane) and it reads clearly without
crowding the window or bed; worth one look on her phone before it ships.

`maybeShowInstall` moved from the hub (`js/screens.js`) to the room
(`js/blip.js`) — the install prompt now lives on the landing screen. The
sick banner stayed on the hub (his room already shows his state in
person). The assignment card, Term 3/Revision tabs, chapter cards and
greeting all stayed on the hub, unchanged — the hub is now "the page the
desk opens".

**`sw.js`** bumped v39 → v40. No new SHELL entries — the badge PNG is
cache-first on-demand, same as every other companion art file (none of
which are in SHELL either).

**Verified live** (`?local=1`, fresh signup, zero console errors): login
lands in the room; desk tap opens the hub (aria-label confirmed); the
hub's pulsing Blip button returns to the room; a chapter's own back arrow
still returns to the hub; the results screen's two buttons are unchanged
and "Back to quests" still goes to `chapter`, not `hub`; the desk→hub
path survives a forced stage-3/bedridden state with all three
`health.locks` true; the homework badge attaches when an assignment is
active and its real image loads (200, not 404).

**Deviations / judgement calls:**
1. Found `art-source/tripo/badge.png` already in the repo (untracked,
   not mentioned in the brief) — it is exactly the art the brief
   described ("her red book with an !"), so it was cropped/downsized and
   wired in rather than leaving the badge to ship invisible. If this
   wasn't the art she meant, the fallback (hide on load failure) still
   holds — swap the file and nothing else needs to change.
2. Badge size/offset (28% of the desk box, top-right, slightly
   overlapping) is a first guess from the Python room-compositor, not
   from her own eyes on a phone — flag it if she wants it bigger/smaller.

### Not done / punted (today's scope fence)
- Food card size, buy→equip-immediately, pinned sheet footer, food shop
  tabs — **Next up §2** below, explicitly out of scope for this session.
- Not pushed, not deployed — foreman ships it later.

---

## ✅ 2026-08-08 evening — THE WHOLE ROOM BUILD IS LIVE

The Fable review session shipped the day: **all migrations are applied to
live** (food-shop → furniture-slots → ship-fixes, in that order, via MCP),
sw bumped v38 → v39, everything pushed. Learner rows verified byte-identical
before and after (md5 over students-core / blips / progress — all three
hashes unchanged). Live smoke test with a throwaway learner (deleted after,
cascade verified): category counts cosmetic 63 / food 47 / furniture 18 /
trinket 6; tray buy→eat→none_left; free bed bought + equipped; unowned and
trinket equips rejected; techy-bed locked at minLevel 8; door-mint bought
and equipped; soup → pantry; **milestone box granted at level 10, deduped
on replay, opened as boxKind=milestone and paid out a trinket (the old
sock, live and sincere)**.

**`supabase/migration-ship-fixes.sql`** (new, applied): revokes public
execute on `_mhq_roll_loot(text)` (the curve migration's "not granted"
comment is now true) and makes `mhq_submit_quest`'s milestone-queue append
atomic (the read-modify-write race from the S2 review). The migration files
all carry "applied" stamps in their headers now.

---

## 🛋️ 2026-08-08 — ROOM BUILD S5v2: the isometric room, furniture, windows, door

Per the REVISION section of `homework-hub-companion/ROOM-BUILD-PLAN.md`,
**with a layout re-call from Megan mid-session** (see below). Nothing pushed,
`sw.js` untouched (still v38), **no SQL run against live**.
`verify-store.html` is **green, ~2914 checks** (was 2434 — S5v2 adds ~480;
the total wobbles by a few run to run, as it always has — see the S4 note).

**THE ROOM IS HER ART NOW.** `assets/companion/room-shell.png` is the
background of `.room`, and the four EQUIPPED pieces are laid on top of it.
`js/companion/room-art.js` — S1's four placeholder SVGs — is **deleted**, its
whole job done.

### ⚠️ HER LAYOUT RE-CALL (2026-08-08 evening) — this overrides REVISION ruling 4
The plan put the door back-LEFT with the window upper-right. She stopped the
session mid-build and moved it:

> *"Put the door against the other wall, then the bed next to it, study table
> still as it is with the window above the table."*

So: **door + bed share the RIGHT wall** (door at the back, bed beside it);
**desk keeps the LEFT wall with its window directly above it.** She also
supplied a second door drawing (`art-source/tripo/door 2.png`).

**Both of her changes fixed real faults the first arrangement had**, and both
were visible in `tools/preview_room.py`'s output:
1. The desk had been **burying the door** — the door is the tap target for
   the Inventory sheet, so that mattered.
2. **The window art was drawn for the LEFT wall all along.** Measured, not
   guessed: its major axis slopes UP to the right (left column mid-y 0.619,
   right column 0.371), which is the left wall's rake. On the right wall it
   leaned against the room. Her instinct put it where the art belongs.
3. Her **door 2** faces down-LEFT, which is a right-wall object; the first
   door faced down-RIGHT. The new art and the new wall agree.

### What shipped
- **`supabase/migration-furniture-slots.sql`** — four new equip slots
  (`bed` / `desk` / `window` / `door`), the known dance done in BOTH places
  (`shop_items_slot_cat_check` AND `mhq_equip`'s hard-coded key list), plus
  `mhq_buy_item` widened to accept the new category and `mhq_get_state`
  gaining a `furnitureShop` array. 18 rows. Mirrored in `schema.sql`.
- **`js/companion/furniture.js`** (new) — labels, art files, code tints and
  the placement fractions, measured off the shell's own alpha channel.
- **`js/companion/collections.js`** — `FURNITURE_COLLECTIONS`: basic Lv 1
  (free) · techy Lv 8 · princess Lv 14 · **Door colours Lv 1, `noMysteryCard`**
  (her ruling — the front door is never a "?").
- **Furniture panel** with the same locked-"?" card the cosmetic shop and the
  grocery tiers use. It shows OWNED pieces in place with "Put it in the room" —
  there is deliberately no separate furniture inventory, because one bed is in
  the room and the others are in storage, and splitting that across two sheets
  would make swapping back a hunt.
- **The STYLE view** (her ruling 6, "don't throw that away"). One module-level
  `roomView` flag in `js/blip.js` swaps the STAGE only — the nickname header,
  the cookie + tray, the dock and every bottom sheet are built once and serve
  both. Verified: in the style view the colours sheet still shows 11 swatches
  and the furniture sheet still shows 12 cards, from the same code.
- **The trinket shelf is her art.** The six placeholder SVGs are gone.
- **`dressing-room.html` gained a Furniture mode** — the room shell as the
  stage, drag a piece to its spot, copy the numbers back. See below.

### Deviations and judgement calls (rule 9 — recorded, not silently redesigned)
1. **⚠️ FURNITURE IS ITS OWN CATEGORY, `furniture`, NOT `cosmetic`.** The plan
   says "four new equip slots" without naming a category, and `cosmetic` looks
   like the smaller change. It is not: `category = 'cosmetic'` is load-bearing
   in three places that have nothing to do with rooms — `mhq_get_state`'s
   `shop` payload (the cosmetic panels would have started listing beds),
   **`mhq_open_box`'s RARE pool for milestone boxes** (`price >= 120` at ANY
   level: a mystery box would have paid out "Canopy bed" as a rare cosmetic,
   which the reveal UI cannot even draw on Blip), and the assignment chest's
   pool. Trinkets set the precedent in this schema. Cost: one more payload
   array and two small function edits. `verify-store.html` now asserts
   furniture appears in *none* of the three.
2. **Furniture is PER BLIP, so a two-blip household has two rooms.** It rides
   `blips.equipped` / `blips.owned_items` through the mhq_equip machinery the
   plan explicitly told this session to reuse. Trinkets went household-wide
   because a shelf has no equip slot to ride; making furniture household-wide
   would mean a new column, a new RPC and a new GRANT. Worth a look before
   go-live — it is defensible either way, and it is her call.
3. **An empty slot draws its free default rather than a hole.** The four
   price-0 rows exist and are really bought (the panel says "Get it free"),
   but `roomFurniture()` falls back to them, so a brand-new learner walks into
   a complete room and "Take it out" means "put the plain one back". Buying
   the free item is what makes a slot *switchable*, not what makes it appear.
4. **The door tint could not call the Blip recolour pipeline as-is.** Her
   ruling is one drawing tinted in code, and the obvious move was
   `getBodySrc`. It would have returned the same grey door nine times: that
   pass computes `ns = ts * (s / BODY_S)`, i.e. it scales saturation
   *relative to the body blue's*, which is zero for grey art (the door's
   panels measure s ≈ 0.02–0.06). New `tintedImageSrc` in renderer.js shares
   the same offscreen canvas, the same cache-per-(file,colour) and the same
   smoothstep-on-VALUE that preserves the outline, but applies the target
   saturation FLAT at each pixel's own brightness. Thresholds were **measured
   off door.png** (outline V<0.45 · ramp 0.45–0.65 · panels 0.65–1.00), not
   copied from the body's — that was the wings lesson.
5. **The door tints are not the COLOURS palette**, though the names match.
   Blip's pastels are barely saturated (mint is 0.23); flat on a pale grey
   door at 26% of the room width they were indistinguishable from each other.
   Same hues, roughly double the saturation. Blip's own palette is untouched.
6. **The room shell IS keyed, despite the plan's "never keyed".** That
   instruction meant "don't run the magenta slicer over it" — it would have
   tried to cut it into items. It arrived on WHITE, and a white square behind
   an isometric room on a navy page is not shippable. Flooded from the border
   with scipy (`ImageDraw.floodfill` is a no-op in Pillow 12), trimmed,
   downscaled to 768px and quantised to 128 colours: **597 KB → 51 KB** on the
   one asset that is on screen 100% of the time. There is **no interior
   near-white pixel** in the drawing, so the flood is provably safe.
7. **Bed/desk/window taps open the Furniture panel** (the door opens
   Inventory, per her ruling). The brief only specified the door. A wiggle and
   nothing else would be a dead end now that the pieces are shoppable, and
   "tappable furniture opens the panel it belongs to" is S1's own convention.

### Verified
- **`verify-store.html` green, 2918/2918.** New section 6j: 18 rows
  cross-checked SQL↔client on price/minLevel/slot; every piece has a label,
  art and exactly one collection whose gate equals its own `min_level`; the
  four free defaults exist at price 0 / Lv 1; `roomFurniture({})` and an
  unknown id both fall back; **the nine doors resolve to ONE png file** and to
  eight distinct tint hexes; `tintedImageSrc` really returns a data-URL, a
  null tint really returns the file unchanged, and the cache returns the same
  object twice; all 10 PNGs + the shell fetch 200; and then, for real against
  the backend, **buy → equip → unequip on all four slots** (this is the July
  cape bug's exact shape), an unowned bed rejected, a Lv 8 bed refused at
  Lv 1, door colours priced correctly, and **a trinket still unbuyable and
  unequippable** — the guard that let furniture through must not have widened
  further.
- **Walked in the browser** (`?local=1`, **zero console errors throughout**):
  the room renders all four pieces at the measured fractions with the right
  art; the room box is 1.008 — the shell's own ratio; tapping the door opens
  INVENTORY and the bed opens FURNITURE; at Lv 1 the panel shows Basics and
  Door colours open with techy/princess as "?" cards reading Lv 8 / Lv 14;
  buying the coral door took 400 → 382 💎, "Put it in the room" equipped it
  and **the door's `<img>` really is a tinted data-URL**; "Take it out"
  dropped it back to `door-white`; and the Style toggle swaps to the flat
  stage (Blip 51% wide vs 30% in the room, zero furniture) where the colours
  and furniture sheets still work from the same components.
- **Looked at it.** Screenshots time out in this pane (the rAF/compositing
  limitation), so `tools/preview_room.py` (new) re-does the CSS's own maths in
  PIL and writes a PNG of the whole room. That is what caught the desk/door
  and bed/window collisions in the first arrangement, and what confirmed
  hers. Previews for all three sets + the nine-door strip are in the session
  scratchpad and were sent to her.

### The dressing room's Furniture mode
`dressing-room.html` now has a mode switch. Furniture mode drives the REAL
code — the stage is the app's own `.room` element with the app's own
`furnitureLayer()` pieces in it, so the shell art, the aspect ratio, the
clipping and the placement arithmetic are all the app's. Its own module, not
more branches in the accessory script: the data shapes genuinely differ
(**placement is per SLOT — all three beds share one spot — while SIZE is per
piece**), and the accessory flow is the one she has already used on 41 items.
- A checkbox decides whether a drag moves the whole slot (default, nearly
  always right) or gives one piece its own override. The snippet emits both
  halves and omits whatever did not move.
- The other three pieces stay visible, dimmed, and can be swapped from
  dropdowns — a canopy bed crowds the door in a way the plain one does not.
- Four checks, all exercised for real: off the edge, floating up the wall,
  walked off the front of the floor, and hidden behind a piece painted later.
- **It hit the same trap the accessory checks already fixed** — a furniture
  layer's height comes from the picture's aspect, so measuring before the
  `<img>` loads reports nothing. Same fix (await load, never `decode()`, plus
  a run ticket so a late run cannot write into the next piece's box).

### ✅ Placement SETTLED BY MEGAN, same session (2026-08-08)
She opened the new Furniture mode and placed it herself, then pasted the
numbers back — the same loop that settled the 41 accessories earlier the same
day, and the whole reason the mode was built. Applied verbatim and
**machine-verified value-for-value against her paste**:

| slot | anchor | attach |
|---|---|---|
| window | 0.5, 0.5 | **0.311, 0.287** |
| desk | 0.5, 0.95 | **0.221, 0.736** |
| bed | 0.5, 0.95 | **0.750, 0.816** |
| door | 0.5, 1 | **0.650, 0.542** (see the hanging-closet note below) |

plus `basic-bed` **widthPct 40 → 41**. Her arrangement is visibly better than
the shipped guess: everything moved outward toward its own wall, which opens
the middle of the floor so Blip stands *between* the desk and the bed instead
of in front of the bed. Re-previewed in all three sets and re-walked in the
app — the live DOM reports her exact fractions.

She then called one more size: **`princess-bed` 33 → 41**, matching the wooden
bed. A four-poster that reads *smaller* than the plain bed it is an upgrade
from looks wrong, and at her placement it has the room. (It had been shrunk to
33 during the first draft to keep it off the window — a constraint her layout
removed, which nobody noticed until she said so.) The vanity stays at 30: it
is the tallest thing in the catalogue and does not need the width.

### 🚪 THE CLOSET WAS HANGING — twice, and she caught it both times
She sent a screenshot: *"you have the closet hanging again, it must be
positioned on the floor please."* She was right. Measured along the door's own
bottom edge against the right wall's floor line, **the entire base was above
it** — 0.027 of the room height clear at the left end and more toward the
right — so a strip of dark wall showed underneath and it read as a cupboard
bolted to the wall. `door` attach.y 0.520 → **0.542**.

Two things made this one hard to reason to in a single pass, and both are
worth knowing before placing any other boxy iso piece:
- **The drawing's lowest pixel is at 72% across** — the depth face's back
  corner — not at either front corner. So anchoring by the picture's bottom
  edge (anchor y=1) seats a corner nobody looks at, and the front face, which
  is what the eye reads as "the bottom", floats.
- **The art's base slopes slightly shallower than the floor line**, so no
  single y sits flush along the whole edge. 0.542 seats the FRONT face and
  lets the far corner sit a touch forward on the floor, which reads correctly.

The first "fix" for this (0.497 → 0.520, earlier in the session) moved it by
eye off a full-room preview and only took out about a third of the gap. The
lesson is the S3 wings lesson again: **measure the art's own edge against the
surface it lands on** — a full-room preview is too zoomed-out to show a 2%
gap, so crop and enlarge the piece before calling it seated.

### ⚠️ A CLAIM MADE HERE THAT WAS WRONG — "the wider desks overhang the floor"
An earlier draft of this entry warned that the techy and princess desks hang
over the floor's left edge at her desk position. **They do not.** Megan
queried it; measured against the shell's own silhouette, every piece is
0 px outside the room:

| | outside the shell | left-most pixel |
|---|---|---|
| Study desk 33% | 0 / 41,374 | x 0.057 |
| Holo desk 36% | 0 / 38,150 | x 0.043 |
| Vanity desk 30% | 0 / 42,616 | x 0.074 |
| all three beds | 0 / 54k–76k | — |

The reasoning was wrong in two ways at once, and both are worth remembering
because they will recur: it compared the desk's BOUNDING-BOX corner (which for
an isometric desk is empty space — the drawn pixels nearest the left are its
back-top corner, higher up where the room is wider) against where the FLOOR
starts at that height — but left of the floor is the WALL, which is still
inside the room. A desk touching a wall is a desk against a wall.
**Measure against the shell's alpha, not against a computed floor line.**

### Not done / punted
- **Not smoke-tested against live** — the migrations are unrun. Same position
  every room-build session has left its work in.
- **The 18 prices are first guesses**, like every other price in the app. They
  belong in the "price the free tier before go-live" pass already on the list.
- **`art-source/tripo/door.png` (the first door) is now unused**, as are the
  four `furniture-techy 2/3/4` and `furniture-princess 2` alternates she
  generated. Left on disk — they are her source art, not build output.

---

## 🍱 2026-08-08 — ROOM BUILD S4b: the fridge is gone, groceries live on a same-day tray

Per the REVISION section of `homework-hub-companion/ROOM-BUILD-PLAN.md`
(rulings 2 and 4), written after Megan saw an isometric Tripo room concept
and redirected S4's food shop mid-build. Nothing pushed, `sw.js` untouched
(still v38), no SQL run against live. `verify-store.html` is **green,
2434/2434 checks** (was ~2418 — S4b adds the tray round-trip + day-roll
expiry test, section 6h2).

**HER RULING (verbatim): "they can't just buy and buy and buy and expect to
be refunded."** Groceries no longer live in `students.pantry` — they land
on a new `students.tray` (same `{item_id: count}` shape), day-stamped by
`students.tray_day`. Any function that touches the tray (buy, eat, or a
plain state read) calls a new helper, `_mhq_tray()`, which returns the
stored tray unchanged if it was written today, or an empty one if it
wasn't — **a stale tray is never restored, and there is no code path that
refunds gold for it.** Soup, medicine and the daily cookie are completely
untouched: soup/medicine still buy into the pantry (never expire, `mhq_care`
not touched) and the cookie still has its own stamp from S4.

**Since `migration-food-shop.sql` had never been run, it was EDITED IN
PLACE rather than superseded by a new file** — same basis S2/S3 used for
in-place edits of their own still-pending work. `schema.sql` mirrors
everything: the two new columns, the `_mhq_tray` helper, and the revised
`mhq_get_state` / `mhq_buy_item` / `mhq_eat_food` bodies.

**UI: the fridge is gone from the room** (bed/closet/desk stay). What's on
today's tray now renders beside the daily cookie, top-right of the room
card — every tile draggable onto Blip exactly like the old fridge tiles
(`js/companion/drag-feed.js` reused untouched, per the brief). Buying a
grocery updates the tray display live even while the Food sheet stays open
(the S1 "shopping trip keeps the sheet open" convention), the same
fresh-read trick `renderFoodPanel` already used for its own counts. The
Food panel's grocery store now says, right under the heading: *"Whatever
you buy lands on today's tray, top-right — give it to Blip TODAY. Anything
left there at midnight is gone, no refund."* The soup/medicine stash
readout moved from the (now fridge-less) Food panel into the Pharmacy
panel, with its own note that they never expire.

### Verified
- **`verify-store.html` green, 2434/2434.** New section 6h2 exercises the
  full round-trip against the local backend: buy apple + banana → both land
  on the tray; buy soup → lands in the pantry; `__BLIP_DEV__.skipDays(1)` →
  the SAME row now reads an empty tray with the SAME gold balance (no
  refund) and the pantry's soup untouched; the expired apple reports
  `none_left` when eaten; a fresh buy the next day starts a clean tray with
  no trace of yesterday's apple.
- **Walked in the browser** (`?local=1`, fresh signup, zero console errors
  throughout): room shows Bed/Closet/Desk only, no fridge; buying an apple
  in the Food sheet shows the toast *"Apple is on today's tray — give it to
  him today!"*, the sheet stays open, and a new draggable tile appears
  top-right beside the cookie in the same render (no page reload needed);
  tapping the tray tile (dispatched as real pointer events, same convention
  `verify-store.html` uses, since this pane's synthetic clicks don't always
  reach pointer listeners) fed him — gold spent, tray cleared, `last_fed_day`
  updated, but `last_cookie_day` and `feed_count` both untouched, matching
  the ruling exactly; the Pharmacy panel now shows the Soup/Medicine stash
  counts with a "never expire" note.

### Deviations and judgement calls (rule 9)
1. **`_mhq_tray` follows every other `_mhq_*` helper's convention of no
   explicit GRANT** (see the "noted, not urgent" item on `_mhq_roll_loot`
   below) — it's called only from within other SECURITY DEFINER functions,
   never directly by the client.
2. **`mhq_get_state` writes back a cleared tray the first time it notices
   staleness**, not just computes an empty view of one — "any read that
   touches the tray first discards a stale one" was read as making the
   clearing a fact on the row, not merely a display-time illusion.
3. **The top-right tray reads `app.state` fresh, exactly like
   `renderFoodPanel` already did**, rather than the `state` closure
   captured at screen-render time — needed because a grocery buy
   deliberately keeps the Food sheet open (S1's convention), and the old
   fridge display lived *inside* that sheet where the fresh-read trick
   already existed; the tray had to earn the same trick since it now lives
   outside the sheet, in the room header.

### Not done / punted
- Not smoke-tested against live (the migration is still unrun) — same
  position every room-build session has left its work in.
- `.room-titlewrap`'s clearance for the wider tray (96px, was 44px for just
  the cookie) is a best guess, not measured against a full tray of several
  items on a real phone — worth a look once S5's real room art lands.

---

## 🍎 2026-08-08 — ROOM BUILD S4: the food shop, the fridge, drag-to-feed

Per `homework-hub-companion/ROOM-BUILD-PLAN.md`. Nothing pushed, `sw.js`
untouched (still v38), **no SQL run against live**. `verify-store.html` is
**green, ~2418 checks** (see the note on the wobbling count below).

**44 GROCERIES IN THE SHOP.** `supabase/migration-food-shop.sql` seeds every
food already cut into `assets/companion/food/`, as ordinary `category='food'`
rows beside soup/medicine/treat. **No new category, no new slot, no new
column** — so nothing needed a GRANT and `shop_items_slot_cat_check` was not
touched. Six price tiers, gated by level:

| tier | items | level | price band |
|---|---|---|---|
| Fresh (fruit & veg) | 12 | 1 | 4–9 |
| Bakery (pastries) | 6 | 4 | 12–20 |
| Hot meals | 6 | 7 | 22–32 |
| Braai | 6 | 11 | 34–48 |
| Sweets | 6 | 14 | 18–30 |
| Drinks | 8 | 17 | 20–45 |

Sweets and drinks are gated ABOVE the hot meals they undercut on price —
they are treats, and the *level* is what makes them one.

**⚠️ THE FREE COOKIE IS NEVER USED UP BY BOUGHT FOOD** (her ruling — the
first draft got this wrong). Feeding him an apple leaves the 🍪 sitting
there. Bought food resets the sickness clock but does **not** grow him; the
free cookie is still the only thing that does, so growth stays unbuyable.
That needed one new column, `students.last_cookie_day` — full reasoning in
the deviations below.

**REUSED, NOT FORKED.** Buying a grocery already worked: `mhq_buy_item`'s
food branch puts any non-`treat` food row into the pantry, so the 44 rows
needed no new buy path. These changes were needed and no more:
1. `mhq_get_state`'s `foodShop` array now carries **`minLevel`** (the
   `min_level` column always existed — only the payload got wider).
2. `mhq_buy_item`'s food branch now **honours `min_level`**, which it never
   had to before because every food row was level 1. soup/medicine/treat are
   all still level 1, so **the pharmacy is provably unaffected** — the new
   check can never fire on them, at any level or sickness stage.
3. A new RPC **`mhq_eat_food(username, password, item)`**, shaped exactly
   like `mhq_feed`/`mhq_care`: auth → ensure blip → row lock → refuse while
   sick → consume → return fresh state. Granted to anon like every other RPC.
4. One new column, **`students.last_cookie_day`**, so the free cookie has a
   day-stamp of its own — and `mhq_feed` re-created to read it. It needs no
   GRANT (all privileges on `students` are already revoked from anon; access
   is RPC-only), the same basis S2 used for its two columns.

**DRAG-TO-FEED IS BUILT.** New `js/companion/drag-feed.js` — the gesture
only, knowing nothing about food, Blip or the backend, so the whole path can
be exercised in `verify-store.html` against two plain divs. Pointer events
throughout; the fly-home is a CSS transition torn down by `setTimeout`
(`transitionend` needs the compositor, which this project's preview pane does
not run — same reason rAF is banned here).
- Drop **on him**: eaten server-side, the `eating` moment plays, the fridge
  count drops.
- Drop **anywhere else**: floats back to exactly where it started, **no
  penalty**, and the `sad` moment plays (her ruling, 2026-08-07).
- A `pointercancel` (the browser taking the gesture away) flies home
  **silently** — that is not the child missing.
- **The open sheet slides down out of the way while a food is in the air**
  and comes back after. It covers the lower two-thirds of the screen, and you
  cannot aim at a Blip you cannot see. Measured on a 375×812 phone with a full
  fridge: 284px of clear space above the lowered sheet.
- **The daily cookie is draggable too**, same rules, and tap still works.

### Deviations and judgement calls (rule 9 — recorded, not silently redesigned)
1. **⚠️ THE FREE COOKIE IS NEVER USED UP BY BOUGHT FOOD — her ruling, and
   it needed a NEW COLUMN.** The first draft had eating share the cookie's
   day-stamp, so feeding him an apple quietly cost him his cookie. She said
   no. `last_fed_day` was doing two jobs — "has the cookie been claimed
   today?" and "when did he last eat?" (which drives the sickness clock) —
   so the first job moved to its own column, **`students.last_cookie_day`**.
   After the split:
   - **Free cookie**: unchanged. Once a day, free, grows him, resets the
     clock — and now nothing else can consume it.
   - **Bought food**: consumed, plays the eating moment, and **resets the
     sickness clock** (it is real food; feeding him a steak must not leave
     him starving) — but pays **no growth** and leaves the cookie sitting
     there.
   Growth therefore stays exactly what phase 2 always said it was: **the
   free daily cookie is the only thing that grows a blip**, so growth can
   never be bought. The once-a-day growth cap the first draft needed is gone
   with it.
   **The new column needs no GRANT** — `revoke all on public.students from
   anon, authenticated` is already in force and every read goes through a
   SECURITY DEFINER RPC, the same basis S2 used for its two columns. It is
   backfilled from `last_fed_day` so nobody who already had a cookie today
   is handed a second one the moment it lands.
2. **The grocery shop KEEPS THE SHEET OPEN after a buy**, unlike every other
   sheet action (the S1 convention). A shopping trip is several items, and
   S1 itself flagged that convention as "worth smoothing later" — this is the
   panel where it hurt. The Food panel therefore reads `app.state` fresh on
   each render instead of the captured closure, so the fridge counts update
   in place. Feeding still closes the sheet (you want to watch him eat).
3. **A fridge tile can also be TAPPED (and Enter/Space'd) to feed**, not only
   dragged. The brief only required that for the cookie, but a drag-only
   control is unreachable by keyboard, and the tap path is the same call.
4. **The daily cookie now plays `eating`, not `excited`.** It is food; the
   eating art exists for exactly this and did not when the cookie was built.
   Both cookie and grocery feeds now WAIT for the moment to finish (~2.1s)
   before the refresh + re-render — the re-render replaces the `<img>` the
   frames run on, so without the wait the animation was one frame. New export
   `momentDurationMs()` in renderer.js keeps that number in one place.
5. **A locked food tier reuses the S3 Blip-silhouette card**, not a food
   silhouette. "The S3 locked-card pattern" is what the brief asked for, and
   one card style for both shops reads as one system.
6. **`soup` / `medicine` / `treat` are refused by name** by `mhq_eat_food`
   (`not_edible`). Soup and medicine are consumed as a PAIR by `mhq_care` to
   make one care day; eating the soup on its own would quietly break the
   recovery streak.

### Verified
- **`verify-store.html` green**, ~2418 checks (was ~1700). Eight consecutive
  runs, zero failures. New coverage: all 44 SQL rows cross-checked against the
  client mirror on price / minLevel / kind; every grocery has a label, art
  (44/44 PNGs fetched), and exactly one tier; every tier gate equals its rows'
  `min_level`; soup/medicine/treat are in no tier; buy → fridge → eat →
  consumed; **eating leaves `canFeedToday` TRUE and `feedCount` unchanged**,
  the cookie afterwards still works and IS what grows him, and a second claim
  of it reports `already_fed`; a real meal given to a genuinely tired Blip
  puts `daysUnfed` back to 0 **without costing the cookie** (the term is
  toggled on and days are stepped ONE at a time until he is tired — a fixed
  6-day jump lands him bedridden, where he correctly refuses food, and that
  failed for the wrong reason first time); `not_edible` for all three
  supplies; `no_item` for a cosmetic; a level-1 learner is refused a Lv 11
  steak while soup still sells; and the whole drag gesture (tap · drop-on ·
  drop-away · cancel · disabled · keyboard · destroy).
- **⚠️ THE CHECK COUNT WOBBLES BY A FEW, AND ALWAYS HAS.** Section 6d asserts
  a different number of things per milestone box depending on which of the
  three loot branches it rolls, so the total drifts run to run. Measured: this
  suite 2417–2420, and the **pre-S4 file re-run today reads 1699–1702, not the
  "1736" recorded above** — that number was one sample, not a constant. Don't
  go hunting for 36 missing checks.
- **The cookie rule was walked in the browser too**: dragged an apple onto
  him — apple gone from the fridge, cookie still 🍪 and tappable,
  `canFeedToday` true, `feedCount` unmoved at 4 — then tapped the cookie:
  ✅, disabled, `feedCount` 4 → 5. Growth comes from the cookie and nothing
  else.
- **Walked in the browser pane** (`?local=1`, fresh signup, **zero console
  errors**): the fridge opens the Food sheet; at level 1 only Fresh is open
  and the other five tiers show as "?" cards reading Lv 4 / 7 / 11 / 14 / 17;
  buying an apple leaves the sheet open and the count goes to "×2 in the
  fridge"; at level 8 Fresh + Bakery + Hot meals are open (24 cards) and pizza
  buys for 32; dragging an apple onto Blip plays `eating-1.png`, drops the
  pantry 2 → 1, grows him 0 → 1 and dims the cookie to ✅; dragging it away
  leaves the pantry untouched and the cookie still available; the cookie
  drags both ways with the same result and still feeds on a plain tap; Enter
  on a fridge tile feeds; and at sickness stage 2 the stash greys out, says
  "Blip is too poorly for snacks" and eats nothing.
- **The sheet-slide and the drop highlight were verified with transitions
  forced off**, because the preview pane never advances a CSS transition (no
  animation frames — the rAF limitation again), so a computed transform read
  mid-drag sits at the transition's START value and looks like the rule never
  applied. With `transition:none` the sheet really does move down to leave a
  52px lip and Blip really does scale 1.06 with the dashed drop ring. **Worth
  remembering: in this pane a frozen-looking transition is the pane, not
  necessarily a bug — but prove it that way rather than assuming.**

### Not done / punted
- **Not smoke-tested against live**, because the migration is not run. Same
  position S2 and S3 left their work in.
- **`js/companion/room-art.js` furniture is still PLACEHOLDER** — S5's job.
- The 44 prices are first guesses, like every other price in the app. They
  belong in the "price the free tier before go-live" pass already on the list.

---

## ✅ ALL EARLIER SQL IS APPLIED TO LIVE (2026-08-08, by Claude at her request)

**Nothing before S4 is pending.** Applied in order, via MCP:
1. `room_build_s2_level_curve_40_milestone_boxes_trinkets`
2. `room_build_s3_wave3_collections_sixteen_items`
3. `cut_crystal_orbit_and_neural_crown`

`migration-search-path-pin.sql` turned out to be **already applied**
(20260808072203) — it had been sitting on the pending list wrongly. Re-check
pending items, don't inherit them.

**Learner data byte-identical before and after** — 2 students (lize,
megzieberr), 2 blips, 24 progress rows, 4,580 XP, 0 gold, 79 quests all
open. shop_items 57 → 77 (+6 trinkets, +16 wave-3, −2 cut); active cosmetics
49 → **63**, which matches `verify-store.html`'s payload exactly.

**Smoke tests, all correct on live:** the curve returns L1@0 · L1@199 ·
L2@200 · L9@3959 · L10@3960 · L20@14060 · L30@30160 · L40@52260 · capped at
40 with `nextCost` null; the test account's 4,580 XP re-maps 6 → **10** as
predicted; loot_table splits 3 milestone / 5 assignment rows (phase-3 rows
untouched); rare pool 15 items; trinkets 6, none leaking into the cosmetic
payload; `milestone_grants` exists with RLS on; no student row has a null
in either new column; effects 3 / hats 13 after the cuts.

**Security advisors: 74, in the same three pre-existing classes** (31+31
SECURITY-DEFINER-executable-by-anon, 12 RLS-on-no-policy). **No new class.**

### ⚠️ NOT verified on live (be honest about this)
The **box-grant and box-open paths were not exercised against live** — that
needs a throwaway learner account, which is a bigger step than "run the
SQL" and was not done. The identical logic passes headlessly in
`verify-store.html`, but that tests `js/local-backend.js`, which is a
MIRROR of the SQL, not the SQL itself. Nobody can reach these paths until
the client is pushed, so there is time — but the house habit is a
throwaway-learner smoke test (see "How Phase 3 was verified"), and it is
still owed.

### Noted, not urgent
- `migration-level-curve-40.sql` §9 claims `_mhq_roll_loot` is "deliberately
  NOT granted to anon". It contains no REVOKE, so the recreated function is
  anon-executable like **every other** `_mhq_*` helper (31 of them). Not a
  regression and it leaks nothing — it returns a loot-row id — but the
  comment and reality disagree, so either add the REVOKE or fix the comment.

### Not urgent, but noted
- **`wizard-hat` has 7% of it over the top edge** at the position she chose
  (its tip). The dressing room flagged it amber and she shipped it anyway,
  which is her call — recorded so nobody "fixes" it, and so it is easy to
  nudge down later if the clipped tip ever bothers her in the room.
- Four eye pairs (star / angry / dreamy / wink) still want re-rolling — the
  prompts are written and waiting, see below.

---

## 🎨 2026-08-08 — ROOM BUILD S3: shop collections + mystery cards + wave-3 wiring

Per `homework-hub-companion/ROOM-BUILD-PLAN.md`. Nothing pushed, `sw.js`
untouched (still v38), no SQL run against live. `verify-store.html` is
**1736/1736 green** (was 1243 — S3 adds 493 checks: 16 new items × their
usual battery, the collections completeness assertion, and the eye-mask
DOM check).

**WAVE-3 WIRED.** All ten themed accessories (fairy-wing, flower-crown,
hair-bow, tiara, butterfly-wing, backwards-cap, sport-shades, bucket-hat,
gold-shades, snapback) plus the six eye pairs (star/angry/happy/lash/
dreamy/wink-eyes) now have renderer entries, labels and shop rows —
`supabase/migration-wave3-collections.sql`, mirrored in `schema.sql` and
`js/local-backend.js`. `star-wand` stays CUT (Blip has no hands) — not
seeded, not wired, asserted absent from ACCESSORIES.

- **Eye pairs** use `widthPct` 70 (happy-eyes 54, per the S3 brief) and a
  NEW mechanism: `mask: true` on an accessory tells `renderCompanion` to
  mount a generic body-coloured mask layer (`makeEyeMaskLayer` in
  renderer.js, same ellipse geometry sleepy-eyes' SVG already used)
  UNDERNEATH the PNG art, hiding the painted eyes without baking a patch
  into Megan's art (which would break on recolour). This is new because
  every earlier masked item (sleepy-eyes) was inline SVG and could mask
  itself; a PNG accessory couldn't until now.
- **Both wings** (fairy-wing, butterfly-wing) use `flipX: true` — her art
  roots at the lower-left like every other Tripo wing.
- **Prices/levels match the collection gates**: tomboy items L9, girly L12,
  fairy L16, gangster (gold-shades, snapback) L20, eye pairs L5. One rare
  (≥120g) per collection where the plan implied one: tiara 130g, fairy-wing
  150g.

**MYSTERY COLLECTIONS shipped.** New `js/companion/collections.js` — one
tunable file mapping every active, sellable cosmetic id to a collection +
unlock level. The Shop panel (`js/blip.js` `renderShopCosmetics`) now
groups buyable items by collection; a collection below the learner's level
collapses to ONE locked card (grey silhouette + "?" + "Unlocks at Lv N",
CSS in `css/styles.css`) — no names, prices or counts leak. An unlocked
collection shows its items exactly as the flat list always did, with a
small label header. The **Inventory** panel (closet) is UNCHANGED — a
learner's own owned items are never collection-gated, only the shop is.

### Deviations from the plan (rule 9 — recorded, not silently redesigned)
1. **"basics" and "techy" required a judgement call.** The plan's
   collection table names "wave 1+2 tech items (visors, mech arms,
   effects…)" without listing all ~49 pre-S3 ids. Read literally against
   the real catalogue, Tripo waves 1+2 mixed genuinely sci-fi pieces (the
   whole effects slot, both visors, the mech arms/ears, both tech-styled
   wings, both tech crowns) with unmistakably FANTASY pieces from the same
   waves (wizard-hat, royal-crown, back-sword, gold-wings, dragon-wings,
   eye-mask). The 15 sci-fi ones went to "techy" (Lv6); the 6 fantasy ones
   joined "basics" (Lv1) alongside the pre-Tripo SL catalogue, the
   store-expansion set, and the five plain necklaces (excluding
   chunky-chain, which the plan's table explicitly places in "gangster").
   Full split lives in `js/companion/collections.js`'s header comment.
2. **Furniture collections (basic/techy/princess) are not in
   collections.js yet.** No furniture shop_items exist until S5 ships
   them — adding empty placeholder entries seemed more likely to drift
   silently than to help, so they're deferred to S5 entirely.
3. **Unlocked collections get a small label header** ("Basics", "Techy",
   …) the plan's "shows its items as now" didn't explicitly ask for. Kept
   because several unlocked groups can render in the same scroll with
   locked cards interspersed, and an unlabelled run of grids read
   confusing in testing. Easy to remove if Megan disagrees.

### Round 2 — phone-review fixes (same session, 2026-08-08)
Megan's actual phone review of the round-1 previews caught real placement
misses. All fixed in `renderer.js`, re-verified (`verify-store.html` stays
1736/1736), re-previewed and re-sent:
- **flower-crown, hair-bow**: lowered (`attach.y` 0.20→0.235, 0.19→0.225)
  so the crown wraps his pointy head instead of hovering above it, and the
  bow sits on the front of his head. Backwards-cap, bucket-hat, snapback
  lowered too, same ask ("hats should be lowered as well").
- **tiara**: confirmed perfect, unchanged.
- **fairy-wing / butterfly-wing** — first attempt was wrong twice, then
  measured properly. See the ⚠️ block below, it is the finding that matters.

### ⚠️ THE WINGS SLOT CANNOT SHOW A TRIPO WING AT ITS SHARED POINT
Round 2 tried to fix the invisible wings by moving the anchor sideways. Megan
came back with "the wings are being cut off, I can't see anything" — the
right answer, and the reason is arithmetic, not taste. Measured off
`blip-base-blue.png`, the stage left clear beside Blip by height:

| y (of stage) | clear each side |
|---|---|
| 0.25 | 0.32 |
| 0.30 | 0.26 |
| 0.35 | 0.19 |
| 0.40 | 0.14 |
| 0.50 | 0.065 |
| **0.55 (ATTACH.wings)** | **0.042** |

`ATTACH.wings` sits at **y0.55, where only 4% of the stage is clear.** Wings
paint BEHIND the body, so at that height a solid wing has nowhere to exist:
pull it in and the body swallows it, push it out and it leaves the stage —
and `.room` is `overflow:hidden`, so it is genuinely chopped, not merely
off-canvas in the preview tool. No `widthPct` or `anchor` rescues it.

The **code-drawn** wings survive y0.55 only because they are drawn to sweep
UP from a low root, so their visible mass ends up high regardless. Megan's
Tripo wing art is a solid lobe AROUND its root, so the root itself has to
move to where the clear space is.

Fix: both wave-3 wings carry their **own higher `attach`** (fairy y0.40,
butterfly y0.44) with the root tucked at x0.56 — inside the silhouette,
which is correct for a wing root — at widthPct 45, the largest that keeps
the whole wing inside the stage box. Swept 34/40/45 × y0.36–0.50 in
`tools/preview_accessory.py`.

**This applies to the already-shipped `gold-wings` / `dragon-wings` /
`plasma-wings` / `drone-wings` too** — all four sit at the shared y0.55 and
show only a sliver. NOT changed this session (out of S3 scope, and Megan has
not flagged them), but the same one-line `attach` override fixes each, and it
is worth doing in one pass if she ever says the Tripo wings look weak.

### The lesson (worth reading before the next wave)
Both wing mistakes came from the same habit: **copying a placement number
from a sibling item instead of measuring the new art and the body it lands
on.** Round 1 copied dragon-wings' anchor. Round 2 measured the ART's root
but never asked whether the BODY had room at that height. Measure both.

## ✅ 2026-08-08 (late) — Megan re-placed the WHOLE catalogue herself

The dressing room did its job on day one. She positioned **41 accessories by
hand** and handed back `art-source/Accessories Adjustments.txt` (kept in the
repo as the record). All 41 applied to `renderer.js` and machine-verified
value-for-value against her file — `verify-store.html` **1727/1727 green**.

Worth knowing about what she changed:
- **Most items now carry their OWN `attach`.** Items that used to share
  their slot's point (bunny-ears, cat-ears, ear-tufts, mitts, power-gloves,
  stubby-arms, angel-wings, halo, horns, party-hat, round-glasses,
  heart-eyes, bolt-antenna, schoolbag, cape…) now override it. The shared
  `ATTACH[slot]` points are increasingly just a fallback for anything new.
- **She fixed the OLD Tripo wings too** — gold-wings, dragon-wings,
  drone-wings and plasma-wings all got their own higher attach, exactly the
  latent problem flagged in the ⚠️ block below. That item is now closed.
  plasma-wings also went 34 → 25 wide.
- **back-sword is now off-centre** (`attach.x` 0.65) and much smaller
  (96 → 59). Deliberate, hers, don't "correct" it back to centred.
- A batch re-check through the dressing room covered 39 of the 69 items
  before the preview pane stalled (a pane limitation, not the page):
  **zero red flags**, one amber — `wizard-hat` 4% over the edge, which is
  moot because she is re-rolling that art anyway. She also saw every one of
  these warnings live while placing them.

### 🎩 Front-view re-rolls landed; `neural-crown` retired instead
The three angled headpieces are resolved (2026-08-08, end of session):
- **`flower-crown` and `wizard-hat` RE-ROLLED front-on and sliced in**, from
  `art-source/tripo/flower crown.png` and `wizard hat.png` per
  WAVE-3C-FRONT-VIEW-HATS-PROMPTS.md. Both keyed clean as a single component
  with `--opaque`. New shapes: flower-crown **512×232** (wide shallow arc),
  wizard-hat **512×451** (flat cut-out, straight bar brim). Same ids and
  filenames, so this is a pure art swap — **no migration, no shop change.**
  **Both are now placed by Megan in the dressing room and settled**:
  flower-crown `widthPct 52 · anchor 0.5,0.85 · attach 0.5,0.385`;
  wizard-hat `widthPct 41 · anchor 0.5,0.95 · attach 0.516,0.234`.
  flower-crown reports 100% on show; wizard-hat 93%, with 7% of its tip over
  the top edge — amber, seen, and accepted by her.
- **`neural-crown` RETIRED rather than re-rolled** — her call. Same angled-
  band fault; she chose to drop it. Hat slot 14 → 13.
- ⚠️ **The filenames did not change**, so a browser happily serves the OLD
  picture from cache. This is not theoretical — it bit immediately: the tab
  reported the flower crown as 432×325 (the previous art) when the real file
  is 512×232. **The dressing room now defends itself**: the first time an
  item is picked it re-fetches that PNG with `cache: "reload"`, so you can
  never position against stale art. Elsewhere (the app, preview scripts),
  hard-refresh after an art swap.
- **The page now says so when it fails to start.** Opening it mid-edit left
  an empty shell — no items, no Blip, no explanation — which is the same
  silent-failure trap as the checks. A plain (non-module) guard script now
  shows a red box after 2.5s with what to try and the actual error. Verified
  by loading a copy with a deliberately broken import: the box appears with
  the real message, and stays hidden on a healthy load.

### ✂️ `crystal-orbit` and `neural-crown` CUT (her calls)
Same treatment as shadow-crown and pearls: deleted outright, because the app
is still with no learner. Gone from renderer, labels, collections,
local-backend, schema.sql and the "Monarch" outfit in verify-store.
**Both cuts share ONE file — `supabase/migration-cut-items.sql`** — because
neither had been run yet, so folding them together keeps her pending list to
one item rather than two. (The migrations that SEEDED them stay untouched;
an applied migration records what actually ran.) **Effects is down to 3
items** (light-ring free / flame-ring / spark-halo), which still satisfies
the "≥2 items and a free level-1 one" rule, but it is now the thinnest slot.

### ⏳ Waiting on her Tripo re-rolls (nothing broken meanwhile)
- `art-source/tripo/WAVE-3B-EYE-BLIPS-PROMPTS.md` — four whole Blips drawn
  WITH the rejected eyes (star / angry / dreamy / wink).
- `art-source/tripo/WAVE-3C-FRONT-VIEW-HATS-PROMPTS.md` — **NEW.**
  flower-crown, neural-crown and wizard-hat re-drawn **front-on**. All three
  are currently drawn at an angle so the far side of the ring shows, which
  reads as a second object floating above his head. That is a drawing
  problem, not a placement one — no attach value fixes it, which is why
  flower-crown resisted three rounds of nudging.
- Her **`art-source/blip_no eyes.png`** is measured and matches the real
  base to within 0.1% at every height. Not wired to anything yet; the
  obvious use is as the Tripo canvas for the eye prompts above.

---

## 🪞 2026-08-08 — `dressing-room.html`: Megan places accessories herself

Her call, after three rounds of corrections in one afternoon: *"is there not
a way I can position the accessories on blip, so we can stop this cycle of
claude getting the positions wrong?"* There is, and this is it.

Open `http://localhost:5191/dressing-room.html` (serve it — don't
double-click; canvas reads are blocked on `file://` and it says so).

- Pick any accessory, **drag it onto Blip**, scroll or ± to resize, arrow
  keys to nudge (Shift = coarser). Paste-ready `ACCESSORIES` entry updates
  live with a **Copy** button, and "Back to shipped" restores exactly.
- **It drives the REAL renderer.** Every layer comes from
  `renderCompanion()` with the item's own entry temporarily overwritten;
  nothing in the page re-implements placement maths. That is the whole
  design rule — `tools/preview_accessory.py` re-implements it, and that is
  precisely how it lied (see below).
- **Paired slots show BOTH mirrored copies**, and dragging keeps them
  symmetric with the grabbed side deciding the direction.
- Renders at the **sizes he actually appears** — 160px (room) and 66px
  (shop card) — so "too small to read" is visible before shipping.
- **Two checks that would have caught every mistake this session:**
  *off the picture* (`.room` is `overflow:hidden`, so overflow is genuinely
  chopped) and *hidden behind him* (only counted for the behind-the-body
  slots — effects/back/wings). Verified against the real history: the
  round-1 wing placement reports **"80% falls off the edge"**, round-2
  reports **52%**, and the shipped fix reports **"49% on show"**.

**Three real bugs were found by actually running it** — all now fixed, all
worth knowing because each failed SILENTLY (an empty verdict box reads as
"nothing to report"):
1. **`img.decode()` never settles in a page that isn't painting** — which
   is exactly what this project's preview pane is. Every picture check hung
   forever on it. Measured: the canvas work takes 5 ms, `decode()` sat there
   past 30 seconds. Now uses plain `onload`, which fires either way.
2. **A fresh 1440×1800 canvas (10 MB) was allocated per check** and thrown
   away; after a few dozen the tab stopped responding. One reused canvas,
   one ninth the pixels.
3. **Late results leaked between items** — clicking down the list, an older
   run finishing late appended its verdict to the new item's box, so one
   item showed nothing and the next showed two items' worth. Runs now carry
   a ticket number and stale ones stop quietly.
`analyse()` also wraps everything now, so a failure says so on screen
instead of leaving the box empty.

**`tools/preview_accessory.py` is now the second-best tool and a known
liar** — it pastes a paired accessory ONCE, which is why Megan saw a single
wing and reasonably concluded the mirroring was broken (it was not; the app
draws two, and `verify-store.html` asserts two). Prefer the dressing room.
The script is still handy for a quick option-strip of several values in one
image, which the page does not do. **If you use it on a paired slot, say so
out loud, or you will hand her a picture of one wing again.**

### Also fixed: `verify-store.html` had a ~25% flaky check
"the shelf and the drops disagree" failed sporadically — it passed several
times today and then went red with nothing relevant changed. The app was
never wrong. The level-10 milestone box is opened before the 60-box loop,
and a quarter of the time it pays a **trinket**, which lands on the shelf
without being recorded in the loop's `seenTrinkets` set; the final tally
then compared N+1 against N. Both `seen*` sets are now seeded from that
first box. Confirmed with **six consecutive green runs**. A flaky check is
worse than no check — it teaches you to ignore a red banner.

### Worth a look before go-live (not changed — her call)
- **`happy-eyes`** is still the weakest of the six eye pairs by Megan's own
  earlier note (unwanted mouth masked out of the source sheet) — placement
  itself previews fine at widthPct 54, this is an art-quality call only.
- **Eye pairs, her call (2026-08-08 phone review)**: only the two "pink
  makeup" pairs (lash-eyes' eyeshadow, happy-eyes' rosy cheeks) read as
  aligned correctly to her; the other four (star/angry/dreamy/wink) "look
  odd". Her plan is to regenerate those four in Tripo — drawn **on a whole
  Blip** this time, not as free-floating pairs, so the eye size and spacing
  are matched to his real face rather than guessed. **Nothing changed in
  code, waiting on her new art.**
  ⏳ **Prompts are written and ready**: `art-source/tripo/
  WAVE-3B-EYE-BLIPS-PROMPTS.md` — four prompts, one whole Blip each, plus
  what to do with the results (crop the eye region for the existing overlay
  system, or keep the whole face, which is the much bigger FACE-tab job).
  The four current `star/angry/dreamy/wink-eyes` items stay shipped and
  wired in the meantime; replacing the art is a file swap plus a re-measure,
  no migration.

Preview PNGs (both rounds) saved to
`C:\Users\megzi\AppData\Local\Temp\claude\C--Users-megzi--claude\bb30f55a-21e5-4550-a574-5820b8637517\scratchpad\wave3-previews\`
(session-scoped scratch — copy anything worth keeping before it clears).

---

## 🎁 2026-08-08 — ROOM BUILD S2: level curve (cap 40), milestone mystery boxes, trinkets

Per `homework-hub-companion/ROOM-BUILD-PLAN.md`. Nothing pushed, `sw.js`
untouched (still v38 — the review session bumps once), **no SQL run against
live**. `verify-store.html` is **1243/1243 green** (was 988 — S2 adds 255
checks: the curve, the trinket mirror, and the whole milestone grant path).

### ⏳ Pending on Megan
- 💻 **Run `supabase/migration-level-curve-40.sql`** — NOT YET RUN. It must go
  in **after** `migration-phase3.sql` (it extends phase 3's box machinery).
  The review session at the end of the room build applies it. **[with S3-S5]**
- 🎨 **The trinket art is PLACEHOLDER.** `art-source/tripo/trinkets.png`
  (prompt 4 in ROOM-PROMPTS.md) doesn't exist yet, so all six are code-drawn
  stand-ins. Swapping in your Tripo art is a one-line change per item in
  `js/companion/trinkets.js` and needs **no migration**. **[whenever]**

**THE NEW CURVE.** `cost(L) = 200 + 60·(L−1)`, cap **40** — replacing
`round(300·1.5^(L−1)/10)·10` cap 20. XP is stored raw, so **no data
migration**: every account just re-maps, and the test account's 4,580 XP goes
from level 6 to **level 10**. Anchors L10 = 3,960 · L20 = 14,060 · L30 =
30,160 · L40 = 52,260 XP (~21 / ~74 / ~159 / ~275 rounds at the measured ~190
XP per fresh round). Only two places hold the curve: SQL `_mhq_level` and
`js/companion/level.js`. Everything else reads `levelInfo` off the payload,
so nothing else hard-coded 20 — checked, and the only remaining "cap 20"
strings are historical comments and **already-applied migrations, which are
never edited**.

**MILESTONE MYSTERY BOXES** at levels 10/20/30/40, granted in
`mhq_submit_quest`, deduped by the new `milestone_grants` primary key (one per
learner per milestone, ever). Loot is server-side, in phase 3's own
`loot_table` extended with a `box` column — **not a fork**, so the homework
chest keeps its exact gold 55 / food 30 / cosmetic 15 split untouched:
- **50% diamonds** = 10 × the milestone level (100 at L10 … 400 at L40).
- **25% rare cosmetic**, guaranteed-new, pool = unowned actives priced ≥ 120 at
  **any level** — a rare above your level is the fun of it; it waits in the
  closet until the gate opens.
- **25% trinket** (see below). Either pool running dry pays diamonds instead,
  never a duplicate and never a dud.

**TRINKETS** — pen · odd sock · smooth rock · paper clip · rubber duck · broken
ruler. `shop_items` category `trinket`, price 0, invisible in the shop (the
payload filters `category = 'cosmetic'`, so no "hidden" flag was needed), not
equippable, and they live on the **student** rather than a blip — a shelf
belongs to the room, so browsing your second Blip still shows your own shelf.
They fill the SHELF strip S1 left empty in the Inventory panel, and are
display-only: no buttons, nothing to wear. That is the whole joke.

**Verified in the browser (`?local=1`, fresh signup, zero console errors):**
the 🎁 badge appears and now says "a mystery box is next" when one is queued;
the modal titles itself **Mystery box / Milestone** before the tap (it reads
`boxes.mystery`, sharing the server's milestone-first rule) and falls back to
the ordinary Treasure box wording when only a homework box is waiting; sixteen
consecutive milestone boxes produced all three branches — `+200 💎` at
milestone 20, five rares (Jetpack, Bat wings, Neural crown, Medal choker,
Plasma wings — all above the test account's level, as designed), and two
trinkets which then appeared on the shelf reading "2 of 6 — mystery boxes hold
the rest"; the HUD reads Lv 10 with a 32% bar at 4,200 XP (240 of 740) and
Lv 40 / 100% / `nextCost: null` at the cap. **Headless (verify-store.html):**
crossing level 10 grants exactly one box, replaying grants nothing, 60
milestone boxes obeyed every pool rule, and the homework chest still pays its
own 15–40 band and never a trinket.

### Deviations from the plan (rule 9 — recorded, not silently redesigned)
1. **The milestone test is `level >= milestone`, not "crossed on this
   submit".** The curve change re-maps the existing test account to *exactly*
   level 10 without any submit ever crossing it, so a strict crossing test
   would owe that account a box it could never receive. The primary key gives
   the identical one-box-ever guarantee, so `>=` is just kinder to anyone
   already past a milestone when this lands.
2. **`milestone_grants` is keyed per STUDENT, not per blip.** The plan says
   "per blip", but XP and level live on `students`, not on a blip — per-student
   is the only reading that can work.
3. **`schema.sql` could only be mirrored in part.** Phase 3 never landed in
   that file (a pre-existing gap, not one this session widened), so the pieces
   of this migration that touch `loot_table` / `box_grants` / `boxes_pending`
   have nowhere to go there. Everything touching an object `schema.sql` *does*
   define IS mirrored, and its header now states the gap and the correct
   rebuild order: `schema.sql → migration-phase3.sql → migration-level-curve-40.sql`.

### Worth a look before go-live (not changed — her call)
- **`secondBlipLevel` is 10**, and level 10 is now ~21 rounds away instead of
  ~120. So hatching a second Blip and the first mystery box now land in the
  same moment, quite early. That reads as a good moment rather than a clash,
  but it is a real pacing change and the number is hers to move (`js/config.js`).
- **Item level gates were tuned to the old curve.** `jetpack` at L10 used to be
  a season's work; it is now about three weeks. Retuning is a migration plus
  the mirror, and belongs with the "price the free tier" job already on the
  list — worth doing in one pass rather than twice.

---

## 🏠 2026-08-08 — ROOM BUILD S1: room shell, hub button, inline nickname

Per `homework-hub-companion/ROOM-BUILD-PLAN.md` (frozen design, Fable +
Megan). UI only, no DB/SQL changes, nothing pushed, sw.js untouched.
`verify-store.html` unaffected: **988/988 still green** (same count as
before — S1 touched no catalogue data).

- **Hub**: the rectangular "Blip — tap to visit Blip" card is gone. A
  small pulsing circular button now sits beside "Hi, `<name>`" — same
  `app.go("blip")` target. The hub's cookie-feed badge is also gone
  (feeding is now exclusively on the room screen's top-right cookie
  button) — a deliberate simplification not spelled out in the plan, but
  the natural corollary of "the card is gone entirely" once feeding moved.
- **Blip screen → his ROOM**: nickname is now tap-to-edit inline (a plain
  button that becomes an `<input>`; Enter/blur saves, Escape cancels) —
  the old permanent input + Save button is gone. "Your study companion"
  subtitle added. Daily cookie moved to a top-right button on the room
  card (dims to ✅ once fed), reusing the old hub cookie badge's CSS/
  animation. Room layout: fridge top-left, bed top-right (wide), closet
  bottom-left, desk bottom-right, Blip centred on his existing glow
  pedestal — all PLACEHOLDER code-drawn SVG (`js/companion/room-art.js`),
  swapped for Megan's Tripo art in S5.
- **Tappable furniture**: closet opens the Inventory panel (renamed from
  Closet, now with an empty "shelf" strip placeholder for trinkets — S2
  fills it with milestone-box loot); fridge opens the Food stash panel
  (pantry soup/medicine counts + a "shop coming" note — same content the
  bottom FOOD button opens). Bed/desk just wiggle (no panel yet).
- **Bottom sheets**: five round dock buttons (colours/shop/food/pharmacy/
  furniture) open a shared bottom-sheet component (reuses the app's
  existing `.modal-scrim`/`.modal` convention, lighter backdrop so the
  room stays visible behind — `.room-sheet-scrim`). "Next →" cycles that
  fixed order, wrapping; "Done" closes. Colours/Shop/Pharmacy content is
  the exact same data + API calls as before, just relocated. Furniture
  sheet is a placeholder card (S5 fills it).
- **Sheet convention (a judgement call, worth knowing before S2-S5 touch
  these files)**: every backend-mutating action inside a sheet (buy, wear,
  equip colour, feed treat) **closes the sheet** before the app's normal
  full refresh + re-render — matching how every other action in this file
  already worked pre-room-build (`await app.refresh(); app.go("blip")`).
  Non-mutating interactions (the slot-tab filter inside Inventory/Shop)
  redraw the sheet's body in place via `activeSheetRerender()` without
  closing it. This means a purchase closes the shop sheet rather than
  staying open — simplest-safe choice for S1; worth smoothing later if
  Megan wants to stay in the shop after a buy.
- New file `js/companion/room-art.js` — four PLACEHOLDER furniture SVGs
  (fridge/bed/closet/desk), navy/electric line art, explicitly marked
  PLACEHOLDER in comments.
- Verified live in the browser pane (`?local=1`, fresh signup): hub
  button navigates to the room; nickname edits and saves (blur path —
  the pane's synthetic Enter keydown didn't route to the focused input,
  a known pane limitation, but Enter calls the identical `save()` as
  blur, both wired); fridge/closet open their panels non-cycling; the
  five dock buttons cycle in order and wrap; buying a free shop item
  closes the sheet, and the item then shows owned in Inventory; desk
  wiggles on tap; the cookie button feeds and dims to done. Zero console
  errors throughout.

---

# (previous) Project status — updated 2026-08-07 PM (audit fixes applied, NOT committed)

## 🔧 2026-08-07 — overnight audit fixes (local; `verify-store.html` 988 checks green)

Off `FABLE-AUDIT-2026-08-06.md`. Nothing committed, nothing run against live.

- **🔴 `?local=1` was a one-way trap — now it lets go.** `js/api.js` set
  `mhq.forceLocal` if the parameter merely EXISTED, so even `?local=0` deepened the
  trap, and nothing ever cleared it. Any phone that opened a testing link was stuck
  in the demo world for good: real progress apparently gone, nothing saving, and no
  cure short of devtools on the learner's own phone. **`?local=0` (also `false`/
  `off`/`no`) now clears the flag.** Proven in the browser: flag cleared, backend
  resolved back to `supabase`. **That URL is the fix to text a learner** if a phone
  ever lands in demo mode. Harmless today (no learner has the app) — which is exactly
  why it was worth fixing now.
- **🔴 `schema.sql` was THREE ships behind, not two**, and its header said "safe to
  re-run" four lines above `drop table students`. Fixed:
  - `effects` **and** `neck` added to `shop_items_slot_cat_check` **and** to
    `mhq_equip`'s allowed keys (the audit only caught `effects`; the neck ship landed
    after it ran). Both are needed — seeding rows alone leaves equip returning
    `bad_equipped`, which is the July cape bug.
  - **Catalogue regenerated from live** by a read-only query: exactly **57 rows
    (54 cosmetics + 3 food)**, no duplicates, `shadow-crown` correctly absent. This
    replaced the old hand-maintained block, so the file now provably matches live.
  - Header replaced with **⚠️ NEVER RUN THIS ON THE LIVE DATABASE** and a note that a
    schema change goes in TWO places — this file AND a migration. That "AND" got
    skipped three times, which is how it drifted.
- **`search_path` pinned** on `_mhq_level` / `_mhq_growth` in schema.sql, plus a new
  **`supabase/migration-search-path-pin.sql`** for live. ⏳ **NOT RUN — pending on
  Megan.** Safe, idempotent, changes no data; both functions use only pg_catalog
  built-ins so `search_path = ''` is safe (checked line by line).
- **Stale comments fixed**: `js/admin.js` no longer says "readable passwords" (they
  are bcrypt-hashed and unreadable by anyone); `js/supabase-config.js` said the key
  was `cgg.forceLocal`, it is `mhq.forceLocal`; wave 2 is "10 shipped, 5 cut", not 15
  (local-backend + renderer); `tools/tripo_sheet.py` describes connected components,
  not row/column projection; README no longer mentions seeding a class list;
  CLAUDE.md's cache-version line pointed at v25 while the repo shipped v37.
- **hud-monocle**: the comment claimed widthPct 25 was the measured shipped value
  while the code says 28. Now recorded honestly — measuring gives 25 (lens ≈0.16 of
  the stage), 28 ships (≈0.18) because 25 read as too small. Otherwise the next
  re-tune chases a bug that is not there.

### ⏳ Pending on Megan
1. **Run `supabase/migration-search-path-pin.sql`** in the SQL editor (optional, tidy-up).
2. ~~Confirm the empty `quests` table is expected — live has 0 quest rows.~~
   ❌ **THIS WAS FALSE, withdrawn 2026-08-07.** Live holds all **79 quests** across
   11 chapters (stats 8 · finance 7 · prob 7 · trig 7 · meas 6 · func 7 · tgraph 7 ·
   analytical 7 · pat 7 · exp 8 · eqn 8), and **all 79 are open**. Nothing to do.
   ⚠️ **The number came from the MCP's `list_tables`, whose row counts are Postgres
   PLANNER ESTIMATES (`reltuples`) — 0 for a table filled by a migration and never
   analysed since.** It was relayed into the audit and repeated three times before
   anyone ran `count(*)`. **Never quote a row count from `list_tables`.**
   (Worth a glance whenever convenient, but not a defect: the house habit is to seed
   a new chapter CLOSED and open it per class — all 79 sitting open is presumably
   deliberate from testing, and it is hers to set either way.)

**Not changed (accepted risk, recorded once):** the client computes its own score and
XP; the server caps XP at 1000 per submit and pays a flat 10 gold per submitted round,
pass or fail. Inherent to the no-JWT architecture, fine for a class that does not know
it is possible — worth saying out loud before go-live.

---

# (previous) Project status — 2026-08-07 (NECK slot live; 26 new food; sw v37 pushed)

## Where we are
**CURRENT AS OF 2026-08-12 — everything below this paragraph is history, kept
for the record.** Blipwork is fully live at https://megzieberr.github.io/blipwork/
on **sw v44**, with every migration applied. Blip's room is the home screen; the
desk opens the quests. The room now sells **47 furniture pieces across 8 slots**
(bed · desk · window · door · shelf-left · shelf-right · beanbag · wall), the
door slot carries 9 tinted colours plus 6 patterned closet designs, and the
second Blip hatches from an 🥚 beside his name at **level 20**. `verify-store.html`
runs **3,748 checks green**. Learner data has been hash-verified byte-identical
across all three of today's ships (2 students, 2 blips, 24 progress, 4,580 XP).
**No learner has the app yet**, so a cut item is still deleted outright rather
than deactivated. Uncommitted on purpose: `FABLE-AUDIT-2026-08-06.md` (public
repo — Megan hasn't said whether the audit notes may be published).

**NECK SLOT (8th cosmetic slot) — BUILT + 3 MIGRATIONS APPLIED TO LIVE, smoke-
tested 10/10.** Shop 43 → **49 active cosmetics**. Neck sells 6: bead-necklace
(FREE L1), flower-garland 60/L3, star-chain 80/L4, heart-chain 95/L5,
medal-choker 125/L6, chunky-chain 160/L7. Learner rows verified byte-identical
after every migration (2 students, 24 progress, 4580 XP).

**EATING + SAD moments are sliced, wired and verified in-app** (play once, both
recolour). Sad plays when a dragged food is dropped away from Blip — her ruling:
the food floats back to the pantry, no penalty, and Blip pulls the sad face.

**26 MORE FOOD PNGs cut** (hot meals, braai, veggies, drinks — the drinks sheet
gave 8, two free extras), joining the first 18 in `assets/companion/food/`.
**44 food items ready; NONE are in the shop yet** — that's the next build job.

**Wave-3 accessory art is cut but NOT wired**: fairy (fairy-wing, star-wand,
flower-crown), girly (hair-bow, tiara, butterfly-wing), tomboy (backwards-cap,
sport-shades, bucket-hat), gangster (gold-shades, snapback), and six eye pairs
(star/angry/happy/lash/dreamy/wink-eyes). All pass structure checks; placement
passes + shop rows still to do. `happy-eyes` is weak (Megan may re-roll).

Live at https://megzieberr.github.io/blipwork/, service worker **mhq-v37** pushed.

**TRIPO WAVE 2 — SHIPPED 2026-08-06, ✅ migration APPLIED to live and smoke-tested.**
Shop **34 → 43** items. The thin slots are fixed: ears and arms go 3 → 6.
No new slot, so `mhq_equip` and `shop_items_slot_cat_check` were untouched.
`verify-store.html` is **886/886 green**.

Megan drew 15 and **kept 10**. She cut five on sight — scanner band, energy
core, circuit ring, grid ring, plasma ring — and retired wave 1's
**shadow-crown** at the same time. Those are gone from the renderer, labels,
catalogue, migration and disk; shadow-crown was DELETED from live rather than
deactivated, because the app is not with any learner yet (verified: 0 blips
owned or wore it). Once kids are on it, retire with `active = false` instead.

**The slicer had a real bug and wave 1 was quietly carrying it.**
`tools/tripo_sheet.py` judged how solid a pixel was only by how much magenta
could be unmixed out of it. That is genuinely ambiguous for mid-grey — opaque
steel and half-opaque green over magenta are the same colour — so wave 2's
brushed steel came out green and half-transparent (measured: rgb(136,148,160)
read as 54% opaque, unmixed to rgb(37,247,82), a third of each item). It now
ALSO judges by distance from the background colour, and masks each crop to its
own connected component. **All twelve wave-1 items were re-cut**: the green
edging on cyber-visor (2.9% of visible pixels), shadow-crown, back-sword and
dragon-wings is gone.

**EFFECTS SLOT + TRIPO WAVE 1 — SHIPPED 2026-08-05, ✅ migration APPLIED to live
and smoke-tested 16/16.**
A seventh cosmetic slot (`effects` — auras/glows painted behind everything)
plus top-ups for hat/eyes/wings/back: 12 new items, shop 22 → 34.
All twelve are Megan's own Tripo art rather than code-drawn SVG.
`verify-store.html` is **685/685 green** with the real art in place, and every
item has been LOOKED at on Blip via headless Chromium, not just asserted.

- `tools/tripo_sheet.py` — keys the flat-magenta background out of a Tripo
  sheet and cuts it into per-item transparent PNGs. Tested by
  `tools/test_tripo_sheet.py` (synthetic sheet, exact-recovery assertions).
- PNG accessories are a new renderer path (`img:` instead of `svg:`) sharing
  the existing attach/anchor/widthPct/mirror machinery.
- `supabase/migration-effects-slot.sql` — applied 2026-08-05.

Verified end-to-end on the local backend with placeholders: all five effects
in the shop payload, the free one buys at 0 gold, it equips to the NEW slot
and sticks, a bogus id is refused with `bad_equipped`, the Effects chip
renders in the real shop UI, and layer order is effects → back → wings →
body → ears → eyes → hat → arms.

**STORE EXPANSION shipped 2026-07-28 — ✅ migration APPLIED to live and smoke-tested
(14/14).** The shop
went from 6 buyable items to **22**, across **6** slots — the new one being **back**
(cape / schoolbag / jetpack). Four of the five old slots sold exactly ONE item, so
there was nothing to choose between; the whole catalogue also cost 475 gold, about a
week of play, after which gold had no purpose.

- **16 new accessories**, all code-drawn SVG per the 2026-07-19 ruling (no imported
  art — see Decisions for why the free-asset route was rejected).
- **Free tier**: one item per slot at 0 gold / level 1, so a brand-new learner can
  dress Blip head to toe before earning anything.
- **Closet / Shop split** with a scrolling slot filter (All · Hat · Eyes · Ears ·
  Arms · Wings · Back). The old single flat grid was fine at 6 items and a scroll
  wall at 22.
- `verify-store.html` — **428 assertions, all green**, including a parse of the
  migration SQL cross-checked against the client's catalogue mirror (that is the
  drift that bites: an item added to one side only).
Phase 3 shipped as one commit, built by three parallel agents against a frozen
contract (`homework-hub-companion/PHASE-3-PLAN.md`) with the SQL and all
shared-file splices written by the lead session so nothing collided.

Three features, all client-complete:
1. **Sick-stage push warnings** — dormant until the VAPID key is set.
2. **Teacher-assigned homework** — one active assignment, pinned to the hub.
3. **Treasure box** — one per completed assignment, opened on the Blip screen.

✅ **`supabase/migration-phase3.sql` HAS been applied to live** (2026-07-19, via
MCP, migration `phase3_push_homework_treasure`) and smoke-tested end to end with
a throwaway learner that was deleted afterwards — 21/21 steps correct. Learner
data verified byte-identical before and after (1 student, 24 progress rows,
4580 XP, 0 gold, 0 boxes). Homework and the treasure box are therefore **live
and working right now**; push is live but dormant until the VAPID key is set.

The Circle Quest → Blipwork link was explicitly deferred (see Decisions).

## Decisions
- 2026-08-12: **Two shelf slots, one per wall** (her call), and she placed the shelves
  and bean bag herself in the dressing room. Her numbers are the rulings, as always.
- 2026-08-12: **Themed furniture sets unlock at nerdy 4 · sport 11 · emo 18** — she asked
  for a recommendation and took it. Furniture now unlocks at 1·4·8·11·14·18, matching the
  food tiers' rhythm.
- 2026-08-12: **Shelves and the bean bag have NO free default and can be genuinely empty.**
  A bed you can't remove makes sense; a shelf you can't take down doesn't.
- 2026-08-12: **`wall` is an ordinary equip slot that draws no layer** — a wallpaper
  replaces the room shell rather than sitting on it. Client-side distinction only.
- 2026-08-12: **"Never add a second door PNG" reworded, not broken.** The ruling is about
  COLOURS (one drawing tinted nine ways). A patterned closet is its own design and its own
  file. Colour → tint. Design → its own file.
- 2026-08-12: **The second Blip moves to level 20** (was 10), and the hatch prompt becomes
  an 🥚 beside the nickname instead of a card at the bottom of the room screen. Her ruling
  on both. Nobody lost anything — checked live first: 0 second blips, highest level 10.
- 2026-08-12: **Closet prices/levels APPROVED by her as proposed** — 40/60/70/80/100/120 💎
  at Lv 3/7/10/13/16/20. ("Closet prices are fine.") They were my numbers, now hers.
- 2026-07-06: App identity = low-intimidation QUICK RECAP tool (revise the week's work /
  a fast round before past papers) — NOT a full homework session. Keep quests short and
  atomic; don't grow them into long worked-problem sets.
- 2026-07-06: Tap + keypad answering is deliberate and stays — marking is about maths,
  never spelling/handwriting.
- 2026-07-06: Calc tolerances are sized per-question from measured rounding drift of the
  printed solution's own method (e.g. t6 regularPolygon tol 0.5) — never tighten back to
  the 0.001 default without re-measuring.
- 2026-07-06: Casio-EXCLUSIVE quartiles stay in the calculator sim (matches the real
  fx-991ZA); quests/box plots keep the (n+1)/4 school method. Comment in calculator.js
  now says so.
- 2026-07-06: mc() in _shared.js keeps string-only de-dup by design; generators must
  self-filter decoys BY VALUE (all chapters now do — copy that pattern in new content).
- 2026-07-19: REBRAND to **Blipwork** (name chosen by Megan — "homework" pun). Character
  is "Blip" by default; kids may nickname their own Blip ANYTHING (free-form, max 24
  chars, no filter needed because nicknames are never displayed publicly — only usernames
  appear in the gallery).
- 2026-07-19: Base body art = Megan's GPT-generated PNG, used as-is; accessories are
  CODE-DRAWN SVG composited at attachment points (never GPT-drawn onto the body).
- 2026-07-19: XP and Gold decoupled. XP = levelling only, never spent; Gold = shop only,
  never rank. ~~Level curve cost(L) = round(300·1.5^(L−1)/10)·10, bar resets per level,
  cap 20~~ — **curve SUPERSEDED 2026-08-08, see below**; the XP/Gold split and the
  "single source of truth is SQL `_mhq_level`, mirrored ONLY in js/companion/level.js"
  rule both still stand.
- 2026-08-08 (S2): **Level curve is cost(L) = 200 + 60·(L−1), cap 40.** The old
  exponential curve needed ~120 rounds for level 10 and put level 20 out of reach, so
  no milestone pacing was possible. XP is stored raw — a curve change is therefore
  never a data migration, just a re-map. Changed the day zero learners had the app,
  which is the only cheap moment to do it.
- 2026-08-09: **The room IS the home screen** (her words: "blip's room is the first
  thing the kids see… click on the study desk, that takes them to the blipwork
  quests"). Desk tap = the maths, NEVER health-locked; bed/window take over the
  furniture-panel job; the hub keeps everything else and the pulsing Blip button is
  the way back. The logo tap also goes home-to-the-room.
- 2026-08-09: **Homework badge = her red book-with-"!" on the desk, active
  assignments only** — a DONE assignment must never badge the desk (the "no nagging
  repeat" ruling extended to cues). Card keeps its gentle ✓ done-state on the hub.
- 2026-08-09: **Buying wears it immediately** (cosmetics and furniture) — chained
  client-side equip after a successful buy; quiet skip at dress-lock, a successful
  buy never surfaces an error.
- 2026-08-09: **Tutorial = ported WhenWorks tour, ambush-on-first-login by design**
  (kids, not parents — the R11 invite rule deliberately NOT ported), plus a
  permanent ❓ replay button in the room header. Bubble copy is hers to edit in
  js/companion/tour.js stepsFor().
- 2026-08-09: **Wallpaper = whole-shell swaps** (`room-shell-<name>.png`), proven
  geometry-safe (99.7% silhouette overlap, floor lines aligned). The door-tint
  fallback is dead. Angled/isometric TRIPO ART RULE confirmed both ways: badge-type
  floats over iso furniture SHOULD be angled; wall pieces must match their wall's
  rake (measure, don't eyeball — the L-desk re-roll proved it again).
- 2026-08-08 (S2): **Milestone boxes are deduped by a primary key, and that key is
  never cleared by a progress reset.** A reset drops XP so the gates re-lock (the
  2026-07-19 ruling), but a prize already won is never confiscated and re-climbing
  must not re-farm boxes. Same shape as phase 3's `box_grants`.
- 2026-08-08 (S2): **The milestone rare pool ignores min_level.** Every other pool in
  the app filters to what she can already wear; this one deliberately doesn't, because
  a rare above your level is the fun of a milestone box — it sits in the closet as
  something to climb toward. It is also why the pool floor is price ≥ 120 rather than
  price > 0: a milestone must not pay out a 30-gold pair of sleepy eyes.
- 2026-08-08 (S2): **Trinkets belong to the STUDENT, not to a blip.** Cosmetics are
  per-blip because they are worn; a shelf belongs to the room, so a learner browsing
  her second Blip must still see her own junk. That also keeps trinket ids out of
  `blips.owned_items`, so they can never leak into a cosmetic loot pool or a closet grid.
- 2026-08-08 (S2): **Trinkets are guaranteed-new, like cosmetics.** Six of them against
  four milestone boxes makes duplicates genuinely likely, and a second identical sock is
  the same let-down as a duplicate hat. All six owned → the box pays diamonds instead.
- 2026-08-08 (S2): **`mhq_buy_item` now refuses any non-cosmetic, non-food category.**
  It fell through to the cosmetic branch for anything that wasn't food, so a crafted
  request could have "bought" a price-0 trinket. Nothing in the app asks for one — but
  "never in the shop" belongs on the server, not in the client not offering it.
- 2026-08-08 (S2): **`loot_table` gained a `box` column rather than a second table.**
  Phase-3 rows default to 'assignment', so the homework chest's weights are untouched
  and both boxes stay tunable in one place, server-side, as the phase-3 ruling requires.
- 2026-08-08 (S4, **her ruling**): **The free cookie is NEVER used up by bought
  food.** A first draft had the two share `last_fed_day`, so feeding him an apple
  quietly cost him his cookie; she said no. `last_fed_day` was doing two jobs, so
  the cookie's got its own column, **`students.last_cookie_day`** (no GRANT needed —
  all privileges on `students` are revoked and access is RPC-only, as for S2's two
  columns; backfilled from `last_fed_day` so nobody gets a second cookie on day one).
  Now: bought food is consumed and **resets the sickness clock** (real food must
  actually feed him) but **pays no growth and leaves the cookie alone**; the free
  cookie is still the ONLY thing that grows a blip, so growth can never be bought.
  ⚠️ Anyone tempted to fold those two columns back together re-creates the bug —
  verify-store asserts `canFeedToday` stays true and `feedCount` unchanged after a
  grocery feeding.
- 2026-08-08 (S4): **The 44 groceries are ordinary `category='food'` rows.** No new
  category and no new slot — `mhq_buy_item`'s food branch already put any non-`treat`
  food into the pantry. Only these had to change: `minLevel` joins the `foodShop`
  payload, the food branch honours `min_level` (soup/medicine/treat are level 1, so
  the pharmacy cannot be affected), `mhq_eat_food` is new, and `mhq_feed` now reads
  the `last_cookie_day` column added for the ruling above.
- 2026-08-08 (S4): **soup / medicine / treat are refused by name as snacks**
  (`not_edible`). `mhq_care` consumes soup and medicine as a PAIR to make one care
  day; eating the soup alone would silently break the recovery streak.
- 2026-08-08 (S4): **The grocery panel keeps its sheet OPEN after a buy**, breaking
  S1's "every mutation closes the sheet" convention on purpose — a shopping trip is
  several items, and S1 itself flagged that convention as worth smoothing. It reads
  `app.state` fresh on each render so the fridge counts update in place. Feeding
  still closes the sheet: you want to watch him eat.
- 2026-08-08 (S4): **A moment must be waited out before the screen re-renders.** The
  refresh replaces the `<img>` the frames animate, so `playMoment` + immediate
  `app.go("blip")` showed exactly one frame. Both feed paths now wait
  `momentDurationMs("eating")` (~2.1s) first. The daily cookie also switched from
  `excited` to `eating` — the eating art did not exist when the cookie was built.
- 2026-07-19: **NO daily cap** (Megan overrode the planned cap): the app doubles as exam
  revision, so unlimited rounds count — replays pay 25% XP + full gold; pacing comes from
  the curve + level-gated shop items.
- 2026-07-19: First non-cream colour = reward for first completed round (server-enforced
  xp > 0, not just UI).
- 2026-07-19: Leaderboard → gallery/showcase: usernames + builds + level, alphabetical,
  no scores, no ranking.
- 2026-07-19: Accessory placement is PER-ACCESSORY by phone review: hat/wings/glasses
  FLOATY BY DESIGN (Megan: "cute"); ears/arms ATTACHED (overlap the body outline; arms
  redrawn as capsules and fills matched pixel-exact to the recoloured body). Recorded in
  renderer.js ATTACH comments — do not "fix" the floaty ones.
- 2026-07-19: Teacher "reset progress" zeroes XP (level drops, gates re-lock) but KEEPS
  gold, owned/equipped items, colour, nickname — resets never confiscate the blob.
- 2026-07-19: Shop prices are placeholders (glasses 40/L1, cat-ears 60/L2, party-hat
  80/L3, arms 100/L4, wings 150/L6) — tune after real play data.
- 2026-07-19: Backlog phase 2 (recorded in homework-hub-companion/plan.md): grocery-store
  food shop, daily cookie feeding on login, and Pou-style GROWTH (Blip starts baby-small,
  grows with feedings — renderer is size-agnostic so growth = a scale factor).
- 2026-07-19 (late): **Recovering joins the sick family for rendering** — as-authored, no
  recolour. Its blanket is drawn INTO her frames, so `animatedHealthOverlaySpec` returns
  null for it. It is also checked BEFORE health in `idleAnimState`, because the backend
  reports `recovering` while healthStage is still 2-3.
- 2026-07-19 (late): The **wink is a double-wink** — her frame 3 winks the opposite eye
  and grins. Shipped as drawn (all four frames, in order). If a single wink is ever
  wanted, that is a re-roll of the row, not a code change.
- 2026-07-19 (late): Recovering uses **`Recovering Blip 2.png`**, not the first sheet —
  cleaner blink rhythm, no stray sweat drop in frame 4.
- 2026-07-19 (late): Baby loops keep only the frames whose EXPRESSION matches the state.
  Her rows are sequences, not loops (sleeping ends wide awake; "happy" is book-ended by
  crying), so looping them whole would make him blink awake or burst into tears.
- 2026-07-19 (late): **Taps are ignored while he is sleeping / sick / recovering** — a
  bedridden Blip cheerfully hopping undercuts the care mechanic.
- 2026-07-19 (late): App icons are generated from **`New Logo.png`** (Blip + glow, no
  tile). The previous artwork nested a glowing tile inside the launcher's own container,
  which is why Blip read tiny on the home screen.
- 2026-07-19 (Phase 3): **Circle Quest → Blipwork link DEFERRED** (Megan): the kids get
  to finish their current CQ rounds first. Nothing in `circle-geometry-game` was touched
  — its push stack was copied out read-only, and its clean tree was verified after.
- 2026-07-19 (Phase 3): Push nudges fire on stage **transitions only** — day 3 (tired),
  day 5 (bedridden), day 6 (last warning) — and are **silent at critical**. She has
  already been told twice by then; nagging a learner who has disengaged is the wrong
  move. Skipped if already fed today, and gated by `_mhq_is_qual_day` so weekends and
  holidays are silent. One push per learner per day, enforced server-side.
- 2026-07-19 (Phase 3): `push_subscriptions.last_push_stage` stores the **message level**
  (1/2/3), NOT the health stage — health stage 2 spans days 5 AND 6, so day 6's final
  warning is invisible at health-stage granularity.
- 2026-07-19 (Phase 3): **One active assignment at a time, and no penalty for missing
  it.** A spotlight, not a deadline: optional due date renders as a soft "by Friday",
  never a countdown or an overdue badge. Setting homework NEVER opens a closed quest —
  admin only offers open ones.
- 2026-07-19 (Phase 3): Assignment `done` is read from **box_grants, not
  progress.passed** — passed stays true forever once earned, so it cannot say whether
  THIS assignment was completed. Re-assigning the same quest is a genuinely new
  assignment and legitimately earns a second box.
- 2026-07-19 (Phase 3): **One box per completed assignment**, deduped by the
  `box_grants` primary key so replays cannot farm boxes. Loot weights live in the
  `loot_table` table (gold 55 / food 30 / cosmetic 15) and never reach the client.
- 2026-07-19 (Phase 3): Cosmetic drops are **guaranteed-new** — the pool is filtered to
  unowned items at or below her level, granted to blip slot 1; an empty pool pays gold
  instead. A box handing back a hat she already owns is a punishment, not a prize.
- 2026-07-19 (Phase 3): Box food loot is **soup/medicine only, never cookies** — the
  cookie is the free daily `feed()`, not a pantry item, so a pantry cookie would be dead
  inventory. Boxes stocking the pharmacy also helps a learner whose Blip has fallen ill.
- 2026-07-28 (store): **Free accessory art was researched and rejected.** game-icons.net
  (CC BY 3.0, 4180 icons) is the best-fitting library, but its files are single white
  silhouettes in a 512 box with no outline or internal detail, its wings/capes are drawn
  as one two-sided object (useless for our mirrored paired slots), and using it puts a
  permanent credit line in a learner-facing app. Refitting one is about the same work as
  drawing a simple shape from scratch. OpenMoji was ruled out separately — CC BY-SA is
  viral onto derived art. Verdict: keep drawing them, use icon libraries only as visual
  reference. Megan's call, after the research.
- 2026-07-28 (store): **A back item can only be read from what peeks.** Blip is a wide
  egg — measured off the blue base's alpha: y0.20 → 0.202 wide, y0.65 → 0.94 wide, body
  ends y0.885. So anything behind him is completely hidden between roughly y0.35 and
  y0.85. All three back items are designed around that: shoulders/collar above, hem or
  thrust flames below, nothing that matters in the middle. Don't "fix" the hidden middle.
- 2026-07-28 (store): **A back item must CONTRAST with the body, not match the palette.**
  The schoolbag's first pass used the accessory blues and simply vanished; it is amber
  now. Anything new in the back slot needs a non-blue fill.
- 2026-07-28 (store): **Rarity is derived from price, not stored** — 0 = free badge,
  ≥120 = the theme's violet rare frame. No new column, no backfill. Retune the bands in
  `itemRarity()` in blip-ui.js, one place.
- 2026-07-28 (store): **Free items are bought, not granted** — they sit in the shop at
  price 0 and take one tap. That avoided backfilling owned_items for every existing
  learner. They are also excluded from treasure-box loot (`price > 0` in the pool):
  a box handing over something the shop gives away is the same let-down as a duplicate.
- 2026-07-28 (store): The glasses convention is now measured, not guessed — the painted
  eyes sit at stage x 0.308 / 0.688 spanning y 0.487–0.63, so every eyewear item uses
  viewBox width 210, lens centres x=60/x=150, widthPct 90. An eye-SHAPE item (sleepy
  eyes) additionally needs body-coloured mask ellipses or the painted eyes show through.
- 2026-07-28 (store): The beanie gets its own lower `attach`. The hat/wings/glasses
  FLOATY ruling from 2026-07-19 stands for party-hat and halo, but a floating beanie
  reads as a bug rather than as cute.
- 2026-08-05 (Tripo): **Tripo IS a proven art source** — Megan makes sprites with
  it daily (Re:Lefela's Katse cats). Accessories therefore come from her Tripo
  image tool as 2D PNGs, not from 3D models: accessories never animate, so 3D
  buys nothing for them. Do not re-litigate this.
- 2026-08-05 (Tripo): the drift-killer is her **locked-reference prompt** —
  "use the attached picture as a locked reference, same shapes, same
  proportions, same outline" with one reference image reused for the whole
  wave. Same reference every batch or the set stops matching.
- 2026-08-05 (Tripo): the image tool does **not** emit real alpha, it paints a
  fake checkerboard. So sheets are generated on flat **#FF00FF with no drop
  shadows** and keyed in `tools/tripo_sheet.py`. No more Canva by hand.
- 2026-08-05 (Tripo): **do not fill interior holes when keying.** It is the
  obvious way to stop dark items going see-through and it destroys ring
  effects (annulus) and the eye mask (cut-out eye holes). A per-pixel
  distance test keeps solids opaque without touching topology.
- 2026-08-05 (effects): an effect only reads if it is **wider than he is**
  (0.94 of the stage at his widest), hence widthPct ~110. A compact mass
  instead of a ring must carry its own LOW `attach` or the body swallows it
  — that is why `shadow-crown` pools at his base.
- 2026-08-05 (effects): effects paint behind **everything**, back item
  included — an aura over the cape reads as a sticker, not a glow.
- 2026-08-05 (keying): the background is NOT one exact colour — a "magenta"
  sheet measures rgb(253,16,248) and wanders a few units. So a channel only
  gets a vote if its divisor beats its own measured wobble; a fixed threshold
  is not enough (two sheets had green at 42 ±10, which read as 60% opaque).
- 2026-08-05 (keying): split items by **connected components**, not row/column
  projection. On the back+wings sheet the golden wing's tip and the dragon
  wing share columns with no blank gap, so no projection split exists.
- 2026-08-05 (keying): drop specks BEFORE working out reading order — the row
  grouping sizes itself off the median box height, and a few 5x5 specks made
  every item its own "row", so the sheet read top-to-bottom and silently
  renamed the wizard hat to "crystal-orbit".
- 2026-08-05 (hats): Blip is a TEARDROP with a pointed top, so a solid hat at
  the shared hat point (y0.10, above the body at y0.15) touches nothing and
  hovers. Both Tripo hats carry their own lower `attach`, per the beanie
  precedent. The floaty ruling still stands for the items it was made for.
- 2026-08-05 (Tripo): her wing art roots at the LOWER-LEFT, i.e. it is a
  RIGHT-hand piece, the opposite of every code-drawn wing. Handled by a
  `flipX` flag that inverts which side gets mirrored — her art is never
  edited to suit the code.
- 2026-08-05 (Tripo): 3D Blip is parked as a separate decision (Track 2 in
  BLIP-3D-POC.md) and blocks none of this. Community Tripo models export for
  5 tokens (GLB/FBX/OBJ/STL/USD/3MF) if that route is ever taken.
- 2026-08-06 (keying): solidity is judged by **two** tests, and a pixel is only
  left translucent when BOTH agree it could be. The minimum-alpha reading alone
  is ambiguous for mid-grey, which is most of wave 2. Do not remove the distance
  test to "simplify" — `tools/test_tripo_sheet.py` has a brushed-steel item that
  fails loudly if you do.
- 2026-08-06 (keying): do NOT exclude the outline from the distance test. It
  halves the 1-2% pink rim on real anti-aliased art and is WRONG on hard-edged
  art, where the outermost pixel is genuinely solid and gets thrown back to the
  reading that turns it green. The rim is invisible at the size Blip renders —
  you only see it at 3x zoom. Fix it by keying, not by eroding.
- 2026-08-06 (keying): the plasma-ring wisps came out green-teal and were NOT
  fixed: those pixels sit at distance-ratio 0.10-0.24, exactly where a genuine
  soft glow lives (0.23). No threshold separates them, so anything that fixes
  the wisps flattens every real glow. That item is cut now, but the finding
  stands for any future violet art on magenta.
- 2026-08-06 (slicing): reading order is the ONE thing the slicer cannot verify.
  A staggered sheet reads by rows, so an item floating higher than the others
  comes FIRST — that is how the crown and monocle got each other's names. The
  slicer now prints each item's x,y; check it against the sheet before trusting
  the names.
- 2026-08-06 (art review): five of fifteen new items were cut ON SIGHT, after
  they passed every assertion. Assertions prove structure; only looking proves
  art. Budget for a look-and-cut pass on every wave — it is not rework, it is
  the review.
- 2026-08-06 (cape): the cape sits LOWER than the shared back point (its own
  attach at y0.50, widthPct 92). Its collar is the narrow top edge of the art
  and at the shared point it cleared the silhouette either side of his crown.
- 2026-08-06 (retiring): while the app is with NO learner, a cut item is deleted
  outright. Once kids are on it, use `active = false` instead so nothing is
  confiscated from a closet. An applied migration is never edited — the removal
  goes in the NEW migration, and verify-store.html knows to stop expecting a
  retired id in the client mirror.
- 2026-08-06 (growth): **Baby Blip is retired.** Growth is SIZE ONLY — one body design
  shown at 0.60/0.75/0.88/1.00, never a second drawing. `idleAnimState` and
  `resolveRawBody` no longer branch on `growthStage` at all, so a tiny Blip uses the
  ordinary base and the ordinary loops. Do not reintroduce per-stage art. The admin
  growth label for stage 0 is now "Tiny", not "Baby".
- 2026-08-06 (shop, Megan): **nothing may be free once the kids are actually playing.**
  The 0-gold free tier exists so a brand-new learner can dress Blip before earning
  anything, and it is fine while the app is with no learner — but **before go-live every
  free item must get a real price.** That is a migration (prices) plus a re-tune of the
  "free" band in `itemRarity()`, and it also un-blocks free items from treasure-box loot
  (the pool currently filters on `price > 0`). See Next up.
- 2026-08-06 (feeding, Megan's idea): **the KID drags the food to Blip — the drag IS
  the animation.** We had been designing a floating-food layer that flies into his
  mouth on its own (a motion+scale timeline running in step with his body frames).
  Her call killed that entirely: if the child drags the food and lets go near him,
  their finger does the movement, and the app only has to notice the drop and play
  his four frames while the food disappears. No motion path, no per-food position
  tuning, and no risk of the food reading as "evaporating in mid-air". It is also
  more fun — feeding becomes something you DO, not something you watch after a tap.
- 2026-08-06 (art): the eating sheet is **GENERIC — no food drawn in it**, so ONE
  sheet covers every food in the shop forever. The food picture comes from the shop
  item art. Per-food sheets were considered and rejected: 18 foods = 18 generations,
  18 slicing runs and ~72 PNGs in a PWA, versus 4. Her later strawberry sheet proved
  per-food CAN come out clean first try, so this was a cost call, not a quality one.
- 2026-08-06 (art): the eating prompt's **gaze instruction is load-bearing.** Frames
  1-2 say "eyes looking down and slightly to one side" — that is where the dragged
  food will be. Without it he stares straight ahead while food hovers past his chin
  and the two layers read as unrelated. Frame 4 releases the look; the food is gone.
- 2026-08-06 (art): **Blip must never be drawn with arms.** Arms are an accessory
  slot (stubby-arms / mitts / power-gloves), so arms baked into the body double up
  the moment a learner equips one. Megan's own instinct, and the code agrees.
- 2026-08-06 (art): free asset libraries were sampled again FOR FOOD and rejected
  again. **Kenney's Food Kit is 3D models**, not sprites. Kenney's 2D pack (Generic
  Items, CC0) has **no outlines at all** and is tools/electronics rather than food.
  itch.io's food packs are **pixel art**. Blip's whole look is a thick navy outline
  on flat electric blue; nothing free sits next to that. Same wall as the July
  accessory search — do not re-litigate. Food comes from Tripo.
- 2026-07-19 (Phase 3): Phase-3 CSS lives in **separate stylesheets** (`assignment.css`,
  `treasure.css`, `push.css`) rather than growing `styles.css` — they were built by
  parallel agents and separate files meant no merge conflicts. All three load after
  styles.css and depend on its tokens.
- 2026-08-07 (slicer): **dust is dropped BEFORE the dilation that groups an item's
  pieces**, min area 256 px. The pastries sheet's background speckle chained four
  pastries into one 944x704 blob; filtering after grouping cannot undo a bridge.
- 2026-08-07 (slicer): **`--opaque` is a declaration, not a detection.** Opaque pink
  icing and grape purple sit at distance-ratio 0.31-0.33; genuine wave-1 glows run to
  0.366 — the distributions OVERLAP, so no threshold exists (same wall as the plasma
  ring). The sheet AUTHOR knows whether translucent art was prompted; food/accessory
  sheets say "no glow" so everything inside the rim is solid. Applied to the INTERIOR
  only (2px inset) — forcing the anti-aliased rim solid left a pink halo. Never use
  --opaque on effects sheets.
- 2026-08-07 (slicer): **`--group "1+2,3+4"`** merges components by dry-run index, for
  items whose pieces sit FURTHER apart than two different items do (the eye pairs:
  eyes ~480px apart, rows ~250px). Anything not listed is dropped — that is how the
  stray mouth Tripo drew between the happy-eyes pair was cut without a re-roll.
- 2026-08-07 (slicer): **`--whole`** keys a character sheet to one RGBA PNG without
  cropping — slice_sprites.py ground-aligns rows off a shared baseline, and per-item
  crops would destroy it. This is how Tripo sheets feed the sprite pipeline now.
- 2026-08-07 (neck): **Blip has no neck, so neck art must be ~5x wider than tall.**
  Eyes end at y 0.63, body ends at 0.885, and he is 0.954 wide at y 0.63-0.66 — a
  deep U whose arms clear his eyes is taller than his whole body (measured; the
  gangster chain proved it at every size). The wide set (2.5-2.8:1) works at the
  slot's shared attach 0.60 / widthPct 104.
- 2026-08-07 (neck): **widthPct 104 — wider than the stage — on purpose.** At 88 the
  arc's ends stopped inside his silhouette and read as "lying on him" (her exact
  complaint); the ends must pass THROUGH his widest point to read as wrapping behind.
  112 leaves the ends floating in mid-air. The chunky-chain (1.75:1, medallion drop)
  carries its own attach 0.50 or the medallion falls off the stage.
- 2026-08-07 (retiring): **a deleted item's ID never returns.** verify-store's
  retired-scan reads deletes out of every migration and asserts those ids are absent
  from the client. The regenerated gangster chain is therefore `chunky-chain` (label
  still "Gold chain"), not a re-seeded `gold-chain`. Applied migrations stay unedited.
- 2026-08-07 (drag-to-feed, Megan): **a food dropped away from Blip floats back to
  the pantry, no penalty, and Blip plays the `sad` moment.** Sad art exists and is
  wired; the drag interaction itself is still to build (pointer events, never rAF).
- 2026-08-07 (art): the eating prompt's gaze instruction ("eyes looking down") did
  NOT survive generation — frames look straight ahead. Shipped anyway: the child's
  own finger drags the food to his mouth, which does the connecting the gaze was for.
- 2026-08-07 (tooling): **tools/preview_accessory.py** composites an item onto Blip
  with the renderer's exact geometry (x/width against stage WIDTH, y against HEIGHT,
  anchor as fraction of the item's own box). Placement by eye in seconds instead of
  headless Chromium. If makeAccessoryLayer's maths ever changes, change it too.

## Pending on Megan
(2026-08-24 sweep, her word: the Finance / Number Patterns / 2D Trig dice rounds are all phone-tested. Nothing pending.)
(The two BLOCKING items — the collect-cq secrets and the phone eyeball, now
v34 → v45 — live in the 2026-08-21 entry at the top of this file.)

(2026-08-23 evening: FABLE-AUDIT-2026-08-06.md was already committed on 08-07
(`7bfa5e6`) — she also ok'd it today; the decor (closet/wallpaper/shelf/🥚) and the
happy-eyes re-roll are CLOSED — "decor designs look great".)

(Closet prices settled 2026-08-12 — she approved them as proposed.)

(2026-08-06's stuck-Pages saga resolved 2026-08-07: both stuck builds ended
"errored" on GitHub's side, and the fresh push built green in ~40s. The lesson
stands: a live site a ship behind = check `gh api .../pages/builds` first.)

## Next up

- ~~📈 Fun Functions MOUNT Part 2~~ ✅ SHIPPED 2026-08-23 night (sw v65, commit
  `f0768f8`, migration applied) — see the entry at the top of this file. Future Fun
  Functions fixes: edit graph-quest, run `graph-quest/tools/sync-to-blipwork.py`,
  re-ship here (SW bump). Later, not blocking: unify the two function-graph engines.
**Her plan, stated 2026-08-08 at ship time, two jobs:**

**1. ✅ DONE 2026-08-09 — THE ROOM BECOMES THE HOME SCREEN.** See the
2026-08-09 entry above. Committed, not yet pushed/deployed.

**2. ✅ DONE 2026-08-09 — PHONE-WALK POLISH LIST** (all four rulings built,
reviewed, shipped — see the day summary at the top of this file). Also the
**tutorial** shipped the same day (session 3).

**3. ✅ SHIPPED 2026-08-12 — SHELVES, BEAN BAG, WALLPAPER + the three THEMED
SETS.** See the entry at the top of this file. Migration applied to live,
sw v43, pushed. Her calls: **two shelf slots, one per wall, placed by her**,
and **nerdy Lv 4 · sport Lv 11 · emo Lv 18**. The original brief is kept
below for the record.

**4. ✅ SHIPPED 2026-08-12 — her six CLOSET designs**, the 🥚 hatch prompt,
and the second Blip moving to level 20. See the entry at the top of this
file. Applied to live and pushed on sw v44; prices approved by her as
proposed.

**5. ✅ SHIPPED 2026-08-21 — THE CQ↔BLIPWORK BRIDGE DAY** (see the entry at
the top of this file): roster login, ⭕ Circle Geo tab, 💎 Collect bridge,
AND the price-the-free-tier pass (sequence item 4 below) all live on sw
v45. **NEXT — the go-live trio is the ONLY gate left** (sequence item 5
below: term toggle ON + first homework assignment + the PUSH-SETUP
walkthrough), then the kids get invited.

**~~3 (original brief).~~** The art is ALL sliced, committed and measured
(assets/companion/furniture/: `beanbag`, `shelf-{wood,glossy,bracket,panel}-{left,right}`,
`{emo,nerdy,sport}-{bed,desk,window}`; assets/companion/:
`room-shell-{cloud,cloudy,sky,stripes}`). What the session decides/builds:
- Shelves + bean bag = NEW slots → the known `mhq_equip` + constraint
  dance (`shop_items_slot_cat_check`, key allow-list, grants) — the FIRST
  SQL since the room build; migration seeds everything CLOSED as usual.
  Two shelf slots (left wall / right wall)? Her call. The trinket shelf on
  the Inventory sheet is NOT these shelves.
- Wallpaper = a `wall` slot whose equip swaps the `.room` background art
  between `room-shell-*.png` — the shell-swap approach is PROVEN
  geometry-safe (see 2026-08-09 decision). Aspect deltas ≤1px, harmless.
- Themed sets = plain new furniture shop rows on the EXISTING slots
  (bed/desk/window), one collection label per theme, unlock levels her
  call. No new slots, no constraint change for these nine.
- Placement numbers for shelves/beanbag: her dressing-room pass, same as
  the room build (her numbers are rulings).

**The sequence (Megan's ruling, 2026-07-25) — in this order, nothing skips ahead:**
1. ~~Megan's full play-through of all levels~~ — **DONE 2026-07-31.**
2. ~~Store upgrade: free-tier bundles that include accessories~~ — **BUILT 2026-07-28**,
   waiting only on the SQL above. 22 items, free tier in every slot, new back slot,
   closet/shop split.
3. ~~Migrate the Circle Quest class → Blipwork~~ — **SHIPPED 2026-08-21**
   (she called it; see the entry at the top of this file).
4. ~~**Price the free tier before any learner arrives**~~ — **SHIPPED
   2026-08-21** in the same day (her ruling, 2026-08-06):
   nothing may be free once the kids are playing. Seven items sit at price 0 today
   (one per slot). Needs a migration setting real prices, a re-tune of the "free"
   band in `itemRarity()` (blip-ui.js), and a decision on whether ex-free items
   should now be eligible for treasure-box loot (the pool filters `price > 0`).
   Also worth doing at the same time: the shop lists all seven free items FIRST,
   so the whole first phone screen reads as "everything is free".
5. Only then, the go-live trio: term toggle ON + first homework assignment + the
   PUSH-SETUP.md walkthrough (~25 min, do it together in a session — reminders are
   pointless before the kids are actually here, which is why it waits).

**~~THE FOOD SHOP / DRAG-TO-FEED~~ — ✅ BUILT 2026-08-08 (room build S4).**
All four parts are done: the eating + sad moments were wired 2026-08-07, the
44 food PNGs were cut the same day, and S4 added the shop rows
(`supabase/migration-food-shop.sql`, **still to run**), the tiered grocery
panel and the drag gesture. The guess in point 4 was right — food needed no
new slot, no new category and no new column, so nothing needed a GRANT. Full
write-up at the top of this file.

**WAVE-3 ACCESSORY PLACEMENT (second build job):** the fairy/girly/tomboy/gangster
items and six eye pairs are cut and committed but have NO renderer entries, labels
or shop rows yet. Notes that matter, measured this session:
- eye pairs are drawn wider than his painted eyes — widthPct ~70 (happy-eyes ~54),
  not the eyewear convention's 90; code must hide the painted eyes underneath
  (never bake a body-coloured patch into the art — recolouring would break it).
- star-wand has NO slot (Blip has no hands) — needs a decision, not art.
- both wings root lower-left like her other wing art, so `flipX: true`.
- preview EVERYTHING with tools/preview_accessory.py before trusting numbers.

**Wave 2 is DONE (2026-08-06).** Two gaps it left, both visible only once the
whole catalogue was laid out side by side:
- **Wings jumps from free straight to 140g.** Six of its seven items are rare
  L6, so between level 1 and level 6 there is nothing to buy in that slot.
- **Eyes has no aspirational item** — it tops out at 65g, so a high-level
  learner with gold saved has nothing to want there.
- Effects is down to 4 and Back to 4 after the cuts. Both still have a free
  item and a real choice, so neither is urgent.
A wave 3 aimed at cheap wings + one rare eye item would fix all three.

**Store, if she wants more later** (in rough order of payoff per hour):
- ~~EFFECTS tab~~ — **BUILT 2026-08-05**, waiting on art + SQL.
- PATTERNS tab — body patterns. Needs a masked overlay following the body shape, so it
  touches the recolour pipeline.
- FACE tab — hardest, and last for a reason: the sprite animation frames have their own
  faces drawn in, so a swappable face has to reconcile with every animated state.
- Prices are still guesses. Worth retuning once the kids have actually played — the
  bands live in one function (`itemRarity`) and one migration.
- **Link Circle Quest → this hub** — deferred to after the kids finish their CQ rounds.
- Phase 3 remainder: teacher-assigned homework is done; the treasure box is done;
  sick-stage push needs only the manual setup above.
- Mockup-derived backlog (homework-hub-companion/plan.md): FACE / EFFECTS / PATTERNS
  shop tabs, randomize/undo customise flow.
- ~~Unused baby art, if ever wanted~~ — superseded by the Baby Blip retirement below.

**Companion art rework — ✅ BABY BLIP RETIRED 2026-08-06 (built + verified, NOT yet pushed).**
- ~~Retire Baby Blip entirely~~ — **DONE.** Growth is now SIZE ONLY: one body design at
  0.60 / 0.75 / 0.88 / 1.00, which is exactly what `GROWTH_SCALE` already did, so the
  retirement was a removal rather than a rebuild. Gone: the baby art swap in
  `resolveRawBody`, both baby branches in `idleAnimState`, the baby entries in
  `ANIM_FRAME_COUNTS` / `ANIM_RECOLOURS`, the six derived frames in
  `assets/companion/anim/`, and the two baby rows in `tools/slice_sprites.py`.
  Her master sheets stay in `art-source/` as archive.
  **Verified** in companion-test.html: growth ratio still exactly 0.600, growthStage 0
  now renders the ordinary base when fed and the ordinary `sleeping` loop when asleep,
  zero network requests for any `baby-*` file, no console errors.
- Her original art (sprite sheets, logo, design images) is now backed up in `art-source/`
  in this repo — use those masters, never redraw.

## How Phase 3 was verified (and what wasn't)
- **Headless harness** (33 assertions, all green) exercising the local backend for real:
  box awarded once and only once, replays award nothing, `no_box` on a second open,
  re-assignment earns a fresh box, loot distribution sane over 300 boxes, admin
  `doneCount` correct, closed/unknown quests refused.
- **Browser DOM verification**: homework card renders with the soft due line; treasure
  badge → chest → reveal → close reconciles both the box count and gold; all three new
  stylesheets load with real rules; every new module imports cleanly.
- **Pre-migration safety** verified by deleting `assignment`/`boxes` from the state and
  re-rendering: no errors, features simply absent.
- **Live SQL smoke test (2026-07-19, 21/21)**: new state keys present; `no_box` before
  any box; admin RPCs reject a wrong password; learner sees the assignment; a FAIL grants
  nothing; a PASS grants exactly one box; a replay grants nothing; `done` flips to true;
  the box opens and pays out; a second open returns `no_box`; push subscribe/re-subscribe
  (still one row) /unsubscribe; the one-active-assignment index blocks a second active row;
  `_mhq_health` and `_mhq_is_qual_day` callable. Test learner deleted, row counts back to
  baseline.
- **NOT verified**: push *delivery* (needs a phone plus the manual setup), and
  `mhq_admin_set_assignment` on the CORRECT password — deliberately not exercised, because
  that would have meant handling the admin password. Its auth gate, its quest-open check
  and every row it writes were all tested; the happy path runs the first time you set
  homework in admin.
- **Security advisor after the migration**: no new class of warning. The 64 WARNs are the
  existing deliberate architecture (RLS-on-no-policies + SECURITY DEFINER RPCs executable
  by anon — that IS the design). The only unrelated nits are `_mhq_level` and `_mhq_growth`
  having a mutable `search_path`; both pre-date Phase 3 and are pure-maths helpers that
  touch no tables. Worth pinning one day, not urgent.
- Screenshots still time out in the Browser pane (known); DOM inspection stands in.
- One agent reported an escaped-closing-tag bug in `screens.js` — checked against the
  actual bytes and it was a **false positive**. The markup is fine; nothing was changed.

## How the store expansion was verified (2026-07-28)
- **`verify-store.html`, 428 assertions, all green.** Every sellable id has renderer art
  AND a friendly label AND a matching slot; every accessory has an ATTACH point, a
  viewBox and a widthPct; every slot sells ≥2 items and has a free level-1 one; rares are
  all level 6+; free items are outside the loot pool; buying the free cape leaves gold
  unchanged; equipping/unequipping the NEW back slot round-trips; the back slot rejects an
  unowned id; every accessory renders the right number of layers (2 for paired slots) with
  no unreplaced `{{UID}}`; four full outfits keep every item and paint back-behind-body
  and hat-in-front-of-body.
- **The migration SQL is parsed by the verify page** and each row cross-checked (price,
  minLevel, slot) against the client's own catalogue mirror in local-backend.js. That
  drift — an item added to one side only — is the failure this is built to catch.
- **Seen, not assumed.** Screenshots time out in the Browser pane (known), so the art was
  reviewed through headless Chromium via Playwright. Two items failed that review and were
  redrawn: the schoolbag was invisible (blue on blue → amber, 56%→68%) and the cape's pale
  rounded collar read as a second pair of ears (→ one continuous piece, angular shoulders).
- **Live SQL smoke test (2026-07-28, 14/14)** — migration `store_expansion_back_slot_and_
  free_tier`, run via MCP against a throwaway learner that was deleted afterwards. Steps:
  signup; state shows 22 cosmetics; back slot has cape/schoolbag/jetpack; six free items
  across six distinct slots; the free cape buys OK and leaves gold unchanged; equipping to
  the NEW back slot succeeds and sticks; back REJECTS an unowned item; a bogus slot key is
  still rejected; taking it off works; a level-10 rare is refused at level 1; 60 boxes
  opened, all 13 cosmetic drops were paid items (never a free one); throwaway deleted.
- **Learner data verified byte-identical before and after**: 2 students, 2 blips, 24
  progress rows, 4580 XP, 0 gold, 0 boxes — unchanged. shop_items 14 → 30, active
  cosmetics 6 → 22, back items 3.
- **Security advisors after the migration**: 64 WARNs, the same count and the same three
  classes as before Phase 3 — no new category. The two `function_search_path_mutable` nits
  are still the pre-existing `_mhq_level` / `_mhq_growth`; both functions this migration
  replaced pin their own `search_path`.

## Tooling notes
- `tools/slice_sprites.py` — cuts her sheets into frames. Scale is computed off the
  **body**, not the alpha box.
- `tools/make_icons.py` — builds all five icons. Keys off **alpha**, not brightness.
- Preview: another chat often holds port 5191, so there is a `maths-quest-alt` entry
  on **5202** in the global `~/.claude/.claude/launch.json`.
- `globalThis.__BLIP_DEV__.grantBox(n)` hands you treasure boxes offline so the modal
  can be exercised without setting an assignment and playing it; `.skipDays(n)` still
  drives the sickness clock.
</content>
