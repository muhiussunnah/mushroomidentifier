import raw from '@/lib/data/g6-colors.json'

export type Part = 'cap' | 'gills' | 'whole' | 'underside' | 'stem' | 'bruise' | 'inside'
export type CRow = { id: string; l: string; n: string; p: Part; k: string; w: string; e: string; m: number[]; t: number; st: Record<string, number>; img: boolean; g?: string }
type Raw = { fetched: string; stateFetched: string; states: string[]; colors: Record<string, CRow[]> }
export const colorData = raw as unknown as Raw
export const PART: Record<Part, string> = { cap: 'Cap', gills: 'Gills', whole: 'All over', underside: 'Underside', stem: 'Stem', bruise: 'Where cut or handled', inside: 'Inside' }
export const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const num = (n: number) => n.toLocaleString('en-US')
export const of = (color: string, latin: string) => colorData.colors[color].find((r) => r.l === latin)
export const count = (color: string, latin: string) => num(of(color, latin)?.t ?? 0)
export const best = (m: number[]) => MONTH[m.indexOf(Math.max(...m))]

type Sec = { id: string; h: string; p: string[] }
export type ColorInfo = { name: string; crumb: string; desc: (n: number) => string; intro: string; tip: string; sections: Sec[]; faq: { q: string; a: string }[]; links: [string, string][]; also: string[] }

/** The text that belongs to one color. Counts come from the data file. */
export const COLOR_INFO: Record<string, ColorInfo> = {
  pink: {
    name: 'Pink', crumb: 'Pink Mushrooms',
    desc: (n) => `Pink mushrooms in the US: filter ${n} recorded species by state, month and the part that is pink. Photos, where each one grows, and which ones are poisonous.`,
    intro: 'Dead wood is the best place to look for pink fungi in the US. Pink also fades fast, so a dull tan specimen may have been pink a day earlier.',
    tip: 'Pink gills and a pink spore print are two different clues. Check both.',
    sections: [
      { id: 'balls', h: 'Pink Balls on a Log Are Not a Mushroom', p: ['Small pink balls in a group on a dead log are most often wolf\'s milk, a slime mold. The Missouri Department of Conservation notes that it is not a fungus at all. Each ball is about 3 to 15 millimeters wide.', 'Press a fresh one and a pinkish orange paste comes out, about as thick as toothpaste. Older balls turn gray to brown and hold a fine powder. Nobody eats it, and it does not harm the log.'] },
      { id: 'gills', h: 'Pink Gills in a Lawn or Pasture', p: ['Young meadow mushrooms have bright pink gills that turn chocolate brown. The cap itself is white, so they are not in the finder above. The danger is the white twin: destroying angels grow in grass near trees, and their gills stay white.', 'So never rely on a button that has not opened. Wait for the gill color, dig up the base to look for a sack, and take a spore print. Meadow mushrooms print dark brown. Destroying angels print white.'] },
      { id: 'yard', h: 'A Pink Spike That Smells', p: [`A pink or orange spike with brown slime in mulch is a stinkhorn. The elegant stinkhorn has ${count('pink', 'Mutinus elegans')} US records. It comes up overnight from an egg the size of a grape, and flies carry the slime away.`, 'It is not known to be poisonous to people, but dogs do dig up the eggs. Pick the eggs before they open if the smell bothers you.'] },
    ],
    faq: [
      { q: 'Are pink mushrooms poisonous?', a: 'Some are. The woolly milk cap is pink and upsets the stomach, and several pink amanitas are unsafe. Pink color alone tells you nothing about safety, so name the species first.' },
      { q: 'What mushroom is pink all over?', a: 'The pink oyster is, with a pink cap and pink gills. It is a tropical species that most people see from grow kits. In US woods, pink all over usually means a crust or a jelly like shelf on dead wood.' },
      { q: 'What are the tiny pink balls on my log?', a: 'Most likely wolf\'s milk, a slime mold. Fresh balls hold a pinkish paste and old ones hold gray brown powder.' },
      { q: 'Why did my pink mushroom turn brown?', a: 'Pink pigments fade in sun and with age. Many pink species end up tan or buff within days, which is why a fresh specimen is so much easier to name.' },
    ],
    links: [['/pink-oyster-mushroom-grow-kit', 'pink oyster kits'], ['/stinkhorn-mushroom', 'stinkhorns'], ['/red-mushrooms', 'red mushrooms']],
    also: ['Missouri Department of Conservation on wolf\'s milk|https://mdc.mo.gov/discover-nature/field-guide/wolfs-milk-slime-toothpaste-slime'],
  },
  purple: {
    name: 'Purple', crumb: 'Purple Mushrooms',
    desc: (n) => `Purple mushrooms in the US: filter ${n} recorded species by state, month and the part that is purple. With the blewit and cort check, photos and safety notes.`,
    intro: `Violet toothed polypore is the purple fungus Americans record most, with ${count('purple', 'Trichaptum biforme')} records. The one people hope to find is the blewit, with ${count('purple', 'Collybia nuda')}.`,
    tip: 'Purple is often a sign of a fresh mushroom. The same species can be plain tan a week later.',
    sections: [
      { id: 'blewit', h: 'Blewit or Purple Cort?', p: ['A spore print settles it. Blewits print pale pink to buff. Corts, the genus Cortinarius, print rusty brown.', 'Young corts also have a cobweb of fine threads between the cap edge and the stem, and rust colored spores often stick to what is left of it. Blewits have no web, and their stem is stocky and lilac. Many corts have never been tested, and some brown ones destroy the kidneys, so any purple mushroom with a rusty print goes back on the ground.'] },
      { id: 'fade', h: 'Why Purple Mushrooms Turn Tan', p: ['Drying and sun bleach the color. Amethyst and western purple laccarias lose most of their purple when they dry out, and only the gills keep it. Panus mushrooms start violet and are tan within days.', 'So look at the gills and the newest specimen in the group. If the cap is tan but the gills are still thick and purple, a laccaria is likely.'] },
      { id: 'tree', h: 'Purple Shelves on a Fruit Tree', p: [`A thin violet crust or shelf on a cherry, plum or apple tree can be silver leaf fungus, a tree disease. It has ${count('purple', 'Chondrostereum purpureum')} US records. It enters through fresh cuts, and the leaves of the branch take on a silvery shine.`, 'Prune infected limbs in dry weather and remove the wood. Violet toothed polypore on a dead log is different: it only breaks down wood that has already died.'] },
    ],
    faq: [
      { q: 'Are purple mushrooms poisonous?', a: 'Some are. Lilac bonnet contains muscarine, and several purple corts are untested or harmful. Blewits are eaten when cooked, but only after a pale pink spore print rules out the corts.' },
      { q: 'What purple mushroom grows in leaves in fall?', a: 'Often a blewit: tan to violet cap, lilac gills and a stocky stem in deep leaf litter or compost. Purple corts grow in the same places, so take a spore print.' },
      { q: 'What does it mean when a mushroom has a purple spore print?', a: 'Purple brown to purple black prints point to groups such as Stropharia and Hypholoma. The color of the print has nothing to do with the color of the cap.' },
      { q: 'Is there a purple puffball?', a: 'Yes. The purple spored puffball is white outside and firm white inside when young, then fills with purple powder. It grows in lawns and pastures.' },
    ],
    links: [['/blewit-mushroom', 'blewit guide'], ['/puffball-mushroom-look-alikes', 'puffball look-alikes'], ['/spore-print', 'spore prints']],
    also: [],
  },
  blue: {
    name: 'Blue', crumb: 'Blue Mushrooms',
    desc: (n) => `Blue mushrooms in the US: filter ${n} recorded species by state and month, split into truly blue ones and those that only turn blue when cut. Photos and safety notes.`,
    intro: `Truly blue mushrooms are rare, and one species leads by far: the indigo milk cap, with ${count('blue', 'Lactarius indigo')} US records. Many more only turn blue where you cut or press them.`,
    tip: 'Cut the mushroom in half. Blue on the outside and blue after a cut are two different groups.',
    sections: [
      { id: 'cut', h: 'Why Do Some Mushrooms Turn Blue When Cut?', p: ['Air does it. Many boletes hold pale yellow acids, mainly variegatic and xerocomic acid, that turn blue when a cut lets oxygen in. The bluing bolete uses a different pigment, gyrocyanin, and turns deep blue within seconds.', 'The change says nothing about safety. The bluing bolete is a known edible, while several boletes with red pores that turn blue have made people sick. Use it as one clue for the name, never as a test.'] },
      { id: 'indigo', h: 'How to Confirm an Indigo Milk Cap', p: ['Cut the gills and look for drops of indigo milk. No other common US mushroom has them. The cap shows blue and silvery rings, and wounds slowly turn green.', 'A silvery blue cap with dark red milk under southern pines is a close relative, Lactarius paradoxus. Old indigo caps go gray and green, so check a fresh cut and not the cap alone.'] },
      { id: 'left', h: 'What We Left Out', p: ['Some small brown mushrooms that bruise blue contain psilocybin. They are controlled under US federal law, and they are easy to confuse with deadly galerinas, so they are not in this finder.', 'If a child or pet has eaten a small brown mushroom that stains blue, do not wait for symptoms. Call Poison Control and keep a piece of the mushroom.'] },
    ],
    faq: [
      { q: 'Are blue mushrooms poisonous?', a: 'It depends on the species. Indigo milk caps are eaten in the US and Mexico. Several boletes that turn blue when cut upset the stomach, and small brown mushrooms that bruise blue should be left alone.' },
      { q: 'What is the bluest mushroom in the United States?', a: 'The indigo milk cap has a blue cap, blue gills and blue milk. Cobalt crust is just as bright, but it is a thin layer on the underside of dead wood.' },
      { q: 'What is the blue green stain in rotting wood?', a: 'That is the work of green elfcup fungi. Their threads dye the wood turquoise all year, while the tiny cups themselves show up only in wet weather.' },
      { q: 'Are blue oyster mushrooms really blue?', a: 'Young ones are steel blue to gray blue, above all when they grow cool. They fade to gray and tan as they open. They come from farms and kits, so they are not in this list of wild species.' },
    ],
    links: [['/blue-oyster-mushroom-grow-kit', 'blue oyster kits'], ['/spore-print', 'spore prints'], ['/galerina-marginata', 'deadly galerina']],
    also: ['Tom Volk, University of Wisconsin, on bluing boletes|https://botit.botany.wisc.edu/toms_fungi/jul2003.html'],
  },
  green: {
    name: 'Green', crumb: 'Green Mushrooms',
    desc: (n) => `Green mushrooms in the US: filter ${n} recorded species by state, month and the part that is green. Three of the four most recorded ones are poisonous, one of them deadly.`,
    intro: `Green deserves more care than any other mushroom color. The green spored parasol, with ${count('green', 'Chlorophyllum molybdites')} US records, and the death cap, with ${count('green', 'Amanita phalloides')}, are both on this list.`,
    tip: 'Green gills in a lawn and an olive cap under a tree are the two warning signs to know.',
    sections: [
      { id: 'lawn', h: 'Green Gills in the Lawn', p: ['A big white parasol with gray green gills is the green spored parasol. The University of Florida calls it the most common cause of mushroom poisoning in the United States. It causes hard vomiting and diarrhea within hours.', 'Young ones still have white gills, which is how people get fooled. Leave a cap on white paper overnight. A green spore print is rare among mushrooms and settles the question. Clear these from lawns where children and dogs play.'] },
      { id: 'olive', h: 'An Olive Cap With White Gills', p: ['Stop there and do not taste it. The death cap has a smooth olive to yellow green cap, white gills, a skirt on the stem and a white sack at the base, often hidden in the soil.', 'Green russulas share the cap color but have no skirt and no sack, and their stem snaps like chalk. A sack at the base means the mushroom is not a russula. Dig up the whole base every time.'] },
      { id: 'algae', h: 'Green Shelves Are Often Just Algae', p: ['Many tough shelf fungi look green although they are white or gray. Algae live in the hairs of the cap. Mossy maze polypore and lumpy bracket are the usual cases.', 'Rub the surface with a wet finger. If the green comes off, or sits only in bands near the wood, it is algae and not the color of the fungus.'] },
    ],
    faq: [
      { q: 'Are green mushrooms poisonous?', a: 'Several of the most recorded ones are. The green spored parasol and sulphur tuft cause severe vomiting, and the death cap can kill. Other green species, such as some russulas, are eaten by experts.' },
      { q: 'What white mushroom has green gills?', a: 'The green spored parasol. Its gills start white and turn gray green as the spores ripen. It is common in lawns in the South and in warm summers farther north.' },
      { q: 'What are the green mushrooms growing on my tree?', a: 'Most often a shelf fungus with algae on top, such as mossy maze polypore. The fungus feeds on dead wood, and the algae only use it as a place to grow.' },
      { q: 'Is a green mushroom from the store spoiled?', a: 'Green fuzz on a store mushroom is mold, so throw it away. A faint greenish stain on a saffron milk cap is normal for that species.' },
    ],
    links: [['/chlorophyllum-molybdites', 'green spored parasol guide'], ['/death-cap-mushroom-identification', 'death cap guide'], ['/white-mushrooms-in-yard', 'white mushrooms in the yard']],
    also: ['University of Florida IFAS on the green spored parasol|https://ask.ifas.ufl.edu/publication/PP324'],
  },
  black: {
    name: 'Black', crumb: 'Black Mushrooms',
    desc: (n) => `Black mushrooms in the US: filter ${n} recorded species by state and month, from black trumpets and devil's urns to chaga and black knot. Photos and safety notes.`,
    intro: `Black covers very different things: trumpets people hunt for, jelly on twigs, hoofs on trunks and mushrooms that melt into ink. The black trumpet of the East has ${count('black', 'Craterellus fallax')} US records.`,
    tip: 'Ask what it grows on first. Soil, dead wood and living trees lead to three separate lists.',
    sections: [
      { id: 'trumpet', h: 'Black Trumpet or Devil\'s Urn?', p: [`The season splits them. Devil's urns come up in ${best(of('black', 'Urnula craterium')?.m ?? [1])}, eastern black trumpets peak in ${best(of('black', 'Craterellus fallax')?.m ?? [1])}.`, 'A devil\'s urn is a tough, leathery goblet attached to a buried stick, with a ragged rim. A black trumpet is thin, hollow down to the base and grows from soil and moss near oak and beech. Fresh trumpets smell fruity.'] },
      { id: 'tree', h: 'Black Lumps on Trees', p: ['Chaga is a cracked black mass on a living birch, with rusty orange tissue inside. Black knot is a plant disease that wraps the twigs of cherry and plum trees in hard black swellings.', 'On iNaturalist the two names were swapped on 97 US records. The tree tells you which one you have: birch for chaga, cherry or plum for black knot. A black, cracked shelf on black locust is a third species, cracked cap polypore.'] },
      { id: 'ink', h: 'Mushrooms That Melt Into Black Ink', p: ['Ink caps dissolve on purpose. The gills turn black and liquid from the edge up, which lets the spores drop free. A shaggy mane can go from white to ink in about a day.', 'The gray common ink cap contains coprine, a toxin that makes people ill when alcohol is in the body, even days apart. Leave gray ink caps where they are.'] },
    ],
    faq: [
      { q: 'Are black mushrooms poisonous?', a: 'Few of the common ones are, but some cause trouble. Common ink caps contain coprine, and black saddles need care. Black trumpets are among the best known wild edibles.' },
      { q: 'What is the black fungus used in Chinese cooking?', a: 'That is wood ear, sold dried and almost black. Fresh wood ears are brown and grow on dead branches. "Dried black mushrooms" in recipes usually means shiitake.' },
      { q: 'What are the black fingers growing from the ground?', a: 'Dead man\'s fingers. The clubs are black outside and white inside, and they grow from buried wood or the base of a stump.' },
      { q: 'Why did my mushroom turn black?', a: 'Three reasons are common. Ink caps melt into ink, witch\'s hats blacken where you touch them, and any old mushroom darkens as it rots. A store mushroom that is black and slimy belongs in the trash.' },
    ],
    links: [['/black-trumpet-mushroom', 'black trumpet guide'], ['/black-staining-polypore', 'black staining polypore'], ['/tree-mushroom-identification', 'mushrooms on trees']],
    also: [],
  },
}
