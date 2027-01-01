/* Red, orange and yellow capped mushrooms that get mistaken for "the red one with white spots".
   Hand-checked on January 1, 2027. Each row names the page its features and status were read from (`src`).
   Features drive the checker: cap colors, spots, ring, stem base, underside. No data imports, so the checker can use this file in the browser. */
const W = (s: string) => `https://en.wikipedia.org/wiki/${s}`, MDC = (s: string) => `https://mdc.mo.gov/discover-nature/field-guide/${s}`
export const NAMA = 'https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/'
export type Color = 'red' | 'orange' | 'yellow' | 'pink'
export type Spots = 'white' | 'yellow' | 'none'
export type Ring = 'yes' | 'no'
export type Base = 'bulb' | 'sack' | 'plain'
export type Under = 'gills' | 'pores'
export type RedRow = {
  k: string; name: string; latin: string
  /** Names the record counts are filed under (iNaturalist). */
  taxa: string[]
  color: Color[]; spots: Spots[]; ring: Ring[]; base: Base[]; under: Under
  cap: string; look: string; where: string
  status: 'Poisonous' | 'Do not eat' | 'Not recommended'; why: string
  src: { l: string; u: string }; tox?: { l: string; u: string }
}
export const RED: RedRow[] = [
  { k: 'fly', name: 'Fly agaric', latin: 'Amanita muscaria', taxa: ['Amanita muscaria', 'Amanita chrysoblema'], color: ['red', 'orange', 'yellow'], spots: ['white', 'none'], ring: ['yes'], base: ['bulb'], under: 'gills',
    cap: '2 to 12 inches', look: 'Bright red cap with white warts, white gills, a skirt-like ring and a bulb ringed with scales. Rain and age can fade the red and wash the warts off.', where: 'Temperate and boreal forests, always in partnership with trees.',
    status: 'Poisonous', why: 'Contains ibotenic acid and muscimol. Nausea, vomiting, confusion, convulsions and a deep sleep that can look like a coma.', src: { l: 'Wikipedia, Amanita muscaria', u: W('Amanita_muscaria') }, tox: { l: 'NAMA', u: NAMA } },
  { k: 'yellowfly', name: 'American yellow fly agaric', latin: 'Amanita muscaria var. guessowii', taxa: ['Amanita muscaria guessowii'], color: ['yellow', 'orange'], spots: ['white', 'none'], ring: ['yes'], base: ['bulb'], under: 'gills',
    cap: '2 1/4 to 7 inches', look: 'Bright yellow to yellow-orange cap, more orange toward the center, with cream to pale tan warts. Ring and bulb as in the red form.', where: 'Common in the Northeast, from eastern Canada to North Carolina and west to Michigan.',
    status: 'Poisonous', why: 'A color form of the fly agaric with the same poisons.', src: { l: 'Wikipedia, Amanita muscaria var. guessowii', u: W('Amanita_muscaria_var._guessowii') }, tox: { l: 'NAMA', u: NAMA } },
  { k: 'peach', name: 'Peach-colored fly agaric', latin: 'Amanita persicina', taxa: ['Amanita persicina'], color: ['pink', 'orange'], spots: ['white', 'yellow', 'none'], ring: ['yes', 'no'], base: ['bulb', 'plain'], under: 'gills',
    cap: '1 1/2 to 5 inches', look: 'Melon pink to peach-orange cap with thin, pale yellowish to tan warts. The ring is fragile and often missing, and the rings of veil on the bulb may be missing too.', where: 'Common in the Southeast, from Texas to Georgia and north to New Jersey, with pine and oak.',
    status: 'Poisonous', why: 'Holds ibotenic acid and muscimol like the fly agaric.', src: { l: 'Wikipedia, Amanita persicina', u: W('Amanita_persicina') } },
  { k: 'ringless', name: 'Ringless false fly agaric', latin: 'Amanita parcivolvata', taxa: ['Amanita parcivolvata'], color: ['red', 'orange'], spots: ['white', 'yellow', 'none'], ring: ['no'], base: ['plain'], under: 'gills',
    cap: '1 to 4 1/2 inches', look: 'Bright red cap with pale yellow to white warts and a lined edge. No ring. The stem has yellowish powder instead of a sack or scaly bulb.', where: 'Occasional to common in the Southeast, mostly in oak woods.',
    status: 'Do not eat', why: 'Our source gives no edibility. It is an amanita, and the deadly species belong to the same genus.', src: { l: 'Wikipedia, Amanita parcivolvata', u: W('Amanita_parcivolvata') } },
  { k: 'patches', name: 'Yellow patches', latin: 'Amanita flavoconia', taxa: ['Amanita flavoconia'], color: ['orange', 'yellow'], spots: ['yellow', 'none'], ring: ['yes'], base: ['bulb'], under: 'gills',
    cap: '1 to 3 inches', look: 'Orange to yellow cap with yellow patches, not white ones. Skirt-like ring, bulb with crumbling yellow bits.', where: 'Common in eastern woods, June to November in Missouri.',
    status: 'Do not eat', why: 'Edibility not established. It resembles other amanitas, some of them deadly.', src: { l: 'Missouri Dept. of Conservation, yellow patches', u: MDC('yellow-patches') } },
  { k: 'frost', name: "Frost's amanita", latin: 'Amanita frostiana', taxa: ['Amanita frostiana'], color: ['red', 'orange', 'yellow'], spots: ['yellow', 'white', 'none'], ring: ['yes'], base: ['bulb'], under: 'gills',
    cap: '1 to 3 inches', look: 'Small. Yellow to golden orange or scarlet cap with a lined edge and yellow to cream flakes. Lasting ring, white bulb with a collar.', where: 'Eastern North America.',
    status: 'Poisonous', why: 'Listed with the fly agaric group for ibotenic acid and muscimol.', src: { l: 'Wikipedia, Amanita frostiana', u: W('Amanita_frostiana') }, tox: { l: 'NAMA', u: NAMA } },
  { k: 'sunshine', name: 'Sunshine amanita', latin: 'Amanita aprica', taxa: ['Amanita aprica'], color: ['yellow', 'orange'], spots: ['white', 'none'], ring: ['yes', 'no'], base: ['bulb', 'plain'], under: 'gills',
    cap: 'not given by our source', look: 'Yellow to orange cap with whitish warty patches, pale gills and stem. A ring may be present, mostly on young ones.', where: 'Pacific Northwest, with Douglas fir and pines.',
    status: 'Poisonous', why: 'Listed with the fly agaric group for ibotenic acid and muscimol.', src: { l: 'Wikipedia, Amanita aprica', u: W('Amanita_aprica') }, tox: { l: 'NAMA', u: NAMA } },
  { k: 'caesar', name: "Jackson's slender Caesar", latin: 'Amanita jacksonii', taxa: ['Amanita jacksonii'], color: ['red', 'orange'], spots: ['none'], ring: ['yes'], base: ['sack'], under: 'gills',
    cap: '3 to 4 1/2 inches', look: 'Brilliant red or orange cap that fades to yellow at the lined edge, with no warts. Yellow gills, yellow stem, and a large white sack at the base.', where: 'Eastern North America, from Quebec to Mexico.',
    status: 'Not recommended', why: 'It can be confused with the fly agaric and the death cap, so it is not on our edible list.', src: { l: 'Wikipedia, Amanita jacksonii', u: W('Amanita_jacksonii') } },
  { k: 'russula', name: 'Emetic russula (sickener)', latin: 'Russula emetica and other red russulas', taxa: ['Russula emetica'], color: ['red', 'pink'], spots: ['none'], ring: ['no'], base: ['plain'], under: 'gills',
    cap: '1 to 4 inches', look: 'Evenly red cap with no warts, white gills and a white stem that snaps like chalk. No ring, no bulb, no sack.', where: 'On moss and in mixed woods, July to October in Missouri.',
    status: 'Poisonous', why: 'Causes vomiting. There are many red russulas and they are hard to tell apart.', src: { l: 'Missouri Dept. of Conservation, emetic russula', u: MDC('emetic-russula') } },
  { k: 'bolete', name: "Frost's bolete", latin: 'Exsudoporus frostii', taxa: ['Exsudoporus frostii'], color: ['red'], spots: ['none'], ring: ['no'], base: ['plain'], under: 'pores',
    cap: '2 to 6 inches', look: 'Blood red, sticky cap. Deep red pores instead of gills, a red stem with raised webbing, and every part bruises blue.', where: 'Scattered on the ground in oak woods, June to October in Missouri.',
    status: 'Not recommended', why: 'It could be confused with poisonous red-pored boletes.', src: { l: "Missouri Dept. of Conservation, Frost's bolete", u: MDC('frosts-bolete') } },
  { k: 'chip', name: 'Redlead roundhead', latin: 'Leratiomyces ceres', taxa: ['Leratiomyces ceres'], color: ['red', 'orange'], spots: ['white', 'none'], ring: ['yes', 'no'], base: ['plain'], under: 'gills',
    cap: '3/4 to 2 1/2 inches', look: 'Small, bright red to orange cap with white flecks of veil at the edge when young. Gills turn purple-brown. Thin ring that is often gone.', where: 'In groups on wood chips and lawns.',
    status: 'Do not eat', why: 'Our source gives no edibility.', src: { l: 'Wikipedia, Leratiomyces ceres', u: W('Leratiomyces_ceres') } },
]
export const COLORS: { k: Color; l: string }[] = [{ k: 'red', l: 'Red' }, { k: 'orange', l: 'Orange or orange-red' }, { k: 'yellow', l: 'Yellow' }, { k: 'pink', l: 'Pink or peach' }]
export const SPOTS: { k: Spots; l: string }[] = [{ k: 'white', l: 'White or cream spots' }, { k: 'yellow', l: 'Yellow spots' }, { k: 'none', l: 'No spots' }]
export const bad = (s: string) => s === 'Poisonous'
