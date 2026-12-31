/* Which mushroom stands in for which, by dish. Flavor, texture and use come from the named guides, all read January 1, 2027:
   ATK  America's Test Kitchen, Our Guide to Fresh Mushrooms; Tasting Dried Mushrooms; Porcini versus Shiitake
   MC   Mushroom Council, Versatility in Varieties fact sheet and its cooking methods article
   WF   Whole Foods Market, Guide to Mushrooms
   OM   Oregon Mushrooms product pages */
export const SRC: Record<string, { l: string; u: string }> = {
  ATK: { l: "America's Test Kitchen", u: 'https://www.americastestkitchen.com/articles/1442-our-guide-to-fresh-mushrooms' },
  DRY: { l: "America's Test Kitchen, dried mushrooms", u: 'https://www.americastestkitchen.com/how_tos/5634-tasting-dried-mushrooms' },
  POR: { l: "America's Test Kitchen, porcini versus shiitake", u: 'https://www.americastestkitchen.com/how_tos/6488-mushrooms-porcini-versus-shiitake' },
  MC: { l: 'Mushroom Council', u: 'https://www.mushroomcouncil.com/wp-content/uploads/2025/05/25-MC-2804_MC-Versatility_FactSheet-UPDATED_050225_vF.pdf' },
  WF: { l: 'Whole Foods Market', u: 'https://www.wholefoodsmarket.com/tips-and-ideas/food-guides/mushrooms' },
  OM: { l: 'Oregon Mushrooms', u: 'https://oregonmushrooms.com/product/fresh-yellowfoot-mushrooms/' },
}
export type Dish = 'saute' | 'roast' | 'soup' | 'pasta' | 'raw'
export const DISHES: { k: Dish; l: string }[] = [{ k: 'saute', l: 'Saute or stir-fry' }, { k: 'roast', l: 'Roast or grill' }, { k: 'soup', l: 'Soup or stew' }, { k: 'pasta', l: 'Pasta, risotto or sauce' }, { k: 'raw', l: 'Raw, in a salad' }]

export type Sh = { k: string; name: string; flavor: string; texture: string; src: string; uses: Dish[]; type?: string; price?: string; dried?: boolean }
/** `type` = key in our USDA nutrition data, `price` = key in our seller price data. */
export const SH: Sh[] = [
  { k: 'white', name: 'White button', flavor: 'mild', texture: 'smooth and firm', src: 'ATK', uses: ['saute', 'roast', 'soup', 'pasta', 'raw'], type: 'white' },
  { k: 'cremini', name: 'Cremini (baby bella)', flavor: 'meatier and earthier than white', texture: 'smooth and firm', src: 'ATK', uses: ['saute', 'roast', 'soup', 'pasta', 'raw'], type: 'cremini' },
  { k: 'portobello', name: 'Portobello', flavor: 'robust and earthy', texture: 'dense, like steak', src: 'ATK', uses: ['saute', 'roast'], type: 'portobello' },
  { k: 'shiitake', name: 'Shiitake', flavor: 'nutty and buttery', texture: 'pleasantly chewy', src: 'ATK', uses: ['saute', 'roast', 'soup', 'pasta'], type: 'shiitake', price: 'shiitake' },
  { k: 'oyster', name: 'Oyster', flavor: 'savory, a little briny', texture: 'delicate', src: 'ATK', uses: ['saute', 'soup'], type: 'oyster', price: 'oyster' },
  { k: 'king', name: 'King oyster (king trumpet)', flavor: 'very savory', texture: 'springy and chewy', src: 'ATK', uses: ['saute', 'roast'], type: 'king-oyster', price: 'king-oyster' },
  { k: 'maitake', name: 'Maitake (hen of the woods)', flavor: 'nutty, slightly smoky', texture: 'feathery', src: 'ATK', uses: ['saute', 'roast', 'pasta'], type: 'maitake', price: 'maitake' },
  { k: 'enoki', name: 'Enoki', flavor: 'very mild', texture: 'thin and crisp', src: 'ATK', uses: ['saute', 'soup'], type: 'enoki' },
  { k: 'beech', name: 'Beech (shimeji)', flavor: 'sweet and nutty once cooked', texture: 'crunchy', src: 'MC', uses: ['saute', 'soup', 'pasta'], type: 'beech' },
  { k: 'lions', name: "Lion's mane", flavor: 'mildly sweet', texture: 'tender, like crab', src: 'MC', uses: ['saute', 'roast'], type: 'lions-mane', price: 'lions-mane' },
  { k: 'morel', name: 'Morel', flavor: 'rich and nutty', texture: 'spongy and meaty', src: 'ATK', uses: ['saute', 'pasta'], type: 'morel', price: 'morel' },
  { k: 'chanterelle', name: 'Chanterelle', flavor: 'nutty, almost fruity', texture: 'dense', src: 'ATK', uses: ['saute', 'roast'], type: 'chanterelle', price: 'chanterelle' },
  { k: 'porcini', name: 'Porcini, dried', flavor: 'intense and earthy', texture: 'soft after soaking', src: 'DRY', uses: ['soup', 'pasta'], dried: true },
  { k: 'dshiitake', name: 'Shiitake, dried', flavor: 'meaty, less mushroomy than porcini', texture: 'chewy after soaking', src: 'POR', uses: ['soup', 'pasta', 'saute'], dried: true, price: 'shiitake' },
  { k: 'dmorel', name: 'Morel, dried', flavor: 'mild', texture: 'spongy after soaking', src: 'DRY', uses: ['soup', 'pasta'], dried: true, price: 'morel' },
  { k: 'dchanterelle', name: 'Chanterelle, dried', flavor: 'nutty', texture: 'chewy, needs a longer soak', src: 'DRY', uses: ['soup', 'pasta'], dried: true, price: 'chanterelle' },
  { k: 'dtrumpet', name: 'Black trumpet, dried', flavor: 'smoky and strong', texture: 'thin and chewy', src: 'DRY', uses: ['soup', 'pasta'], dried: true },
  { k: 'yellowfoot', name: 'Yellowfoot', flavor: 'robust', texture: 'thin and hollow', src: 'OM', uses: ['saute'] },
]
export const byKey = (k: string) => SH.find((s) => s.k === k) as Sh

export type Swap = { to: string; why: string; src: string }
/** Best first. `why` says what changes in the dish. */
export const SWAPS: Record<string, Swap[]> = {
  white: [{ to: 'cremini', why: 'Same species, firmer and deeper in flavor.', src: 'MC' }, { to: 'portobello', why: 'The same mushroom left to grow. Chop it and scrape out the black gills so the dish stays light.', src: 'ATK' }, { to: 'oyster', why: 'Milder bite, cooks fast. Add it near the end.', src: 'WF' }, { to: 'beech', why: 'Small and crunchy. Cook it, because raw beech can taste bitter.', src: 'MC' }],
  cremini: [{ to: 'white', why: 'Same species, only milder. Its flavor grows as it browns, so cook it a little longer.', src: 'MC' }, { to: 'portobello', why: 'A cremini that kept growing. Chop it and scrape out the gills.', src: 'MC' }, { to: 'shiitake', why: 'More savory and chewier. Throw the stems away.', src: 'WF' }, { to: 'maitake', why: 'Nutty and feathery, and it crisps at the edges.', src: 'ATK' }],
  portobello: [{ to: 'cremini', why: 'Same mushroom, smaller. Pick the largest caps.', src: 'MC' }, { to: 'king', why: 'Slice lengthwise into planks. It keeps its chew on a grill.', src: 'MC' }, { to: 'shiitake', why: 'Smaller caps, but they grill well and taste more savory.', src: 'MC' }, { to: 'maitake', why: 'Roast a whole cluster flat for a steak-like piece.', src: 'MC' }],
  shiitake: [{ to: 'cremini', why: 'Easy to find and meaty, with less chew. Add a little soy sauce for the missing savor.', src: 'ATK' }, { to: 'dshiitake', why: 'Same mushroom, far stronger. Keep the soaking water for the dish.', src: 'POR' }, { to: 'king', why: 'The closest chew among the fresh ones.', src: 'ATK' }, { to: 'maitake', why: 'Nutty too, with thinner pieces that crisp.', src: 'ATK' }, { to: 'oyster', why: 'Softer and milder, good in a quick stir-fry or soup.', src: 'WF' }],
  oyster: [{ to: 'maitake', why: 'Tears into thin petals the same way.', src: 'MC' }, { to: 'king', why: 'A close relative, but much firmer. Slice it thin.', src: 'ATK' }, { to: 'beech', why: 'Small clusters that hold up in stir-fries and soups.', src: 'MC' }, { to: 'white', why: 'Slice thin. You lose the briny note.', src: 'ATK' }],
  king: [{ to: 'portobello', why: 'Dense enough to grill or sear in thick slices.', src: 'ATK' }, { to: 'shiitake', why: 'Chewy caps, stronger flavor.', src: 'ATK' }, { to: 'lions', why: 'For seafood-style dishes. Both stand in for scallops or crab.', src: 'MC' }, { to: 'oyster', why: 'Same family, thinner and softer.', src: 'ATK' }],
  maitake: [{ to: 'oyster', why: 'Tear into strips and cook hot until the edges crisp.', src: 'MC' }, { to: 'shiitake', why: 'Nutty, but chewier. Slice thin.', src: 'ATK' }, { to: 'cremini', why: 'Meaty and easy to find, without the frilly edges.', src: 'ATK' }],
  enoki: [{ to: 'beech', why: 'Also comes in small bunches. Trim to single stems.', src: 'MC' }, { to: 'oyster', why: 'Tear into thin strips.', src: 'WF' }, { to: 'white', why: 'Cut into matchsticks for a mild taste.', src: 'ATK' }],
  beech: [{ to: 'enoki', why: 'Thinner and milder. Cook it, never raw for anyone at higher risk from Listeria.', src: 'ATK' }, { to: 'oyster', why: 'Good in the same stir-fries and quick soups.', src: 'WF' }, { to: 'white', why: 'Quarter small ones.', src: 'ATK' }],
  lions: [{ to: 'king', why: 'Sear thick rounds like scallops, or shred it with a fork.', src: 'MC' }, { to: 'oyster', why: 'Briny and delicate, good breaded or pan-fried.', src: 'MC' }],
  morel: [{ to: 'dmorel', why: 'Same mushroom out of season. Soak first.', src: 'DRY' }, { to: 'chanterelle', why: 'Also nutty, but denser and without the hollows that hold sauce.', src: 'ATK' }, { to: 'porcini', why: "America's Test Kitchen used morels for porcini in risotto, so it works the other way too. Porcini is stronger, so start with less.", src: 'DRY' }, { to: 'shiitake', why: 'The everyday choice: nutty and chewy.', src: 'ATK' }],
  chanterelle: [{ to: 'yellowfoot', why: 'A thinner relative sold as an alternative.', src: 'OM' }, { to: 'maitake', why: 'Nutty and good in a hot pan or oven.', src: 'ATK' }, { to: 'king', why: 'Dense like chanterelle. You lose the fruity note.', src: 'ATK' }, { to: 'oyster', why: 'Delicate, and much easier to find.', src: 'ATK' }],
  porcini: [{ to: 'dshiitake', why: 'In a soup most tasters liked it better. In a mushroom sauce it lost to porcini.', src: 'POR' }, { to: 'dmorel', why: 'Milder, so use more than the recipe says.', src: 'DRY' }, { to: 'dchanterelle', why: 'Works, but soak it longer because it stays chewy.', src: 'DRY' }, { to: 'dtrumpet', why: 'Smoky and strong, so use less.', src: 'DRY' }],
}

/** Options with no mushroom in them. Glutamate: Umami Information Center, mg per 100 g. Water and sodium: USDA (keys in g6-ingredients.json). */
export const PLANT: { k: string; name: string; job: 'bulk' | 'flavor'; glu?: string; how: string; uses: Dish[] }[] = [
  { k: 'eggplant', name: 'Eggplant', job: 'bulk', how: 'Cube, salt and brown it like mushrooms. Its water content is almost the same.', uses: ['saute', 'roast', 'pasta'] },
  { k: 'zucchini', name: 'Zucchini', job: 'bulk', how: 'Cook hot and fast. It holds even more water than mushrooms.', uses: ['saute', 'roast', 'pasta', 'raw'] },
  { k: 'tofu', name: 'Firm tofu', job: 'bulk', how: 'Press, tear and brown it. It needs a savory partner.', uses: ['saute', 'soup', 'roast'] },
  { k: 'tempeh', name: 'Tempeh', job: 'bulk', how: 'Crumble or slice. Chewy and much drier, so add liquid.', uses: ['saute', 'roast', 'soup'] },
  { k: 'lentils', name: 'Cooked lentils', job: 'bulk', how: 'Replace chopped mushrooms in sauces and stews.', uses: ['soup', 'pasta'] },
  { k: 'driedTomato', name: 'Sun-dried tomatoes', job: 'flavor', glu: '650 to 1,140', how: 'Chop fine and cook into the sauce.', uses: ['pasta', 'soup', 'saute', 'roast'] },
  { k: 'soySauce', name: 'Soy sauce', job: 'flavor', glu: '400 to 1,700', how: 'Start with a teaspoon and leave out other salt.', uses: ['saute', 'soup', 'roast'] },
  { k: 'miso', name: 'Miso', job: 'flavor', glu: '200 to 700', how: 'Stir in at the end, off the heat.', uses: ['soup', 'saute'] },
  { k: 'parmesan', name: 'Parmesan', job: 'flavor', glu: '1,200 to 1,680', how: 'Grate in at the end, or simmer the rind in soup.', uses: ['pasta', 'soup', 'raw', 'roast'] },
]
