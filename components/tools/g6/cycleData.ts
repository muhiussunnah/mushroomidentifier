/* Life cycle stages and days by species. Every day count was read on 2027-01-01 (raw: data/gems6/grow: lc-*, oy-*, sh-*, lm-*, en-*, wc-nine). */
const pmc = (id: string) => `https://pmc.ncbi.nlm.nih.gov/articles/PMC${id}/`
export const L_SRC = {
  germ: 'https://office2.jmbfs.org/index.php/JMBFS/article/download/8194/2414/30622', uc: 'https://ucanr.edu/sites/default/files/2017-02/256745.pdf',
  straw: pmc('8462683'), husk: pmc('9098300'), shii: pmc('11575786'), lion: pmc('11671258'), lion2: pmc('10432537'), enoki: pmc('5595706'), enoki2: pmc('11122278'), wine: pmc('12917568'),
  corn: 'https://smallfarms.cornell.edu/resources/outdoor-production/', rain: pmc('4624964'), puff: 'https://yardandgarden.extension.iastate.edu/encyclopedia/puffball', prim: pmc('7411738'),
}
export type Stage = { n: string; short: string; what: string; see: string }
export const STAGES: Stage[] = [
  { n: 'Spore', short: 'Spore', what: 'A spore is a single cell with a tough coat and half a set of genes. Wind, rain or an animal carries it. Most land somewhere useless.', see: 'Nothing. One spore is far too small for the eye. A spore print shows millions of them as colored dust.' },
  { n: 'Germination', short: 'Germination', what: 'On damp food the spore swells and pushes out a thin thread called a hypha.', see: 'Still nothing without a microscope.' },
  { n: 'Mycelium', short: 'Mycelium', what: 'Threads branch, meet and join. Two threads that match fuse, and the pair spreads through wood, straw or soil. It digests food outside its body and soaks it up.', see: 'White fuzz or cords in wood, mulch or a grow bag. This is the main body of the fungus.' },
  { n: 'Pinning (primordia)', short: 'Pins', what: 'Fresh air, water and often a drop in temperature tell the threads to knot together. The knots become pins, also called primordia.', see: 'White dots the size of a pinhead.' },
  { n: 'Young mushroom', short: 'Young', what: 'Pins fill with water and stretch. The cap is still closed, and in some species a veil covers the gills.', see: 'A button shape that can double in size in a day or so.' },
  { n: 'Mature mushroom', short: 'Mature', what: 'The cap opens and shows its gills, pores or teeth. On their surface, paired cells mix their genes and make new spores.', see: 'The mushroom you would pick. Growers harvest just before the cap goes flat.' },
  { n: 'Spore release', short: 'Spore release', what: 'Spores shoot off the gills and drift away on the air. The mushroom then rots, while the mycelium lives on and can fruit again.', see: 'Colored dust under the cap, or on the mushroom below it.' },
]
/** d = what we found for stages 1 to 7. null = no figure in the sources we opened. */
export type LSp = { k: string; n: string; d: (string | null)[]; src: [string, string][]; line: string }
export const LSPECIES: LSp[] = [
  { k: 'oyster', n: 'Oyster', d: [null, null, '8 to 15 days to fill the straw', 'Day 20 to 32', 'About 3 days', 'Picked around day 35', null], src: [['Straw trial', L_SRC.straw], ['Coffee husk trial', L_SRC.husk]], line: 'About 5 weeks from spawn to first harvest' },
  { k: 'button', n: 'Button', d: [null, '6 days in the lab', '13 to 20 days in compost', '6 to 12 days after the soil layer goes on', '6 to 15 days', 'Picked 18 to 21 days after the soil layer', null], src: [['University of California', L_SRC.uc], ['Germination study', L_SRC.germ]], line: 'About 4.5 to 6 weeks from spawn to first harvest' },
  { k: 'shiitake', n: 'Shiitake', d: [null, '8 days in the lab', '72 days in oak sawdust', 'Around day 75', 'About 4 days', 'Picked around day 80', null], src: [['Sawdust trial', L_SRC.shii], ['Germination study', L_SRC.germ]], line: 'About 11 weeks on sawdust' },
  { k: 'lion', n: "Lion's mane", d: [null, '9 days in the lab', '30 days, then 10 more to ripen', '7 to 8 days after that', '2 to 12 days', 'Picked around day 47 to 59', null], src: [['Corn cob trial', L_SRC.lion], ['Bamboo trial', L_SRC.lion2], ['Germination study', L_SRC.germ]], line: 'About 7 to 8 weeks from spawn to first harvest' },
  { k: 'enoki', n: 'Enoki', d: [null, null, '36 to 45 days', null, null, 'Day 42 in the fastest bottles', null], src: [['Ramie trial', L_SRC.enoki], ['Bottle trial', L_SRC.enoki2]], line: 'About 6 weeks in bottles, longer in bags' },
  { k: 'wine', n: 'Wine cap', d: [null, null, null, null, null, 'Day 42 to 52 in a greenhouse, 2 to 6 months outdoors', null], src: [['Wood waste trial', L_SRC.wine], ['Cornell', L_SRC.corn]], line: 'Six weeks under cover, 2 to 6 months in a garden bed' },
]
