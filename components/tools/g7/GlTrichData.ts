/* Trichoderma (green mold) facts, each with the source it was read from on 2027-01-01. Raw text: data/gems7/gl/tr-*.txt, cw-pmc8000694.txt, cw-grocycle.txt, mm-ifas662.txt. Checked by tools/gems7_gl_checks.py. */
export const T_READ = '2027-01-01'
export const T_SRC = {
  teagasc: 'https://teagasc.ie/wp-content/uploads/media/website/publications/2015/Trichoderma-aggressivum.pdf',
  kredics: 'https://annals.fih.upt.ro/pdf-full/2009/ANNALS-2009-4-40.pdf',
  lombardi: 'https://www.mdpi.com/2036-7481/14/3/88',
  review: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9953464/',
  gea: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8000694/',
  shii16: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4985603/',
  shii23: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10800798/',
  park: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3769556/',
  uf: 'https://ask.ifas.ufl.edu/publication/SS662/pdf',
  gro: 'https://grocycle.com/mushroom-contamination/',
  pv: 'https://plantvillage.psu.edu/topics/mushrooms/infos',
  pyrone: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12010586/',
  cornell: 'https://biocontrol.entomology.cornell.edu/pathogens/trichoderma.php',
  uconn: 'https://ipm.cahnr.uconn.edu/trichoderma-for-control-of-soil-pathogens/',
  epa: 'https://www3.epa.gov/pesticides/chem_search/ppls/068539-00004-20000908.pdf',
}

/** What the mold looks like as it ages. Teagasc: spores stay white for a day or so, and within 3 to 5 days patches turn dark green. */
export const STAGES: { when: string; look: string; tell: string; who: string; u: string }[] = [
  { when: 'At first', look: 'Whitish mycelium', tell: 'Cannot be told from mushroom mycelium by eye', who: 'Teagasc', u: T_SRC.teagasc },
  { when: 'First sign', look: 'A bright white, fluffy layer that seems to rise above the surface', tell: 'Growing faster than the rest of the block', who: 'GroCycle', u: T_SRC.gro },
  { when: 'Next', look: 'Spores start to form, often after light reaches the patch', tell: 'They can stay white for a day or so', who: 'Teagasc', u: T_SRC.teagasc },
  { when: 'Within 3 to 5 days', look: 'Patches turn dark green', tell: 'Now it is easy to name', who: 'Teagasc', u: T_SRC.teagasc },
  { when: 'Later', look: 'Green spreads, brown spots on nearby mushrooms', tell: 'Usually no mushrooms form in the green area', who: 'Teagasc, 2021 review', u: T_SRC.gea },
]

/** Growth conditions measured in the lab, green mold next to oyster mushroom. */
export const CONDITIONS: { what: string; mold: string; oyster: string; who: string; u: string }[] = [
  { what: 'Temperature where it grows', mold: 'T. pleuroticola 10 to 35°C (50 to 95°F), T. pleurotum 15 to 30°C (59 to 86°F)', oyster: 'Not tested in this study', who: 'Kredics and others, 2009', u: T_SRC.kredics },
  { what: 'Fastest growth', mold: '25 to 30°C (77 to 86°F)', oyster: 'Not tested in this study', who: 'Kredics and others, 2009', u: T_SRC.kredics },
  { what: 'Fastest growth, Italian farm isolates', mold: '25°C (77°F)', oyster: '28°C (82°F), and always slower than the mold', who: 'Lombardi and others, 2023', u: T_SRC.lombardi },
  { what: 'Best pH', mold: '5 to 7', oyster: '8 to 9', who: 'Lombardi and others, 2023', u: T_SRC.lombardi },
  { what: 'Substrate pH during spawn run', mold: 'Falls from 8 to 9 down to 4.5 to 5 within 5 to 6 days, which suits the mold', oyster: 'The oyster mycelium causes the drop', who: 'Kredics and others, 2009', u: T_SRC.kredics },
]

export const HOSTS: { crop: string; species: string; note: string; who: string; u: string }[] = [
  { crop: 'Button mushroom compost', species: 'Trichoderma aggressivum', note: 'Infection of fully colonized compost can mean 100% crop loss', who: 'Teagasc', u: T_SRC.teagasc },
  { crop: 'Oyster mushroom', species: 'T. pleuroti (also written T. pleurotum) and T. pleuroticola', note: 'Named from Korean oyster farms in 2006', who: 'Park and others, 2006', u: T_SRC.park },
  { crop: 'Shiitake', species: 'T. harzianum, T. atroviride, T. viride, T. pleuroticola, T. longibrachiatum, T. oblongisporum', note: 'Six species in one Chinese survey. A later one found 14', who: 'Wang and others, 2016', u: T_SRC.shii16 },
  { crop: 'Garden soil products', species: 'T. harzianum strain T-22. Also T. viride, T. koningii, T. hamatum', note: 'Sold to protect plant roots', who: 'Cornell University', u: T_SRC.cornell },
]

export type Verdict = { tone: 'ok' | 'watch' | 'bad'; head: string; why: string[]; act: string[] }
export type Input = { where: string; see: string; days: number; smell: string; stage: string }

/** The checker. It repeats what the named sources say for the look, the day and the smell. It cannot identify a mold. */
export function check(i: Input): Verdict {
  if (i.where === 'garden') return { tone: 'ok', head: 'That is the helpful side of Trichoderma', why: ['Cornell University describes Trichoderma as fungi present in nearly all soils. Selected strains are sold to protect plant roots from rot fungi.', 'The label of one registered product says its strain becomes active above 50°F and must go on before disease starts.'], act: ['Use it on plants as the label says.', 'Keep it away from mushroom beds, bags and tools. A fungus sold to attack other fungi will attack mushroom mycelium too.'] }
  const why: string[] = []; const act: string[] = []
  const smell = () => {
    if (i.smell === 'coconut') why.push('A sweet, coconut-like smell fits. Certain Trichoderma strains make a compound with that odor.')
    if (i.smell === 'musty') why.push('Teagasc notes that a distinct smell is often noticed as green mold develops. A musty smell alone does not name the mold.')
    if (i.smell === 'sour') why.push('A sour smell points to bacteria more than to Trichoderma. Check the mycelium or mold page too.')
  }
  const clean = 'Wash hands and wipe tools and surfaces after touching it. In Teagasc tests the mold turned up on door handles, keyboards and phones around infected crops.'
  if (i.see === 'green' || i.see === 'wide') {
    why.push('Green powder on a patch that started white is how every source here describes Trichoderma. Penicillium and Aspergillus can also be green, and only a lab can name the species.'); smell()
    if (i.where === 'grain') act.push('Do not use the jar or bag. Grain is rich food for this mold, and spawn carries it into every bag it touches.', 'Take it outside unopened and dispose of it.')
    else if (i.where === 'compost') act.push('Do not dig or mix the patch. Teagasc found that mixing spread a small infection through all the compost and cut yield by 80 to 100%.', 'Expect few or no mushrooms from the green area. Loss matches the area infected.', 'At the end of the crop, Teagasc heats the compost to 65 to 70°C for at least 8 hours.')
    else if (i.see === 'wide') act.push('Remove the block and discard it. The University of Florida says heavily contaminated bags are best removed and discarded.')
    else if (i.stage === 'fruit') act.push('Move it away from your other blocks now.', 'A partly contaminated oyster bag may still give at least one flush, says the University of Florida. Pick early, then discard the block.')
    else act.push('Move it away from your other blocks now and do not open it near them.', 'If the green keeps spreading before any mushrooms form, discard it.')
    act.push(clean)
    return { tone: 'bad', head: i.see === 'wide' ? 'Green mold over much of the surface' : 'Green mold, most likely Trichoderma', why, act }
  }
  if (i.see === 'spots') {
    why.push('Brown spots on mushrooms next to a green patch fit green mold. On their own, spots cannot be pinned on one cause: a UK factsheet says spots from Trichoderma and from cobweb mold look the same without a lab.'); smell()
    act.push('Look for a green or white powdery patch on the substrate near the spotted mushrooms.', 'Do not eat spotted or soft mushrooms from a moldy block.')
    return { tone: 'watch', head: 'Spots alone do not name the mold', why, act }
  }
  if (i.see === 'dots') {
    why.push('White growth that starts to show green specks matches the way Trichoderma makes spores: white at first, then green.')
    why.push(i.days <= 5 ? 'Teagasc saw patches turn dark green within 3 to 5 days.' : 'It is past the 3 to 5 days in which Teagasc saw patches turn dark green, so it should be clear by now.'); smell()
    act.push('Treat it as green mold from now on and move it away from other blocks.', i.where === 'grain' ? 'Do not use this jar or bag as spawn.' : 'Check it once a day without opening it.', clean)
    return { tone: 'bad', head: 'Probably Trichoderma starting to make spores', why, act }
  }
  // white only
  if (i.days <= 1) { why.push('Too early to tell. Trichoderma begins as whitish mycelium that Teagasc calls indistinguishable from mushroom mycelium, and its first spores can stay white for a day or so.'); smell(); act.push('Set the bag or jar apart and look again every day for 5 days.', 'Do not open it to check.'); return { tone: 'watch', head: 'Cannot be told apart yet', why, act } }
  if (i.days <= 5) { why.push(`Day ${i.days}: still inside the 3 to 5 days in which Teagasc saw green mold change from white to dark green.`, 'Spore making often starts when light reaches the patch, so a bag kept in the dark can stay white longer.'); smell(); act.push('Keep it apart and check daily through day 5.', 'Any green speck settles it.'); return { tone: 'watch', head: 'Keep watching through day 5', why, act } }
  why.push('A patch that is still pure white after more than 5 days has not behaved the way Teagasc describes green mold.', 'It can be healthy mushroom mycelium, which is also white, or another white mold.'); smell()
  act.push('Compare it with the other looks on the mycelium or mold page.', 'If it is gray, wispy and spreading fast, see the cobweb mold checker.')
  return { tone: 'ok', head: 'Less likely to be green mold', why, act }
}
