/* Words printed on supplement mushroom powders. `k` matches the term counts in lib/data/g7-powder.json (tools/gems7_su_labels.py powder).
   The explanations are ours. The proprietary blend rule is 21 CFR 101.36(c), read 2027-01-01. */
export type PTerm = { k: string; name: string; mean: string; check: string }
export const PTERMS: PTerm[] = [
  { k: 'extract', name: 'Extract', mean: 'The mushroom was cooked in water, or in another liquid, and the liquid was dried to a powder. What did not dissolve is left behind.', check: 'Look for a number beside it. An extract with no measured compound tells you little.' },
  { k: 'ratio', name: 'A ratio such as 8:1', mean: 'The maker says 8 parts of mushroom went in for each part of powder that came out. It describes the recipe, not the strength.', check: 'Is a beta-glucan or polysaccharide figure printed too?' },
  { k: 'fruit', name: 'Fruiting body', mean: 'The part a cook would call the mushroom. Some labels say fruit body or sporocarp.', check: 'Does the label say "100%" or list it alone? Some products mix it with mycelium.' },
  { k: 'myc', name: 'Mycelium or biomass', mean: 'The root-like threads of the fungus. For powders it is usually grown on cooked grain, then dried and milled with it.', check: 'Is the grain named, and does the weight include it?' },
  { k: 'grain', name: 'Myceliated grain, oats or brown rice', mean: 'The grain the mycelium grew through. When it appears in the ingredient line, the powder is part fungus and part grain.', check: 'No label we read says how much of the weight is grain.' },
  { k: 'betaNum', name: 'Beta-glucans with a number', mean: 'A lab figure for a fiber in fungal cell walls, as a percent or in milligrams per serving.', check: 'This is the most useful line on a label. Compare it with the serving size.' },
  { k: 'poly', name: 'Polysaccharides', mean: 'All long-chain sugars together. Starch from grain counts too, so a high figure can come from filler.', check: 'Prefer a label that lists beta-glucans separately.' },
  { k: 'full', name: 'Full spectrum', mean: 'A sales phrase with no fixed meaning. Most of the powders that print it also name a grain in the ingredient line.', check: 'Read the ingredient line to see which parts are inside.' },
  { k: 'blend', name: 'Proprietary blend', mean: 'US label rules let a maker print one total weight for a blend, with the items listed from most to least.', check: 'You cannot tell how much of each mushroom you get.' },
  { k: 'organic', name: 'Organic', mean: 'The mushroom or its grain was grown under organic farming rules. It says nothing about the part used or the amount.', check: 'Check the part and the measured compound as you would on any label.' },
]
