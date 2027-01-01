/* Cobweb mold (Cladobotryum) facts with the source each was read from on 2027-01-01. Raw text: data/gems7/gl/cw-*.txt and mm-plantvillage.txt. Checked by tools/gems7_gl_checks.py. */
export const C_READ = '2027-01-01'
export const C_SRC = {
  ahdb: 'https://horticulture.ahdb.org.uk/knowledge-library/fungal-diseases-in-mushrooms-cobweb-disease',
  hdc: 'https://horticulture.ahdb.org.uk/knowledge-library/identification-control-of-cobweb-disease-on-mushrooms',
  teagasc: 'https://teagasc.ie/wp-content/uploads/media/website/publications/2015/Fungal-diseases-of-mushrooms-and-their-control.pdf',
  pv: 'https://plantvillage.psu.edu/topics/mushrooms/infos',
  gea: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8000694/',
  gro: 'https://grocycle.com/mushroom-contamination/',
  ns: 'https://northspore.com/blogs/the-black-trumpet/martha-tent-aka-martha-tek-or-martha-technique-step-by-step-tutorial',
}

export const FACTS: { what: string; value: string; who: string; u: string }[] = [
  { what: 'Growth of the mold across the surface', value: 'At least 1 to 2 cm a day', who: 'AHDB', u: C_SRC.ahdb },
  { what: 'Time for a jar or tub to be covered', value: '24 to 48 hours', who: 'GroCycle', u: C_SRC.gro },
  { what: 'From a spore landing to visible cobweb', value: 'About 4 days', who: 'HDC factsheet 10/08', u: C_SRC.hdc },
  { what: 'From a spore landing to a new crop of spores', value: 'As little as 6 days', who: 'HDC factsheet 10/08', u: C_SRC.hdc },
  { what: 'Conditions that favor spore production', value: '18 to 25°C (64 to 77°F) and 85 to 95% humidity', who: 'HDC factsheet 10/08', u: C_SRC.hdc },
  { what: 'Margin to cover around a patch', value: 'At least 5 cm (2 in)', who: 'AHDB', u: C_SRC.ahdb },
  { what: 'Share of farm crops affected in India, Turkey or Spain', value: '6.8 to 33%', who: '2021 review', u: C_SRC.gea },
  { what: 'Losses in the UK and Ireland epidemic of the mid-1990s', value: 'Up to 40%', who: '2021 review', u: C_SRC.gea },
]

export type CobIn = { color: string; build: string; speed: string; where: string; fruit: string; air: string }
export type CobOut = { tone: 'ok' | 'watch' | 'bad'; head: string; score: number; why: string[]; act: string[] }

/** Points are our own weighting of the signs the sources list. Rot on the mushrooms and speed count most, color least, because the sources do not agree on color. */
export function cobweb(i: CobIn): CobOut {
  let s = 0; const why: string[] = []
  if (i.color === 'gray') { s += 1; why.push('Gray: a grower guide calls cobweb mold light gray, while farm factsheets call it cottony white. Color alone settles little.') }
  if (i.color === 'pink') { s += 2; why.push('A powdery surface or a pink tinge: AHDB says established cobweb colonies turn powdery and granular with spores, and sometimes pink as they age.') }
  if (i.color === 'white') why.push('Bright white fits mushroom mycelium, and it fits young cobweb mold too.')
  if (i.build === 'wispy') { s += 2; why.push('Thin wisps standing above the surface match the cobweb-like mycelium the factsheets describe.') }
  if (i.build === 'flat') { s -= 1; why.push('Dense, flat or ropey growth that hugs the surface looks more like mushroom mycelium.') }
  if (i.speed === 'fast') { s += 2; why.push('10 to 20 mm in a day matches the 1 to 2 cm a day AHDB gives for cobweb mold. Oyster mycelium in bags managed 2.9 to 6.5 mm a day.') }
  if (i.speed === 'race') { s += 3; why.push('More than 20 mm in a day is far beyond mushroom mycelium. One grower guide says cobweb mold can cover a jar or tub in 24 to 48 hours.') }
  if (i.speed === 'slow') { s -= 1; why.push('Under 7 mm in a day is in the range measured for mushroom mycelium, and below the 1 to 2 cm a day given for cobweb mold.') }
  if (i.where === 'top') { s += 1; why.push('On the surface or climbing over mushrooms is where cobweb mold grows. Penn State notes that it stays in the casing layer.') }
  if (i.where === 'deep') { s -= 2; why.push('White growth all through the substrate is what mushroom mycelium does. Cobweb mold stays on top.') }
  if (i.fruit === 'rot') { s += 3; why.push('Mushrooms that turn soft, wet and brown where the fuzz covers them are the clearest sign. The factsheets describe exactly this wet rot.') }
  if (i.fruit === 'spots') { s += 1; why.push('Brown spots on caps can come from cobweb spores, but the UK factsheet says they cannot be told from Trichoderma spots without a lab.') }
  if (i.air === 'humid') { s += 1; why.push('Very humid, still air favors it. Spore production is strongest at 85 to 95% humidity.') }
  const cover = 'Before you touch it, lay a damp paper towel over the patch, reaching at least 5 cm past its edge, so the dry spores cannot fly.'
  if (s >= 5) return { tone: 'bad', head: 'Very likely cobweb mold', score: s, why, act: [cover, 'Switch off fans while you handle it, and do not mist or water over it. Water and moving air spread the spores.', 'Break off any mushrooms under the cover so they stop feeding it, and check the spot every day for regrowth. If it comes back, discard the block outdoors.', 'Lower the humidity a little and give more fresh air. Penn State notes the mold is held back by drier air.'] }
  if (s >= 3) return { tone: 'watch', head: 'Could be cobweb mold: measure it for a day', score: s, why, act: ['Mark the edge of the patch on the outside of the tub or bag and measure again in 24 hours.', 'More than 10 mm of new growth, or any wet rot on mushrooms, points to cobweb mold.', 'Until then, do not mist it and keep it away from other blocks.'] }
  return { tone: 'ok', head: 'More likely mushroom mycelium', score: s, why, act: ['Fuzzy white stems are a known sign of too much moisture or carbon dioxide, says the spawn maker North Spore. They are not mold.', 'Give more fresh air and look again in 24 hours. Mycelium will not race across the surface or rot the mushrooms.'] }
}
