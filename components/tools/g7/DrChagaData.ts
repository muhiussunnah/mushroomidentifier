/* Chaga tea: published brew methods, oxalate figures and kidney case reports.
   Every row was read on 2027-01-01 at the URL in the row. Raw copies: data/gems7/dr/ (pmc/, pages/). */
export const READ = '2027-01-01'
const PMC = 'https://pmc.ncbi.nlm.nih.gov/articles/'
export const MSK = 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/chaga-mushroom'
export const BCCDC = 'https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Risk_Assessment_of_Chaga_Mushroom_Tea.pdf'
export const LEE = PMC + 'PMC7234858/'
export const KWON = PMC + 'PMC8913114/'
export const KIKUCHI = 'https://pubmed.ncbi.nlm.nih.gov/23149251/'
export const RAT = PMC + 'PMC12815897/'
export const GERY = PMC + 'PMC6142110/'
export const MAINE = PMC + 'PMC9268247/'
export const ARATA = PMC + 'PMC4946216/'
export const GLAM = 'https://pubmed.ncbi.nlm.nih.gov/25576897/'
export const BB_BREW = 'https://birchboys.com/blogs/about-our-chaga/how-to-brew-chaga-chunks'
export const BB_OX = 'https://birchboys.com/blogs/about-our-chaga/chaga-warnings-oxalates-side-effects-from-inonotus-obliquus'

/** Brew methods a named source describes. gl = grams of dry chaga per liter of water, [low, high], null when the source gives no weight or no volume. */
export type Brew = { id: string; who: string; kind: 'Study' | 'Seller'; form: string; amount: string; gl: [number, number] | null; heat: string; time: string; reuse: string; u: string }
export const BREWS: Brew[] = [
  { id: 'maine', who: 'University of Maine study, 2022', kind: 'Study', form: 'Powder, loose or in a tea bag', amount: '1.5 g in 200 mL', gl: [7.5, 7.5], heat: 'Water just boiled, 100 °C', time: '3, 6 or 10 minutes', reuse: 'Not tested', u: MAINE },
  { id: 'canada', who: 'Canadian method of the producer Gaspésie Sauvage, as used in a 2018 French study', kind: 'Study', form: 'Chunks', amount: '3 chunks of 5 to 10 g in 1 L', gl: [15, 30], heat: 'Cold soak 30 minutes, then hot but not boiling', time: '30 minutes of heat', reuse: 'Not stated', u: GERY },
  { id: 'khanty', who: 'Khanty decoction, as used in the same 2018 study', kind: 'Study', form: 'Small pieces of 5 to 10 g', amount: 'Water volume not stated', gl: null, heat: 'Boiling water', time: '15 minutes', reuse: 'Not stated', u: GERY },
  { id: 'japan', who: 'Japanese lab decoction, 2016 mouse study', kind: 'Study', form: 'Powder', amount: '32 g in 1 L, boiled down to 200 to 300 mL', gl: [32, 32], heat: 'Boiling', time: '90 minutes', reuse: 'No', u: ARATA },
  { id: 'bbchunk', who: 'Birch Boys, chaga seller in Tupper Lake, New York', kind: 'Seller', form: 'One golf-ball-sized chunk', amount: '1 chunk in 1 gallon, weight not stated', gl: null, heat: 'Simmer, or slow cooker on low', time: '30 minutes to 3 hours or more, 3 to 5 hours in a slow cooker', reuse: '2 or 3 more times, chunk kept in the freezer', u: BB_BREW },
  { id: 'bbbag', who: 'Birch Boys tea bag, in its own oxalate test', kind: 'Seller', form: 'Ground chaga in a tea bag', amount: '2 g per bag, water volume not stated', gl: null, heat: '80 °C', time: '30 minutes', reuse: 'Not stated', u: BB_OX },
]

/** Oxalate content figures. pct = grams of oxalate per 100 g of dry chaga. */
export const OX = {
  low: 2.8, high: 14.2,        // Lee 2020: powders from three companies measured 2.8, 11.2 and 14.2 g per 100 g (HPLC for the patient's powder)
  mid: 11.2,
  soluble: 0.8,                // Birch Boys in-house test, 2020: 800 mg soluble oxalate per 100 g dry chaga after 30 minutes at 80 °C. Not peer reviewed.
  dietLow: 200, dietHigh: 300, // Lee 2020: "typical diets contain 200 to 300 mg of oxalate daily"
  hcCap: 3.6,                  // Health Canada mushroom monograph as cited by BCCDC 2018: up to 3.6 g dried mushroom a day for licensed products
}
export const OX_ROWS: { what: string; value: string; how: string; s: string; u: string }[] = [
  { what: "Chaga powder the 49-year-old patient had left", value: '14.2 g per 100 g', how: 'HPLC at a hospital research lab in Korea', s: 'Lee and others, J Korean Med Sci 2020', u: LEE },
  { what: 'Chaga powders from two other companies', value: '2.8 and 11.2 g per 100 g', how: 'Reported in the same paper', s: 'Lee and others, 2020', u: LEE },
  { what: 'Water and ethanol extracts of chaga from Finland, Russia and Thailand', value: '6.72 to 97.59 mg per g of extract', how: 'Figures as quoted by Lee and others. The abstract says oxalic acid was the main organic acid, highest in the water extract from Russia', s: 'Glamočlija and others, J Ethnopharmacol 2015', u: GLAM },
  { what: 'Ground chaga brewed 30 minutes at 80 °C', value: '0.8 g of soluble oxalate per 100 g of dry chaga, about 16 mg per 2 g tea bag', how: "One seller's in-house lab, 2020. Not peer reviewed, method not published", s: 'Birch Boys', u: BB_OX },
]

export type KCase = { who: string; where: string; took: string; g: string; time: string; other: string; end: string; s: string; u: string }
export const CASES: KCase[] = [
  { who: 'Woman, 72', where: 'Japan', took: 'Chaga powder, swallowed', g: '4 to 5 teaspoons a day', time: '6 months', other: 'Liver cancer, part of the liver removed', end: 'Oxalate crystals in the kidney. Needed dialysis, and kidney function did not come back', s: 'Kikuchi and others, Clin Nephrol 2014', u: KIKUCHI },
  { who: 'Man, 49', where: 'South Korea', took: 'Chaga powder, swallowed', g: '3 g a day, then 9 g a day', time: '4 years, then 1 more year', other: 'None found. Normal kidney tests two years earlier', end: 'End-stage kidney disease. Still on dialysis 18 months later', s: 'Lee and others, J Korean Med Sci 2020', u: LEE },
  { who: 'Man, 69', where: 'South Korea', took: 'Chaga powder, swallowed', g: '10 to 15 g a day', time: '3 months', other: 'Also took 500 mg of vitamin C a day', end: 'Acute kidney injury. Dialysis and steroids, kidney function normal again after 1 month', s: 'Kwon and others, Medicine 2022', u: KWON },
]
