/* Lion's mane cooking data, as each source prints it. All pages read January 1, 2027; raw copies in data/gems7/kc/lions. */
export const SRC = {
  mc: { n: 'Mushroom Council', u: 'https://www.mushroomcouncil.com/varieties/lions-mane/' },
  mcCakes: { n: 'Mushroom Council', u: 'https://www.mushroomcouncil.com/recipes/lions-mane-mushroom-crab-cakes/' },
  mcPrep: { n: 'Mushroom Council', u: 'https://www.mushroomcouncil.com/how-to/prepare/' },
  sh: { n: 'Second Harvest Food Bank of Middle Tennessee', u: 'https://www.secondharvestmidtn.org/wp-content/uploads/2025/10/SauteedLionsManeMushroom_Dinner-1.pdf' },
  ffty: { n: 'Farm Fresh To You', u: 'https://blog.farmfreshtoyou.com/2023/10/lions-mane-mushrooms.html' },
  gro: { n: 'GroCycle', u: 'https://grocycle.com/how-to-cook-lions-mane-mushroom/' },
  smBbq: { n: 'Smallhold', u: 'https://smallhold.com/blogs/recipes-4/bbq-pulled-lion-s-mane-tacos' },
  smTaco: { n: 'Smallhold', u: 'https://smallhold.com/blogs/recipes-5/chipotle-lion-s-mane-tacos' },
  smCut: { n: 'Smallhold', u: 'https://smallhold.com/blogs/recipes/silky-shells-cheese-with-crispy-lions-mane-cutlets' },
  ya: { n: 'Yummy Addiction', u: 'https://yummyaddiction.com/how-to-cook-lions-mane-mushrooms/' },
  sav: { n: 'Saveur', u: 'https://www.saveur.com/roasted-mushrooms-chile-lemon-oil-recipe' },
  cos: { n: 'Cosori', u: 'https://cosori.com/blogs/recipes/lions-mane-mushroom-crab-cakes' },
  bge: { n: 'Big Green Egg', u: 'https://biggreenegg.co.uk/r/fried-lion-s-mane-mushroom-with-spiced-honey-and-foraged-salad' },
  ns: { n: 'North Spore', u: 'https://northspore.com/blogs/the-black-trumpet/how-to-cook-lions-mane-mushrooms' },
  cd: { n: 'Clean and Delicious', u: 'https://cleananddelicious.com/lions-mane-mushroom-recipe/' },
  mdc: { n: 'Missouri Department of Conservation', u: 'https://mdc.mo.gov/discover-nature/field-guide/bearded-tooth' },
  mm: { n: 'Monterey Mushrooms', u: 'https://www.montereymushrooms.com/blog/how-to-cook-mushrooms' },
  atk: { n: "America's Test Kitchen", u: 'https://www.americastestkitchen.com/equipment_reviews/2338-cast-iron-skillets' },
  fbg: { n: 'USDA Food Buying Guide', u: 'https://www.dpi.nc.gov/media/13690/download?attachment' },
} as const
export type SrcKey = keyof typeof SRC

export type LmMethod = { m: string; cut: string; temp: string; min: string; how: string; s: SrcKey }
export const LM_METHODS: LmMethod[] = [
  { m: 'Pan, dry saute then butter', cut: '8 oz, slices 1/4 to 1/2 inch', temp: 'Medium-high', min: 'About 10', how: 'Dry pan a couple of minutes a side, then butter or oil 3 minutes a side', s: 'sh' },
  { m: 'Pan, dry saute then oil', cut: '6 to 8 oz, sliced or shredded', temp: 'Medium', min: '2 to 4 dry, then to golden', how: 'Dry until the edges brown, then soy sauce and oil', s: 'ffty' },
  { m: 'Pan, dry fry then fat', cut: 'Any cut', temp: 'Hot skillet', min: '1 to 2 dry, then to brown', how: 'Dry fry to drive off water, then oil or butter', s: 'gro' },
  { m: 'Pan, oil from the start', cut: '8 oz, torn into 1/4 inch strips', temp: 'Medium-high', min: '3 to 5 before the first stir', how: 'Large pan, let one side brown before you stir', s: 'smBbq' },
  { m: 'Pan, pressed steaks', cut: 'Thick slices', temp: 'Very hot cast iron', min: 'About 10', how: 'Press with a second heavy pan, flip every 2 minutes', s: 'ya' },
  { m: 'Oven roast', cut: '8 oz, bite-size, with vegetables', temp: '425 F', min: '15 to 20', how: 'On a lined baking sheet, tossed in olive oil', s: 'ya' },
  { m: 'Oven roast', cut: '1 1/4 lb mixed mushrooms, equal pieces', temp: '450 F', min: '18 to 20', how: 'One layer on a large rimmed sheet, stir every 5 minutes', s: 'sav' },
  { m: 'Oven roast', cut: '8 oz, floured 1/2 inch slices', temp: '400 F', min: '20 to 25', how: 'Flip halfway, until golden and crisp', s: 'smCut' },
  { m: 'Oven roast', cut: 'Whole or in chunks', temp: 'Not stated', min: '15 to 20', how: 'Tossed with olive oil and seasoning', s: 'gro' },
  { m: 'Air fryer', cut: 'Cakes made from 1 lb, 4 at a time', temp: '385 F', min: '10', how: 'Preheat at 400 F for 4 minutes, spray with oil', s: 'cos' },
  { m: 'Grill, in a skillet on the grid', cut: '2 inch (5 cm) steaks', temp: '482 F (250 C)', min: '4 to 5 a side', how: 'Pressed flat with a weight, lid closed', s: 'bge' },
  { m: 'Grill or broil, any mushroom', cut: 'Large pieces', temp: '4 to 6 inches from the heat', min: '4 to 6 a side', how: 'Brushed with oil. General advice, not tested on lion\'s mane', s: 'mcPrep' },
  { m: 'Simmer, covered', cut: '8 oz, shredded, 2 tbsp water', temp: 'Medium', min: '5 to 10', how: 'Until the mushroom has released its water', s: 'mcCakes' },
  { m: 'Simmer, covered', cut: '1 lb, shredded, with water and salt', temp: 'Low simmer', min: 'About 8', how: 'Then cool and squeeze out the liquid', s: 'cos' },
]

/* Pan math.
   Saveur's test kitchen roasts 1 1/4 lb of mixed mushrooms (8 cups, lion's mane among them) in one layer on a large rimmed baking sheet.
   A half sheet pan is 18 x 13 inches (234 sq in), so one ounce of pieces takes 234 / 20 = 11.7 sq in.
   8 cups (8 x 14.4375 cu in) over 234 sq in is a layer 0.49 inch deep, so the figure stands for pieces about 1/2 inch thick.
   A piece twice as thick covers half the area for the same weight. */
export const SQIN_PER_OZ = 234 / 20
export const BASE_THICK = 0.5
export type Cut = { k: string; l: string; thick: number }
export const CUTS: Cut[] = [{ k: 'torn', l: 'Torn, bite-size pieces', thick: 0.5 }, { k: 'slab', l: 'Slabs, 1/2 inch thick', thick: 0.5 }, { k: 'steak', l: 'Thick steaks, 1 inch', thick: 1 }, { k: 'whole', l: 'Whole heads', thick: 0 }]
export type Pan = { k: string; l: string; area: number }
const round = (d: number) => (Math.PI * d * d) / 4
export const PANS: Pan[] = [
  { k: 'f8', l: 'Skillet, 8 inch flat floor', area: round(8) }, { k: 'f9', l: 'Skillet, 9 inch flat floor', area: round(9) }, { k: 'f10', l: 'Skillet, 10 inch flat floor', area: round(10) },
  { k: 'f11', l: 'Skillet, 11 inch flat floor', area: round(11) }, { k: 'f12', l: 'Skillet or griddle, 12 inch flat floor', area: round(12) }, { k: 'half', l: 'Half sheet pan, 18 x 13 inch (oven)', area: 234 }, { k: 'quarter', l: 'Quarter sheet pan, 13 x 9 inch (oven)', area: 117 },
]

/* Shrink. USDA FoodData Central 1999626: raw lion's mane is 88.57% water. No cooked record exists.
   Low: USDA Food Buying Guide, 1 lb of fresh mushrooms = 0.43 lb cooked, sliced, drained.
   High: the water math. Solids stay, water leaves: cooked = raw x (100 - 88.57) / (100 - W). W = 83.48, the water USDA measured in cooked shiitake (FDC 168437). */
export const YIELD_LOW = 0.43
export const yieldHigh = (rawWater: number, cookedWater: number) => (100 - rawWater) / (100 - cookedWater)
/** Raw ounces per serving: Second Harvest makes 2 servings from 8 oz, GroCycle 4 portions from 16 oz. */
export const OZ_PER_SERVING = 4
