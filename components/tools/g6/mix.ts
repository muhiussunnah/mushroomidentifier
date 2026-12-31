/* Masters mix: recipes as published, read 2027-01-01. Raw pages in data/gems6/grow/mm-*.txt and wc-purdue.txt. */

/** Moisture of the dry pellets as sold: wood pellets, PFI Premium grade limit 8.0%; soy hulls 91% dry matter (WVU Extension). */
export const WOOD_WET = 0.08
export const HULL_WET = 0.09

export const MIX_SRC = {
  grocycle: { n: 'GroCycle', u: 'https://grocycle.com/what-is-masters-mix/' },
  mmo: { n: 'Mushroom Media Online, recipe page', u: 'https://mushroommediaonline.com/make-your-own-masters-mix/' },
  mmoPrep: { n: 'Mushroom Media Online, preparation page', u: 'https://mushroommediaonline.com/masters-mix-preparation/' },
  rootlab: { n: 'Rootlab (lupin hulls)', u: 'https://www.rootlab.com.au/australian-grown-non-gmo-lupin-hull-pellets/' },
  purdue: { n: 'Purdue Extension, Spencer County', u: 'https://extension.purdue.edu/county/spencer/_docs/swinhc/brackney_growing-gourmet-mushrooms.pdf' },
} as const
export type MixKey = keyof typeof MIX_SRC

/** dry = kg of pellets, hulls share of that, water in liters. says = moisture the page states. */
export const RECIPES: { k: MixKey; batch: string; wood: string; dry: number; water: [number, number]; says: string; heat: string }[] = [
  { k: 'grocycle', batch: '1 lb sawdust + 1 lb hulls + 1.4 L water', wood: '50:50', dry: 0.9072, water: [1.4, 1.4], says: '60%', heat: '15 PSI, 2.5 hours, then up to 8 hours to cool' },
  { k: 'mmo', batch: '20 lb oak + 20 lb hulls + 24 to 30 L water', wood: '50:50', dry: 18.144, water: [24, 30], says: '50 to 60%', heat: '15 PSI, 2.5 hours at home, 2.5 to 3 hours in an autoclave' },
  { k: 'mmoPrep', batch: '2.5 kg oak + 2.5 kg hulls, 1.3 L per kg', wood: '50:50', dry: 5, water: [6.5, 6.5], says: 'Field capacity', heat: '15 PSI, 2.5 to 3 hours by bag size' },
  { k: 'rootlab', batch: '525 g wood + 525 g lupin hulls + 2 L water', wood: '50:50', dry: 1.05, water: [2, 2], says: 'Field capacity, 1 to 2 drops', heat: '15 PSI, 2.5 hours' },
  { k: 'purdue', batch: '4 lb wood + 1 lb hulls + 1 gal water + 1/2 cup hydrated lime', wood: '80:20', dry: 2.268, water: [3.785, 3.785], says: '60%', heat: 'No heat: hydrated lime raises the pH instead' },
]
/** Moisture if the pellets were bone dry, and with the water already in them. */
export const wetness = (dry: number, water: number) => ({ plain: water / (dry + water), real: (water + dry * (WOOD_WET + HULL_WET) / 2) / (dry + water) })

export const LB_PER_QT = 2.086
/** Pounds of everything for a target finished weight. m = target moisture, h = share of hulls in the dry mix (as bought). */
export function mixFor(total: number, m: number, h: number) {
  // pellets as bought p: p * (1 - w) = total * (1 - m), w = blended moisture of the pellets
  const w = (1 - h) * WOOD_WET + h * HULL_WET
  const p = (total * (1 - m)) / (1 - w)
  return { wood: p * (1 - h), hull: p * h, water: total - p, dry: total * (1 - m) }
}
