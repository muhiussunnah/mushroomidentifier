/* Data behind /can-you-eat-raw-mushrooms. Plain module for the server page and the client picker.
   Each figure is quoted from a source saved in data/gems7/ks/raw/ (notes.json lists the exact sentences), read 2027-01-01. */

export const RAW_CHECKED = '2027-01-01'

export const RS = {
  schulzova: 'https://pubmed.ncbi.nlm.nih.gov/12396396/',
  schulzova2009: 'https://pubmed.ncbi.nlm.nih.gov/19680875/',
  andersson: 'https://pubmed.ncbi.nlm.nih.gov/10755135/',
  roupas: 'https://doi.org/10.1016/j.jff.2010.04.003',
  lagrange: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7472412/',
  mmwr: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10948192/',
  fdaMorel: 'https://www.fda.gov/food/outbreaks-foodborne-illness/investigation-illnesses-morel-mushrooms-may-2023',
  tesfai: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12820934/',
  nguyen: 'https://pubmed.ncbi.nlm.nih.gov/28054338/',
  bergamo: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13873733/',
  gofman: 'https://pubmed.ncbi.nlm.nih.gov/38567230/',
  namaSyn: 'https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/',
  namaSafe: 'https://namyco.org/wild-mushroom-safety/',
  enoki2020: 'https://www.fda.gov/food/outbreaks-foodborne-illness/outbreak-investigation-listeria-monocytogenes-enoki-mushrooms-march-2020',
  enoki2022: 'https://www.fda.gov/food/outbreaks-foodborne-illness/outbreak-investigation-listeria-monocytogenes-enoki-mushrooms-november-2022',
  alert: 'https://www.accessdata.fda.gov/cms_ia/importalert_1177.html',
  viazis: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12441183/',
  strategy: 'https://www.fda.gov/food/new-era-smarter-food-safety/summary-fdas-strategy-help-prevent-listeriosis-and-salmonellosis-outbreaks-associated-imported-enoki',
  illinois: 'https://extension.illinois.edu/mushrooms/preparation',
  mdc: 'https://mdc.mo.gov/discover-nature/activities/mushroom-hunting/basic-mushroom-prep',
  csu: 'https://www.chhs.colostate.edu/fsi/food-articles/produce/mushrooms/',
  produce: 'https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely',
  hess: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6213353/',
  paoletti: 'https://pubmed.ncbi.nlm.nih.gov/17587796/',
}

export type How = 'raw' | 'light' | 'cooked'
export type Mark = 'ok' | 'care' | 'no'
export type RawRow = {
  k: string; l: string; latin: string
  /** Short table answer. */
  answer: string; mark: Mark; basis: string; src: { t: string; u: string }[]
  /** Picker text for raw, lightly cooked, cooked through. */
  by: Record<How, { m: Mark; t: string }>
}

export const RAW_ROWS: RawRow[] = [
  { k: 'agaricus', l: 'White button, cremini, portobello', latin: 'Agaricus bisporus', answer: 'Widely eaten raw. Cooking lowers agaritine', mark: 'ok',
    basis: 'Marketed mushrooms commonly hold 200 to 500 mg of agaritine per kg. A minute in the microwave left 35% of it, 5 minutes of boiling 44%. No US agency advises against raw button mushrooms, and reviewers disagree on whether agaritine matters for people.',
    src: [{ t: 'Schulzova 2002', u: RS.schulzova }, { t: 'Schulzova 2009', u: RS.schulzova2009 }, { t: 'Roupas 2010', u: RS.roupas }, { t: 'Lagrange 2020', u: RS.lagrange }],
    by: {
      raw: { m: 'ok', t: 'People eat these raw in salads every day, and no US food agency advises against it. Raw is when agaritine is highest: marketed mushrooms commonly hold 200 to 500 mg per kg. A 2010 review found no known risk to healthy people, and a 2020 review advised against raw button mushrooms. Wash them under running water first, as FDA advises for all produce.' },
      light: { m: 'ok', t: 'Even short heating lowers agaritine. In a 2002 lab study, 1 minute in a microwave left 35% of it and 10 minutes of pan frying left 43%.' },
      cooked: { m: 'ok', t: 'Cooked through is the low-agaritine choice. Boiling for 5 minutes left 44% in the mushroom and an hour of simmering left 12%, with much of the rest in the broth.' },
    } },
  { k: 'canned', l: 'Canned mushrooms', latin: 'Agaricus bisporus', answer: 'Yes. Already heat processed', mark: 'ok',
    basis: 'Canning cut agaritine more than 10 times: 35 brands averaged 14.9 mg per kg (whole) and 18.1 mg per kg (cut), against 212 and 229 mg per kg in two fresh samples.',
    src: [{ t: 'Andersson 1999', u: RS.andersson }],
    by: {
      raw: { m: 'ok', t: 'Canned mushrooms were cooked in the can, so eating them unheated is not eating them raw. A survey of 35 brands found agaritine more than 10 times lower than in fresh mushrooms.' },
      light: { m: 'ok', t: 'Canned mushrooms were cooked in the can. Warming them is a matter of taste.' },
      cooked: { m: 'ok', t: 'Canned mushrooms were cooked in the can. More cooking changes texture, not the answer.' },
    } },
  { k: 'shiitake', l: 'Shiitake', latin: 'Lentinula edodes', answer: 'No. Cook it well', mark: 'no',
    basis: 'Raw or undercooked shiitake can cause an itchy, whip-like rash 24 to 72 hours later. In a review of 50 patients, 22% had eaten lightly cooked or undercooked shiitake. The rash cleared in about 12.5 days.',
    src: [{ t: 'Nguyen 2017', u: RS.nguyen }, { t: 'Bergamo 2026', u: RS.bergamo }, { t: 'NAMA', u: RS.namaSyn }],
    by: {
      raw: { m: 'no', t: 'Raw shiitake is the classic cause of shiitake dermatitis: itchy, whip-like streaks on the skin 24 to 72 hours after the meal, lasting days to weeks. The North American Mycological Association estimates 2% or less of people are susceptible, and nobody knows in advance who.' },
      light: { m: 'care', t: 'Lightly cooked is not enough. In a review of 50 published patients, 22% had eaten shiitake that was lightly cooked or undercooked. Grill, fry or simmer until hot all the way through.' },
      cooked: { m: 'ok', t: 'Thorough cooking is the fix: lentinan, the suspected cause, breaks down with heat. A 2026 review reports no rash when shiitake is cooked above 145 °C (293 °F), pan or oven heat. A few case reports describe the rash after cooked shiitake, so it is not a promise.' },
    } },
  { k: 'enoki', l: 'Enoki', latin: 'Flammulina filiformis', answer: 'No. Cook it thoroughly', mark: 'no',
    basis: 'Two US Listeria outbreaks were traced to enoki: 36 ill and 4 deaths (2016 to 2020), then 5 ill (2022 to 2023). FDA found Listeria in 43% of sampled enoki from Korea and 15% from China.',
    src: [{ t: 'FDA 2020', u: RS.enoki2020 }, { t: 'FDA 2022', u: RS.enoki2022 }, { t: 'FDA Import Alert 25-21', u: RS.alert }],
    by: {
      raw: { m: 'no', t: 'Do not eat enoki raw. Two US Listeria outbreaks were traced to them, with 36 illnesses and 4 deaths in the first. CDC and FDA tell people who are pregnant, 65 or older or have a weakened immune system to cook enoki thoroughly and avoid it raw.' },
      light: { m: 'no', t: 'A quick dip in hot broth may not be enough. FDA tells restaurants to cook enoki thoroughly, and in a 2024 survey about 24% of people who ate enoki at home ate it raw or cooked in a way that would not fully kill Listeria.' },
      cooked: { m: 'ok', t: 'Thorough cooking is what FDA and CDC advise, because adequate cooking kills Listeria. Keep raw enoki away from foods that will not be cooked, and wash hands and boards after handling it.' },
    } },
  { k: 'specialty', l: 'Oyster, king oyster, maitake, lion\'s mane, beech', latin: 'Pleurotus, Grifola, Hericium, Hypsizygus', answer: 'Not advised. Cook', mark: 'care',
    basis: 'University of Illinois Extension does not recommend any specialty or gourmet mushroom raw, and says an internal temperature of 145 °F should be sufficient. We found no human study of these types eaten raw.',
    src: [{ t: 'Illinois Extension', u: RS.illinois }],
    by: {
      raw: { m: 'care', t: 'University of Illinois Extension does not recommend eating any specialty or gourmet mushroom raw and says all of them should be thoroughly cooked. We found no human study of these types eaten raw, so the advice rests on caution.' },
      light: { m: 'care', t: 'The extension advice is thorough cooking. It gives an internal temperature of 145 °F as sufficient, since mushrooms are not a high-risk food like meat or eggs.' },
      cooked: { m: 'ok', t: 'Cooked through, to an internal 145 °F or more, is what University of Illinois Extension advises for every specialty mushroom.' },
    } },
  { k: 'woodear', l: 'Wood ear, dried', latin: 'Auricularia', answer: 'No. Soak, then cook', mark: 'no',
    basis: 'Dried wood ear mushrooms were the source of a 2020 Salmonella outbreak: 55 illnesses in 12 states.',
    src: [{ t: 'FDA', u: RS.strategy }],
    by: {
      raw: { m: 'no', t: 'Soaked but uncooked wood ear is still raw. FDA traced a 2020 Salmonella outbreak to dried wood ear mushrooms: 55 illnesses in 12 states.' },
      light: { m: 'care', t: 'Dried wood ear was the source of a 2020 Salmonella outbreak with 55 illnesses. Cook it through after soaking.' },
      cooked: { m: 'ok', t: 'Soak, then cook through. Dried wood ear caused a Salmonella outbreak in 2020, and heat is the control step.' },
    } },
  { k: 'morel', l: 'Morel', latin: 'Morchella', answer: 'Never raw', mark: 'no',
    basis: 'Raw and barely cooked morels at one Montana restaurant in 2023 made 51 people ill. 3 went to the hospital and 2 died. FDA says cooking lowers the risk but is no guarantee.',
    src: [{ t: 'CDC MMWR 2024', u: RS.mmwr }, { t: 'FDA', u: RS.fdaMorel }, { t: 'NAMA', u: RS.namaSafe }],
    by: {
      raw: { m: 'no', t: 'Never eat morels raw. In 2023 a Montana restaurant served them raw and marinated: 51 people fell ill, 3 were hospitalized and 2 died. CDC found raw morels more strongly linked to illness than partly cooked ones.' },
      light: { m: 'no', t: 'Not enough. On one day of the Montana outbreak the morels were only partly cooked: a hot sauce was poured over raw morels, which then sat for 75 minutes. People still fell ill.' },
      cooked: { m: 'care', t: 'Cook morels thoroughly. FDA adds a limit: proper cooking can reduce the risk of illness, but there is no guarantee of safety even then.' },
    } },
  { k: 'wild', l: 'Any other wild mushroom', latin: 'chanterelles, boletes, honey mushrooms and the rest', answer: 'Never raw', mark: 'no',
    basis: 'The North American Mycological Association says many of the reactions to edible wild mushrooms reported to it come from eating them raw or undercooked. Cooking does not make a poisonous species edible.',
    src: [{ t: 'NAMA', u: RS.namaSafe }, { t: 'Missouri Dept. of Conservation', u: RS.mdc }, { t: 'Colorado State University', u: RS.csu }],
    by: {
      raw: { m: 'no', t: 'Wild mushrooms should never be eaten raw, says the Missouri Department of Conservation. The North American Mycological Association reports that many reactions to edible wild mushrooms come from eating them raw or undercooked.' },
      light: { m: 'no', t: 'Undercooked counts as raw here. A clinical toxicology text cited by FDA authors names honey mushrooms and morels among those that require cooking.' },
      cooked: { m: 'care', t: 'Only after an expert has identified it. Cooking or drying cannot reduce the toxicity of poisonous mushrooms, says Colorado State University, so heat never fixes a wrong identification.' },
    } },
]

/* Share of the starting agaritine left after each treatment. Schulzova et al. 2002, Food Addit Contam 19(9):853-862, Table 5 and text.
   The study used Agaricus bitorquis and A. hortensis bought in Prague; the authors say the levels agree with A. bisporus. */
export const AGARITINE: { t: string; left: number; note?: string }[] = [
  { t: 'Fridge, 6 days', left: 75 },
  { t: 'Fridge, 14 days', left: 50 },
  { t: 'Dry baking at 200 °C, 10 minutes', left: 77, note: 'like pizza' },
  { t: 'Deep frying at 170 °C, 5 minutes', left: 52 },
  { t: 'Boiling, 5 minutes', left: 44, note: 'about half moves into the broth' },
  { t: 'Pan frying at 150 °C, 10 minutes', left: 43 },
  { t: 'Microwave at 1,000 W, 1 minute', left: 35 },
  { t: 'Boiling, 60 minutes', left: 12 },
]
