/* Data and rules behind /moldy-mushrooms. Plain module for the server page and the client checker.
   Sources saved in data/gems7/ks/moldy/ (notes.json holds the exact sentences), read 2027-01-01. */

export const MOLD_CHECKED = '2027-01-01'

export const MS = {
  ncsu: 'https://brunswick.ces.ncsu.edu/2024/09/moldy-foods-use-or-pitch',
  uconn: 'https://extension.uconn.edu/publication/handling-food-with-mold/',
  ucanr: 'https://ucanr.edu/program/uc-master-food-preserver-program/article/mold-cut-or-toss-april-2025',
  ohio: 'https://ohioline.osu.edu/factsheet/hyg-5592',
  oregon: 'https://extension.oregonstate.edu/food/home-food-safety-storage/dates-food-products-what-they-mean',
  ucHandbook: 'https://ucanr.edu/sites/default/files/2014-10/199794.pdf',
  fda: 'https://www.fda.gov/media/80676/download',
  unh: 'https://extension.unh.edu/resource/boosting-quality-safety-specialty-mushrooms-fact-sheet',
  usu: 'https://extension.usu.edu/nutrition/research/mushrooms.pdf',
  iowa: 'https://spendsmart.extension.iastate.edu/produce-item/mushrooms/',
  banerjee: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13111447/',
  castellanos: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8465629/',
  dawadi: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9747598/',
  taparia: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7374911/',
  moayedi: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13413179/',
  ahdbBlotch: 'https://horticulture.ahdb.org.uk/knowledge-library/symptoms-of-bacterial-blotch-on-mushrooms',
  ahdbCobweb: 'https://horticulture.ahdb.org.uk/knowledge-library/fungal-diseases-in-mushrooms-cobweb-disease',
  ahdbGreen: 'https://horticulture.ahdb.org.uk/knowledge-library/trichoderma-aggressivum-in-mushrooms',
  pnw: 'https://pnwhandbooks.org/plantdisease/host-disease/mushrooms-many-genera-bacterial-blotch',
  syzygites: 'https://static1.squarespace.com/static/62958574e32fb90bbef1b24d/t/64be2027d1a56d67df06a5d4/1690181673796/1-SYZYGITES-FACT-SHEET.pdf',
}

export type Level = 'toss' | 'care' | 'keep'
export type Reason = { t: string; who: string; u: string }
export type Sign = { k: string; l: string; short: string; what: string; level: Level; verdict: string; why: Reason }

/* What you see. */
export const SEE: Sign[] = [
  { k: 'fine', l: 'Nothing unusual: firm, dry, even color', short: 'Firm, dry, even color', what: 'A fresh mushroom', level: 'keep', verdict: 'Keep',
    why: { t: 'Utah State University Extension describes good mushrooms as firm, moisture-free but not dry, with unblemished caps and free of mold.', who: 'Utah State University Extension', u: MS.usu } },
  { k: 'color', l: 'Fuzzy spots that are green, grey, black, pink or yellow', short: 'Fuzzy colored spots', what: 'Mold. Green mold on farms is Trichoderma. Cobweb mold turns pink with age, and Syzygites mold goes yellow, then grey', level: 'toss', verdict: 'Toss the whole pack',
    why: { t: 'Soft, moist produce with mold should be thrown out whole, because it can be contaminated below the surface. Cutting an inch around the spot is only for firm, dry foods.', who: 'NC State Extension, citing USDA', u: MS.ncsu } },
  { k: 'white', l: 'White fuzz or cottony web on the cap or stem', short: 'White fuzz or web', what: 'Cannot be told by eye. It may be the mushroom regrowing its own threads, or a mold that starts out white', level: 'toss', verdict: 'Treat as mold: toss',
    why: { t: 'Many websites call white fuzz harmless mycelium, but we found no university or journal source that confirms it for store mushrooms. Growers\' fact sheets describe two molds that begin as white, cottony growth, and one of them, Syzygites, is recorded on packaged mushrooms on the store shelf.', who: 'Mushroom pest and disease fact sheet', u: MS.syzygites } },
  { k: 'slime', l: 'Slimy or sticky film', short: 'Slime', what: 'Bacterial spoilage, mostly Pseudomonas', level: 'toss', verdict: 'Toss',
    why: { t: 'Slime shows that bacteria have multiplied: spoilage is normally noticed at 1 to 10 million organisms per gram, when food turns slimy or smells sour. Oregon State University Extension says food with such spoilage signs should not be eaten.', who: 'UC food safety handbook', u: MS.ucHandbook } },
  { k: 'blotch', l: 'Dark brown spots that are sunken or wet', short: 'Dark, sunken or wet spots', what: 'Bacterial blotch, a mushroom disease caused by Pseudomonas tolaasii and relatives', level: 'care', verdict: 'Toss if wet, slimy or smelly',
    why: { t: 'Blotch shows as small sunken dark brown spots and shortens shelf life. No source we read says whether blotched mushrooms harm people, so judge it as spoilage: a wet or slimy surface means toss. Iowa State University Extension says to avoid mushrooms that have spots or are slimy.', who: 'Taparia 2020', u: MS.taparia } },
  { k: 'bruise', l: 'Dry brown bruises, or an opened cap with dark gills', short: 'Dry bruises, open caps', what: 'Browning from handling and normal aging', level: 'keep', verdict: 'Keep, cook soon',
    why: { t: 'Bruising makes mushroom enzymes turn phenols into dark melanin. A 2022 review reports that damaging mushrooms for 10 seconds changes them as much as storing them for 7 days at 5 °C. Veil opening is a normal stage of maturing.', who: 'Dawadi 2022', u: MS.dawadi } },
  { k: 'dry', l: 'Wrinkled, dry or shriveled', short: 'Wrinkles', what: 'Water loss', level: 'keep', verdict: 'Keep, cook soon',
    why: { t: 'A weight loss of 5 to 10% of fresh weight makes mushrooms wilt. That is drying, not rot. Cook them if they are not slimy and smell normal.', who: 'Castellanos-Reyes 2021', u: MS.castellanos } },
]

/* What you smell. */
export const SMELL: Sign[] = [
  { k: 'earthy', l: 'Earthy, mild or nothing', short: 'Earthy or none', what: 'The normal smell, from eight-carbon compounds such as 1-octen-3-ol', level: 'keep', verdict: 'Keep',
    why: { t: 'Fresh mushroom aroma comes from eight-carbon compounds. Storage shifts the mix toward ethanol, acetaldehyde and sulfur compounds.', who: 'Moayedi 2026', u: MS.moayedi } },
  { k: 'sour', l: 'Sour, sharp or like vinegar', short: 'Sour', what: 'Fermentation and bacterial growth', level: 'toss', verdict: 'Toss',
    why: { t: 'Acetic acid is tied to sour off notes in stored mushrooms, and ethanol is a robust spoilage marker. A sour or putrid odor is one of the two classic spoilage signs.', who: 'Moayedi 2026', u: MS.moayedi } },
  { k: 'fishy', l: 'Fishy, like ammonia, or rotten', short: 'Fishy or ammonia', what: 'Advanced spoilage', level: 'toss', verdict: 'Toss',
    why: { t: 'Pseudomonas spoilage brings slime, discoloration, unpleasant odors and soft spots. We found no paper that names the compound behind a fishy smell in mushrooms. Studies name sulfur compounds, ethanol and acetic acid.', who: 'Banerjee 2026', u: MS.banerjee } },
]

export const STORE = [
  { k: 'fridge', l: 'Fridge, in the store pack or a paper bag' },
  { k: 'sealed', l: 'Fridge, sealed airtight in a bag or box' },
  { k: 'counter', l: 'Left out at room temperature' },
]
export const STATE = [{ k: 'raw', l: 'Raw' }, { k: 'cooked', l: 'Cooked dish or leftovers' }]

/* Days: storage life in the sources. Fridge about 5 to 7 days at 4 °C for button and oyster mushrooms, 3 to 5 for shiitake;
   1 to 3 days at 20 to 25 °C (Castellanos-Reyes 2021, Banerjee 2026). Leftovers 3 to 4 days (Ohio State, citing USDA). */
export const FRIDGE_DAYS = 7
export const COUNTER_DAYS = 1
export const LEFTOVER_DAYS = 4

export type MoldInput = { see: string; smell: string; store: string; state: string; days: number }
const rank: Record<Level, number> = { keep: 0, care: 1, toss: 2 }

/** Verdict = the strictest single sign, with every reason that applies listed under it. */
export function moldVerdict(i: MoldInput): { level: Level; head: string; reasons: Reason[] } {
  const see = SEE.find((x) => x.k === i.see) as Sign, smell = SMELL.find((x) => x.k === i.smell) as Sign
  const reasons: Reason[] = []
  let level = 'keep' as Level
  const add = (l: Level, r: Reason) => { reasons.push(r); if (rank[l] > rank[level]) level = l }
  if (see.k !== 'fine') add(see.level, see.why)
  if (smell.k !== 'earthy') add(smell.level, smell.why)
  if (i.state === 'cooked') {
    if (see.k === 'color' || see.k === 'white') add('toss', { t: 'Moldy cooked food and leftovers go in the bin: they may have bacteria growing along with the mold.', who: 'NC State Extension, citing USDA', u: MS.ncsu })
    if (i.days > LEFTOVER_DAYS) add('toss', { t: `Cooked food should be eaten within 3 to 4 days or frozen. This dish is ${i.days} days old.`, who: 'Ohio State University Extension', u: MS.ohio })
  } else {
    if (i.store === 'counter' && i.days > COUNTER_DAYS) add(i.days > 3 ? 'toss' : 'care', { t: `Mushrooms last only 1 to 3 days at room temperature (20 to 25 °C), and FDA says to keep them at 40 °F or below. These have been out for ${i.days} days.`, who: 'Castellanos-Reyes 2021', u: MS.castellanos })
    if (i.store !== 'counter' && i.days > FRIDGE_DAYS) add('care', { t: `Fridge life is about 5 to 7 days for button and oyster mushrooms and 3 to 5 for shiitake. At ${i.days} days, check every mushroom and cook them today if they pass.`, who: 'Banerjee 2026', u: MS.banerjee })
    if (i.store === 'sealed') add('care', { t: 'Airtight packs trap moisture and use up oxygen. The University of New Hampshire warns that this leads to fermentation and a slimy texture, and that very low oxygen can favor Clostridium botulinum. Move mushrooms to a paper bag or a vented pack.', who: 'UNH Extension', u: MS.unh })
  }
  const head = level === 'toss' ? 'Toss them' : level === 'care' ? 'Check closely. When in doubt, toss' : 'Keep them, and cook soon'
  return { level, head, reasons }
}
