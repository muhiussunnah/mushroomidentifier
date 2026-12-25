/** Tree ratings merged by us from university guides and one spawn producer. 3 best, 2 good, 1 weak, 0 do not use. Letters are the sources. */
export type Rate = { r: 0 | 1 | 2 | 3; s: string; mixed?: boolean }
export type Tree = { n: string; shiitake?: Rate; oyster?: Rate; lion?: Rate; reishi?: Rate }
export const LOG_SRC: Record<string, { n: string; u: string }> = {
  C: { n: 'Cornell and University of Vermont', u: 'https://www.uvm.edu/d10-files/documents/2025-02/ShiitakeGuide-1.pdf' }, F: { n: 'Field and Forest Products', u: 'https://fieldforest.net/on-logs/grow-outdoors/tree-species-suitability-chart/' },
  O: { n: 'Ohio State University', u: 'https://cfaes.osu.edu/fact-sheet/shiitake-mushroom-production-steps-cultivation-and-considerations-production' }, V: { n: 'Virginia Cooperative Extension', u: 'https://www.pubs.ext.vt.edu/ANR/ANR-102/ANR-102.html' },
  N: { n: 'University of New Hampshire', u: 'https://extension.unh.edu/resources/files/Resource002013_Rep2978.pdf' }, M: { n: 'Mississippi State University', u: 'https://extension.msstate.edu/sites/default/files/document/2025-12/M2492_web.pdf' },
  K: { n: 'University of Kentucky', u: 'https://ccd.uky.edu/sites/default/files/2024-11/ccd-cp-079_gourmet-and-medicinal-mushrooms.pdf' }, T: { n: 'University of Tennessee', u: 'https://cpa.tennessee.edu/wp-content/uploads/sites/106/2022/12/CCD_CPA_Mushrooms.pdf' }, R: { n: 'Oregon State University', u: 'http://extension.oregonstate.edu/sites/extd8/files/catalog/auto/EM9364.pdf' },
}
export const TREES: Tree[] = [
  { n: 'Oak, white', shiitake: { r: 3, s: 'CFOVM' }, oyster: { r: 1, s: 'F' }, lion: { r: 2, s: 'KF', mixed: true }, reishi: { r: 3, s: 'KRF' } },
  { n: 'Oak, red, black or pin', shiitake: { r: 3, s: 'CFOVM' }, oyster: { r: 1, s: 'F' }, lion: { r: 2, s: 'KF', mixed: true }, reishi: { r: 3, s: 'KRF' } },
  { n: 'Sugar maple', shiitake: { r: 3, s: 'COFN' }, oyster: { r: 1, s: 'F' }, lion: { r: 3, s: 'FCK' }, reishi: { r: 3, s: 'FKR' } },
  { n: 'Red or silver maple', shiitake: { r: 2, s: 'CFO', mixed: true }, oyster: { r: 2, s: 'F' }, lion: { r: 1, s: 'F' }, reishi: { r: 1, s: 'F' } },
  { n: 'American beech', shiitake: { r: 3, s: 'COFNMV' }, oyster: { r: 1, s: 'F' }, lion: { r: 3, s: 'FCK' }, reishi: { r: 2, s: 'K' } },
  { n: 'Ironwood (hophornbeam)', shiitake: { r: 3, s: 'COFNM' }, oyster: { r: 1, s: 'F' }, lion: { r: 1, s: 'F' } },
  { n: 'Hornbeam (musclewood)', shiitake: { r: 3, s: 'CFNMV' }, lion: { r: 2, s: 'F' } },
  { n: 'Sweetgum', shiitake: { r: 3, s: 'COFVM' }, lion: { r: 1, s: 'F' }, reishi: { r: 2, s: 'F' } },
  { n: 'Alder', shiitake: { r: 3, s: 'F' } },
  { n: 'Pecan', shiitake: { r: 3, s: 'F' } },
  { n: 'Hickory', shiitake: { r: 2, s: 'CV' } },
  { n: 'Birch', shiitake: { r: 2, s: 'CFVN', mixed: true }, oyster: { r: 2, s: 'F' }, lion: { r: 2, s: 'F' } },
  { n: 'Sycamore', shiitake: { r: 2, s: 'FO' }, oyster: { r: 1, s: 'F' } },
  { n: 'Persimmon', shiitake: { r: 2, s: 'FM' }, reishi: { r: 0, s: 'F' } },
  { n: 'Poplar, tulip poplar, cottonwood', shiitake: { r: 1, s: 'COF', mixed: true }, oyster: { r: 3, s: 'FCT' }, lion: { r: 1, s: 'F' } },
  { n: 'Aspen', shiitake: { r: 1, s: 'CONF', mixed: true }, oyster: { r: 3, s: 'F' }, lion: { r: 1, s: 'F' } },
  { n: 'Willow', shiitake: { r: 1, s: 'F' }, oyster: { r: 3, s: 'FCT' } },
  { n: 'Box elder', shiitake: { r: 1, s: 'F' }, oyster: { r: 3, s: 'FCT' }, lion: { r: 1, s: 'F' } },
  { n: 'Magnolia', oyster: { r: 3, s: 'F' } },
  { n: 'Hackberry', oyster: { r: 2, s: 'F' }, lion: { r: 3, s: 'F' } },
  { n: 'Basswood (linden)', oyster: { r: 2, s: 'F' } },
  { n: 'Mulberry', shiitake: { r: 1, s: 'F' }, oyster: { r: 2, s: 'F' } },
  { n: 'Black walnut', shiitake: { r: 1, s: 'FO', mixed: true }, lion: { r: 1, s: 'F' } },
  { n: 'Black cherry', shiitake: { r: 1, s: 'FCO', mixed: true }, oyster: { r: 1, s: 'F' } },
  { n: 'Ash', shiitake: { r: 0, s: 'CO' }, oyster: { r: 1, s: 'F' } },
  { n: 'Elm', shiitake: { r: 0, s: 'CO' }, oyster: { r: 1, s: 'F' } },
  { n: 'Apple and pear', shiitake: { r: 0, s: 'FCO' }, oyster: { r: 0, s: 'F' } },
  { n: 'Pine, spruce, hemlock', shiitake: { r: 0, s: 'CON' } },
]
export const RATE = ['Do not use', 'Weak', 'Good', 'Best']
