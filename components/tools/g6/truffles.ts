/* Truffle season windows as each source prints them, read 2027-01-01 (raw: data/gems6/grow/tr-*.txt). Vague words become dates: early = the 1st, start of a month = the 7th, mid = the 15th, late = the 21st. */
export const T_SRC = {
  pie: 'https://www.regione.piemonte.it/web/media/5629/download', ffs: 'https://www.finefoodspecialist.co.uk/blogs/blog/the-fine-food-specialist-guide-to-truffles', th: 'https://www.costco.co.uk/medias/sys_master/default/h6c/h1e/538683606269982.pdf', mel: 'https://www.melissas.com/blogs/food-trends/food-trends-truffles',
  osu: 'https://extension.oregonstate.edu/catalog/em-9369-oregon-native-edible-truffles', opb: 'https://www.opb.org/television/programs/oregon-field-guide/article/oregon-truffles-dogs-festival/', myk: 'https://mykoweb.com/articles/OregonTruffles.html',
  uf: 'https://ask.ifas.ufl.edu/publication/PP330', noble: 'https://www.noble.org/regenerative-agriculture/add-income-with-pecan-truffles/', staff: 'https://www.thestaffcanteen.com/News/australian-truffle-season-getting-shorter-what-chefs-need-to-know',
  region: 'https://region.com.au/meet-the-makers-every-dog-will-have-its-day-during-truffle-season/463033/', wai: 'https://www.christchurchnz.com/visit/eat-and-drink/food-guide/truffle-hunting-in-waipara', lime: 'https://limestonehills.co.nz/truffles/',
  nc: 'https://newcropsorganics.ces.ncsu.edu/news/weve-made-an-exciting-discovery-in-our-nc-state-university-research-truffle-orchard/',
}
/** w = windows as [start, end] in MMDD, both ends included. A window may run over New Year. */
export type Win = { n: string; u: string; says: string; w: [number, number][] }
export type Truffle = { k: string; n: string; l: string; r: 'eu' | 'us' | 'south'; s: Win[] }
const PIE = 'Piedmont Region, official calendar'; const FFS = 'Fine Food Specialist, UK'; const TH = 'TruffleHunter, UK'; const MEL = "Melissa's, US"
export const TRUFFLES: Truffle[] = [
  { k: 'alba', n: 'White Alba truffle', l: 'Tuber magnatum', r: 'eu', s: [
    { n: PIE, u: T_SRC.pie, says: 'October 1 to January 31', w: [[1001, 131]] }, { n: FFS, u: T_SRC.ffs, says: 'October to December', w: [[1001, 1231]] },
    { n: TH, u: T_SRC.th, says: 'Early October to end of December', w: [[1001, 1231]] }, { n: MEL, u: T_SRC.mel, says: 'September to December', w: [[901, 1231]] }] },
  { k: 'peri', n: 'Périgord black truffle', l: 'Tuber melanosporum', r: 'eu', s: [
    { n: PIE, u: T_SRC.pie, says: 'December 15 to March 15', w: [[1215, 315]] }, { n: FFS, u: T_SRC.ffs, says: 'December to March', w: [[1201, 331]] },
    { n: TH, u: T_SRC.th, says: 'Early December to start of March', w: [[1201, 307]] }, { n: MEL, u: T_SRC.mel, says: 'November to March', w: [[1101, 331]] }] },
  { k: 'summer', n: 'Black summer truffle', l: 'Tuber aestivum', r: 'eu', s: [
    { n: PIE, u: T_SRC.pie, says: 'June 1 to August 31, then October 1 to November 30', w: [[601, 831], [1001, 1130]] }, { n: FFS, u: T_SRC.ffs, says: 'May to September', w: [[501, 930]] },
    { n: TH, u: T_SRC.th, says: 'Early June to early August', w: [[601, 807]] }, { n: MEL, u: T_SRC.mel, says: 'May to August', w: [[501, 831]] }] },
  { k: 'burg', n: 'Burgundy (autumn black) truffle', l: 'Tuber uncinatum', r: 'eu', s: [
    { n: PIE, u: T_SRC.pie, says: 'October 1 to December 31', w: [[1001, 1231]] }, { n: FFS, u: T_SRC.ffs, says: 'September to December', w: [[901, 1231]] },
    { n: TH, u: T_SRC.th, says: 'Early October to end of December', w: [[1001, 1231]] }, { n: MEL, u: T_SRC.mel, says: 'Mid September to November', w: [[915, 1130]] }] },
  { k: 'bian', n: 'Bianchetto (white spring) truffle', l: 'Tuber borchii', r: 'eu', s: [
    { n: PIE, u: T_SRC.pie, says: 'January 15 to April 30', w: [[115, 430]] }, { n: FFS, u: T_SRC.ffs, says: 'January to April', w: [[101, 430]] }, { n: TH, u: T_SRC.th, says: 'Early January to end of March', w: [[101, 331]] }] },
  { k: 'brum', n: 'Winter (brumale) truffle', l: 'Tuber brumale', r: 'eu', s: [{ n: PIE, u: T_SRC.pie, says: 'December 15 to March 15', w: [[1215, 315]] }] },
  { k: 'orw', n: 'Oregon winter white truffle', l: 'Tuber oregonense', r: 'us', s: [{ n: 'Oregon State University', u: T_SRC.osu, says: 'October to February', w: [[1001, 229]] }] },
  { k: 'ors', n: 'Oregon spring white truffle', l: 'Tuber gibbosum', r: 'us', s: [{ n: 'Oregon State University', u: T_SRC.osu, says: 'January to June', w: [[101, 630]] }] },
  { k: 'orb', n: 'Oregon black truffle', l: 'Leucangium carthusianum', r: 'us', s: [{ n: 'Oregon State University', u: T_SRC.osu, says: 'September to February', w: [[901, 229]] }] },
  { k: 'pecan', n: 'Pecan truffle', l: 'Tuber lyonii', r: 'us', s: [{ n: 'University of Florida', u: T_SRC.uf, says: 'Forms from late July, best in August and September, on to December if the soil stays moist', w: [[721, 1231]] }] },
  { k: 'aus', n: 'Australian black truffle', l: 'Tuber melanosporum', r: 'south', s: [
    { n: 'The Staff Canteen', u: T_SRC.staff, says: 'June to August, best after the winter solstice', w: [[601, 831]] }, { n: 'Region Canberra', u: T_SRC.region, says: 'About 10 weeks from the winter solstice', w: [[621, 830]] }, { n: MEL, u: T_SRC.mel, says: 'May to August', w: [[501, 831]] }] },
  { k: 'nz', n: 'New Zealand black truffle', l: 'Tuber melanosporum', r: 'south', s: [
    { n: 'ChristchurchNZ, Waipara', u: T_SRC.wai, says: 'Early June to late August', w: [[601, 831]] }, { n: 'Limestone Hills grower', u: T_SRC.lime, says: 'Best June to early August, over by mid September', w: [[601, 915]] }] },
]
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const inside = (x: number, [a, b]: [number, number]) => (a <= b ? x >= a && x <= b : x >= a || x <= b)
/** How many of a truffle's sources put this day (MMDD) in season. */
export const yes = (t: Truffle, day: number) => t.s.filter((s) => s.w.some((w) => inside(day, w))).length
/** Share of sources that include the 15th of month i (0 to 11). */
export const share = (t: Truffle, i: number) => yes(t, (i + 1) * 100 + 15) / t.s.length
