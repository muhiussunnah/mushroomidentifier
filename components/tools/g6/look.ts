/** Content of the look-alike pages. Counts come from g6-look.json (iNaturalist name swaps, United States); features from the sources listed on each page. */
import raw from '@/lib/data/g6-look.json'
import type { Faq } from '@/components/tools/ui'

export type Eat = 'Deadly' | 'Poisonous' | 'Not eaten' | 'Caution' | 'Eaten'
export type Q = { id: string; label: string; o: [string, string][] }
export type LSp = { l: string; n: string; eat: Eat; tell: string; a: Record<string, string[]>; guide?: string }
export type Topic = {
  name: string; one: string; crumb: string; guide: string; guideText: string; near: [string, string][]
  desc: string; intro: [string, string]; take: [string, string][]; qs: Q[]; sp: LSp[]
  sections: { id: string; h: string; p: string[] }[]; faq: Faq[]; also: string[]
}
export const lookData = raw as unknown as {
  fetched: string; monthsFetched: string; states: string[]
  topics: Record<string, { obs: number; swaps: number; n: Record<string, number> }>
  sp: Record<string, { id: string; img: boolean; us: number[]; st: Record<string, number[]> }>
  hub: { k: string; name: string; latin: string; obs: number; top: { n: string; l: string; c: number; e: string }[]; tox: { n: string; l: string; c: number } | null }[]
}
export const swaps = (t: string, l: string) => lookData.topics[t].n[l] ?? 0
export const num = (n: number) => n.toLocaleString('en-US')
const s = (t: string, l: string) => num(swaps(t, l))
const obs = (t: string) => num(lookData.topics[t].obs)

const chicken: Topic = {
  name: 'Chicken of the woods', one: 'chicken of the woods', crumb: 'Chicken of the Woods Look-Alikes', guide: '/laetiporus-sulphureus', guideText: 'chicken of the woods guide', near: [['/hen-of-the-woods-vs-chicken-of-the-woods', 'Hen vs chicken of the woods'], ['/chicken-of-the-woods-map', 'Season map']],
  desc: `Chicken of the woods look-alikes ranked by real mix-ups: Berkeley's polypore leads with ${s('chicken', 'Bondarzewia berkeleyi')}. Five-question checker, plus the poisonous twin that has gills.`,
  intro: ['Turn it over: chicken of the woods has tiny pores and never has gills.', `The poisonous look-alike people worry about, the jack-o'-lantern, has sharp orange gills. But in ${obs('chicken')} US records, the names most often swapped with chicken of the woods belong to two other big polypores, not to anything poisonous.`],
  take: [['Mixed up most:', `Berkeley's polypore (${s('chicken', 'Bondarzewia berkeleyi')} times) and black-staining polypore (${s('chicken', 'Meripilus sumstinei')} times).`], ['The poisonous one:', `jack-o'-lantern, swapped ${s('chicken', 'Omphalotus illudens')} times. It has gills.`], ['Fastest check:', 'no gills, no teeth, no black stain where you press it, and bright yellow or orange.'], ['On a conifer or eucalyptus?', 'Those trees carry other Laetiporus species, and the severe reactions on record are mostly linked to conifers. Leave them.']],
  qs: [
    { id: 'under', label: 'What is on the underside?', o: [['pores', 'Tiny pores, like pinpricks'], ['maze', 'Large or maze-like pores'], ['gills', 'Gills, like blades'], ['teeth', 'Hanging teeth']] },
    { id: 'color', label: 'What color is the top?', o: [['orange', 'Yellow to bright orange'], ['pale', 'Cream or white'], ['brown', 'Gray, tan or brown']] },
    { id: 'where', label: 'Where does it grow?', o: [['trunk', 'On a trunk, log or stump'], ['base', 'On the ground at a tree']] },
    { id: 'press', label: 'Press or cut it. What happens?', o: [['none', 'No real change'], ['black', 'Turns gray, then black'], ['dark', 'Turns dark brown or pink']] },
    { id: 'top', label: 'How does the top feel?', o: [['smooth', 'Smooth to suede-like'], ['hairy', 'Clearly hairy or fuzzy']] },
  ],
  sp: [
    { l: 'Laetiporus sulphureus', n: 'Chicken of the woods', eat: 'Eaten', tell: 'Soft yellow to orange shelves, tiny yellow or white pores, white flesh that does not stain.', a: { under: ['pores'], color: ['orange'], where: ['trunk', 'base'], press: ['none'], top: ['smooth'] }, guide: '/laetiporus-sulphureus' },
    { l: 'Bondarzewia berkeleyi', n: "Berkeley's polypore", eat: 'Caution', tell: 'Cream to tan caps as wide as a plate, white pores, on the ground at the foot of an oak. Tough and bitter with age.', a: { under: ['pores', 'maze'], color: ['pale', 'brown'], where: ['base'], press: ['none'], top: ['smooth', 'hairy'] } },
    { l: 'Meripilus sumstinei', n: 'Black-staining polypore', eat: 'Caution', tell: 'Gray-tan fans at a tree base. White pores and edges turn black where you touch them.', a: { under: ['pores'], color: ['brown', 'pale'], where: ['base'], press: ['black'], top: ['smooth'] }, guide: '/black-staining-polypore' },
    { l: 'Grifola frondosa', n: 'Hen of the woods', eat: 'Eaten', tell: 'Dozens of small gray-brown, spoon-shaped caps from one thick base.', a: { under: ['pores'], color: ['brown'], where: ['base'], press: ['none'], top: ['smooth'] }, guide: '/hen-of-the-woods-mushroom' },
    { l: 'Pleurotus citrinopileatus', n: 'Golden oyster', eat: 'Eaten', tell: 'Bright yellow clusters, but with white gills running down the stems.', a: { under: ['gills'], color: ['orange'], where: ['trunk'], press: ['none'], top: ['smooth'] }, guide: '/golden-oyster-mushroom' },
    { l: 'Climacodon septentrionalis', n: 'Northern tooth', eat: 'Not eaten', tell: 'Huge cream shelves high on a living maple, with soft teeth underneath.', a: { under: ['teeth'], color: ['pale'], where: ['trunk'], press: ['none'], top: ['smooth', 'hairy'] } },
    { l: 'Phaeolus schweinitzii', n: "Dyer's polypore", eat: 'Not eaten', tell: 'Fuzzy brown disk with a yellow edge, at the base of a pine or other conifer. Yellow-green pores bruise dark brown.', a: { under: ['maze', 'pores'], color: ['brown', 'orange'], where: ['base'], press: ['dark'], top: ['hairy'] } },
    { l: 'Omphalotus illudens', n: "Jack-o'-lantern", eat: 'Poisonous', tell: 'Orange caps with stems, and sharp orange gills that run down the stem. In clusters at stumps and roots.', a: { under: ['gills'], color: ['orange'], where: ['trunk', 'base'], press: ['none'], top: ['smooth'] }, guide: '/omphalotus-illudens' },
    { l: 'Phyllotopsis nidulans', n: 'Mock oyster', eat: 'Not eaten', tell: 'Small fuzzy orange fans with orange gills and a foul smell, on dead logs.', a: { under: ['gills'], color: ['orange'], where: ['trunk'], press: ['none'], top: ['hairy'] }, guide: '/false-oyster-mushroom' },
    { l: 'Abortiporus biennis', n: 'Blushing rosette', eat: 'Not eaten', tell: 'Lumpy white to tan rosette with maze-like pores. Bruises pinkish.', a: { under: ['maze'], color: ['pale', 'brown'], where: ['base'], press: ['dark'], top: ['hairy', 'smooth'] } },
    { l: 'Hapalopilus rutilans', n: 'Tender nesting polypore', eat: 'Poisonous', tell: 'Small, dull cinnamon brackets on dead branches, never bright yellow. Contains polyporic acid, a nerve poison.', a: { under: ['pores'], color: ['brown'], where: ['trunk'], press: ['none'], top: ['smooth'] } },
  ],
  sections: [
    { id: 'gills', h: 'Is It Chicken of the Woods If It Has Gills?', p: [`No. Chicken of the woods belongs to the polypores, so its underside is covered in pores so small you may need to look closely. A bright orange mushroom with gills on wood is something else: most likely a jack-o'-lantern, a mock oyster or a golden oyster.`, `This is the one check that keeps a beginner out of hospital, because the jack-o'-lantern is the only bright orange, common and clearly poisonous species in the table below.`] },
    { id: 'trees', h: 'Which Trees Make Chicken of the Woods Riskier?', p: ['The eastern species, Laetiporus sulphureus and Laetiporus cincinnatus, grow on hardwoods, mostly oak. In the West, Laetiporus conifericola grows on conifers and Laetiporus gilbertsonii on oak and eucalyptus. The University of Florida extension service reports that raw or undercooked pieces cause stomach trouble and that some people are allergic, whatever the species. Severe reactions in older reports are now often put down to species on hemlock and other conifers.', 'So name the tree before you name the mushroom, and cook any piece all the way through. If you cannot tell what the tree is, that is a good reason to leave the find where it is.'] },
  ],
  faq: [
    { q: 'What is the poisonous look-alike of chicken of the woods?', a: `The jack-o'-lantern (Omphalotus illudens in the East, Omphalotus olivascens in California). It is orange and grows in clusters on wood, but it has sharp gills and a stem. It causes hours of vomiting and cramps.` },
    { q: 'What mushroom is most often confused with chicken of the woods?', a: `Berkeley's polypore. On iNaturalist the two names were given to the same US record ${s('chicken', 'Bondarzewia berkeleyi')} times, more than any other pair.` },
    { q: 'Can chicken of the woods be white?', a: 'Yes. The species that grows at the base of oaks, Laetiporus cincinnatus, has white pores and a paler, peach-colored top. Old specimens of any species fade to chalky white and are no longer good to eat.' },
    { q: 'Does chicken of the woods turn black when touched?', a: 'No. A gray-tan polypore whose pores turn black under your thumb is the black-staining polypore.' },
    { q: 'Is there a deadly look-alike?', a: 'None of the species in our table is known for killing people, but the jack-o\'-lantern and the tender nesting polypore are poisonous. Never use that as a reason to skip a full identification.' },
  ],
  also: ['The Missouri Department of Conservation field guide|https://mdc.mo.gov/discover-nature/field-guide/berkeleys-polypore', 'University of Florida IFAS on Laetiporus|https://ask.ifas.ufl.edu/publication/PP358'],
}

const hen: Topic = {
  name: 'Hen of the woods', one: 'hen of the woods', crumb: 'Hen of the Woods Look-Alikes', guide: '/hen-of-the-woods-mushroom', guideText: 'hen of the woods guide', near: [['/hen-of-the-woods-vs-chicken-of-the-woods', 'Hen vs chicken of the woods']],
  desc: `The black-staining polypore is mistaken for hen of the woods ${s('hen', 'Meripilus sumstinei')} times in iNaturalist records. See all eight look-alikes, a quick checker and when each one is out.`,
  intro: ['Press the white pores with your thumb and wait five minutes: if they turn black, it is not hen of the woods.', `That is the black-staining polypore, by far the most common mix-up. The two names met on the same US record ${s('hen', 'Meripilus sumstinei')} times, more than all the other look-alikes in our table together.`],
  take: [['Mixed up most:', `black-staining polypore, ${s('hen', 'Meripilus sumstinei')} times out of ${obs('hen')} records.`], ['Best clue without touching:', 'cap size. Hen caps are small, about 1 to 3 inches, and there are dozens of them.'], ['Best clue on the calendar:', 'the black-staining polypore peaks in summer, hen of the woods in fall.'], ['Poison risk:', 'none of the eight is known as deadly, but tough old polypores and raw pieces upset stomachs.']],
  qs: [
    { id: 'under', label: 'What is on the underside?', o: [['pores', 'Small white pores'], ['gills', 'Gills, like blades'], ['folds', 'No separate underside, only folds']] },
    { id: 'size', label: 'How big is each cap?', o: [['small', 'Small, up to 3 inches, dozens of them'], ['big', 'Large, 3 to 12 inches, only a few']] },
    { id: 'press', label: 'Press the pores and wait 5 minutes', o: [['none', 'No change, or light brown'], ['black', 'Turns black']] },
    { id: 'color', label: 'What color is the top?', o: [['gray', 'Gray to brown'], ['cream', 'Cream to pale tan'], ['orange', 'Yellow to orange'], ['bands', 'Thin bands of several colors']] },
  ],
  sp: [
    { l: 'Grifola frondosa', n: 'Hen of the woods', eat: 'Eaten', tell: 'Dozens of small gray-brown, spoon-shaped caps from one thick white base, at the foot of an oak in fall.', a: { under: ['pores'], size: ['small'], press: ['none'], color: ['gray'] }, guide: '/hen-of-the-woods-mushroom' },
    { l: 'Meripilus sumstinei', n: 'Black-staining polypore', eat: 'Caution', tell: 'Fewer, wider fans, 2 to 8 inches each. Edges and pores turn black when handled.', a: { under: ['pores'], size: ['big'], press: ['black'], color: ['gray', 'cream'] }, guide: '/black-staining-polypore' },
    { l: 'Laetiporus sulphureus', n: 'Chicken of the woods', eat: 'Eaten', tell: 'Bright yellow to orange, thick and soft, with yellow or white pores.', a: { under: ['pores'], size: ['big'], press: ['none'], color: ['orange'] }, guide: '/laetiporus-sulphureus' },
    { l: 'Trametes versicolor', n: 'Turkey tail', eat: 'Not eaten', tell: 'Paper-thin, leathery fans with colored bands, on dead wood and never in a fleshy clump.', a: { under: ['pores'], size: ['small'], press: ['none'], color: ['bands'] }, guide: '/trametes-versicolor-turkey-tail' },
    { l: 'Bondarzewia berkeleyi', n: "Berkeley's polypore", eat: 'Caution', tell: 'Cream caps 3 to 12 inches wide and thick, with wide angular pores.', a: { under: ['pores'], size: ['big'], press: ['none'], color: ['cream'] } },
    { l: 'Desarmillaria caespitosa', n: 'Ringless honey mushroom', eat: 'Caution', tell: 'A cluster of honey-brown caps on stems, with gills.', a: { under: ['gills'], size: ['small'], press: ['none'], color: ['gray', 'orange'] }, guide: '/honey-mushroom-identification-guide' },
    { l: 'Polyporus umbellatus', n: 'Umbrella polypore', eat: 'Eaten', tell: 'Round caps with a dimple in the middle, each on its own stem like a small umbrella. Usually out in early summer.', a: { under: ['pores'], size: ['small'], press: ['none'], color: ['gray', 'cream'] } },
    { l: 'Sparassis spathulata', n: 'Eastern cauliflower mushroom', eat: 'Eaten', tell: 'Flat, ribbon-like cream folds with no pores you can see.', a: { under: ['folds'], size: ['small'], press: ['none'], color: ['cream'] }, guide: '/cauliflower-mushroom' },
    { l: 'Pleurotus ostreatus', n: 'Oyster mushroom', eat: 'Eaten', tell: 'Smooth shell-shaped caps with white gills, on the trunk or log and not on the ground.', a: { under: ['gills'], size: ['big', 'small'], press: ['none'], color: ['gray', 'cream'] }, guide: '/oyster-mushroom-identification-guide' },
  ],
  sections: [
    { id: 'black', h: 'Black-Staining Polypore or Hen of the Woods?', p: ['Three signs settle it. Size: hen caps are small and crowded, the black-staining polypore makes a few wide fans. Touch: its edges and pores go gray, then black, within minutes. Season: look at the strips below, where one drops off as the other peaks.', 'A mix-up here is a disappointment more than a danger. The Missouri Department of Conservation calls the black-staining polypore good when young and fresh, using only the soft outer edges.'] },
    { id: 'maitake', h: 'Is Maitake the Same as Hen of the Woods?', p: ['Yes. Maitake is the Japanese name and the name used in shops for Grifola frondosa. Store-bought maitake is farmed on sawdust, so it is smaller and paler than a wild hen from an oak. The look-alikes on this page only matter for wild finds.'] },
  ],
  faq: [
    { q: 'What looks like hen of the woods but turns black?', a: 'The black-staining polypore, Meripilus sumstinei. Its caps are larger, and the edges and white pores turn black where they are touched.' },
    { q: 'Does hen of the woods have a poisonous look-alike?', a: 'No deadly species is known to look like it. The usual mix-ups are other polypores that turn tough or bitter. Clusters with gills are a different matter: gilled clusters on wood can be poisonous.' },
    { q: 'Does hen of the woods have gills?', a: 'No. It has small white pores that run down the stems. A cluster with gills at an oak is more likely ringless honey mushroom or jack-o\'-lantern.' },
    { q: 'What tree does hen of the woods grow on?', a: 'Mostly oak, at the base of a living or dying tree or on its roots. It comes back at the same tree for years.' },
    { q: 'When should I look for it?', a: 'In fall. In US records it is found most in September and October. A look-alike in July is much more likely to be the black-staining polypore.' },
  ],
  also: ['The Missouri Department of Conservation field guide|https://mdc.mo.gov/discover-nature/field-guide/black-staining-polypore'],
}

const chanterelle: Topic = {
  name: 'Golden chanterelle', one: 'chanterelle', crumb: 'False Chanterelle vs Chanterelle', guide: '/cantharellus-cibarius', guideText: 'chanterelle guide', near: [['/chanterelle-season-map', 'Chanterelle season map']],
  desc: `False chanterelle vs chanterelle: a five-question checker with nine look-alikes, ranked by real mix-ups. The poisonous jack-o'-lantern was swapped ${s('chanterelle', 'Omphalotus illudens')} times.`,
  intro: ['A true chanterelle has blunt, forked ridges that you cannot peel off; a false chanterelle has thin, crowded, forked gills that come away from the cap.', `Tear the mushroom too. Chanterelle flesh is white to pale yellow and strings like chicken, while the false chanterelle is soft and orange all the way through. The twin that does real harm, the jack-o'-lantern, grows in clusters on wood.`],
  take: [['False chanterelle:', `swapped with a chanterelle ${s('chanterelle', 'Hygrophoropsis aurantiaca')} times in ${obs('chanterelle')} US records.`], ["Jack-o'-lantern:", `swapped ${s('chanterelle', 'Omphalotus illudens')} times. Poisonous, sharp gills, clusters on stumps and roots.`], ['Three quick tests:', 'blunt ridges, pale flesh inside, growing singly from soil.'], ['Smell:', 'fresh chanterelles often smell of apricot. The false one has no special smell.']],
  qs: [
    { id: 'under', label: 'What is on the underside?', o: [['ridges', 'Blunt ridges or folds, part of the flesh'], ['gills', 'Thin, sharp gills that peel off'], ['smooth', 'Almost smooth or only bumpy']] },
    { id: 'where', label: 'Where does it grow?', o: [['soil', 'From soil or moss, one by one'], ['wood', 'In a cluster on wood, a stump or roots']] },
    { id: 'flesh', label: 'Tear it. What color is it inside?', o: [['pale', 'White to pale yellow'], ['orange', 'Orange or deep yellow']] },
    { id: 'stem', label: 'Cut the stem across', o: [['solid', 'Solid'], ['hollow', 'Hollow']] },
    { id: 'milk', label: 'Do cut gills leak milk?', o: [['no', 'No'], ['yes', 'Yes, white or yellow drops']] },
  ],
  sp: [
    { l: 'Cantharellus formosus', n: 'Golden chanterelle', eat: 'Eaten', tell: 'Blunt forked ridges running down a solid stem, pale stringy flesh, fruity smell. Several species look almost the same.', a: { under: ['ridges', 'smooth'], where: ['soil'], flesh: ['pale'], stem: ['solid'], milk: ['no'] }, guide: '/cantharellus-cibarius' },
    { l: 'Hygrophoropsis aurantiaca', n: 'False chanterelle', eat: 'Poisonous', tell: 'Soft, velvety cap, darker in the center. Thin, crowded orange gills that fork again and again. Listed as poisonous: it upsets some stomachs.', a: { under: ['gills'], where: ['soil', 'wood'], flesh: ['orange'], stem: ['solid'], milk: ['no'] } },
    { l: 'Omphalotus illudens', n: "Jack-o'-lantern", eat: 'Poisonous', tell: 'Clusters of orange caps from wood or buried roots. Sharp gills that do not fork, orange flesh.', a: { under: ['gills'], where: ['wood'], flesh: ['orange'], stem: ['solid'], milk: ['no'] }, guide: '/omphalotus-illudens' },
    { l: 'Craterellus ignicolor', n: 'Flame chanterelle', eat: 'Eaten', tell: 'Small, thin and orange-yellow, with a hollow stem. Often in wet moss.', a: { under: ['ridges'], where: ['soil'], flesh: ['orange', 'pale'], stem: ['hollow'], milk: ['no'] } },
    { l: 'Cantharellus subalbidus', n: 'White chanterelle', eat: 'Eaten', tell: 'White all over, bruising yellow to rust. A true chanterelle of the Northwest.', a: { under: ['ridges'], where: ['soil'], flesh: ['pale'], stem: ['solid'], milk: ['no'] } },
    { l: 'Hygrocybe cantharellus', n: 'Goblet waxcap', eat: 'Not eaten', tell: 'Tiny scarlet to orange cap, under 1.5 inches, with thick, well-spaced waxy gills.', a: { under: ['gills'], where: ['soil'], flesh: ['orange', 'pale'], stem: ['solid', 'hollow'], milk: ['no'] } },
    { l: 'Lactarius alnicola', n: 'Golden milkcap', eat: 'Not eaten', tell: 'Sticky yellow cap with bands. Cut gills bleed white milk with a burning taste.', a: { under: ['gills'], where: ['soil'], flesh: ['pale'], stem: ['solid', 'hollow'], milk: ['yes'] } },
    { l: 'Craterellus tubaeformis', n: 'Yellowfoot', eat: 'Eaten', tell: 'Thin brown cap on a yellow, hollow stem, in wet moss late in the year.', a: { under: ['ridges'], where: ['soil', 'wood'], flesh: ['pale', 'orange'], stem: ['hollow'], milk: ['no'] } },
    { l: 'Turbinellus floccosus', n: 'Scaly vase', eat: 'Poisonous', tell: 'Deep vase with orange-red scales inside and cream wrinkles outside, under conifers. Causes vomiting and diarrhea.', a: { under: ['ridges', 'smooth'], where: ['soil'], flesh: ['pale'], stem: ['hollow', 'solid'], milk: ['no'] } },
    { l: 'Hypomyces lactifluorum', n: 'Lobster mushroom', eat: 'Eaten', tell: 'Hard, lobster-orange crust with no gills, bright white and crisp inside.', a: { under: ['smooth'], where: ['soil'], flesh: ['pale'], stem: ['solid'], milk: ['no'] } },
  ],
  sections: [
    { id: 'false', h: 'Is the False Chanterelle Poisonous?', p: ['Books disagree, and that is reason enough to leave it. Older guides call it harmless or bland, and it has been eaten in parts of Europe. Current references list it as poisonous or as a cause of stomach upset. It has not been tied to deaths.', 'It also grows where chanterelles do not: on rotting conifer wood, wood chips and deep needle litter, often late in the season when chanterelles are fading.'] },
    { id: 'jack', h: "Chanterelle or Jack-O'-Lantern?", p: [`Look at how they stand before you pick. Chanterelles come up one by one or in loose groups from soil. Jack-o'-lanterns share a base, dozens of caps from one point on a stump or a buried root. Buried roots fool people, because the cluster then seems to grow from the lawn.`, `Then look underneath. Jack-o'-lantern gills are thin blades with sharp edges. In the East it peaks later in the year than most chanterelles, but the two overlap for weeks, as the strips below show for each state.`] },
  ],
  faq: [
    { q: 'How do you tell a false chanterelle from a real one?', a: 'Try to peel the underside. Real chanterelle ridges are part of the flesh and will not come off cleanly. False chanterelle gills are thin and separate from the cap. The real one is pale inside, the false one orange.' },
    { q: 'What happens if you eat a jack-o\'-lantern mushroom?', a: 'Vomiting, cramps and diarrhea, usually within a few hours and lasting up to a few days. The Missouri Department of Conservation describes it as severe but not life-threatening for healthy adults. Call Poison Control at 1-800-222-1222.' },
    { q: 'Do chanterelles grow on wood?', a: 'No. They live with the roots of living trees and come up from soil. Old rotten wood in the soil can confuse this, but a tight cluster on wood is never a chanterelle.' },
    { q: 'What do people mix up with chanterelles most often?', a: `Mostly other chanterelles, since many species differ only slightly. Outside the family, the jack-o'-lantern leads with ${s('chanterelle', 'Omphalotus illudens')} swaps, ahead of the false chanterelle with ${s('chanterelle', 'Hygrophoropsis aurantiaca')}.` },
    { q: 'Do jack-o\'-lantern mushrooms glow?', a: 'Fresh gills can give off a faint green light in complete darkness. Do not use it as a test: many fresh specimens show nothing you can see.' },
  ],
  also: ['The Missouri Department of Conservation field guide|https://mdc.mo.gov/discover-nature/field-guide/smooth-chanterelle'],
}

const oyster: Topic = {
  name: 'Oyster mushroom', one: 'oyster mushroom', crumb: 'Oyster Mushroom Look-Alikes', guide: '/oyster-mushroom-identification-guide', guideText: 'oyster mushroom guide', near: [],
  desc: `Oyster mushroom look-alikes ranked by real mix-ups: angel wings lead with ${s('oyster', 'Pleurocybella porrigens')}. A five-question checker, spore print colors and months for 20 states.`,
  intro: ['Check the tree and the spore print: oyster mushrooms grow mostly on hardwood and leave a white to pale lilac print.', `The look-alike people mix up most, angel wings, grows on rotting conifers. It is thin, pure white, and was linked to 17 deaths in Japan in 2004, so it is the one worth learning first.`],
  take: [['Mixed up most:', `angel wings (${s('oyster', 'Pleurocybella porrigens')} times) and lynx paw oyster (${s('oyster', 'Pleurotus levis')} times).`], ['Most serious:', "angel wings, and the orange jack-o'-lantern, which causes hours of vomiting."], ['Easiest to rule out:', 'flat crep. Its spore print is brown, not white.'], ['Late in the year:', 'a greenish cap with yellow-orange gills is the late oyster, often bitter.']],
  qs: [
    { id: 'gills', label: 'What are the gills like?', o: [['white', 'White to cream, running down to the base'], ['brown', 'Turning cinnamon or brown'], ['orange', 'Yellow-orange or orange'], ['saw', 'Edges ragged like a saw'], ['notpores', 'Not gills: honeycomb pores'], ['stop', 'White, but stop at the stem']] },
    { id: 'cap', label: 'What is the cap surface like?', o: [['smooth', 'Smooth'], ['hairy', 'Hairy or velvety']] },
    { id: 'color', label: 'What color is the cap?', o: [['white', 'Pure white'], ['gray', 'Gray, tan or brown'], ['yellow', 'Yellow'], ['orange', 'Orange'], ['green', 'Greenish or olive']] },
    { id: 'tree', label: 'What wood is it on?', o: [['hard', 'Hardwood, such as oak, maple, beech, aspen'], ['conifer', 'Conifer, such as hemlock, pine, fir'], ['ground', 'Ground, mulch or buried wood']] },
    { id: 'spore', label: 'Spore print color, if you have one', o: [['white', 'White to pale lilac'], ['brown', 'Brown'], ['pink', 'Pinkish']] },
  ],
  sp: [
    { l: 'Pleurotus ostreatus', n: 'Oyster mushroom', eat: 'Eaten', tell: 'Thick, smooth, shell-shaped cap with white gills running down to a short side stem. White to lilac-gray spore print.', a: { gills: ['white'], cap: ['smooth'], color: ['gray', 'white'], tree: ['hard', 'conifer'], spore: ['white'] }, guide: '/oyster-mushroom-identification-guide' },
    { l: 'Pleurocybella porrigens', n: 'Angel wings', eat: 'Caution', tell: 'Thin, pure white petals with almost no stem, on rotting conifer logs. Linked to fatal brain illness in Japan.', a: { gills: ['white'], cap: ['smooth'], color: ['white'], tree: ['conifer'], spore: ['white'] }, guide: '/angel-wing-mushroom' },
    { l: 'Pleurotus levis', n: 'Lynx paw oyster', eat: 'Eaten', tell: 'One or two big white caps with a fuzzy top and a long, firm stem, from a wound in a living hardwood.', a: { gills: ['white'], cap: ['hairy'], color: ['white'], tree: ['hard'], spore: ['white'] } },
    { l: 'Pleurotus citrinopileatus', n: 'Golden oyster', eat: 'Eaten', tell: 'Bright yellow caps in big bunches. An escaped farm mushroom now spreading in the wild.', a: { gills: ['white'], cap: ['smooth'], color: ['yellow'], tree: ['hard'], spore: ['white', 'pink'] }, guide: '/golden-oyster-mushroom' },
    { l: 'Sarcomyxa serotina', n: 'Late oyster', eat: 'Caution', tell: 'Olive to greenish cap, yellow-orange gills that stop at a stubby yellow stem. Out in cold weather, mild to bitter.', a: { gills: ['orange', 'stop'], cap: ['smooth', 'hairy'], color: ['green'], tree: ['hard', 'conifer'], spore: ['white'] } },
    { l: 'Pleurotus dryinus', n: 'Veiled oyster', eat: 'Eaten', tell: 'Whitish cap with gray-brown scales, a firm stem with a ring, and bits of veil on the edge.', a: { gills: ['white'], cap: ['hairy'], color: ['white', 'gray'], tree: ['hard'], spore: ['white'] } },
    { l: 'Hohenbuehelia petaloides', n: 'Shoehorn oyster', eat: 'Not eaten', tell: 'Brown funnel split down one side, with a jelly layer under the skin. Grows from the ground, chips or potted soil.', a: { gills: ['white'], cap: ['smooth'], color: ['gray'], tree: ['ground'], spore: ['white'] } },
    { l: 'Crepidotus applanatus', n: 'Flat crep', eat: 'Not eaten', tell: 'Small, thin and limp. Gills start white and turn cinnamon. Brown spore print.', a: { gills: ['white', 'brown'], cap: ['smooth'], color: ['white', 'gray'], tree: ['hard'], spore: ['brown'] } },
    { l: 'Hypsizygus ulmarius', n: 'Elm oyster', eat: 'Eaten', tell: 'Grows singly from wounds in elm and box elder. The gills stop at a long, firm stem.', a: { gills: ['stop'], cap: ['smooth'], color: ['white', 'gray'], tree: ['hard'], spore: ['white'] } },
    { l: 'Lentinellus ursinus', n: 'Bear lentinus', eat: 'Not eaten', tell: 'Hairy brown fan. Gill edges are torn like saw teeth, and the taste is very bitter.', a: { gills: ['saw'], cap: ['hairy'], color: ['gray'], tree: ['hard', 'conifer'], spore: ['white'] } },
    { l: 'Omphalotus illudens', n: "Jack-o'-lantern", eat: 'Poisonous', tell: 'Orange cap, orange gills, central stem, in clusters at stumps. In California the western species can look olive.', a: { gills: ['orange'], cap: ['smooth'], color: ['orange'], tree: ['hard', 'ground'], spore: ['white'] }, guide: '/omphalotus-illudens' },
  ],
  sections: [
    { id: 'angel', h: 'Are Angel Wings Dangerous?', p: ['Treat them as not for eating. In fall 2004, 59 people in Japan fell ill with brain disease after eating angel wings, and 17 died. Their average age was 70, and most already had kidney disease. Another death followed in 2009. People had eaten the species for years before that.', 'The look is close to a small white oyster. The tree usually tells: angel wings love rotting hemlock and other conifers, and they are thin enough to see light through.'] },
    { id: 'print', h: 'How Does a Spore Print Help?', p: ['Lay a cap, gills down, on dark foil for a few hours under a bowl. Oyster mushrooms drop white to pale lilac-gray spores. A brown print means a Crepidotus, a group with no value as food and several unstudied species. It takes patience, not skill, and it is the best single test on this page.'] },
  ],
  faq: [
    { q: 'Do oyster mushrooms have a poisonous look-alike?', a: "Yes. The jack-o'-lantern is poisonous but orange, and angel wings have been linked to deaths in Japan. In Missouri, the state's conservation department says no local look-alike is poisonous, which shows how much the answer depends on where you are." },
    { q: 'How can I tell angel wings from oyster mushrooms?', a: 'Angel wings are pure white, thin and nearly stemless, and grow on rotting conifers. Oyster mushrooms are thicker, usually gray or tan, and prefer hardwood.' },
    { q: 'What is the orange mushroom that looks like an oyster?', a: 'Often the mock oyster, Phyllotopsis nidulans: fuzzy, orange and foul-smelling. It is not eaten.' },
    { q: 'Can oyster mushrooms grow on the ground?', a: 'Only when wood is buried there. A funnel-shaped brown "oyster" in mulch or a pot is more likely the shoehorn oyster.' },
    { q: 'What color is an oyster mushroom spore print?', a: 'White to pale lilac-gray. A brown print rules it out.' },
  ],
  also: ['The Missouri Department of Conservation field guide|https://mdc.mo.gov/discover-nature/field-guide/oyster-mushroom'],
}

const honey: Topic = {
  name: 'Honey mushroom', one: 'honey mushroom', crumb: 'Honey Mushroom Look-Alikes', guide: '/honey-mushroom-identification-guide', guideText: 'honey mushroom guide', near: [],
  desc: `Honey mushroom look-alikes: the deadly galerina has a rusty brown spore print, honey mushrooms a white one. Nine species ranked by real mix-ups, with a four-question checker.`,
  intro: ['Take a spore print every time: honey mushrooms leave a white one, and the deadly galerina leaves a rusty brown one.', `The galerina is small and easy to overlook when it grows on the same log. People confuse honeys most often with the poisonous jack-o'-lantern, ${s('honey', 'Omphalotus illudens')} times in ${obs('honey')} US records.`],
  take: [['Deadly twin:', 'Galerina marginata. Rusty brown spores, a thin ring, smaller caps, on the same kind of rotting wood.'], ['Mixed up most:', `jack-o'-lantern, ${s('honey', 'Omphalotus illudens')} times. Orange, with gills that run down the stem.`], ['Three things to see:', 'white spore print, a tight cluster with one base, and fine dark hairs in the middle of the cap.'], ['Ring or no ring:', 'the ringless honey mushroom is the common one in the South and Midwest, so a missing ring proves nothing.']],
  qs: [
    { id: 'spore', label: 'Spore print color', o: [['white', 'White to cream'], ['rust', 'Rusty brown or orange-brown'], ['dark', 'Purple-brown to black']] },
    { id: 'gills', label: 'What color are the gills?', o: [['pale', 'White, cream or tan'], ['orange', 'Orange'], ['yellow', 'Bright yellow, or yellow with green'], ['brown', 'Brown to rusty']] },
    { id: 'group', label: 'How does it grow?', o: [['base', 'Many stems from one shared base'], ['loose', 'Single or scattered']] },
    { id: 'size', label: 'Width of a grown cap', o: [['small', 'Under 2 inches'], ['mid', '2 to 5 inches'], ['big', 'Over 5 inches']] },
  ],
  sp: [
    { l: 'Armillaria mellea', n: 'Honey mushroom', eat: 'Caution', tell: 'Honey-yellow to brown caps with fine hairs in the center, white spores, tight clusters. Must be cooked well, and still upsets some people.', a: { spore: ['white'], gills: ['pale'], group: ['base'], size: ['small', 'mid', 'big'] }, guide: '/honey-mushroom-identification-guide' },
    { l: 'Galerina marginata', n: 'Deadly galerina', eat: 'Deadly', tell: 'Small brown cap, 1 to 2.5 inches, thin ring, rusty spores. Holds the same toxins as the death cap.', a: { spore: ['rust'], gills: ['brown', 'pale'], group: ['loose', 'base'], size: ['small', 'mid'] }, guide: '/galerina-marginata' },
    { l: 'Omphalotus illudens', n: "Jack-o'-lantern", eat: 'Poisonous', tell: 'Orange all over, with sharp gills running down the stem.', a: { spore: ['white'], gills: ['orange'], group: ['base'], size: ['mid', 'big'] }, guide: '/omphalotus-illudens' },
    { l: 'Pleurotus citrinopileatus', n: 'Golden oyster', eat: 'Eaten', tell: 'Bright yellow, smooth caps with white gills running down branched stems.', a: { spore: ['white'], gills: ['pale'], group: ['base'], size: ['small', 'mid'] }, guide: '/golden-oyster-mushroom' },
    { l: 'Pholiota terrestris', n: 'Ground scalycap', eat: 'Not eaten', tell: 'Brown, scaly cap and stem, in clusters on disturbed ground in the West. Brown spores.', a: { spore: ['rust'], gills: ['brown', 'pale'], group: ['base'], size: ['small', 'mid'] } },
    { l: 'Hypholoma fasciculare', n: 'Sulfur tuft', eat: 'Poisonous', tell: 'Yellow caps with gills that turn greenish. Very bitter. Purple-brown spores.', a: { spore: ['dark'], gills: ['yellow'], group: ['base'], size: ['small', 'mid'] }, guide: '/hypholoma-fasciculare' },
    { l: 'Collybiopsis luxurians', n: 'Luxury caps', eat: 'Not eaten', tell: 'Smooth reddish-brown caps in clusters in mulch, with crowded pinkish-buff gills and no hairs in the center.', a: { spore: ['white'], gills: ['pale'], group: ['base'], size: ['mid'] } },
    { l: 'Lyophyllum decastes', n: 'Fried chicken mushroom', eat: 'Caution', tell: 'Smooth gray-brown caps in dense clusters on soil and paths, not on wood.', a: { spore: ['white'], gills: ['pale'], group: ['base'], size: ['mid'] } },
    { l: 'Gymnopilus ventricosus', n: 'Western jumbo gym', eat: 'Not eaten', tell: 'Big yellow-orange clusters on conifer stumps. Bitter, with rusty orange spores.', a: { spore: ['rust'], gills: ['yellow', 'brown'], group: ['base'], size: ['mid', 'big'] } },
  ],
  sections: [
    { id: 'galerina', h: 'Honey Mushroom or Deadly Galerina?', p: ['Both are brown, both can have a ring and both grow on dead wood in fall. Size helps, since a galerina cap rarely passes 2.5 inches. The spore print decides. Check the lower caps of a cluster too: honey mushrooms often dust each other with white powder, while galerina leaves a rusty stain on its own ring.', `Galerina holds amatoxins, the poison of the death cap. Sickness starts 6 to 24 hours after the meal, and by then the liver is already being damaged. Mix-ups on record are few, ${s('honey', 'Galerina marginata')} in our data, but one is enough. Never pick a cluster by the handful: a galerina can stand in the middle of it.`] },
    { id: 'cook', h: 'Why Do Honey Mushrooms Make Some People Sick?', p: ['Even a correct identification is not a free pass. Honey mushrooms need long, full cooking, and some people get cramps and diarrhea all the same. References mark them as edible with a warning. First-timers who go ahead with an expert usually start with a very small cooked portion.'] },
  ],
  faq: [
    { q: 'What is the deadly look-alike of honey mushrooms?', a: 'Galerina marginata, the deadly galerina or funeral bell. It has a rusty brown spore print. Honey mushrooms have a white one.' },
    { q: 'What color is a honey mushroom spore print?', a: 'White to cream. Any brown, rusty, purple or black print means it is not a honey mushroom.' },
    { q: 'Can honey mushrooms have no ring?', a: 'Yes. The ringless honey mushroom, now called Desarmillaria caespitosa in North America, has none. It is the most recorded honey mushroom in the US.' },
    { q: "How do I tell honey mushrooms from jack-o'-lanterns?", a: "Color and gills. Jack-o'-lanterns are orange inside and out, and their gills run far down the stem. Honey mushrooms are tan to brown with paler gills." },
    { q: 'Do honey mushrooms kill trees?', a: 'Many do. Armillaria causes root rot in living trees and spreads by black, shoelace-like strands under the bark.' },
  ],
  also: ['The Missouri Department of Conservation field guide|https://mdc.mo.gov/discover-nature/field-guide/deadly-galerina'],
}

const lions: Topic = {
  name: "Lion's mane", one: "lion's mane", crumb: "Lion's Mane Look-Alikes", guide: '/hericium-erinaceus-lions-mane-mushroom', guideText: "lion's mane guide", near: [["/lions-mane-coffee", "Lion's mane coffee"]],
  desc: `Wild lion's mane in the eastern US now has its own name, Hericium carolinense. See its look-alikes ranked by real mix-ups, a four-question checker and the months for each.`,
  intro: ["Lion's mane is one unbranched white clump with long hanging spines; its closest relatives are branched like coral or like a hanging bear claw.", "Those relatives are eaten too, so this is one of the safer groups to learn. No poisonous mushroom is known to share the look of soft white icicles hanging from wood."],
  take: [['Closest relatives:', `bear's head tooth (${s('lions-mane', 'Hericium americanum')} mix-ups) and coral tooth (${s('lions-mane', 'Hericium coralloides')}).`], ['New name:', 'a 2025 study split the wild American species from the European and Asian ones.'], ['Not eaten:', "Asian beauty, a crust with hanging teeth that is now common in the East. It has no solid body behind the teeth."], ['Fresh or old:', 'white is fresh. Yellow or brown spines are past their best and taste sour.']],
  qs: [
    { id: 'shape', label: 'What is the overall shape?', o: [['ball', 'One solid clump, no branches'], ['branch', 'Branched, like coral or a claw'], ['crust', 'A flat crust on the wood, teeth only'], ['shelf', 'Shelves with teeth below'], ['puff', 'A soft, dusty cushion']] },
    { id: 'spine', label: 'How long are the spines?', o: [['long', 'Over half an inch'], ['short', 'Under half an inch'], ['none', 'No spines']] },
    { id: 'color', label: 'What color is it?', o: [['white', 'White to cream'], ['tan', 'Tan to brown']] },
    { id: 'tree', label: 'What wood is it on?', o: [['hard', 'Hardwood'], ['conifer', 'Conifer']] },
  ],
  sp: [
    { l: 'Hericium erinaceus', n: "Lion's mane", eat: 'Eaten', tell: 'One rounded, unbranched mass, 3 to 10 inches, with spines half an inch to 2 inches long. On living or dead hardwood.', a: { shape: ['ball'], spine: ['long'], color: ['white'], tree: ['hard'] }, guide: '/hericium-erinaceus-lions-mane-mushroom' },
    { l: 'Hericium americanum', n: "Bear's head tooth", eat: 'Eaten', tell: 'Short thick branches with bunches of long spines at the tips. Eastern hardwoods.', a: { shape: ['branch'], spine: ['long'], color: ['white'], tree: ['hard'] } },
    { l: 'Hericium coralloides', n: 'Coral tooth', eat: 'Eaten', tell: 'Open, lacy branches with short spines all along them. On dead logs.', a: { shape: ['branch'], spine: ['short'], color: ['white'], tree: ['hard'] } },
    { l: 'Hericium abietis', n: "Western bear's head", eat: 'Eaten', tell: 'Large and branched with clustered spines, on conifers of the Pacific Northwest.', a: { shape: ['branch'], spine: ['long', 'short'], color: ['white'], tree: ['conifer'] } },
    { l: 'Radulomyces copelandii', n: 'Asian beauty', eat: 'Not eaten', tell: 'A flat crust of flattened teeth, whitish at first, then honey-brown. Nothing solid behind the teeth.', a: { shape: ['crust'], spine: ['short', 'long'], color: ['white', 'tan'], tree: ['hard'] } },
    { l: 'Irpiciporus mollis', n: 'Soft tooth crust', eat: 'Not eaten', tell: 'White crust with ragged pores that break into short teeth, on dead hardwood.', a: { shape: ['crust', 'shelf'], spine: ['short'], color: ['white'], tree: ['hard'] } },
    { l: 'Ptychogaster albus', n: 'Powderpuff bracket', eat: 'Not eaten', tell: 'Soft white cushion on conifer stumps that crumbles to brown dust. No spines.', a: { shape: ['puff'], spine: ['none'], color: ['white', 'tan'], tree: ['conifer'] } },
    { l: 'Climacodon septentrionalis', n: 'Northern tooth', eat: 'Not eaten', tell: 'Stacked cream shelves on a living maple with short teeth under each shelf.', a: { shape: ['shelf'], spine: ['short'], color: ['white', 'tan'], tree: ['hard'] } },
  ],
  sections: [
    { id: 'name', h: "Is Wild American Lion's Mane Really Hericium erinaceus?", p: ["Not according to the latest genetic work. A 2025 study in the journal Persoonia by Koga, Thorn and Langer compared four genes and found that the name Hericium erinaceus belongs to the European mushroom. The wild one in the eastern United States is Hericium carolinense, the western one Hericium oregonense, and the East Asian one Hericium asiaticum.", `The change is already visible in our data: on ${s('lions-mane', 'Hericium carolinense')} US records, people have put both the old and the new name. It is not a mistake you can make in the kitchen, since all of them share the same look. Most field guides, shops and supplement labels still use the old name.`] },
    { id: 'shape', h: "How Do You Tell Bear's Head and Coral Tooth From Lion's Mane?", p: ["Push your fingers gently behind the spines. If you feel one solid cushion, it is lion's mane. If you feel branches, look at where the spines sit: in bunches at the tips means bear's head tooth, in rows along thin branches means coral tooth. Very young bear's head can look like a small lion's mane until it branches."] },
  ],
  faq: [
    { q: "Does lion's mane have a poisonous look-alike?", a: "None is known in North America. The species confused with it are other Hericium mushrooms, which are eaten, or tough tooth crusts that nobody eats." },
    { q: "What is the difference between lion's mane and coral tooth?", a: "Lion's mane is one unbranched clump with long spines. Coral tooth is a branched, lacy mushroom with short spines along every branch." },
    { q: 'What is Hericium carolinense?', a: "The name now used for the wild lion's mane of the eastern United States. A 2025 genetic study separated it from the European Hericium erinaceus." },
    { q: "When does lion's mane grow in the wild?", a: "Late summer to fall in most states, and through winter in the South. Missouri's conservation department gives August to November. Pick your state in the season strips above." },
    { q: "Is brown lion's mane still good?", a: 'A slight yellow tint is normal. Brown, sour-smelling or slimy spines mean it is past use.' },
  ],
  also: ['Koga, Thorn and Langer 2025, Persoonia 55|https://doi.org/10.3114/persoonia.2025.55.04', 'The Missouri Department of Conservation field guide|https://mdc.mo.gov/discover-nature/field-guide/bearded-tooth'],
}

const puffball: Topic = {
  name: 'Puffball', one: 'puffball', crumb: 'Puffball Look-Alikes', guide: '/puffball-mushroom', guideText: 'puffball guide', near: [],
  desc: `Cut it in half: a real young puffball is pure white inside. Eight look-alikes, from earthballs (${s('puffball', 'Scleroderma citrinum')} mix-ups) to deadly amanita buttons, with a checker and season strips.`,
  intro: ['Cut every puffball in half from top to bottom: a real, young one is pure white and even inside, like a marshmallow.', 'A dark or marbled center means a poisonous earthball. The outline of a tiny cap, stem or gills means a young mushroom in its egg, and that can be a destroying angel, which kills.'],
  take: [['Mixed up most:', `common earthball, ${s('puffball', 'Scleroderma citrinum')} times in ${obs('puffball')} US records. Poisonous.`], ['Deadly risk:', 'the button stage of a destroying angel or death cap. Only a cut shows it.'], ['Pure white is the rule:', 'yellow, green, brown or purple inside means it is too old or not a puffball.'], ['Jelly layer inside?', 'That is a stinkhorn egg.']],
  qs: [
    { id: 'inside', label: 'Cut it top to bottom. What is inside?', o: [['white', 'Pure white, even, no lines'], ['dark', 'Dark purple-black, or marbled'], ['outline', 'Outline of a cap, stem or gills'], ['jelly', 'A clear jelly layer'], ['pores', 'Hollow, with a layer of pores'], ['powder', 'Yellow, brown or purple, soft or dusty']] },
    { id: 'skin', label: 'What is the skin like?', o: [['smooth', 'Thin and smooth'], ['spiny', 'Soft spines or fine warts'], ['thick', 'Thick, tough and scaly, yellow-brown'], ['patches', 'Large pyramid-like warts']] },
    { id: 'where', label: 'Where does it grow?', o: [['ground', 'On the ground'], ['wood', 'On dead wood'], ['trunk', 'High on a conifer trunk']] },
  ],
  sp: [
    { l: 'Calvatia gigantea', n: 'Giant puffball and other true puffballs', eat: 'Eaten', tell: 'Soft and springy, with one even white inside while young. No stem, no gills, no lines.', a: { inside: ['white', 'powder'], skin: ['smooth', 'spiny'], where: ['ground', 'wood'] }, guide: '/puffball-mushroom' },
    { l: 'Scleroderma citrinum', n: 'Common earthball', eat: 'Poisonous', tell: 'Hard, with a thick yellow-brown, cracked skin. Inside it is pale for a short time, then purple-black with white veins.', a: { inside: ['dark'], skin: ['thick'], where: ['ground', 'wood'] }, guide: '/scleroderma-citrinum' },
    { l: 'Amanita bisporigera', n: 'Destroying angel button', eat: 'Deadly', tell: 'A white egg in the soil. Cut lengthwise, it shows a cap, gills and stem packed inside.', a: { inside: ['outline'], skin: ['smooth'], where: ['ground'] }, guide: '/amanita-bisporigera-destroying-angel' },
    { l: 'Amanita polypyramis', n: 'Pyramid-warted amanita button', eat: 'Not eaten', tell: 'A big white ball with cone-shaped warts and a strong smell. A cap outline shows when cut. Treat it as poisonous.', a: { inside: ['outline'], skin: ['patches'], where: ['ground'] } },
    { l: 'Phallus ravenelii', n: 'Stinkhorn egg', eat: 'Not eaten', tell: 'Rubbery egg with a root-like cord. Inside are a jelly layer and a green core.', a: { inside: ['jelly'], skin: ['smooth'], where: ['ground', 'wood'] }, guide: '/stinkhorn-mushroom' },
    { l: 'Leucocoprinus cepistipes', n: 'Onion-stalk parasol button', eat: 'Not eaten', tell: 'Powdery white knobs in mulch that open into thin parasols within a day.', a: { inside: ['outline'], skin: ['spiny'], where: ['ground', 'wood'] } },
    { l: 'Cryptoporus volvatus', n: 'Veiled polypore', eat: 'Not eaten', tell: 'Tan, leathery ball on the trunk of a dying conifer. Hollow, with brown pores inside.', a: { inside: ['pores'], skin: ['smooth'], where: ['trunk'] } },
    { l: 'Fomitopsis betulina', n: 'Birch polypore, very young', eat: 'Not eaten', tell: 'A firm white knob on a birch trunk that soon flattens into a shelf.', a: { inside: ['white'], skin: ['smooth'], where: ['wood'] } },
  ],
  sections: [
    { id: 'cut', h: 'How to Do the Cut Test', p: ['Stand the mushroom the way it grew and slice straight down through the middle, from the top to the root. A sideways cut can miss the stem and hide the danger. Check every single one, even in a group, because an amanita can come up between puffballs.', 'Size helps too. Amanita eggs stay far smaller than a softball, so a big, smooth, stemless white ball has few look-alikes. Cut it anyway, because it has to be white all the way through.'] },
    { id: 'earthball', h: 'Puffball or Earthball?', p: ['Squeeze them. A puffball gives like a marshmallow, an earthball feels like a hard rubber ball. The skin of an earthball is thick, often cracked into scales, and shows a pink or yellow rim when cut. Earthballs cause vomiting and cramps within a few hours.'] },
  ],
  faq: [
    { q: 'What poisonous mushroom looks like a puffball?', a: 'Two kinds. Earthballs (Scleroderma) are poisonous and dark inside. Young amanitas, including the deadly destroying angel, look like small white eggs until you cut them.' },
    { q: 'What should a puffball look like inside?', a: 'Pure white and even from edge to edge, like fresh marshmallow, with no lines, no layers and no color.' },
    { q: 'Can a giant puffball be poisonous?', a: 'A big one has few look-alikes, but a cut still has to show pure white flesh from edge to edge. Once it turns yellow or green inside, it causes stomach upset and should be left.' },
    { q: 'Why is my puffball purple inside?', a: 'If it is soft and dusty, it may be an old purple-spored puffball. If it is hard, firm and purple-black with a thick skin, it is an earthball.' },
    { q: 'Are puffballs in the yard harmful to dogs?', a: 'Earthballs are. The North American Mycological Association says some Scleroderma species have killed dogs and pigs. Clouds of old puffball spores can also harm the lungs when breathed in. Clear both before pets and children play there.' },
  ],
  also: ['The Missouri Department of Conservation field guide|https://mdc.mo.gov/discover-nature/field-guide/giant-puffball', 'The North American Mycological Association on pets|https://namyco.org/mushroom_poisonings_in_dogs_an.php'],
}

const matsutake: Topic = {
  name: 'Matsutake', one: 'matsutake', crumb: 'Matsutake Look-Alikes', guide: '/edible-mushrooms-in-washington-state', guideText: 'Washington edible mushroom guide', near: [['/matsutake-mushroom', 'Matsutake season and price']],
  desc: `Matsutake look-alikes: smell, stem and ring tell it from Smith's amanita, which damages the kidneys. Seven species, a four-question checker and the months they share the woods.`,
  intro: ["Smell it and try to break the stem: matsutake smells of cinnamon and old socks and has a tough, stringy stem, while the poisonous Smith's amanita has a soft stem that crumbles.", "Both are large, white and grow under conifers in the Northwest in the same months. Smith's amanita destroys kidney function, so this is one identification to do slowly and with someone who knows both."],
  take: [['Poisonous twin:', "Smith's amanita (Amanita smithiana). Loose powder on cap, ring and stem."], ['Mixed up most:', `short-stemmed russula, ${s('matsutake', 'Russula brevipes')} times. No ring, and it snaps like chalk.`], ['The stem test:', 'a matsutake stem is firm all the way and tapers to the base. It pulls apart in strings.'], ['Small numbers:', `only ${obs('matsutake')} US matsutake records are confirmed, so treat the counts as hints.`]],
  qs: [
    { id: 'smell', label: 'What does it smell like?', o: [['spice', 'Spicy, like cinnamon and old socks'], ['flour', 'Like flour, cucumber or melon rind'], ['other', 'Faint, unpleasant or like chlorine']] },
    { id: 'stem', label: 'Bend the stem', o: [['tough', 'Very firm, tears in strings'], ['soft', 'Soft, breaks or crumbles'], ['chalk', 'Snaps clean like chalk']] },
    { id: 'ring', label: 'What is the ring like?', o: [['cotton', 'Thick and cottony, stays put'], ['powder', 'Ragged and powdery, falls apart'], ['none', 'No ring']] },
    { id: 'cap', label: 'What is the cap like?', o: [['white', 'White, smooth or lightly browned'], ['scales', 'Flat brown scales on white'], ['warts', 'Loose powder or warts'], ['orange', 'Orange-brown']] },
  ],
  sp: [
    { l: 'Tricholoma murrillianum', n: 'Matsutake', eat: 'Eaten', tell: 'White, very firm, strong cinnamon smell. Thick cottony ring and a stem that tapers at the base.', a: { smell: ['spice'], stem: ['tough'], ring: ['cotton'], cap: ['white', 'scales'] } },
    { l: 'Amanita smithiana', n: "Smith's amanita", eat: 'Poisonous', tell: 'White with loose powder and warts. The ring falls apart and the stem swells near the ground, then roots.', a: { smell: ['other'], stem: ['soft'], ring: ['powder', 'none'], cap: ['warts', 'white'] } },
    { l: 'Russula brevipes', n: 'Short-stemmed russula', eat: 'Caution', tell: 'White funnel cap pushing up the litter, crowded gills, no ring. Snaps like chalk.', a: { smell: ['other'], stem: ['chalk'], ring: ['none'], cap: ['white'] } },
    { l: 'Tricholoma caligatum', n: 'False matsutake', eat: 'Caution', tell: 'Dark brown flat scales on the cap and in zones below the ring. Mild to bitter.', a: { smell: ['spice', 'other'], stem: ['tough'], ring: ['cotton'], cap: ['scales'] } },
    { l: 'Tricholoma dulciolens', n: 'Bitter matsutake', eat: 'Not eaten', tell: 'Smells spicy like the real one but has brown scales and a bitter taste.', a: { smell: ['spice'], stem: ['tough'], ring: ['cotton'], cap: ['scales'] } },
    { l: 'Catathelasma ventricosum', n: 'Swollen-stalked cat', eat: 'Caution', tell: 'Huge and hard, with a double ring, gills running down the stem and a smell of cucumber or flour.', a: { smell: ['flour'], stem: ['tough'], ring: ['cotton'], cap: ['white', 'scales'] } },
    { l: 'Tricholoma focale', n: 'Necklace tricholoma', eat: 'Not eaten', tell: 'Orange to orange-brown cap, ragged ring, floury smell.', a: { smell: ['flour'], stem: ['tough'], ring: ['cotton', 'powder'], cap: ['orange'] } },
    { l: 'Lactifluus deceptivus', n: 'Deceptive milky', eat: 'Not eaten', tell: 'White cap with a cottony edge. Cut gills bleed white, burning milk. No ring.', a: { smell: ['other'], stem: ['chalk', 'soft'], ring: ['none'], cap: ['white', 'scales'] } },
  ],
  sections: [
    { id: 'smith', h: "What Does Smith's Amanita Do to You?", p: ["It attacks the kidneys. The North American Mycological Association says it has caused numerous poisonings in the Pacific Northwest, possibly through mix-ups with matsutake. Vomiting, cramps, chills and anxiety start 4 to 11 hours after the meal, and kidney damage follows.", 'If anyone who ate a wild "matsutake" feels sick, call Poison Control at 1-800-222-1222 and say which mushroom you thought it was. Doctors then know to watch the kidneys.'] },
    { id: 'dig', h: 'How Do You Check the Base?', p: ['Loosen the whole mushroom from the soil instead of cutting it, because the base decides this one. A matsutake stem narrows to a point. Smith\'s amanita is thickest near ground level, with rows of soft warts, and then runs down like a root. Push the soil back afterwards, since matsutake returns to the same spot for years.'] },
  ],
  faq: [
    { q: "How do you tell matsutake from Amanita smithiana?", a: "Smell, stem and surface. Matsutake smells strongly of cinnamon and old socks and has a hard, stringy stem. Smith's amanita smells unpleasant or of little, breaks easily and leaves powder on your hands." },
    { q: 'Is there a poisonous matsutake look-alike?', a: "Yes, Smith's amanita. It grows in the same northwestern conifer forests and fall weeks, and it damages the kidneys. Other white amanitas, including the deadly destroying angel, are possible mistakes too." },
    { q: 'Do matsutake grow in the eastern US?', a: 'Yes, but as a different species. Tricholoma magnivelare grows in the East and Northeast, usually under pine and hemlock. Tricholoma murrillianum is the western one.' },
    { q: 'What does matsutake smell like?', a: 'The mycologist David Arora described it as a mix of red hots candy and dirty socks. If you have to ask whether you smell it, assume you do not have one.' },
    { q: 'Are store-bought matsutake checked?', a: 'Commercial buyers grade each piece by hand, which removes most mistakes. Buy from a known seller, and use the stem test at home as well.' },
  ],
  also: ['The North American Mycological Association|https://namyco.org/interests/toxicology/mushroom-poisoning-syndromes/'],
}
export const TOPICS: Record<string, Topic> = { chicken, hen, chanterelle, oyster, honey, 'lions-mane': lions, puffball, matsutake }
