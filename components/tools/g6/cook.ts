/* Cooking times as printed by each source, read January 1, 2027. lo/hi = total minutes (both sides added up for grilling and searing). */
export type Method = 'saute' | 'roast' | 'air' | 'grill' | 'boil' | 'steam' | 'micro'
export const METHODS: { k: Method; l: string }[] = [{ k: 'saute', l: 'Saute' }, { k: 'roast', l: 'Roast' }, { k: 'air', l: 'Air fry' }, { k: 'grill', l: 'Grill or broil' }, { k: 'boil', l: 'Boil or simmer' }, { k: 'steam', l: 'Steam' }, { k: 'micro', l: 'Microwave' }]
export type Cook = { m: Method; cut: string; lo: number; hi: number; temp: string; how: string; by: string; u: string }
const MC = 'https://www.mushroomcouncil.com/how-to/prepare/', MCV = 'https://www.mushroomcouncil.com/articles/mouthwatering-methods-for-cooking-every-mushroom-variety/', AMS = 'https://content.govdelivery.com/attachments/USDAAMS/2020/10/13/file_attachments/1569371/4x6%20Mushrooms%20Fact%20Card.pdf', PU = 'https://purdue.edu/foodlink/includes/pubs/Print1perpaper/Vegetables/MUSHROOM.pdf', USU = 'https://extension.usu.edu/nutrition/research/mushrooms.php', VA = 'https://www.va.gov/files/2023-10/Simple%20Guide%20to%20Vegetable%20Preparation.pdf', KS = 'https://www.k-state.edu/lafene/services/nutrition/cooking/Cooking-Vegetables.pdf', BC = 'https://www.bettycrocker.com/Tips/TipsLibrary/Charts-Timetables-Measuring/Fresh-vegetable-cooking-chart', MM = 'https://www.montereymushrooms.com/blog/how-to-cook-mushrooms', LL = 'https://www.loveandlemons.com/roasted-mushrooms/', ATKW = 'https://www.americastestkitchen.com/recipes/1869-sauteed-wild-mushrooms', ATKA = 'https://www.americastestkitchen.com/recipes/14767-air-fryer-roasted-mushrooms-with-shallot-and-thyme', COS = 'https://cosori.com/blogs/blog/air-fryer-cooking-times', BJ = 'https://bluejeanchef.com/uploads/2019/04/BJC_CookingCharts-AirFryer.pdf', WP = 'https://www.wellplated.com/air-fryer-mushrooms/', FR = 'https://www.foodrepublic.com/1320926/simmering-trick-give-mushrooms-savory-boost', NC = 'https://nchfp.uga.edu/how/can/how-do-i-can-vegetables/mushrooms-whole-or-sliced/', NCF = 'https://nchfp.uga.edu/how/freeze/vegetables/freezing-mushrooms/', FD = 'https://www.finedininglovers.com/article/vegetable-cooking-times-heres-cheat-sheet-youve-been-dreaming', UMD = 'https://www.extension.umd.edu/resource/rehydrated-mushrooms'
const B = 'White or cremini', W = 'White or cremini, whole', S = 'White or cremini, sliced'
export const COOK: Cook[] = [
  { m: 'saute', cut: B, lo: 5, hi: 5, temp: '', how: 'Until golden brown', by: 'Purdue Extension', u: PU },
  { m: 'saute', cut: B, lo: 4, hi: 6, temp: '', how: 'Table of vegetable times', by: 'US Department of Veterans Affairs', u: VA },
  { m: 'saute', cut: B, lo: 4, hi: 6, temp: '', how: '1 lb in 1 tbsp butter, stirring often, until tender', by: 'Betty Crocker', u: BC },
  { m: 'saute', cut: B, lo: 11, hi: 11, temp: '', how: '8 oz cremini, 9 minutes covered, then 2 uncovered', by: "America's Test Kitchen", u: ATKW },
  { m: 'saute', cut: B, lo: 14, hi: 14, temp: '', how: 'Single layer, about 7 minutes on each side without moving them', by: 'Monterey Mushrooms', u: MM },
  { m: 'saute', cut: 'Shiitake', lo: 12, hi: 12, temp: '', how: '8 oz, 10 minutes covered, then 2 uncovered', by: "America's Test Kitchen", u: ATKW },
  { m: 'saute', cut: 'Chanterelle', lo: 13, hi: 13, temp: '', how: '8 oz, 10 minutes covered, then 3 uncovered', by: "America's Test Kitchen", u: ATKW },
  { m: 'saute', cut: 'Oyster', lo: 7, hi: 7, temp: '', how: '8 oz, 5 minutes covered, then 2 uncovered', by: "America's Test Kitchen", u: ATKW },
  { m: 'saute', cut: 'Beech (shimeji)', lo: 10, hi: 10, temp: '', how: 'Or until the juices evaporate', by: 'Mushroom Council', u: MCV },
  { m: 'roast', cut: W, lo: 20, hi: 20, temp: '450 F', how: 'Stir now and then until brown', by: 'Mushroom Council', u: MC },
  { m: 'roast', cut: W, lo: 20, hi: 20, temp: '450 F', how: '1 tbsp oil for each 8 oz', by: 'USDA Agricultural Marketing Service', u: AMS },
  { m: 'roast', cut: W, lo: 20, hi: 20, temp: '450 F', how: 'Whole, in a shallow dish', by: 'Purdue Extension', u: PU },
  { m: 'roast', cut: W, lo: 18, hi: 20, temp: '450 F', how: 'Stir halfway', by: 'Love and Lemons', u: LL },
  { m: 'roast', cut: W, lo: 15, hi: 15, temp: '475 F', how: '2 cups with 1 tbsp oil', by: 'Academy of Nutrition and Dietetics', u: KS },
  { m: 'roast', cut: W, lo: 20, hi: 20, temp: '400 F', how: 'Uncovered', by: 'Monterey Mushrooms', u: MM },
  { m: 'roast', cut: W, lo: 25, hi: 25, temp: '400 F', how: 'Table of vegetable times', by: 'US Department of Veterans Affairs', u: VA },
  { m: 'roast', cut: W, lo: 30, hi: 30, temp: '400 F', how: 'Whole, until golden brown', by: 'Utah State University Extension', u: USU },
  { m: 'roast', cut: 'Maitake', lo: 15, hi: 20, temp: '400 F', how: 'Tossed with oil and herbs', by: 'Mushroom Council', u: MCV },
  { m: 'air', cut: W, lo: 10, hi: 16, temp: '400 F', how: '1 lb, 8 to 12 minutes, then 2 to 4 more to brown', by: "America's Test Kitchen", u: ATKA },
  { m: 'air', cut: W, lo: 8, hi: 14, temp: '380 F', how: 'Shake during cooking', by: 'Cosori', u: COS },
  { m: 'air', cut: W, lo: 10, hi: 10, temp: '375 F', how: 'Shake a few times', by: 'Well Plated', u: WP },
  { m: 'air', cut: S, lo: 5, hi: 5, temp: '400 F', how: '1/4 inch slices', by: 'Blue Jean Chef', u: BJ },
  { m: 'grill', cut: 'Portobello and other large caps', lo: 8, hi: 12, temp: '', how: '4 to 6 minutes each side, 4 to 6 inches from the heat', by: 'Mushroom Council', u: MC },
  { m: 'grill', cut: 'Portobello and other large caps', lo: 8, hi: 12, temp: '', how: '4 to 6 minutes each side, brushed with oil', by: 'USDA Agricultural Marketing Service', u: AMS },
  { m: 'grill', cut: 'Portobello and other large caps', lo: 8, hi: 12, temp: '', how: '4 to 6 minutes each side', by: 'Utah State University Extension', u: USU },
  { m: 'boil', cut: B, lo: 5, hi: 10, temp: '', how: 'In salted water, before browning', by: 'Food Republic', u: FR },
  { m: 'boil', cut: B, lo: 5, hi: 5, temp: '', how: 'The step before canning', by: 'National Center for Home Food Preservation', u: NC },
  { m: 'boil', cut: 'Dried mushrooms', lo: 15, hi: 30, temp: '', how: 'Covered, 1 cup of water per 1/2 oz, until tender', by: 'University of Maryland Extension', u: UMD },
  { m: 'steam', cut: S, lo: 3, hi: 3, temp: '', how: 'Before freezing', by: 'National Center for Home Food Preservation', u: NCF },
  { m: 'steam', cut: W, lo: 5, hi: 5, temp: '', how: 'Up to 1 inch across, before freezing', by: 'National Center for Home Food Preservation', u: NCF },
  { m: 'steam', cut: W, lo: 4, hi: 5, temp: '', how: 'Table of vegetable times', by: 'US Department of Veterans Affairs', u: VA },
  { m: 'steam', cut: W, lo: 4, hi: 5, temp: '', how: 'Table of vegetable times', by: 'Fine Dining Lovers', u: FD },
  { m: 'micro', cut: S, lo: 2, hi: 3, temp: 'high', how: 'Covered, stir once, no oil needed', by: 'Mushroom Council', u: MC },
  { m: 'micro', cut: S, lo: 2, hi: 3, temp: 'high', how: '8 oz, thick slices, covered', by: 'USDA Agricultural Marketing Service', u: AMS },
  { m: 'micro', cut: S, lo: 2, hi: 3, temp: 'high', how: 'Covered, stir once', by: 'Purdue Extension', u: PU },
  { m: 'micro', cut: S, lo: 2, hi: 3, temp: 'high', how: 'Covered', by: 'Utah State University Extension', u: USU },
  { m: 'micro', cut: S, lo: 2, hi: 3, temp: 'high', how: 'Covered, stir after a minute', by: 'Monterey Mushrooms', u: MM },
  { m: 'micro', cut: S, lo: 4, hi: 6, temp: '', how: '1 lb, until crisp-tender', by: 'Betty Crocker', u: BC },
]
export const rowsFor = (m: Method, cut?: string) => COOK.filter((r) => r.m === m && (!cut || r.cut === cut))
export const range = (r: Cook[]) => ({ lo: Math.min(...r.map((x) => x.lo)), hi: Math.max(...r.map((x) => x.hi)), n: new Set(r.map((x) => x.by)).size, temps: Array.from(new Set(r.map((x) => x.temp).filter(Boolean))).sort() })
export const span = (lo: number, hi: number) => (lo === hi ? `${lo}` : `${lo} to ${hi}`)
