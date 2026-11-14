# G2 worker 3: item 2.2, extraneous answers (13 Nov 2026)

**21 Afrikaans sentences rewritten in 8 files.** English untouched. The matching rows in 8 tables changed too, so a re-inject keeps the new words.

Files: js/concepts/exp.js, js/exam/eqn-k-method.js, js/exam/eqn-siblings-simultaneous.js, js/exam/eqn-siblings-surd-equations.js (9), js/exam/exp-level4.js, js/exam/skills.js, js/quests/queseq8-nature.js, js/quests/queses8-nosolution.js (4).
Tables: T01, T03, T05, T11, T13, T20, T21, T93A (skills.js has no table row).

## Before and after
- "kwadrering kan vals antwoorde skep." → "kwadrering kan 'n antwoord gee wat nie werk nie. Hy lieg!"
- "Elf is die versinde een" → "Elf is die een wat lieg"
- Tile: "(toets vir die vals wortel)" → "(toets: watter antwoord lieg?)"

## Left alone
- Already plain, no term: "9 werk nie" (rational-exponents-k, solution-count), "die oorspronklike vergelyking sê nie een van hulle werk nie" (surd-equations), concepts/eqn.js n.v.t. line, queseq8-nature "wat nie in die oorspronklike werk nie", queses8-nosolution "antwoorde optel wat die oorspronklike nooit gehad het nie".
- Not about extraneous answers: "ekstra werk / ekstra stap", "vreemd" (strange), "verwerp" for restrictions and k-values.

## Checks
- af_check --all: errors 0, missing 3, warns 91 (same as before).
- English proof: problems 0.
- verify-eq, verify-exp, verify-exam, verify-exam-skills, English and ?lang=af: all green.
- Final grep: no "vals(e) wortel", "vals antwoord", "ekstra antwoord", "vreemde wortel" or "versin" left on any af side.

## For Megan
- Is the tile label "(toets: watter antwoord lieg?)" right?
- Should the already-plain lines also get "hy lieg!"?
