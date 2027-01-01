/* Data behind /lions-mane-tea, /turkey-tail-tea and /mushroom-tea.
   Each row names the paper or page it was read from on 2027-01-01 (abstract on PubMed, or the open full text on PMC).
   Raw copies: data/gems7/dr/pubmed-abstracts.json, data/gems7/dr/pmc/, data/gems7/dr/pages/. */
export const READ = '2027-01-01'
const PM = 'https://pubmed.ncbi.nlm.nih.gov/'; const PMC = 'https://pmc.ncbi.nlm.nih.gov/articles/'
export const NCI = 'https://www.cancer.gov/about-cancer/treatment/cam/hp/mushrooms-pdq'
export const MSK_TT = 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/coriolus-versicolor'
export const MSK_LM = 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/lions-mane-mushroom'
export const CORANA = PMC + 'PMC6803874/'; export const WU = PMC + 'PMC6403720/'; export const KIM = PM + '21846141/'; export const TEA21 = PM + '34936309/'
export const LAI = PM + '24266378/'; export const MORI = PM + '18758067/'; export const KAWAGISHI = PMC + 'PMC11773572/'; export const NUTR25 = PMC + 'PMC12030463/'
export const FORAGED = 'https://www.foraged.com/recipes/soothing-lions-mane-mushroom-tea'
export const USDA_LM = 'https://fdc.nal.usda.gov/food-details/1999626/nutrients'
export const PEI = 'https://www.pei-untamed.com/post/turkey-tail-tea'; export const OGP = 'https://www.onegreenplanet.org/natural-health/using-turkey-tail-mushrooms/'
export const COCHRANE = PM + '36445793/'; export const TORKELSON = PMC + 'PMC3369477/'; export const PALLAV = PM + '25006989/'; export const COVID = PM + '41620671/'

/* ---------- Lion's mane ---------- */
export const LM = {
  water: 88.57,                 // USDA FoodData Central 1999626, raw lion's mane, g water per 100 g
  yieldLo: 2.04, yieldHi: 4.65, // Wu 2018: water-soluble cell wall polysaccharide, % of dry weight, by growth stage (100 °C, 2 h, twice, 1:20)
  labRatio: 20,                 // Wu 2018: 1 part powder to 20 parts water
  hcLo: 500, hcHi: 1560,        // Corana 2019: hericenone C, µg per g dried fruit body (two wild strains 500 and 760, cultivated 1,560)
  hdHi: 188,                    // Corana 2019: hericenone D, µg per g: under 20 (one wild strain), 100 (the other), 188 (cultivated)
  eriLo: 105, eriHi: 150,       // Corana 2019: erinacine A, µg per g dried mycelium (two strains). Not detected in fruit bodies.
  phenInf: 1.72, phenDec: 0.28, // 2021 tea study: phenols, mg gallic acid equivalent per g dry mushroom, infusion and decoction
}
export type BrewSrc = { who: string; kind: string; amount: string; heat: string; time: string; note: string; u: string }
export const LM_BREWS: BrewSrc[] = [
  { who: 'Foraged, recipe dated Oct 25, 2023', kind: 'Seller recipe', amount: '2 tablespoons of dried lion\'s mane in 4 cups of water, 4 servings', heat: 'Simmer', time: '15 to 20 minutes', note: 'No weight given', u: FORAGED },
  { who: 'Polymers, 2018', kind: 'Lab extraction', amount: '1 part dried, ground fruit body to 20 parts water', heat: '100 °C', time: '2 hours, done twice', note: 'Gave up to 4.65% of the dry weight as water-soluble cell wall polysaccharide at the best growth stage, 2.04% from over-ripe mushrooms', u: WU },
  { who: 'J Agric Food Chem, 2011', kind: 'Lab extraction', amount: 'Freeze-dried mushroom in boiling water, ratio not in the summary', heat: 'Boiling', time: '3 hours', note: 'The hot water extract held more beta-glucan than acid or alkali extracts', u: KIM },
  { who: 'Int J Med Mushrooms, 2021', kind: 'Tea study', amount: 'An infusion and a decoction, ratio not in the summary', heat: 'Steeped, and boiled', time: 'Not in the summary', note: 'Phenols: 1.72 mg per g of dry mushroom in the infusion, 0.28 mg in the decoction', u: TEA21 },
]
export type Comp = { name: string; where: string; water: 'Yes' | 'Unlikely' | 'Not measured'; detail: string; s: string; u: string }
export const LM_COMPOUNDS: Comp[] = [
  { name: 'Polysaccharides, including beta-glucans', where: 'Fruit body and mycelium', water: 'Yes', detail: 'Hot water is the standard way to extract them. Two hours at 100 °C, twice, gave up to 4.65% of the dry weight, and 2.04% from over-ripe mushrooms.', s: 'Wu and others, Polymers 2018', u: WU },
  { name: 'Phenolic compounds', where: 'Fruit body', water: 'Yes', detail: 'Measured in brewed tea: 1.72 mg per g of dry mushroom in an infusion and 0.28 mg in a decoction.', s: 'Int J Med Mushrooms 2021', u: TEA21 },
  { name: 'Hericenones C and D', where: 'Fruit body only: 500 to 1,560 µg per g of hericenone C, up to 188 µg per g of D', water: 'Not measured', detail: 'Measured after 24 hours in 70% ethanol. Chemists isolate them from the oily, hexane-soluble part of an ethanol extract. We found no paper that measured them in tea.', s: 'Corana and others, Molecules 2019', u: CORANA },
  { name: 'Erinacine A', where: 'Mycelium only: 105 to 150 µg per g. Not found in the fruit body', water: 'Unlikely', detail: 'A 2025 review describes erinacines as lipophilic, meaning they dissolve in fats and ethanol better than in water. A tea of the mushroom itself has none to extract.', s: 'Corana 2019, and Nutrients 2025', u: NUTR25 },
  { name: 'Unnamed nerve-growth activity', where: 'Fruit body water extract', water: 'Yes', detail: 'A hot-water extract made nerve cells in a dish release more nerve growth factor. A separate lab found the activity in an ethanol extract and showed it was not from hericenones C, D or E. Cell studies only.', s: 'Lai 2013, and Mori 2008', u: LAI },
]

/* ---------- Turkey tail ---------- */
export type Study = { id: string; product: string; kind: 'PSK' | 'PSP' | 'Mycelium powder'; made: string; dose: string; who: string; n: string; found: string; s: string; u: string }
export const TT_STUDIES: Study[] = [
  { id: 'g8', product: 'PSK (Krestin)', kind: 'PSK', made: 'Purified hot-water extract of cultured mycelium', dose: 'With chemotherapy. Dose not in the summary', who: 'Stomach cancer, after surgery', n: '8,009 patients in 8 randomized trials', found: 'Pooled survival was better with PSK added: hazard ratio 0.88.', s: 'NCI PDQ, 2007 meta-analysis', u: NCI },
  { id: 'g751', product: 'PSK (Krestin)', kind: 'PSK', made: 'Purified hot-water extract of cultured mycelium', dose: '3 g a day, with chemotherapy', who: 'Stomach cancer, after surgery, Japan 1978 to 1981', n: '751 patients', found: 'Five-year survival 67.9% with PSK and 61.8% without, P = .053.', s: 'NCI PDQ', u: NCI },
  { id: 'g262', product: 'PSK (Krestin)', kind: 'PSK', made: 'Purified hot-water extract of cultured mycelium', dose: '3 g a day, with chemotherapy', who: 'Stomach cancer, after surgery, Japan', n: '262 patients', found: 'Five-year survival 73.0% with PSK and 60.0% without, P = .044.', s: 'NCI PDQ, 1994 trial', u: NCI },
  { id: 'c3', product: 'PSK (Krestin)', kind: 'PSK', made: 'Purified hot-water extract of cultured mycelium', dose: 'Various, with chemotherapy', who: 'Colorectal cancer, after surgery', n: '1,094 patients in 3 trials', found: 'Five-year survival 79.0% with PSK and 72.2% without.', s: 'NCI PDQ, meta-analysis', u: NCI },
  { id: 'coch', product: 'PSK (Krestin) in all seven trials', kind: 'PSK', made: 'Extract', dose: 'Given for 4 weeks to 3 years', who: 'Colorectal cancer, during treatment', n: '1,569 people in 7 randomized trials', found: 'Low-certainty evidence of a small gain in five-year survival. Very uncertain effect on side effects of chemotherapy.', s: 'Cochrane review, 2022', u: COCHRANE },
  { id: 'lung', product: 'PSK (Krestin)', kind: 'PSK', made: 'Purified hot-water extract of cultured mycelium', dose: '3 g a day, with chemotherapy', who: 'Lung cancer', n: '6 randomized trials', found: 'Each showed a gain on at least one measure, such as immune tests, body weight, symptoms or survival.', s: 'NCI PDQ, systematic review', u: NCI },
  { id: 'tork', product: 'Freeze-dried turkey tail mycelium in capsules', kind: 'Mycelium powder', made: 'Dried mycelium powder, not an extract', dose: '3, 6 or 9 g a day for 6 weeks', who: 'Women with breast cancer, after radiation', n: '11 enrolled, 9 finished', found: 'A safety study. Up to 9 g a day was tolerated. Immune cell counts showed trends only.', s: 'Torkelson and others, 2012', u: TORKELSON },
  { id: 'psp', product: 'PSP (polysaccharopeptide)', kind: 'PSP', made: 'Extract from a different strain, made in China', dose: 'Not in the summary', who: 'Healthy volunteers', n: '24 enrolled, 22 finished', found: 'Changed gut bacteria in a way the authors call prebiotic. No health outcome was measured.', s: 'Pallav and others, 2014', u: PALLAV },
  { id: 'cov', product: 'Turkey tail and agarikon mycelium', kind: 'Mycelium powder', made: 'Mycelium product', dose: '12 g a day for 4 days', who: 'Adults getting a COVID-19 vaccine', n: '90 adults', found: 'Fewer vaccine side effects, only in people who had never had COVID-19.', s: 'BMC Immunol 2026', u: COVID },
]
export const TT_BREWS: BrewSrc[] = [
  { who: 'PEI Untamed, naturalist Kate MacQuarrie, Oct 15, 2023', kind: 'Forager recipe', amount: '2 to 3 tablespoons of dried, ground turkey tail per pot. Water volume not stated', heat: 'Bring to a boil, then lower the heat', time: 'Simmer 15 to 20 minutes, then strain', note: 'Drying: oven on its lowest setting (150 °F) for about four hours, or a dehydrator, or air drying over a few days. Dry when it cracks like a potato chip', u: PEI },
  { who: 'One Green Planet, Emma Gallagher', kind: 'Recipe', amount: 'Torn pieces in a pot of water. No amounts', heat: 'Simmer, below a boil', time: 'About 15 minutes', note: 'No drying steps', u: OGP },
  { who: 'PSK, as described by the National Cancer Institute', kind: 'Drug manufacture', amount: 'Not a home method: cultured mycelium, not wild brackets', heat: 'Hot water, then purification', time: 'Not published in the summary', note: 'A prescription product in Japan. Not sold as tea', u: NCI },
]

/* ---------- Hub: which compounds reach the cup ---------- */
export type HubComp = { name: string; water: 'Yes' | 'No' | 'Partly' | 'Not measured'; note: string; s: string; u: string }
export type Hub = { key: string; name: string; page?: string; guide?: string; comps: HubComp[]; human: string; hs: string; hu: string }
export const HUB: Hub[] = [
  { key: 'chaga', name: 'Chaga', page: '/chaga-tea', guide: '/inonotus-obliquus-chaga', comps: [
    { name: 'Polysaccharides and phenolic compounds', water: 'Yes', note: 'A 6-minute steep of chaga powder gave a crude extract with 17.56% carbohydrate and 17.61% phenolics.', s: 'University of Maine, Molecules 2022', u: PMC + 'PMC9268247/' },
    { name: 'Betulin, betulinic acid, inotodiol (triterpenes)', water: 'No', note: 'Below the detection limit in both an infusion and a boiled decoction.', s: 'Integr Cancer Ther 2018', u: PMC + 'PMC6142110/' },
    { name: 'Oxalate', water: 'Yes', note: 'Oxalic acid was the main organic acid in chaga extracts, highest in a water extract. Powders held 2.8 to 14.2 g per 100 g.', s: 'J Ethnopharmacol 2015, J Korean Med Sci 2020', u: PMC + 'PMC7234858/' }],
    human: 'None found. Memorial Sloan Kettering says chaga has yet to be evaluated in clinical studies.', hs: 'MSK About Herbs', hu: 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/chaga-mushroom' },
  { key: 'lion', name: "Lion's mane", page: '/lions-mane-tea', guide: '/hericium-erinaceus-lions-mane-mushroom', comps: [
    { name: 'Polysaccharides, including beta-glucans', water: 'Yes', note: 'Two hours at 100 °C, twice, gave up to 4.65% of the dry weight.', s: 'Polymers 2018', u: WU },
    { name: 'Hericenones', water: 'Not measured', note: 'Found in the fruit body at up to 1,560 µg per g, measured in 70% ethanol. No tea measurement found.', s: 'Molecules 2019', u: CORANA },
    { name: 'Erinacines', water: 'No', note: 'Made by the mycelium, not the mushroom, so a tea of the fruit body has none.', s: 'Molecules 2019', u: CORANA }],
    human: 'Trials used dried powder in food, capsules or extracts, not tea. The amounts ran from 1,000 to 10,000 mg a day.', hs: 'Our trial table', hu: '/mushroom-coffee-benefits' },
  { key: 'turkey', name: 'Turkey tail', page: '/turkey-tail-tea', guide: '/trametes-versicolor-turkey-tail', comps: [
    { name: 'PSK and PSP (protein-bound polysaccharides)', water: 'Yes', note: 'PSK is a purified hot-water extract of cultured mycelium, a prescription product in Japan. Home tea from wild brackets is not the same product.', s: 'National Cancer Institute', u: NCI }],
    human: 'Yes, the most of any mushroom here: 8 randomized trials with 8,009 stomach cancer patients in one pooled analysis, usually 3 g of PSK a day with chemotherapy.', hs: 'National Cancer Institute', hu: NCI },
  { key: 'reishi', name: 'Reishi', guide: '/reishi-look-alikes', comps: [
    { name: 'Polysaccharides', water: 'Yes', note: 'Hot water is the traditional extraction. One studied product is a water extract of the fruit body.', s: 'National Cancer Institute', u: NCI },
    { name: 'Triterpenoids such as ganoderic acids', water: 'Partly', note: 'Labs use ethanol to pull them out. A 2020 method needed 50% ethanol to extract polysaccharides and triterpenoids together.', s: 'PLoS One 2020', u: PM + '33382761/' }],
    human: 'Yes, as water extracts in capsules. Ganopoly, a water extract of the fruit body, was given at 1,800 mg three times a day for 12 weeks to 36 people with lung cancer, with no significant change in the immune tests. A water-soluble mycelium extract was given at 1.5 g a day for 12 months to 123 people with colon polyps.', hs: 'National Cancer Institute', hu: NCI },
  { key: 'cordyceps', name: 'Cordyceps', guide: '/cordyceps-militaris', comps: [
    { name: 'Cordycepin', water: 'Yes', note: '15 minutes at 100 °C, with 50 mL of water per gram, gave the most: 1,260 µg per g.', s: 'Int J Med Mushrooms 2018', u: PM + '30317981/' },
    { name: 'Polysaccharides', water: 'Yes', note: 'Extracted with water in the same study.', s: 'Int J Med Mushrooms 2018', u: PM + '30317981/' }],
    human: 'Two drink trials are in our table: a beverage with 2.85 mg of cordycepin a day for 8 weeks in 40 healthy adults, and 150 mL of a fermented drink a day in 90 people with insomnia. Most other trials used capsules.', hs: 'PubMed', hu: PM + '38580687/' },
  { key: 'shiitake', name: 'Shiitake', comps: [
    { name: 'Lentinan (a beta-glucan)', water: 'Yes', note: 'A polysaccharide extracted from shiitake. Approved in China and Japan since the 1980s as an add-on cancer drug.', s: 'Prog Mol Biol Transl Sci 2019', u: PM + '31030752/' }],
    human: 'Yes, but as a purified drug given by injection, not a drink. A 2024 analysis pooled 31 randomized trials with 2,729 stomach cancer patients who got injectable lentinan with chemotherapy.', hs: 'Phytomedicine 2024', hu: PM + '38100922/' },
  { key: 'maitake', name: 'Maitake', comps: [
    { name: 'Polysaccharide extracts such as D-fraction', water: 'Not measured', note: 'The one trial we read used a liquid polysaccharide extract by mouth. Its summary does not say how the extract was made.', s: 'J Cancer Res Clin Oncol 2009', u: PM + '19253021/' }],
    human: 'One early trial: 34 women who had finished breast cancer treatment took a liquid extract for 3 weeks. Some immune measures went up and others went down, depending on the dose.', hs: 'J Cancer Res Clin Oncol 2009', hu: PM + '19253021/' },
]
