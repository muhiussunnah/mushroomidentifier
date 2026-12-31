/* Substrates by species with the biological efficiency (BE) each trial published. Read 2027-01-01; raw text in data/gems6/grow (oy-*, ke-*, lm-*, sh-*, ma-*, en-*, pi-*, su-*, lc-uc256745, wc-nine). */
const pmc = (id: string) => `https://pmc.ncbi.nlm.nih.gov/articles/PMC${id}/`
/** s = substrate, be = percent, t = how the trial treated it, n = note. */
export type Trial = { s: string; be: number; t: 'Sterilized' | 'Hot water' | 'Pasteurized' | 'Composted'; n?: string; src: string; u: string }
export type Sp = { k: string; n: string; l: string; treat: string; tip: string; trials: Trial[] }
export const SPECIES: Sp[] = [
  { k: 'oyster', n: 'Oyster', l: 'Pleurotus ostreatus', treat: 'Pasteurize plain straw. Sterilize once you add bran, hulls or sawdust blends.', tip: 'The easiest one. Straw alone matched or beat most blends in these trials.', trials: [
    { s: 'Wheat straw', be: 105, t: 'Hot water', n: '8 hours at 140 to 149°F', src: 'PMC8462683', u: pmc('8462683') },
    { s: 'Straw 66, coffee grounds 17, olive prunings 17', be: 101.7, t: 'Hot water', src: 'PMC8462683', u: pmc('8462683') },
    { s: 'Coffee husks, not composted', be: 57.5, t: 'Sterilized', n: 'With a 20% supplement', src: 'PMC9098300', u: pmc('9098300') },
    { s: 'Oak sawdust 25, cottonseed hulls 75', be: 36.9, t: 'Sterilized', n: 'First flush only', src: 'Sözbir 2015', u: 'https://bioresources.cnr.ncsu.edu/wp-content/uploads/2016/06/BioRes_10_3_4686_Sozbir_BZ_Prod_LC_Waste_Cultiv_P_ostreatus_Mushrooms_7128.pdf' },
    { s: 'Oak sawdust alone', be: 11.8, t: 'Sterilized', n: 'First flush only', src: 'Sözbir 2015', u: 'https://bioresources.cnr.ncsu.edu/wp-content/uploads/2016/06/BioRes_10_3_4686_Sozbir_BZ_Prod_LC_Waste_Cultiv_P_ostreatus_Mushrooms_7128.pdf' },
  ] },
  { k: 'king', n: 'King oyster', l: 'Pleurotus eryngii', treat: 'Sterilize. Field and Forest says it only suits sterilized sawdust, though one trial did well on hot-water rice straw.', tip: 'Feed it: sawdust with bran, not sawdust alone.', trials: [
    { s: 'Sawdust with wheat bran and rice husk', be: 73.5, t: 'Sterilized', n: 'Best of three strains', src: 'PMC3730573', u: pmc('3730573') },
    { s: 'Rice straw', be: 68.7, t: 'Hot water', n: 'Same strain', src: 'PMC3730573', u: pmc('3730573') },
    { s: 'Peanut shells, oak sawdust and wheat bran', be: 44.9, t: 'Sterilized', n: 'Best of nine blends, worst was 17.3%', src: 'Turkish trial, DergiPark', u: 'https://dergipark.org.tr/en/download/article-file/2353984' },
  ] },
  { k: 'lion', n: "Lion's mane", l: 'Hericium erinaceus', treat: 'Sterilize. Every trial here did.', tip: 'Extra protein pays: 4% soybean meal more than doubled the yield in one trial.', trials: [
    { s: 'Corn cob 60, rice straw 16, wheat bran 20', be: 89.1, t: 'Sterilized', src: 'PMC11671258', u: pmc('11671258') },
    { s: 'Rubberwood sawdust', be: 42.6, t: 'Sterilized', src: 'PMC10432537', u: pmc('10432537') },
    { s: 'Rubberwood sawdust with 4% soybean meal', be: 35.6, t: 'Sterilized', n: '15.6% without the meal', src: 'Horticulturae 9:693', u: 'https://www.mdpi.com/2311-7524/9/6/693' },
    { s: 'Bamboo sawdust', be: 14.5, t: 'Sterilized', src: 'PMC10432537', u: pmc('10432537') },
  ] },
  { k: 'shiitake', n: 'Shiitake', l: 'Lentinula edodes', treat: 'Sterilize sawdust blocks. Fresh logs need no treatment.', tip: 'Oak sawdust with 20% wheat bran is the standard. Two flushes in the first trial.', trials: [
    { s: 'Eucalyptus 40, oak 40, wheat bran 20', be: 74.1, t: 'Sterilized', src: 'PMC11575786', u: pmc('11575786') },
    { s: 'Oak sawdust 80, wheat bran 20', be: 59.7, t: 'Sterilized', src: 'PMC11575786', u: pmc('11575786') },
    { s: 'Rice straw 60, oak sawdust 20, bran 18', be: 49.7, t: 'Sterilized', n: 'One flush', src: 'PMC7000765', u: pmc('7000765') },
    { s: 'Maple sawdust 80, wheat bran 20', be: 45.1, t: 'Sterilized', src: 'PMC11575786', u: pmc('11575786') },
  ] },
  { k: 'enoki', n: 'Enoki', l: 'Flammulina velutipes', treat: 'Sterilize. The trial used 3 hours at 250°F.', tip: 'Cottonseed hulls and bran are the classic mix. Needs a cold room to fruit.', trials: [
    { s: 'Ramie stalks 50, cottonseed hulls 20, bran 25', be: 119.7, t: 'Sterilized', n: 'Two flushes', src: 'PMC5595706', u: pmc('5595706') },
    { s: 'Cottonseed hulls 70, wheat bran 25', be: 113.5, t: 'Sterilized', n: 'Two flushes', src: 'PMC5595706', u: pmc('5595706') },
  ] },
  { k: 'maitake', n: 'Maitake', l: 'Grifola frondosa', treat: 'Sterilize. One Penn State trial only pasteurized its mix.', tip: 'Slow: 10 to 12 weeks from spawn to harvest.', trials: [
    { s: 'Oak sawdust with 10% each of bran, millet and rye', be: 47.1, t: 'Pasteurized', n: 'In an autoclaving mixer', src: 'Shen and Royse 2001', u: 'https://pubmed.ncbi.nlm.nih.gov/11693937/' },
    { s: 'Corn cob blend', be: 44.9, t: 'Sterilized', n: 'First flush', src: 'PMC5866258', u: pmc('5866258') },
  ] },
  { k: 'chestnut', n: 'Chestnut and nameko', l: 'Pholiota species', treat: 'Sterilize.', tip: 'The trial grew nameko, a close cousin of the chestnut mushroom. We found no trial of the chestnut itself.', trials: [
    { s: 'Wood chips 38, corn stalks 38, bran, meal', be: 90.8, t: 'Sterilized', n: 'Two flushes', src: 'PMC9060681', u: pmc('9060681') },
    { s: 'Wood chips 76, bran, corn and soy meal', be: 86.2, t: 'Sterilized', n: 'Two flushes', src: 'PMC9060681', u: pmc('9060681') },
  ] },
  { k: 'pioppino', n: 'Pioppino', l: 'Cyclocybe (Agrocybe) species', treat: 'Sterilize.', tip: 'Likes cottonseed hulls better than plain sawdust.', trials: [
    { s: 'Cottonseed hulls 78, bran 20', be: 35.8, t: 'Sterilized', src: 'J. Fungi 11:132', u: 'https://www.mdpi.com/2309-608X/11/2/132' },
    { s: 'Tea residue with sawdust', be: 28.7, t: 'Sterilized', src: 'J. Fungi 11:132', u: 'https://www.mdpi.com/2309-608X/11/2/132' },
  ] },
  { k: 'button', n: 'Button, cremini, portobello', l: 'Agaricus bisporus', treat: 'Composted, then pasteurized with steam. It does not grow on raw straw or sawdust.', tip: 'UC calls 100% excellent, 70% average and 40% poor for this crop.', trials: [
    { s: 'Mushroom compost, average farm', be: 70, t: 'Composted', src: 'University of California', u: 'https://ucanr.edu/sites/default/files/2017-02/256745.pdf' },
  ] },
]
export const TRIALS = SPECIES.reduce((n, s) => n + s.trials.length, 0)

/** Water held per lb of dry material (Ontario ministry table, Rutgers FS537), read 2027-01-01. lo and hi are the two sources where both give a figure. */
export type Mat = { k: string; n: string; lo: number; hi: number; src: string; start: number }
export const MATS: Mat[] = [
  { k: 'wheat', n: 'Wheat straw', lo: 2.1, hi: 2.2, src: 'Ontario 2.1, Rutgers 2.2', start: 10 },
  { k: 'oat', n: 'Oat straw', lo: 2.4, hi: 2.5, src: 'Ontario 2.4 to 2.5, Rutgers 2.5', start: 10 },
  { k: 'barley', n: 'Barley straw', lo: 2, hi: 2, src: 'Ontario', start: 10 },
  { k: 'pellet', n: 'Straw pellets', lo: 4.5, hi: 4.5, src: 'Rutgers', start: 10 },
  { k: 'hard', n: 'Hardwood sawdust', lo: 1.5, hi: 1.5, src: 'Ontario', start: 10 },
  { k: 'soft', n: 'Softwood sawdust', lo: 2.5, hi: 2.5, src: 'Ontario, Rutgers', start: 10 },
  { k: 'cob', n: 'Ground corn cobs', lo: 1.5, hi: 2.1, src: 'Ontario 1.5, Rutgers 2.1', start: 10 },
  { k: 'hull', n: 'Cottonseed or peanut hulls', lo: 2.5, hi: 2.5, src: 'Rutgers', start: 10 },
  { k: 'paper', n: 'Shredded paper and cardboard', lo: 1.6, hi: 2.8, src: 'Rutgers 1.6 (newspaper), Ontario 2.8 (paper)', start: 10 },
]
/** Wettest a material can get (share of water) when it starts at 10% moisture and holds a lb of water per lb. */
export const maxWet = (a: number, start = 0.1) => (a + start) / (1 + a)
/** Pounds of water to bring d lb at moisture s to moisture m. Below zero = already too wet. */
export const waterFor = (d: number, s: number, m: number) => (d * (1 - s)) / (1 - m) - d
