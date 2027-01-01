/* Data behind /are-mushrooms-low-fodmap. Plain module for the server page and the client picker.
   Monash statements are from monashfodmap.com public pages only (603 sitemap pages read 2027-01-01, index in
   data/gems7/ks/fodmap/monash_pages_crawled_index.tsv). Lab values are quoted from the papers named. */

export const FOD_CHECKED = '2027-01-01'
export const MONASH_PAGES = 603
export const MONASH_MUSHROOM_PAGES = 26

export const FS = {
  list: 'https://www.monashfodmap.com/about-fodmap-and-ibs/high-and-low-fodmap-foods/',
  soup: 'https://www.monashfodmap.com/recipe/hot-sour-asian-soup/',
  burger: 'https://www.monashfodmap.com/recipe/classic-beef-burger/',
  shop: 'https://www.monashfodmap.com/blog/low-fodmap-shopping-list/',
  micro: 'https://www.monashfodmap.com/blog/can-microwaving-reduce-fodmap-content/',
  polyols: 'https://www.monashfodmap.com/blog/what-are-polyols/',
  processing: 'https://www.monashfodmap.com/blog/food-processing-and-fodmaps-what-you/',
  faq: 'https://www.monashfodmap.com/about-fodmap-and-ibs/frequently-asked-questions/',
  gentle: 'https://www.monashfodmap.com/blog/the-fodmap-gentle-diet/',
  lights: 'https://www.monashfodmap.com/blog/how-traffic-lights-are-determined/',
  jab: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9180291/',
  gao: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7000765/',
  hess: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6213353/',
  yao: 'https://pubmed.ncbi.nlm.nih.gov/23909813/',
  muir: 'https://pubmed.ncbi.nlm.nih.gov/19123815/',
  cut: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9956220/',
  arola: 'https://pubmed.ncbi.nlm.nih.gov/10522609/',
  murray: 'https://pubmed.ncbi.nlm.nih.gov/10884712/',
  dimidi: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10305236/',
}

/* Mannitol by lab measurement, mg per 100 g.
   Fresh and blanched button mushroom: Jablonska-Rys et al. 2022 (Foods), HPLC, fresh mass: 738.43 +/- 26.58 and 543.4 +/- 47.6.
   Shiitake: Gao et al. 2020, 59.27 to 79.43 mg per g of dry weight across five substrates. */
export const MANNITOL = { fresh: 738.43, blanched: 543.4, shiitakeDryLo: 5927, shiitakeDryHi: 7943 }
export const TREHALOSE_FRESH = 116.46
/* Cut-off for sorbitol or mannitol per serve as reported by a 2023 review that cites Varney et al. 2017 (Monash). Secondary source. */
export const CUTOFF_G = 0.2
export const DRIED_SHIITAKE_G = 3.6 // USDA FoodData Central 168436, "1 mushroom"

export type Rating = 'high' | 'low' | 'mid' | 'none'
export type FodRow = { k: string; l: string; rating: Rating; monash: string; serve: string; lab: string; src: { t: string; u: string }[]; note: string }

export const NOT_OPEN = 'Not published openly'

export const FOD_ROWS: FodRow[] = [
  { k: 'button', l: 'White button (champignon), fresh', rating: 'high', monash: 'High FODMAP (mannitol)', serve: NOT_OPEN,
    lab: 'Mannitol 738 mg per 100 g fresh, trehalose 116 mg (Jablonska-Rys 2022)',
    src: [{ t: 'Monash recipe note', u: FS.soup }, { t: 'Monash food list', u: FS.list }, { t: 'Jablonska-Rys 2022', u: FS.jab }],
    note: 'Monash writes that champignon (button) mushrooms are normally high FODMAP, and names mushrooms as a vegetable particularly rich in mannitol. One Monash recipe uses 40 g across 8 serves as an example of reintroducing a small amount.' },
  { k: 'canned', l: 'Champignons canned in brine, drained and rinsed', rating: 'low', monash: 'Low: "they get the green light"', serve: NOT_OPEN,
    lab: 'Water blanching cut mannitol from 738 to 543 mg per 100 g. In brine, mushroom and brine levels were similar by day 2',
    src: [{ t: 'Monash recipe note', u: FS.soup }, { t: 'Monash on processing', u: FS.processing }, { t: 'Jablonska-Rys 2022', u: FS.jab }],
    note: 'Monash says canned mushrooms were tested and get the green light, probably because of processing, and recommends rinsing them. Its recipe uses one 425 g can, drained and washed, for 4 serves. The serving size behind the rating is in the paid app.' },
  { k: 'oyster', l: 'Oyster mushroom, fresh', rating: 'low', monash: 'Low FODMAP', serve: '75 g (2.65 oz), 1 standard serve',
    lab: 'No fresh-weight mannitol figure found in a primary paper',
    src: [{ t: 'Monash shopping list', u: FS.shop }],
    note: 'Oyster mushroom is the only mushroom on the Monash low FODMAP shopping list, under Fungi, in the table headed "Low at 1 standard serve (75g / 2.65oz)". Monash recipes use about 19 to 100 g per serve.' },
  { k: 'micro', l: 'Mushrooms microwaved in water, then rinsed', rating: 'mid', monash: 'Total FODMAPs down 58%, still amber or red', serve: NOT_OPEN,
    lab: '100 g diced, 1,000 W, 60 mL water, 3 minutes gave the largest drop (Monash lab project)',
    src: [{ t: 'Monash blog, 2026', u: FS.micro }],
    note: 'In a Monash lab project, microwaving diced mushrooms in water and rinsing them cut total FODMAPs by 58%. Only chickpeas in that project reached a green rating, so the mushrooms stayed moderate or high. The mushroom type is not stated.' },
  { k: 'shiitake', l: 'Shiitake, fresh or dried', rating: 'none', monash: NOT_OPEN, serve: NOT_OPEN,
    lab: 'Mannitol 59 to 79 mg per g of dry weight, plus trehalose and arabitol (Gao 2020)',
    src: [{ t: 'Gao 2020', u: FS.gao }],
    note: 'Shiitake is not mentioned on any public Monash page we read. A 2020 lab paper measured 59.27 to 79.43 mg of mannitol per gram of dry weight, which works out to roughly 0.2 to 0.3 g in one dried cap of 3.6 g.' },
  { k: 'others', l: 'Cremini, portobello, enoki, king oyster, porcini, lion\'s mane', rating: 'none', monash: NOT_OPEN, serve: NOT_OPEN,
    lab: 'No published mannitol figure found per fresh weight',
    src: [{ t: 'Monash food list', u: FS.list }],
    note: 'None of these is named on a public Monash page. Cremini and portobello are the same species as white button, but Monash has not said openly whether they rate the same, so we do not assume it. The paid Monash app is the place to check.' },
]

/** Milligrams of mannitol in `grams` of food holding `per100` mg per 100 g. */
export const mannitolMg = (grams: number, per100: number) => (grams * per100) / 100
