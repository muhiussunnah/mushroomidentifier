/* Contamination by color and look, each line with the source it was read from on 2027-01-01. Raw text: data/gems7/gl/ (cw-grocycle, mm-ifas662, mm-farwest, mm-tolaas, mm-bruise, mm-brownfilm2, mm-outgrow, cw-hdc1008, tr-teagasc-agg, cw-ahdb). Checked by tools/gems7_gl_checks.py. */
export const M_READ = '2027-01-01'
export const M_SRC = {
  gro: 'https://grocycle.com/mushroom-contamination/',
  uf: 'https://ask.ifas.ufl.edu/publication/SS662/pdf',
  far: 'https://farwestfungi.com/pages/mini-farm-frequently-asked-questions',
  tolaas: 'https://pubmed.ncbi.nlm.nih.gov/31560599/',
  bruise: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3792865/',
  film: 'https://pubmed.ncbi.nlm.nih.gov/32008754/',
  film2: 'https://pubmed.ncbi.nlm.nih.gov/35283832/',
  outgrow: 'https://www.out-grow.com/blogs/growing-mushrooms/what-is-mycelial-overlay-and-how-do-you-fix-it',
  teagasc: 'https://teagasc.ie/wp-content/uploads/media/website/publications/2015/Trichoderma-aggressivum.pdf',
  ahdb: 'https://horticulture.ahdb.org.uk/knowledge-library/fungal-diseases-in-mushrooms-cobweb-disease',
  hdc: 'https://horticulture.ahdb.org.uk/knowledge-library/identification-control-of-cobweb-disease-on-mushrooms',
  pv: 'https://plantvillage.psu.edu/topics/mushrooms/infos',
}

export type Sure = 'High' | 'Medium' | 'Low'
/** k = option key, see = what the grower sees, cause = most likely cause, sure = how far looks alone can be trusted (our rating), to = page with the detail. */
export type Look = { k: string; see: string; cause: string; sure: Sure; tone: 'ok' | 'watch' | 'bad'; why: string; act: string[]; who: string; u: string; to?: string }
export const LOOKS: Look[] = [
  { k: 'white', see: 'Even white, cottony or ropey', cause: 'Mushroom mycelium', sure: 'Medium', tone: 'ok', why: 'The soft white growth on a block is the mycelium itself, as one kit maker tells its customers. Keep in mind that young green mold is white too, so color alone is not proof.', act: ['Leave it alone and look again tomorrow.', 'Any color, powder, slime or sour smell changes the answer.'], who: 'Far West Fungi', u: M_SRC.far },
  { k: 'green', see: 'Green or blue-green powder', cause: 'Trichoderma. Also Penicillium or Aspergillus', sure: 'High', tone: 'bad', why: 'The University of Florida names Trichoderma as a common contaminant with rapid greenish growth. Penicillium starts as white circles and then makes green or yellow spores. Which mold it is takes a lab, but it is mold.', act: ['Move it away from clean bags now.', 'Do not use green grain spawn.', 'Open the trichoderma page for the day-by-day check.'], who: 'University of Florida', u: M_SRC.uf, to: '/trichoderma' },
  { k: 'gray', see: 'Gray or white wisps above the surface, spreading fast', cause: 'Cobweb mold', sure: 'Medium', tone: 'watch', why: 'Cobweb mold grows at least 1 to 2 cm a day and lies over the surface like a web. Fluffy mushroom mycelium can look similar for a day, so measure the growth.', act: ['Mark the edge and measure again in 24 hours.', 'Do not mist or fan it. Use the cobweb mold checker.'], who: 'AHDB', u: M_SRC.ahdb, to: '/cobweb-mold' },
  { k: 'black', see: 'Gray fuzz with tiny black pin heads', cause: 'Black bread mold (Rhizopus), also called pin mold', sure: 'High', tone: 'bad', why: 'It looks wispy like cobweb mold at first, then grows tiny black heads full of spores. The mycelium goes from white to gray to black.', act: ['Discard the substrate and start over.', 'Keep fungus gnats and fruit flies out. They carry the spores.'], who: 'GroCycle', u: M_SRC.gro },
  { k: 'orange', see: 'Pink to bright orange powder or lumps', cause: 'Orange bread mold (Neurospora)', sure: 'High', tone: 'bad', why: 'Thin orange-white wisps turn into bright orange powder, then into lumps that release spores. One guide says it can appear, grow and make spores within 8 to 12 hours. A faint pink tinge on an old gray web is more likely aged cobweb mold.', act: ['Seal the block in a plastic bag and dispose of it at once.', 'Do not disturb the orange lumps. They release a cloud of spores.'], who: 'GroCycle', u: M_SRC.gro },
  { k: 'yellow', see: 'Yellow or amber drops of liquid on white mycelium', cause: 'Exudate made by the mycelium', sure: 'Medium', tone: 'ok', why: 'One kit maker calls the yellow juice mycelium exudate, a byproduct of growth that is normal and harmless. Dry yellow spots or yellow powder are different: the University of Florida lists yellow spots among signs of contamination.', act: ['Clear drops on clean white mycelium: leave it.', 'Cloudy slime or a sour smell: treat it as bacteria.'], who: 'Far West Fungi', u: M_SRC.far },
  { k: 'blotch', see: 'Brown, wet or slimy spots on the mushrooms', cause: 'Bacterial blotch (Pseudomonas)', sure: 'Medium', tone: 'watch', why: 'Water left on the caps lets Pseudomonas bacteria build up and brown the surface. A 2019 review calls bacterial blotch the most important disease of button mushroom farming worldwide. Brown spots can also come from cobweb or green mold spores.', act: ['Give more fresh air, so water drops do not sit on the caps for long.', 'Look for a moldy patch nearby to rule the molds out.'], who: 'Plant Disease, 2019', u: M_SRC.tolaas },
  { k: 'film', see: 'Brown skin or brown patches on a shiitake block', cause: 'Brown film, a normal stage of shiitake', sure: 'High', tone: 'ok', why: 'Shiitake mycelium lays down a brown, melanin-like pigment on its surface when it matures. Researchers describe this brown film as a step toward a good crop.', act: ['Nothing to fix on shiitake.', 'On other mushrooms, brown and wet with a sour smell points to bacteria.'], who: 'Fungal Biology, 2020', u: M_SRC.film },
  { k: 'bruise', see: 'Blue-gray or brown marks where it was touched or pressed', cause: 'Bruising, or the natural color of the variety', sure: 'Low', tone: 'watch', why: 'In button mushrooms, damage lets enzymes turn phenols into quinones, which go on to form dark melanin. Oyster mushrooms can be gray or blue by nature. Blue, green, black or yellow spots on the substrate itself are listed by the University of Florida as signs of contamination.', act: ['Wait 24 to 48 hours. A bruise stays flat and stays put.', 'Mold grows wider and turns fuzzy or powdery.'], who: 'PLoS ONE, 2013', u: M_SRC.bruise },
  { k: 'overlay', see: 'Thick, smooth white mat on top and no pins', cause: 'Overlay: the mushroom’s own mycelium', sure: 'Medium', tone: 'watch', why: 'Overlay is continued growth of mycelium over the surface in place of pins. A grow supplier that quotes the American Mushroom Institute definition lists its usual triggers: too little fresh air, too much warmth and a late start of fruiting.', act: ['Raise fresh air and move to the fruiting temperature for your mushroom.', 'Discard only if colored mold, slime or a sour smell comes with the mat.'], who: 'Out-Grow (grow supplier blog)', u: '' },
  { k: 'slime', see: 'Wet, slimy gray patch with a sour smell', cause: 'Bacteria, often Bacillus (wet spot, sour rot)', sure: 'High', tone: 'bad', why: 'Usually found at the bottom of grain jars. The spores of these bacteria can survive sterilizing, which is why grain is soaked 12 to 24 hours first.', act: ['Do not use the jar as spawn.', 'Next time soak the grain 12 to 24 hours before you sterilize it.'], who: 'GroCycle', u: M_SRC.gro },
]

export type ColorIn = { look: string; smell: string; change: string }
/** Adds what smell and a day of waiting tell you to the line for the look. */
export function extra(i: ColorIn, l: Look): string[] {
  const out: string[] = []
  if (i.smell === 'sour' && l.k !== 'slime') out.push('A sour smell points to bacteria, whatever the color. Do not use it as spawn.')
  if (i.smell === 'musty' && (l.k === 'white' || l.k === 'gray')) out.push('A damp, musty smell is what one grower guide reports for cobweb mold.')
  if (i.change === 'fast' && (l.k === 'white' || l.k === 'bruise' || l.k === 'overlay')) out.push('Fast overnight spread is not typical of mycelium, bruises or overlay. Compare it with the gray wisps and orange lines.')
  if (i.change === 'powder' && l.tone !== 'bad') out.push('A surface that turns powdery or colored is making spores. Treat it as mold from now on.')
  if (i.change === 'same' && l.k === 'bruise') out.push('No change after a day fits a bruise.')
  return out
}
