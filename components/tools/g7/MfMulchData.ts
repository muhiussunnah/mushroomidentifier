/* Hand-checked tables for /artillery-fungus. Every row names the page it was read from on January 1, 2027.
   Raw copies: content workspace, data/gems7/mf/artillery-*. The trial counts themselves live in lib/data/g7-artillery.json. */

export const SRC = {
  caes: 'https://portal.ct.gov/-/media/caes/documents/publications/fact_sheets/plant_pathology_and_ecology/sphaerobolusspptheartilleryfungus040208rpdf.pdf',
  udel: 'https://www.udel.edu/canr/cooperative-extension/fact-sheets/artillery-fungus-mulch/',
  maine: 'https://extension.umaine.edu/ipm/ipddl/publications/5103e/',
  ark: 'https://www.uaex.uada.edu/publications/PDF/FSA-7573.pdf',
  ufl: 'https://ask.ifas.ufl.edu/publication/PP361',
  volk: 'https://botit.botany.wisc.edu/toms_fungi/jul2005.html',
  plos: 'https://doi.org/10.1371/journal.pone.0158277',
  purdue: 'https://www.purdue.edu/uns/html3month/1997/970808.Shotgun.fungi.html',
  nest: 'https://doi.org/10.24266/0738-2898-27.4.238',
  early: 'https://doi.org/10.24266/0738-2898-19.2.89',
}

export type Group = { k: string; name: string; look: string; says: string; n: number; mean: number; min: number; max: number }
export type Mulch = { paper: string; label: string; group: string; note: string; counts: number[]; total: number; top: boolean }
export type FreshRow = { pct: number; cut: number }

/** How far the spore mass travels, as each source words it. */
export const RANGE: { who: string; url: string; far: string; high: string; note: string }[] = [
  { who: 'Connecticut Agricultural Experiment Station (2008)', url: SRC.caes, far: 'Over 20 ft (6 m)', high: 'More than 6 ft (2 m)', note: 'State fact sheet by Sharon M. Douglas' },
  { who: 'Buller, as retold by Leonard and Volk, University of Wisconsin (2005)', url: SRC.volk, far: '18 ft', high: '14 ft', note: 'Early measured records for a fungus 1/8 inch wide' },
  { who: 'Sakes and others, PLoS One (2016)', url: SRC.plos, far: 'Up to 6 m (about 20 ft)', high: 'Not given', note: 'Review of shooting mechanisms. Launch speed about 10 m/s, spore mass 1 mm wide' },
  { who: 'University of Maine Extension', url: SRC.maine, far: 'Up to 20 ft', high: 'Not given', note: 'Force put at 1/10,000 horsepower' },
  { who: 'University of Arkansas Extension (2010)', url: SRC.ark, far: 'More than 15 ft', high: 'Not given', note: 'Wind can add distance' },
  { who: 'University of Delaware Extension (2019, reviewed 2025)', url: SRC.udel, far: 'Several feet', high: 'Not given', note: 'Shot toward any light source' },
]

/** Artillery fungus next to bird's nest fungus. `who` names the source of both cells unless a cell says otherwise. */
export const VERSUS: { what: string; art: string; nest: string; who: string; url: string }[] = [
  { what: 'Genus', art: 'Sphaerobolus', nest: 'Cyathus is the most common', who: 'Arkansas Extension', url: SRC.ark },
  { what: 'Size of the cup', art: 'About 1/10 inch', nest: 'About 1/4 inch', who: 'Arkansas Extension', url: SRC.ark },
  { what: 'What is inside', art: 'One dark spore mass', nest: 'Several "eggs" 1 to 2 mm wide', who: 'Arkansas Extension', url: SRC.ark },
  { what: 'How the spores leave', art: 'The cup builds pressure and fires', nest: 'Falling water drops splash them out', who: 'Arkansas Extension', url: SRC.ark },
  { what: 'Distance', art: 'More than 15 ft', nest: '3 ft or more', who: 'Arkansas Extension', url: SRC.ark },
  { what: 'On siding and cars', art: 'Sticks like glue and can stain for good', nest: 'Sticky and can be hard to remove. Keep mulch 1 ft from the house', who: 'Arkansas Extension, UF/IFAS', url: SRC.ufl },
  { what: 'Mushroom compost in the mulch', art: '40% or more suppressed it', nest: '40% or more cut growth and sporulation', who: 'Penn State field trials', url: SRC.nest },
]
