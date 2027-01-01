/* Chaga benefits: the best evidence we found for each claim, and every human study that involved chaga.
   Each row was written from the PubMed abstract at the URL in the row, read on 2027-01-01 (raw: data/gems7/su/pubmed-abstracts.json).
   The counts beside each claim come from lib/data/g7-chaga-benefits.json (tools/gems7_su_counts.py chaga + gems7_su_build.py chaga). */
const PM = 'https://pubmed.ncbi.nlm.nih.gov/'
export const MSK = 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/chaga-mushroom'
export const CT = 'https://clinicaltrials.gov/study/'

export type Level = 'animal' | 'cells'
export const LEVEL: Record<Level, string> = { animal: 'Animal study', cells: 'Human cells in a lab dish' }
/** k matches the claim keys in g7-chaga-benefits.json. `size` is the number of animals or people when the summary gives one. */
export type Best = { k: string; level: Level; what: string; size: string; found: string; s: string; u: string }
export const BEST: Best[] = [
  { k: 'cancer', level: 'animal', what: 'Mice with implanted lung tumors drank a chaga water extract for 3 weeks', size: 'Number of mice not in the summary', found: 'Tumors were 60% smaller than in untreated mice, and mice with spreading cancer had 25% fewer nodules.', s: 'Arata and others, Heliyon 2016', u: PM + '27441282/' },
  { k: 'antioxidant', level: 'cells', what: 'Blood cells taken from 20 people with inflammatory bowel disease and 20 healthy volunteers were treated with chaga extract in the lab', size: 'Cells from 40 people', found: 'DNA damage caused by hydrogen peroxide fell by 54.9% in the patient cells and 34.9% in the healthy cells. Nobody in the study took chaga.', s: 'Najafzadeh and others, Biofactors 2007', u: PM + '18997282/' },
  { k: 'immune', level: 'animal', what: 'Mice infected with Listeria bacteria were fed chaga extracts', size: 'Number of mice not in the summary', found: 'Fewer bacteria grew in the liver, and immune signals rose. PubMed lists a company, Ichimaru Pharcos, as the funder.', s: 'Nakane and others, Biosci Biotechnol Biochem 2025', u: PM + '40662772/' },
  { k: 'inflammation', level: 'animal', what: 'Mice with chemically induced colitis were given a chaga water extract', size: 'Number of mice not in the summary', found: 'Less swelling and tissue damage in the colon, and lower inflammatory signals.', s: 'Mishra and others, J Ethnopharmacol 2012', u: PM + '22819687/' },
  { k: 'sugar', level: 'animal', what: 'Mice made diabetic with a chemical were given a chaga water extract for 4 weeks', size: 'Number of mice not in the summary', found: 'Lower fasting blood sugar and higher insulin than untreated diabetic mice.', s: 'Delgersaikhan and others, J Complement Integr Med 2024', u: PM + '39523023/' },
  { k: 'gut', level: 'animal', what: 'Mice with induced colitis were given melanin from chaga', size: 'Number of mice not in the summary', found: 'Milder colitis and a shift in gut bacteria.', s: 'Yuan and others, Nutrients 2026', u: PM + '42280375/' },
  { k: 'lipids', level: 'animal', what: 'Mice on a high-fat diet were given chaga polysaccharides', size: 'Number of mice not in the summary', found: 'Better blood fat values and less fat stored in the liver.', s: 'Yang and others, Int J Biol Macromol 2025', u: PM + '40659272/' },
  { k: 'virus', level: 'animal', what: 'Mice infected with the COVID-19 virus were given a chaga water extract', size: 'Number of mice not in the summary', found: 'Less virus in the lungs and nose than in untreated mice.', s: 'Shipovalov and others, Vopr Virusol 2023', u: PM + '37264850/' },
  { k: 'liver', level: 'animal', what: 'Mice on a diet that causes fatty liver, and liver cells in a dish, were given chaga and three of its compounds', size: 'Number of mice not in the summary', found: 'Less fat built up in the liver.', s: 'Peng and others, Eur J Pharmacol 2022', u: PM + '35278405/' },
  { k: 'brain', level: 'animal', what: "Mice bred to develop Alzheimer's-like disease were fed a chaga extract", size: 'Number of mice not in the summary', found: 'Better scores in a maze memory test and fewer signs of brain inflammation.', s: 'Ban and others, Int J Mol Sci 2025', u: PM + '40429872/' },
  { k: 'skin', level: 'animal', what: 'Mice with an eczema-like skin rash had a chaga by-product put on the skin', size: 'Number of mice not in the summary', found: 'Lower rash scores and 26.19% less of the allergy antibody IgE in the blood.', s: 'Liu and others, J Microbiol Biotechnol 2026', u: PM + '41581894/' },
  { k: 'energy', level: 'animal', what: 'Mice were fed chaga extract for 6 weeks', size: '32 mice, 8 per group', found: 'Longer time on a treadmill before exhaustion and more stored glycogen.', s: 'Chen and others, Nutrients 2022', u: PM + '36501037/' },
]

/** Every published study we found in which people, or cells from people, met chaga. None tests chaga on its own in people. */
export type Human = { id: string; year: number; kind: string; people: string; what: string; why: string; u: string; s: string }
export const HUMAN: Human[] = [
  { id: 'cells', year: 2007, kind: 'Lab test on human blood cells', people: 'Cells from 40 people', what: 'Chaga extract added to blood cells in a dish', why: 'Nobody took chaga. It shows what happens to cells in a dish, not in a body.', s: 'Biofactors 2007', u: PM + '18997282/' },
  { id: 'beet', year: 2024, kind: 'Randomized crossover trial of a mix', people: '20 cyclists', what: 'A beet-based supplement for 2 weeks. It held nitrates, 200 mg of caffeine, vitamins and 2.5 g of a cordyceps and chaga blend', why: 'Chaga was one of many ingredients, so no result can be credited to it.', s: 'Front Nutr 2024', u: PM + '38873567/' },
  { id: 'dts', year: 2016, kind: 'Crossover trial of a mix', people: '20 healthy young men', what: 'One serving of a four-herb mix that was 20% chaga', why: 'Three other herbs made up 80% of the mix, and it was one dose with a 2-hour follow-up.', s: 'Integr Med Res 2016', u: PM + '28462133/' },
]
