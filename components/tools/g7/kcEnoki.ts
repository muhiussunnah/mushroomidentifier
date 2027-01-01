/* Enoki: outbreak figures, official cooking advice and published cooking times. All pages read January 1, 2027; raw copies in data/gems7/kc/enoki. */
export const E = {
  cdc20: 'https://archive.cdc.gov/www_cdc_gov/listeria/outbreaks/enoki-mushrooms-03-20/index.html',
  cdc22: 'https://archive.cdc.gov/www_cdc_gov/listeria/outbreaks/enoki-11-22/index.html',
  fda20: 'https://www.fda.gov/food/outbreaks-foodborne-illness/outbreak-investigation-listeria-monocytogenes-enoki-mushrooms-march-2020',
  fda22: 'https://www.fda.gov/food/outbreaks-foodborne-illness/outbreak-investigation-listeria-monocytogenes-enoki-mushrooms-november-2022',
  canada: 'https://recalls-rappels.canada.ca/en/alert-recall/imported-raw-enoki-mushrooms-what-you-need-know-safe-food-practices',
  fsanz: 'https://www.foodstandards.gov.au/consumer/prevention-of-foodborne-illness/listeria-monocytogenes-and-imported-fresh-enoki-mushrooms',
  md: 'https://health.maryland.gov/newsroom/Pages/Consumer-advisory-for-Enoki-Mushrooms.aspx',
  ramen: 'https://doi.org/10.3389/fmicb.2024.1485398',
  food52: 'https://food52.com/recipes/34517-sauteed-enoki-mushrooms',
  woks: 'https://thewoksoflife.com/enoki-mushrooms/',
  omni: 'https://omnivorescookbook.com/steamed-enoki-mushrooms/',
  saveur: 'https://www.saveur.com/roasted-mushrooms-chile-lemon-oil-recipe',
}

/** The two US outbreaks, as CDC and FDA closed them. */
export const OUTBREAKS = [
  { year: '2020', ill: 36, hosp: 31, deaths: 4, states: 17, onset: 'November 23, 2016 to December 13, 2019', from: 'South Korea', note: '6 cases in pregnancy, 2 ended in fetal loss. Deaths in California (2), Hawaii and New Jersey', cdc: E.cdc20, fda: E.fda20 },
  { year: '2022 to 2023', ill: 5, hosp: 5, deaths: 0, states: 4, onset: 'October 5, 2022 to February 3, 2023', from: 'China', note: 'Cases in California (2), Michigan, New Jersey and Nevada', cdc: E.cdc22, fda: E.fda22 },
]

/** What a food agency says counts as cooked. */
export const RULES = [
  { who: 'CDC and FDA (United States)', rule: 'Cook enoki thoroughly. No time or temperature is given', extra: 'People who are pregnant, 65 or older or have a weak immune system should not eat raw enoki', u: E.fda22 },
  { who: 'Health Canada and CFIA', rule: '70 C (158 F) for at least 2 minutes', extra: 'Pregnant, 60 or older or weak immune system: only thoroughly cooked enoki', u: E.canada },
  { who: 'Food Standards Australia New Zealand', rule: 'Boil for at least 2 minutes, or fry until steaming hot', extra: 'No raw enoki in salads or as a garnish', u: E.fsanz },
  { who: 'Maryland Department of Health', rule: 'Thoroughly cook before serving', extra: 'Do not add raw enoki on top of soup right before serving. It will not get hot enough to kill Listeria', u: E.md },
]

/** Cooking times as printed by recipe publishers. min = minutes on the heat for the enoki itself. */
export const TIMES = [
  { m: 'Stir-fry or saute', min: '3 to 4', how: '1 bunch in sesame oil over medium-high heat: 2 to 3 minutes, then 1 more with soy sauce', by: 'Food52', u: E.food52, ok: 'Meets "fry until steaming hot" if the whole bunch is hot through' },
  { m: 'Blanch in boiling water', min: 'About 1', how: '14 oz in two batches, about 1 minute each, then a hot soy and garlic sauce', by: 'The Woks of Life', u: E.woks, ok: 'Half of the 2 minute boil Australia and New Zealand advise' },
  { m: 'Steam', min: '6', how: 'On a plate over boiling water, until tender', by: "Omnivore's Cookbook", u: E.omni, ok: 'No agency gives a steaming time' },
  { m: 'Roast at 450 F', min: '18 to 20', how: 'Mixed mushrooms in one layer, stirred every 5 minutes. The enoki turn crisp', by: 'Saveur', u: E.saveur, ok: 'Far beyond any stated minimum' },
]

export type Dish = { k: string; l: string; add: string; time: string; why: string }
export const DISHES: Dish[] = [
  { k: 'ramen', l: 'Ramen or noodle soup, by the bowl', add: 'Into the pot of boiling broth, before you ladle it into bowls', time: 'At least 2 minutes at a boil', why: 'Hot broth poured over raw enoki is not cooking. In an FDA lab study, broth poured at 60 to 70 C cut Listeria on enoki by only 1 to 3 logs, and even 100 C broth left survivors.' },
  { k: 'hotpot', l: 'Hot pot or shabu-shabu', add: 'Into the boiling pot. Wait for the broth to come back to a boil', time: 'At least 2 minutes at a boil', why: 'A quick dip is shorter than any time a food agency gives. Use separate chopsticks or tongs for raw enoki.' },
  { k: 'soup', l: 'Soup, stew or miso soup, in the pot', add: 'Near the end, once the pot is boiling', time: '2 to 3 minutes at a boil', why: 'Enoki cooks fast, so it goes in last, but it still needs its 2 minutes at a boil.' },
  { k: 'stirfry', l: 'Stir-fry or saute', add: 'After the garlic and firmer vegetables, in a hot pan', time: '3 to 4 minutes, until steaming hot all through', why: 'Food52 gives 2 to 3 minutes plus 1 more with the sauce. Australia and New Zealand say to fry until steaming hot. Pull the bundle apart so the middle heats too.' },
  { k: 'steam', l: 'Steamed', add: 'On a plate, once the water is at a full boil', time: '6 minutes', why: "Omnivore's Cookbook steams enoki for 6 minutes, until tender. No food agency gives a steaming time." },
  { k: 'cold', l: 'Cold dish or salad', add: 'Into boiling water first, then drain and dress', time: 'Boil 2 minutes', why: 'One well-known recipe blanches for about 1 minute. Australia and New Zealand advise at least 2, and say not to use raw enoki in salads.' },
  { k: 'roast', l: 'Oven roast', add: 'In one layer on a sheet pan, tossed in oil', time: '18 to 20 minutes at 450 F', why: 'Saveur roasts mixed mushrooms this way, and the enoki turn crisp like fried onions.' },
  { k: 'raw', l: 'Raw, as a garnish', add: 'Do not', time: 'No safe time', why: 'Maryland health officials say not to use raw enoki as a garnish or add it to soup right before serving. CDC tells people at higher risk not to eat it raw at all.' },
]
