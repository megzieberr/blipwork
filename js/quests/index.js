/* Quest registry — maps a quest id to its playable definition (skills).
   Quests without an entry here show as "coming soon" on the map. */
import { quest01 } from "./quest01-calculator.js";
import { quest02 } from "./quest02-centre-spread.js";
import { quest03 } from "./quest03-quartiles.js";
import { quest04 } from "./quest04-skewness.js";
import { quest05 } from "./quest05-grouped.js";
import { quest06 } from "./quest06-ogives.js";
import { quest07 } from "./quest07-stddev.js";
import { quest08 } from "./quest08-mixed.js";
import { questF1 } from "./questf1-words.js";
import { questF2 } from "./questf2-types.js";
import { questF3 } from "./questf3-compounding.js";
import { questF4 } from "./questf4-timeline-count.js";
import { questF5 } from "./questf5-timeline-build.js";
import { questF6 } from "./questf6-deposits.js";
import { questF7 } from "./questf7-eff-nom.js";
import { questF8 } from "./questf8-which-total.js";
import { questF9 } from "./questf9-car-or-no-car.js";
import { questF10 } from "./questf10-in-or-out.js";
import { questF11 } from "./questf11-meeting-day.js";
import { questF12 } from "./questf12-build-timeline.js";
import { questF13 } from "./questf13-one-equation.js";
import { questP1 } from "./questp1-basics.js";
import { questP2 } from "./questp2-venn-regions.js";
import { questP3 } from "./questp3-venn-prob.js";
import { questP4 } from "./questp4-rules.js";
import { questP5 } from "./questp5-independence.js";
import { questP6 } from "./questp6-trees.js";
import { questP7 } from "./questp7-replacement.js";
import { questT1 } from "./questt1-choose.js";
import { questT2 } from "./questt2-sine-sides.js";
import { questT3 } from "./questt3-sine-angles.js";
import { questT4 } from "./questt4-cosine-sides.js";
import { questT5 } from "./questt5-cosine-angles.js";
import { questT6 } from "./questt6-area.js";
import { questT7 } from "./questt7-mixed.js";
import { questM1 } from "./questm1-name-formula.js";
import { questM2 } from "./questm2-heights.js";
import { questM3 } from "./questm3-open.js";
import { questM4 } from "./questm4-composite.js";
import { questM5 } from "./questm5-mixed.js";
import { questM6 } from "./questm6-height.js";
import { questFn1 } from "./questfn1-families.js";
import { questFn2 } from "./questfn2-line-parabola.js";
import { questFn3 } from "./questfn3-hyperbola-exp.js";
import { questFn4 } from "./questfn4-read-graph.js";
import { questFn5 } from "./questfn5-inequalities.js";
import { questFn6 } from "./questfn6-transformations.js";
import { questFn7 } from "./questfn7-together.js";
import { questTg1 } from "./questtg1-parents.js";
import { questTg2 } from "./questtg2-params.js";
import { questTg3 } from "./questtg3-period-amp-range.js";
import { questTg4 } from "./questtg4-shifts.js";
import { questTg5 } from "./questtg5-tan.js";
import { questTg6 } from "./questtg6-find-equation.js";
import { questTg7 } from "./questtg7-mixed.js";
import { questAg1 } from "./questag1-formulas.js";
import { questAg2 } from "./questag2-gradient.js";
import { questAg3 } from "./questag3-parallel-perp.js";
import { questAg4 } from "./questag4-inclination.js";
import { questAg5 } from "./questag5-perp-bisector.js";
import { questAg6 } from "./questag6-triangle-area.js";
import { questAg7 } from "./questag7-mixed.js";
import { questNp1 } from "./questnp1-spot.js";
import { questNp2 } from "./questnp2-arithmetic.js";
import { questNp3 } from "./questnp3-quadratic.js";
import { questNp4 } from "./questnp4-missing.js";
import { questNp5 } from "./questnp5-minmax.js";
import { questNp6 } from "./questnp6-gaps.js";
import { questNp7 } from "./questnp7-geometric.js";
import { questSq1 } from "./questsq1-arith-general-term.js";
import { questSq2 } from "./questsq2-arith-unknowns.js";
import { questSq3 } from "./questsq3-geo-general-term.js";
import { questSq4 } from "./questsq4-geo-unknowns.js";
import { questSq5 } from "./questsq5-arith-sums.js";
import { questSq6 } from "./questsq6-geo-sums.js";
import { questSq7 } from "./questsq7-sum-twist.js";
import { questSq8 } from "./questsq8-sigma-read.js";
import { questSq9 } from "./questsq9-sigma-write.js";
import { questSq10 } from "./questsq10-sigma-how-many.js";
import { questSq11 } from "./questsq11-sum-to-infinity.js";
import { questSq12 } from "./questsq12-ieb-mix.js";
import { questInv1 } from "./questinv1-function-or-not.js";
import { questInv2 } from "./questinv2-straight-line.js";
import { questInv3 } from "./questinv3-parabola.js";
import { questInv4 } from "./questinv4-turning-point.js";
import { questInv5 } from "./questinv5-hyperbola.js";
import { questInv6 } from "./questinv6-root-hyperbola.js";
import { questInv7 } from "./questinv7-exp-log.js";
import { questInv8 } from "./questinv8-exp-shifts.js";
import { questInv9 } from "./questinv9-log-graphs.js";
import { questInv10 } from "./questinv10-graph-inequalities.js";
import { questInv11 } from "./questinv11-ieb-mix.js";
import { questCt1 } from "./questct1-compound-expand.js";
import { questCt2 } from "./questct2-compound-values.js";
import { questCt3 } from "./questct3-split-angle.js";
import { questCt4 } from "./questct4-double-angles.js";
import { questCt5 } from "./questct5-double-fractions.js";
import { questCt6 } from "./questct6-special-cases.js";
import { questEs1 } from "./queses1-laws.js";
import { questEs2 } from "./queses2-traps.js";
import { questEs3 } from "./queses3-method.js";
import { questEs4 } from "./queses4-divorce.js";
import { questEs5 } from "./queses5-surds.js";
import { questEs6 } from "./queses6-conjugates.js";
import { questEs7 } from "./queses7-ratexp.js";
import { questEs8 } from "./queses8-nosolution.js";
import { questEq1 } from "./queseq1-zeroproduct.js";
import { questEq2 } from "./queseq2-special.js";
import { questEq3 } from "./queseq3-kmethod.js";
import { questEq4 } from "./queseq4-fractions.js";
import { questEq5 } from "./queseq5-square.js";
import { questEq6 } from "./queseq6-formula.js";
import { questEq7 } from "./queseq7-inequalities.js";
import { questEq8 } from "./queseq8-nature.js";
import { questEq9 } from "./queseq9-solution-count.js";
import { questGt1 } from "./questgt1-intro.js";
import { questGt2 } from "./questgt2-cartesian.js";
import { questGt3 } from "./questgt3-special.js";
import { questGt4 } from "./questgt4-cofunctions.js";
import { questGt5 } from "./questgt5-reductions-numbers.js";
import { questGt6 } from "./questgt6-tip-chips.js";
import { questGt7 } from "./questgt7-reductions-variables.js";
import { questGt8 } from "./questgt8-special-sums.js";
import { questGt9 } from "./questgt9-identities.js";
import { questGt10 } from "./questgt10-super-special.js";
import { questGt11 } from "./questgt11-six-types.js";
import { questGt12 } from "./questgt12-last-steps.js";
import { questGt13 } from "./questgt13-undefined.js";

export const QUEST_DEFS = {
  q1: quest01, q2: quest02, q3: quest03, q4: quest04,
  q5: quest05, q6: quest06, q7: quest07, q8: quest08,
  f1: questF1, f2: questF2, f3: questF3, f4: questF4,
  f5: questF5, f6: questF6, f7: questF7, f8: questF8, f9: questF9, f10: questF10, f11: questF11, f12: questF12, f13: questF13,
  p1: questP1, p2: questP2, p3: questP3, p4: questP4,
  p5: questP5, p6: questP6, p7: questP7,
  t1: questT1, t2: questT2, t3: questT3, t4: questT4,
  t5: questT5, t6: questT6, t7: questT7,
  m1: questM1, m2: questM2, m3: questM3, m4: questM4, m5: questM5, m6: questM6,
  fn1: questFn1, fn2: questFn2, fn3: questFn3, fn4: questFn4,
  fn5: questFn5, fn6: questFn6, fn7: questFn7,
  tg1: questTg1, tg2: questTg2, tg3: questTg3, tg4: questTg4,
  tg5: questTg5, tg6: questTg6, tg7: questTg7,
  ag1: questAg1, ag2: questAg2, ag3: questAg3, ag4: questAg4,
  ag5: questAg5, ag6: questAg6, ag7: questAg7,
  np1: questNp1, np2: questNp2, np3: questNp3, np4: questNp4,
  np5: questNp5, np6: questNp6, np7: questNp7,
  es1: questEs1, es2: questEs2, es3: questEs3, es4: questEs4,
  es5: questEs5, es6: questEs6, es7: questEs7, es8: questEs8,
  eq1: questEq1, eq2: questEq2, eq3: questEq3, eq4: questEq4,
  eq5: questEq5, eq6: questEq6, eq7: questEq7, eq8: questEq8,
  eq9: questEq9,
  gt1: questGt1, gt2: questGt2, gt3: questGt3,
  gt4: questGt4, gt5: questGt5, gt6: questGt6, gt7: questGt7,
  gt8: questGt8, gt9: questGt9, gt10: questGt10,
  gt11: questGt11, gt12: questGt12, gt13: questGt13,
  // GRADE 12 · Sequences and Series (chapter seq12, GR12-SETUP-SPEC.md R11)
  sq1: questSq1,
  sq2: questSq2,
  sq3: questSq3,
  sq4: questSq4,
  sq5: questSq5,
  sq6: questSq6,
  sq7: questSq7,
  sq8: questSq8,
  sq9: questSq9,
  sq10: questSq10,
  sq11: questSq11,
  sq12: questSq12,
  inv1: questInv1,
  inv2: questInv2,
  inv3: questInv3,
  inv4: questInv4,
  inv5: questInv5,
  inv6: questInv6,
  inv7: questInv7,
  inv8: questInv8,
  inv9: questInv9,
  inv10: questInv10,
  inv11: questInv11,
  ct1: questCt1,
  ct2: questCt2,
  ct3: questCt3,
  ct4: questCt4,
  ct5: questCt5,
  ct6: questCt6,
};
export function questDef(id) { return QUEST_DEFS[id] || null; }
