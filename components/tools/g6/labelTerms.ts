/* Words found on mushroom supplement labels, what they mean, and the pattern that spots them in pasted label text. */
export type Term = { key: string; name: string; re: RegExp; not?: RegExp; mean: string; ask: string }
const NO = '\\b(?:no|not|never|without|free of|free from|zero)\\b[^.]{0,60}'
export const TERMS: Term[] = [
  { key: 'fruit', name: 'Fruiting body', re: /fruit(?:ing)?[ -]?bod|fruitbod/i, mean: 'The part you would call the mushroom: cap, stem or bracket.', ask: 'Is a milligram amount printed next to it?' },
  { key: 'myc', name: 'Mycelium or biomass', re: /mycel|biomass|myceliated/i, not: new RegExp(NO + 'mycel', 'i'), mean: 'The thread-like growth under the mushroom. It is often grown on grain and dried together with it.', ask: 'Does the label name the grain, and is the amount for both?' },
  { key: 'grain', name: 'Rice, oats or other grain', re: /brown rice|\boats?\b|sorghum|fermented rice|\bgrains?\b/i, not: new RegExp(NO + 'grain', 'i'), mean: 'The food the mycelium grew on. When it is part of the ingredient, some of the weight is grain.', ask: 'How much of the total is mushroom?' },
  { key: 'spore', name: 'Spores or spore oil', re: /\bspores?\b/i, mean: 'The fine, seed-like dust of the mushroom, or oil pressed from it.', ask: 'Is it for you if you have cancer tests? Spore powder can raise the marker CA72-4.' },
  { key: 'extract', name: 'Extract', re: /extract(?!ellular)/i, mean: 'Parts of the mushroom were drawn out, often with hot water, and dried. It is more concentrated than plain powder.', ask: 'What is it standardized to?' },
  { key: 'ratio', name: 'A ratio such as 8:1', re: /\b\d{1,3} ?: ?1\b/, mean: 'Eight parts of mushroom went in for one part of extract. It tells you how much was used, not how strong the result is.', ask: 'Is there a percentage as well?' },
  { key: 'poly', name: 'Polysaccharides', re: /polysaccharide/i, mean: 'A wide group of long sugars. Beta-glucan is one of them, and so is starch from grain.', ask: 'Is beta-glucan listed on its own?' },
  { key: 'beta', name: 'Beta-glucans', re: /beta[^a-z]{0,8}(?:1,3)?[^a-z]{0,12}(?:d-)?glucan|β[^a-z]{0,8}glucan/i, mean: 'A fiber in mushroom cell walls. Lab methods measure it apart from starch.', ask: 'Is it a percentage of the whole serving?' },
  { key: 'tri', name: 'Triterpenes or ganoderic acids', re: /triterpen|ganoder(?:ic|ma acid)/i, mean: 'Bitter compounds found in reishi. A 2017 US study measured them, with the sugars, to check reishi products against their labels.', ask: 'Does it say how much?' },
  { key: 'blend', name: 'Proprietary blend', re: /proprietary/i, mean: 'Only the weight of the whole mix has to be shown. The items must run from most to least by weight.', ask: 'How many mushrooms share that total?' },
  { key: 'full', name: 'Full spectrum', re: /full[ -]spectrum/i, mean: 'A seller phrase, not a measured amount. On some labels it means mycelium and mushroom together.', ask: 'Which parts are inside, and how much of each?' },
]
