/* Marinated Whole Mushrooms, the tested recipe of the National Center for Home Food Preservation
   (adapted from the USDA Complete Guide to Home Canning, Agriculture Information Bulletin 539, revised 2015).
   Copied from https://nchfp.uga.edu/how/pickle/vegetable-pickles/marinated-whole-mushrooms/ on January 1, 2027; raw copy in data/gems7/kc/pickled.
   Quantities are for "about 9 half-pints". Nothing here is our own ratio. */
export const NCHFP = 'https://nchfp.uga.edu/how/pickle/vegetable-pickles/marinated-whole-mushrooms/'
export const JARS = 9
export const RECIPE: { k: string; item: string; amount: string; role: string }[] = [
  { k: 'mushroom', item: 'Small whole mushrooms', amount: '7 lb', role: 'Caps under 1 1/4 inch, unopened, stems cut to 1/4 inch' },
  { k: 'lemon', item: 'Bottled lemon juice', amount: '1/2 cup', role: 'Goes into the water the mushrooms simmer in for 5 minutes' },
  { k: 'oil', item: 'Olive or salad oil', amount: '2 cups', role: 'Packing liquid' },
  { k: 'vinegar', item: 'White vinegar, 5 percent', amount: '2 1/2 cups', role: 'Packing liquid. No water is added to it' },
  { k: 'oregano', item: 'Oregano leaves', amount: '1 tbsp', role: 'Seasoning' },
  { k: 'basil', item: 'Dried basil leaves', amount: '1 tbsp', role: 'Seasoning' },
  { k: 'salt', item: 'Canning or pickling salt', amount: '1 tbsp', role: 'Seasoning' },
  { k: 'onion', item: 'Finely chopped onions', amount: '1/2 cup', role: 'Heated to boiling in the oil and vinegar' },
  { k: 'pimento', item: 'Diced pimento', amount: '1/4 cup', role: 'Heated to boiling in the oil and vinegar' },
  { k: 'garlic', item: 'Garlic cloves, cut in quarters', amount: '2 cloves', role: '1/4 clove in each jar' },
  { k: 'pepper', item: 'Black peppercorns', amount: '25', role: '2 to 3 in each jar' },
]
/** Tablespoons (or ounces for the mushrooms) in the full recipe. */
export const BASE = { mushroomOz: 7 * 16, lemon: 8, oil: 32, vinegar: 40, herb: 1, salt: 1, onion: 8, pimento: 4 }
/** Table 1 of the source: minutes in a boiling-water canner, hot pack, half-pints. */
export const PROCESS: { k: string; l: string; min: number }[] = [
  { k: 'a', l: '0 to 1,000 ft', min: 20 }, { k: 'b', l: '1,001 to 3,000 ft', min: 25 }, { k: 'c', l: '3,001 to 6,000 ft', min: 30 }, { k: 'd', l: 'Above 6,000 ft', min: 35 },
]
export const ML_PER_TBSP = 14.787
