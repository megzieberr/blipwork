# G2 worker 9: item 2.6 second half, Megan's graph and trig phrases (14 Nov 2026)

**132 Afrikaans edits in 25 js files.** English untouched (AF-ONLY PROOF: YES, 0 English sides, 0 code tokens). The matching rows in the func, tgraph, gtrig and euclid tables changed too (same script, same strings), so a re-inject keeps the new words. Template-string lines in quests (questgt10, questgt12) have no table row.

## Count per phrase, with one before and after each
| Phrase | Edits | Before → after |
|---|---|---|
| middelste lyn | 0 | Round 1 already did it: every midline line reads "middelste lyn". All 22 "middellyn" left are Euclid / Analytical diameters, correct. |
| kurwe (tan) | 17 | "Drie takke, elkeen stygend" → "Drie kurwes, elkeen stygend" (tgraph-sketch, level4, period-amp-range, read-parameters, shift-reflect, questtg5) |
| vlerkies (hyperbola) | 0 | Already "vlerkies" on every hyperbola line. |
| laagste punt | 0 | No "trog" left; every line reads right ("'n laagste punt van −3", "die twee laagste punte"). |
| sleutelpunte | 13 | "Stip eers die vyf herkenbare punte" → "Stip eers die vyf sleutelpunte"; the last "bakens" → "Die veiligste sleutelpunte is" |
| VH | 47 | "verwysingshoek&nbsp;=&nbsp;30°" → "VH&nbsp;=&nbsp;30°"; also "θ = VH + k · 180°", "geen VH", "dan VH en kwadrante" (only where the English abbreviates; "reference angle" in full stays "verwysingshoek") |
| opdeling | 38 | "'n 90°-opsplitsing is die enigste opsplitsing" → "'n 90°-opdeling is die enigste opdeling" |
| hoekjag | 6 | "die helfte van die hoekberekeninge in Graad 11" → "die helfte van die hoekjagte in Graad 11"; "'n berekening jou dieselfde grootte" → "'n hoekjag jou dieselfde grootte" |
| styg op / land | 12 | "dus is g aan die <b>land</b> waar f aan die <b>opstyg</b> was" → "dus <b>land</b> g waar f <b>opgestyg</b> het" (plus 1 stale table row: "opskiet" → "styg op") |

## Left alone, and why
- "tak / takke" for the branches of a general solution (gtrig-siblings-general-solution, trig-general-solutions, gtrig-level4) and for ± branches in equations: not a graph.
- Theorem reasons "verw. ∠e =" (alternate angles) in euclid-siblings-cyclic-quads: Euclid reason work, not mine.
- "opstyg" inside a clause ("of hierdie grafiek steeds opstyg", "'n grafiek wat opstyg"): Afrikaans joins the verb there, so that is her "styg op" in correct grammar.
- Every "land" meaning a point lands somewhere (an answer, a crossing): not her aeroplane picture.
- briefs/af/T93B.en.json still holds 6 "herkenbare punt": an old Oct 17 extract, not a .af.json table.

## Checks
- af_check --all: errors 0, missing 3, warns 90 (was 91; one warn fewer, no new warn). A bold-tag error appeared once mid-work and was fixed ("<b>styg f op</b>").
- g2r2-proof --af-only: AF-ONLY PROOF: YES (110 af tokens, 0 English, 0 code, 0 problems).
- verify-lazy-load: 52/52.
- verify-func, verify-tgraph, verify-gtrig, verify-exam, verify-exam-skills, verify-dice-func, verify-dice-gtrig, verify-trig, English and ?lang=af: all 16 runs green, no assertion changed.
- Final grep on af sides: no "middellyn" in a trig-graph or functions file, no "tak/takke/vlerkie" in a tan file, no "trog", "baken(s)", "jaagtog", "opsplitsing", "herkenbare punt", or "ref ∠".

## For Megan
- I used "opdeling" for the 180° and 360° splits too ("'n 180°-opdeling"), so one sentence never mixes two words. Right?
- "VH" now also sits in short prose where the English says "ref ∠" ("die VH kom van die GROOTTE van die getal"). Keep, or full word in sentences?
- Plural of tan "kurwe": I used "kurwes". Right?
