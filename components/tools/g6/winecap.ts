/* Wine cap beds: coverage and planting windows as printed by each source, read 2027-01-01 (raw: data/gems6/grow/wc-*.txt). */
export type Cover = { k: string; n: string; u: string; perLb: [number, number] | null; perBag: number | null; says: string; depth: string }
/** perLb = square feet one pound covers. perBag = square feet per bag when the page does not print the bag weight. */
export const COVER: Cover[] = [
  { k: 'gkh', n: 'Gardening Know How', u: 'https://www.gardeningknowhow.com/edible/vegetables/mushrooms/growing-wine-cap-mushrooms.htm', perLb: [3, 3], perBag: null, says: 'About 3 sq ft per pound', depth: '6 to 8 in' },
  { k: 'ff', n: 'Field and Forest', u: 'https://fieldforest.net/how-to-grow-wine-cap-mushrooms-in-wood-chips-or-straw/', perLb: [5, 5], perBag: null, says: '25 sq ft per 5 lb bag', depth: '4 to 6 in' },
  { k: 'savvy', n: 'Savvy Gardening', u: 'https://savvygardening.com/growing-wine-cap-mushrooms/', perLb: [9, 10], perBag: null, says: '9 to 10 sq ft per pound', depth: 'Not given' },
  { k: 'mushies', n: 'Mushies grower book', u: 'https://s3.amazonaws.com/kajabi-storefronts-production/file-uploads/sites/2147600229/themes/2157479846/downloads/e07b5c1-884c-a54e-f00b-c6f7477ea7e1_mushies-book-wine-cap.pdf', perLb: [50 / 5.5, 50 / 5.5], perBag: null, says: 'At least 50 sq ft per 5.5 lb bag', depth: 'About 4 in' },
  { k: 'fedco', n: 'Fedco Seeds', u: 'https://fedcoseeds.com/forms/BedBookletWeb.pdf', perLb: null, perBag: 16, says: '4 x 4 ft per bag', depth: '6 in or more' },
  { k: 'johnny', n: "Johnny's Selected Seeds", u: 'https://www.johnnyseeds.com/on/demandware.static/-/Library-Sites-JSSSharedLibrary/default/dwc0952f93/assets/information/8825-almond-agaricus-wine-cap-sawdust-spawn-tech-sheet.pdf', perLb: null, perBag: 16, says: 'Roughly 4 x 4 ft per bag', depth: '4 to 7 in' },
]
const SHEET = 'https://fieldforest.net/how-to-grow-wine-cap-mushrooms-in-wood-chips-or-straw/'
const SPAWN = 'https://fieldforest.net/wine-cap-stropharia-rugoso-annulata-sawdust-spawn/'
export type Region = { k: string; n: string; plant: string; first: string; src: string; u: string }
export const REGIONS: Region[] = [
  { k: 'north', n: 'North and Midwest', plant: 'Spring, once days stay above 50°F, or late summer to early fall with at least 4 such weeks left', first: 'Fall after a spring start. Summer of the next year after a fall start', src: 'Field and Forest', u: SHEET },
  { k: 'ne', n: 'Northeast', plant: 'Any time in the growing season. In New York City, early April to mid October', first: '2 to 6 months', src: 'Cornell, Brooklyn Botanic Garden', u: 'https://www.bbg.org/article/how_to_grow_winecap_mushrooms' },
  { k: 'south', n: 'Southeast and mild winters', plant: 'Fall, through the mild winter, to early spring', first: 'About 4 months, longer in heat', src: 'Field and Forest', u: SPAWN },
  { k: 'texas', n: 'Texas and the Gulf', plant: 'Late summer to early fall. A March bed mostly rotted before it could fruit', first: 'January and February, from an August bed', src: 'Field and Forest, Texas trial', u: 'https://fieldforest.net/blog/citizen-science-testing-wine-cap-planting-times-in-southern-climates/' },
]
export const poundsFor = (sqft: number, c: Cover): [number, number] | null => (c.perLb ? [sqft / c.perLb[1], sqft / c.perLb[0]] : null)
