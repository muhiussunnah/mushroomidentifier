/* Fairy ring growth rates, advice and fungicide ratings as published, read 2027-01-01 (raw: data/gems6/grow/fr-*.txt). */
export const F_SRC = {
  rhs: 'https://www.rhs.org.uk/biodiversity/fairy-rings', gwct: 'https://www.gwct.org.uk/wildlife/species-of-the-month/2012/october', usu: 'https://artsci.usu.edu/herbarium/activities_fun-stuff/fun-facts-about-fungi/fairy-rings',
  il: 'https://extension.illinois.edu/plant-problems/fairy-rings', ram: 'https://archive.org/details/biostor-276989', kai: 'https://archive.org/details/biostor-278929', idaho: 'https://objects.lib.uidaho.edu/uiext/uiext28271.pdf',
  ks: 'https://bookstore.ksre.ksu.edu/pubs/fairy-rings-in-turfgrass_EP155.pdf', nc: 'https://www.turffiles.ncsu.edu/diseases-in-turf/fairy-ring-in-turf/', co: 'https://planttalk.colostate.edu/topics/insects-diseases/1400-21-fairy-rings/',
  wi: 'https://hort.extension.wisc.edu/articles/fairy-rings/', fl: 'https://ask.ifas.ufl.edu/publication/lh046', uc: 'https://ipm.ucanr.edu/agriculture/turfgrass/fairy-ring/', psu: 'https://turfpestlab.psu.edu/pest-profiles/fairy-ring/', ng: 'https://www.nationalgeographic.com/environment/article/mushroom-fungi-mycelium-fairy-rings-myth',
}
/** Inches the edge moves outward in a year. */
export const PACE: Record<string, { n: string; lo: number; hi: number }> = { lawn: { n: 'Usual lawn ring, 6 to 12 in a year', lo: 6, hi: 12 }, slow: { n: 'Slow, dry grassland, 2 to 4 in', lo: 2, hi: 4 }, fast: { n: 'Fast, giant funnel, 10 to 24 in', lo: 10, hi: 24 } }
export const RATES: [string, string, string, string][] = [
  ['University of Illinois', 'Comes back about 1 foot wider, so the edge moves about 6 inches', 'Lawn rings', F_SRC.il],
  ['Bayliss 1911, quoted by Ramaley', '6 to 12 inches', 'Fairy ring mushroom (Marasmius oreades)', F_SRC.ram],
  ['Royal Horticultural Society', 'About 12 inches (30 cm)', 'Lawn rings, UK', F_SRC.rhs],
  ['Game and Wildlife Conservation Trust', 'Up to 12 inches (30 cm)', 'Fairy ring mushroom, UK', F_SRC.gwct],
  ['Utah State University herbarium', 'Up to 8 inches (20 cm)', 'Rings in general', F_SRC.usu],
  ['Ramaley 1916, Colorado', 'Under 4 inches (10 cm)', 'Tricholoma praemagnum, dry plains', F_SRC.ram],
  ['Kaiser 1998, France', '10 to 24 inches (25 to 60 cm)', 'Giant leucopax (Leucopaxillus giganteus)', F_SRC.kai],
]
export type RType = { k: string; n: string; look: string; why: string; todo: [string, string, string][] }
export const TYPES: RType[] = [
  { k: '1', n: 'Dead or brown ring', look: 'Type 1: a band of dead or wilted grass, often next to a dark green band.', why: 'The fungus coats the soil so water runs off, and the grass dies of thirst.', todo: [
    ['Soak the ring and 18 inches on each side, and keep it moist for 4 to 6 weeks.', 'Colorado State', F_SRC.co],
    ['Poke holes with a pitchfork or core aerator, add a soil wetting agent, and water only the ring, every day.', 'University of Florida', F_SRC.fl],
    ['As a last resort, dig out the soil 12 inches deep and 18 inches past each side.', 'University of Idaho', F_SRC.idaho],
  ] },
  { k: '2', n: 'Dark green ring', look: 'Type 2: a band of taller, darker grass, with or without mushrooms.', why: 'The fungus breaks down old wood and thatch and feeds the grass nitrogen.', todo: [
    ['Feed the rest of the lawn with a little nitrogen or iron so the ring blends in.', 'NC State', F_SRC.nc],
    ['Core aerate the lawn once a year and keep it watered.', 'Colorado State', F_SRC.co],
    ['Or wait. Most home lawn rings are only a matter of looks and often fade.', 'University of Wisconsin', F_SRC.wi],
  ] },
  { k: '3', n: 'Mushrooms only', look: 'Type 3: a circle or arc of mushrooms or puffballs in normal grass.', why: 'The fungus is fruiting after rain. The grass is not hurt.', todo: [
    ['Rake up or mow the mushrooms, above all where children or pets play.', 'Kansas State', F_SRC.ks],
    ['Wear gloves and put them in the garbage, because some are poisonous.', 'University of Wisconsin', F_SRC.wi],
    ['Water less often if the spot stays soggy. These rings follow wet spells and poor drainage.', 'NC State', F_SRC.nc],
  ] },
]
/** nc = NC State rating (+ to ++++), ks = Kansas State (0 to 4, L = little data), home = false when NC State marks it as not labeled for home lawns. */
export const FUNG: { n: string; t: string; nc: string; ks: string; days: string; home: boolean }[] = [
  { n: 'Flutolanil', t: 'ProStar, Pedigree', nc: '++++', ks: '3', days: '21 to 30', home: true },
  { n: 'Metconazole', t: 'Tourney', nc: '++++', ks: '3', days: '21', home: true },
  { n: 'Triadimefon', t: 'Bayleton', nc: '++++', ks: '3', days: '14 to 28', home: true },
  { n: 'Penthiopyrad', t: 'Velista', nc: '++++', ks: 'Not rated', days: '14 to 28', home: true },
  { n: 'Azoxystrobin', t: 'Heritage', nc: '+++', ks: '3', days: '14 to 28', home: true },
  { n: 'Pyraclostrobin', t: 'Insignia', nc: '+++', ks: '3', days: '28', home: true },
  { n: 'Fluoxastrobin', t: 'Fame, Disarm', nc: '+++', ks: 'L', days: '21 to 28', home: true },
  { n: 'Polyoxin D', t: 'Affirm, Endorse', nc: '++', ks: '2.5', days: '7', home: true },
  { n: 'Tebuconazole', t: 'Torque, Mirage', nc: '++++', ks: 'L', days: '21 to 28', home: false },
  { n: 'Mefentrifluconazole', t: 'Maxtima', nc: '++++', ks: 'Not rated', days: '28', home: false },
  { n: 'Prothioconazole', t: 'Densicor', nc: '++++', ks: 'Not rated', days: '14 to 28', home: false },
]
/** Radius in feet from an arc: w = straight line between its ends, h = depth of the curve. */
export const arcRadius = (w: number, h: number) => ((w * w) / 4 + h * h) / (2 * h)
