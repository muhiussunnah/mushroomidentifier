/* Mushroom flavor chart. Flavor and texture notes: Mushroom Council variety pages, retold in our words.
   Free glutamate and guanylate, mg per 100 g: Umami Information Center, "Umami Information by Food". Lab notes: abstracts of the named papers.
   All read January 1, 2027; raw copies in data/gems7/kc/taste. */
export const UIC = 'https://www.umamiinfo.com/richfood/', UICM = 'https://www.umamiinfo.com/richfood/foodstuff/mushroom.html'
const MC = (s: string) => `https://www.mushroomcouncil.com/varieties/${s}/`
export const PHAT = 'https://doi.org/10.1016/j.foodchem.2015.07.113', MAU = 'https://doi.org/10.1016/s0308-8146(00)00330-7', TSAI07 = 'https://doi.org/10.1016/j.foodchem.2006.10.073', TSAI08 = 'https://doi.org/10.1016/j.foodchem.2007.07.080'
export type Like = 'mild' | 'meaty' | 'nutty' | 'seafood' | 'strong'
export const LIKES: { k: Like; l: string }[] = [{ k: 'mild', l: 'Mild' }, { k: 'meaty', l: 'Meaty and savory' }, { k: 'nutty', l: 'Nutty and sweet' }, { k: 'seafood', l: 'Like seafood' }, { k: 'strong', l: 'Strong and woodsy' }]
/** glu = free glutamate, gmp = guanylate, both mg per 100 g as the Umami Information Center lists them ([low, high]). */
export type Taste = { k: string; name: string; like: Like[]; note: string; noteBy?: string; noteUrl?: string; glu?: [number, number]; gmp?: number; lab?: string; labUrl?: string }
export const TASTES: Taste[] = [
  { k: 'white', name: 'White button', like: ['mild', 'meaty'], note: 'The classic mushroom taste, a little milder than the rest. Crisp when raw, tender and juicy when cooked, and the flavor grows with cooking', noteBy: 'Mushroom Council', noteUrl: MC('white-button'), glu: [40, 110], lab: 'Its species, Agaricus bisporus, was highest in glutamate-like amino acids of 17 kinds tested in Korea: 42.4 mg per gram of dry weight', labUrl: PHAT },
  { k: 'cremini', name: 'Cremini (baby bella)', like: ['meaty'], note: 'Stronger and firmer than white button, with a full savory taste that deepens in the pan', noteBy: 'Mushroom Council', noteUrl: MC('crimini'), glu: [40, 110] },
  { k: 'portobello', name: 'Portobello', like: ['meaty'], note: 'Rich and savory, firm and dense, juicy and meaty once cooked. Takes well to the grill', noteBy: 'Mushroom Council', noteUrl: MC('portabella'), glu: [40, 110] },
  { k: 'shiitake', name: 'Shiitake, fresh', like: ['strong', 'meaty'], note: 'Rich and woodsy, stronger when cooked, with a dense, meaty cap. Stems run from tender to fibrous', noteBy: 'Mushroom Council', noteUrl: MC('shiitake'), glu: [70, 70] },
  { k: 'shiitake-dried', name: 'Shiitake, dried', like: ['strong'], note: 'Strong, earthy smell. Mostly soaked and simmered, and the soaking liquid is used as stock', noteBy: 'Umami Information Center', noteUrl: UICM, glu: [1060, 1060], gmp: 150 },
  { k: 'oyster', name: 'Oyster', like: ['seafood', 'mild'], note: 'Often called briny, with a delicate seafood taste. Velvety and dense, and crisp at the edges when seared', noteBy: 'Mushroom Council', noteUrl: MC('oyster'), lab: 'Top score from human tasters among 17 kinds', labUrl: PHAT },
  { k: 'beech', name: 'Beech (shimeji)', like: ['nutty'], note: 'Bitter raw. Cooked, it turns sweet, savory and nutty, and stays crunchy', noteBy: 'Mushroom Council', noteUrl: MC('beech'), glu: [140, 140] },
  { k: 'maitake', name: 'Maitake (hen of the woods)', like: ['strong'], note: 'A distinct aroma and a rich, woodsy taste, with a succulent texture', noteBy: 'Mushroom Council', noteUrl: MC('maitake'), lab: 'Low in flavor nucleotides in a lab comparison of four specialty kinds', labUrl: MAU },
  { k: 'lions-mane', name: "Lion's mane", like: ['seafood', 'mild'], note: 'Mildly sweet and tender, close to scallop, crab or lobster', noteBy: 'Mushroom Council', noteUrl: MC('lions-mane'), lab: 'Low in flavor nucleotides in the same comparison, which fits its mild taste', labUrl: MAU },
  { k: 'enoki', name: 'Enoki', like: [], note: 'Used in Japanese stews for the guanylate it adds next to meat and cabbage', noteBy: 'Umami Information Center', noteUrl: UICM, glu: [90, 90], gmp: 50, lab: 'Top score on an electronic tongue among 17 kinds', labUrl: PHAT },
  { k: 'truffle', name: 'Truffle', like: ['strong'], note: 'Valued as much for its aroma as for its taste', noteBy: 'Umami Information Center', noteUrl: UICM, glu: [60, 80] },
]
/** Other foods on the same Umami Information Center list, free glutamate in mg per 100 g. */
export const OTHERS: { name: string; glu: string }[] = [{ name: 'Beef', glu: '10' }, { name: 'Chicken', glu: '20 to 50' }, { name: 'Tomatoes', glu: '150 to 250' }, { name: 'Dried tomatoes', glu: '650 to 1,140' }, { name: 'Soy sauce', glu: '400 to 1,700' }, { name: 'Parmigiano Reggiano', glu: '1,200 to 1,680' }, { name: 'Ma kombu (kelp)', glu: '1,610 to 3,050' }]
export const gluText = (t: Taste) => (t.glu ? (t.glu[0] === t.glu[1] ? t.glu[0].toLocaleString('en-US') : `${t.glu[0]} to ${t.glu[1]}`) : 'not listed')
