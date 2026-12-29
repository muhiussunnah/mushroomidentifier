/**
 * Amazon product library shared by the article boxes (lib/affiliate.ts) and the
 * page-matched cards (lib/affiliate-slots.ts). Every `dp` was read on Amazon when it
 * was added (November 2026). An entry with `search` opens an Amazon search instead.
 */
export const AMAZON_TAG = 'mushroomidentifiers-20'

export type Product = { title: string; by: string; note: string; dp?: string; search?: string; image?: string }

export const BOOKS = {
  stamets: { title: 'Psilocybin Mushrooms of the World', by: 'Paul Stamets', note: 'The standard identification key for this group, with the spore print and bruising checks this guide describes.', dp: '0898158397', image: '/affiliate/stamets.webp' },
  demystified: { title: 'Mushrooms Demystified', by: 'David Arora', note: 'The big reference key for North America. Heavy, but it settles arguments the pocket guides cannot.', dp: '0898151694', image: '/affiliate/demystified.webp' },
  rain: { title: 'All That the Rain Promises and More', by: 'David Arora', note: 'The pocket guide for western mushrooms, small enough to carry.', dp: '0898153883', image: '/affiliate/rain.webp' },
  audubon: { title: 'National Audubon Society Field Guide to North American Mushrooms', by: 'Gary Lincoff', note: 'Photo guide covering the whole continent. The best first book for a beginner.', dp: '0394519922', image: '/affiliate/audubon.webp' },
  upperMidwest: { title: 'Mushrooms of the Upper Midwest', by: 'Teresa Marrone and Kathy Yerich', note: 'Simple photo guide to the common species of Minnesota, Wisconsin, Michigan and Iowa.', dp: '1591934176', image: '/affiliate/upperMidwest.webp' },
  midwest: { title: 'Mushrooms of the Midwest', by: 'Michael Kuo and Andrew Methven', note: 'Deeper regional guide to Midwest species.', dp: '0252079760', image: '/affiliate/midwest.webp' },
  northeast: { title: 'Mushrooms of the Northeast', by: 'Teresa Marrone and Walt Sturgeon', note: 'Simple photo guide to the common species from Pennsylvania to Maine.', dp: '1591935911', image: '/affiliate/northeast.webp' },
  baroni: { title: 'Mushrooms of the Northeastern United States and Eastern Canada', by: 'Timothy Baroni', note: 'Timber Press field guide with full descriptions and look-alikes.', dp: '1604696346', image: '/affiliate/baroni.webp' },
  pnw: { title: 'Mushrooms of the Pacific Northwest, Revised Edition', by: 'Steve Trudell', note: 'Timber Press field guide for Washington, Oregon, Idaho and British Columbia.', dp: '1643260863', image: '/affiliate/pnw.webp' },
  rockies: { title: 'Mushrooms of the Rocky Mountain Region', by: 'Vera Stucky Evenson', note: 'Timber Press field guide for Colorado, Utah, New Mexico and the mountain West.', dp: '1604695765', image: '/affiliate/rockies.webp' },
  southeast: { title: 'Mushrooms of the Southeast', by: 'Todd Elliott and Steven Stephenson', note: 'Timber Press field guide for 13 southern states, from Maryland to Arkansas and Louisiana.', dp: '160469730X', image: '/affiliate/southeast.webp' },
  dk: { title: 'Mushrooms: How to Identify and Gather Wild Mushrooms and Other Fungi', by: 'DK, hardcover', note: 'A home reference to check a find against. Check that it suits your part of the country.', dp: '146540855X', image: '/affiliate/dk.webp' },
  dying: { title: 'How to Forage for Mushrooms without Dying', by: 'Frank Hyman', note: 'A beginner’s guide to 29 wild species. It does not replace a full field guide.', dp: '1635863325', image: '/affiliate/dying.webp' },
  withoutFear: { title: 'Mushrooming Without Fear', by: 'Alexander Schwab', note: 'A beginner’s guide for a careful first season. No book clears a mushroom you picked.', dp: '1602391602', image: '/affiliate/mwf.webp' },
  ggm: { title: 'Growing Gourmet and Medicinal Mushrooms', by: 'Paul Stamets', note: 'A cultivation reference for growers who want to go past kits.', dp: '1580081754', image: '/affiliate/ggm.webp' },
  entangled: { title: 'Entangled Life', by: 'Merlin Sheldrake', note: 'A readable book about how fungi live, feed and connect. For reading, not for identification.', dp: '052551032X', image: '/affiliate/ent.webp' },
} satisfies Record<string, Product>

export const GEAR = {
  loupe: { title: '10x jeweler’s loupe', by: 'Glass 10x hand lens', note: 'Lets you see gill edges, pore size and surface hairs that separate look-alikes.', dp: 'B018V46B4A', image: '/affiliate/loupe.webp' },
  knife: { title: 'Opinel No. 08 mushroom knife', by: 'Curved stainless blade with a boar-bristle brush', note: 'Cuts cleanly and brushes soil off caps so you can see the base and the ring.', dp: 'B000KIMSG6', image: '/affiliate/knife.webp' },
  bag: { title: 'Foldable mesh foraging bag', by: 'Mesh, not plastic', note: 'Keeps finds dry and lets spores fall as you walk. Plastic bags turn mushrooms to mush.', dp: 'B0FPF1J14D', image: '/affiliate/bag.webp' },
  dehydrator: { title: 'Food dehydrator', by: 'Any tray dehydrator with a thermostat', note: 'The simplest way to store a good find. Dried mushrooms keep for a year.', search: 'food dehydrator', image: '/affiliate/dehydrator.webp' },
  oysterKit: { title: 'Oyster mushroom grow kit', by: 'Countertop kit', note: 'Grow the real thing at home and learn its gills and smell before you forage it.', search: 'oyster mushroom grow kit', image: '/affiliate/oysterKit.webp' },
  lionsManeKit: { title: 'Lion’s mane grow kit', by: 'Countertop kit', note: 'A safe way to know this species by sight before you look for it on trees.', search: 'lions mane mushroom grow kit', image: '/affiliate/lionsManeKit.webp' },
  bttrOyster: { title: 'Back to the Roots Organic Oyster Mushroom Grow Kit', by: 'Back to the Roots', note: 'Organic countertop kit. Open it, mist it daily, and the listing promises oyster mushrooms in about 10 days.', dp: 'B00CD0KZ78', image: '/affiliate/oysterKit.webp' },
  nsBlueOyster: { title: 'North Spore Blue Oyster Mushroom Grow Kit, 4 lb', by: 'North Spore', note: 'Larger 4 lb kit with a spray bottle. The listing gives 0.5 to 1.5 lb on the first harvest, with more flushes after.', dp: 'B076VWP33D', image: '/affiliate/blueKit.webp' },
  goldenOyster: { title: 'Organic 4 lb Golden Oyster Mushroom Growing Kit', by: 'Double-sided fruiting kit', note: 'Golden oysters grow in warm rooms and fruit from two sides of the block, per the listing.', dp: 'B0F3JLNN8X', image: '/affiliate/goldKit.webp' },
  inbloomLions: { title: 'inbloom Lion’s Mane Mushroom Growing Kit, 4 lb', by: 'inbloom', note: 'A 4 lb kit with a spray bottle for growing lion’s mane on the counter.', dp: 'B0HFSF6HCK', image: '/affiliate/lionsManeKit.webp' },
  cosori5ss: { title: 'Cosori 5-Tray Stainless Steel Food Dehydrator', by: 'Cosori', note: '3.1 sq ft of drying space on stainless trays. One of the most-reviewed dehydrators on Amazon.', dp: 'B0CHRWLM5Z', image: '/affiliate/dehydrator.webp' },
  cosori10: { title: 'Cosori 10-Tray Stainless Steel Food Dehydrator', by: 'Cosori', note: '7.4 sq ft of drying space for a large harvest or a full season of mushrooms.', dp: 'B0H3PDPV1L', image: '/affiliate/dehydrator.webp' },
  cosoriBudget: { title: 'Cosori 5-Tray BPA-Free Food Dehydrator', by: 'Cosori', note: 'Lower-cost model with temperature control up to 165 F. Enough for a few baskets of mushrooms.', dp: 'B09GFVL7QX', image: '/affiliate/dehydrator.webp' },
  prestoCanner: { title: 'Presto 23-Quart Pressure Canner and Cooker', by: 'Presto', note: 'The kind of pressure canner that National Center for Home Food Preservation guidance calls for when canning mushrooms.', dp: 'B0000BYCFU', image: '/affiliate/canner.webp' },
  microscope: { title: 'AmScope 40X-1000X Compound Microscope', by: 'AmScope', note: 'Magnifies enough to see spores. Some look-alikes can only be separated under a microscope.', dp: 'B00AM5XB5O', image: '/affiliate/microscope.webp' },
  forageKit: { title: 'DRACHENADER Mushroom Foraging Kit', by: 'Bag, knife and brush in one set', note: 'A mesh bag with a mushroom knife and brush. The listing gives a 16 L bag with a phone pocket.', dp: 'B0FPFWRLTS', image: '/affiliate/bag.webp' },
  shiitakePlugs: { title: 'North Spore Organic Shiitake Log Kit, 100 plugs', by: 'Log growing kit', note: '100 log plugs and a drill bit, per the listing. You supply the hardwood logs.', dp: 'B095XMK428', image: '/affiliate/shiitakeLog.webp' },
  lionsPlugs: { title: 'North Spore Organic Lion’s Mane Log Kit, 100 plugs', by: 'Log growing kit', note: 'An outdoor starter kit with 100 plugs. You supply the hardwood logs.', dp: 'B095XPWSJS', image: '/affiliate/shiitakeLog.webp' },
  wineCap: { title: 'North Spore Organic Wine Cap Sawdust Spawn', by: 'For outdoor beds', note: 'Spawn, not a kit. You mix it into wood chips in a garden bed.', dp: 'B0DNGNPVMG', image: '/affiliate/growbag.webp' },
  // Product types: these open an Amazon search, not one listing. Pictures are drawings.
  scale: { title: 'Digital kitchen scale', by: 'Reads in grams and ounces', note: 'Weigh in grams or ounces instead of guessing by the cup or the handful.', search: 'digital kitchen scale grams ounces', image: '/affiliate/scale.webp' },
  compostBag: { title: 'Bagged mushroom compost', by: 'For beds and pots', note: 'Compare bags by cubic feet, not by weight. Wet compost weighs more for the same volume.', search: 'mushroom compost bag', image: '/affiliate/compostBag.webp' },
  spreader: { title: 'Compost and peat moss spreader', by: 'For thin, even layers', note: 'A rolling mesh drum that lays compost thinly over a lawn or bed.', search: 'compost peat moss spreader', image: '/affiliate/spreader.webp' },
  cart: { title: 'Garden dump cart', by: 'For bulk compost', note: 'Moves compost from the driveway to the bed in fewer trips than a bucket.', search: 'garden dump cart', image: '/affiliate/cart.webp' },
  hygrometer: { title: 'Indoor thermometer and hygrometer', by: 'Reads temperature and humidity', note: 'Shows whether a room is warm and damp enough for the species you want to grow.', search: 'indoor thermometer hygrometer', image: '/affiliate/hygrometer.webp' },
  truffleSlicer: { title: 'Truffle slicer', by: 'Adjustable blade', note: 'Shaves thin slices, so a small truffle covers more plates.', search: 'truffle slicer', image: '/affiliate/truffleSlicer.webp' },
  aerator: { title: 'Core lawn aerator', by: 'Pulls plugs of soil', note: 'Lets air and water into packed soil, one of the lasting fixes for a wet lawn.', search: 'manual core lawn aerator', image: '/affiliate/aerator.webp' },
  headlamp: { title: 'Headlamp with a red light mode', by: 'For night walks', note: 'Red light is easier on night vision, which helps when the glow is faint.', search: 'headlamp with red light mode', image: '/affiliate/headlamp.webp' },
  logWax: { title: 'Wax for sealing mushroom logs', by: 'For the drill holes', note: 'Covers each plug so the spawn does not dry out.', search: 'cheese wax for mushroom logs', image: '/affiliate/logWax.webp' },
  vacuumSealer: { title: 'Vacuum sealer', by: 'For dried and frozen mushrooms', note: 'Keeps air and moisture off dried mushrooms and freezer packs. Not for fresh ones in the fridge.', search: 'vacuum sealer', image: '/affiliate/vacuumSealer.webp' },
} satisfies Record<string, Product>

export function amazonUrl(p: Product, subtag: string): string {
  const base = p.dp ? `https://www.amazon.com/dp/${p.dp}` : `https://www.amazon.com/s?k=${encodeURIComponent(p.search || p.title)}`
  const sep = base.includes('?') ? '&' : '?'
  return `${base}${sep}tag=${AMAZON_TAG}&linkCode=ll2&ascsubtag=${encodeURIComponent(subtag)}`
}

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
