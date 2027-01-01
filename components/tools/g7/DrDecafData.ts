/* Measured and official caffeine figures for decaf, read 2027-01-01.
   FDA "Spilling the Beans" (content current as of 08/28/2024): decaf coffee typically 2 to 15 mg per 8 fl oz, regular brewed coffee 113 to 247 mg per 12 fl oz, 400 mg a day for most adults.
   McCusker and others, J Anal Toxicol 2006 (PubMed 17132260, abstract): measured decaf from coffee shops. */
export const READ = '2027-01-01'
export const FDA_URL = 'https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much'
export const MCCUSKER = 'https://pubmed.ncbi.nlm.nih.gov/17132260/'
export const FDA = { regLo: 113, regHi: 247, decLo: 2, decHi: 15, limit: 400 }
export const MEASURED: { what: string; mg: string; s: string; u: string }[] = [
  { what: 'Decaf coffee, typical, 8 fl oz cup', mg: '2 to 15 mg', s: 'FDA', u: FDA_URL },
  { what: 'Ten decaf coffees bought at different coffee shops, 16 oz serving', mg: '0 to 13.9 mg', s: 'McCusker and others, 2006', u: MCCUSKER },
  { what: 'Decaf espresso from one Starbucks, six shots', mg: '3.0 to 15.8 mg a shot', s: 'McCusker and others, 2006', u: MCCUSKER },
  { what: 'Brewed decaf from the same outlet, six samples, 16 oz', mg: '12.0 to 13.4 mg', s: 'McCusker and others, 2006', u: MCCUSKER },
  { what: 'Regular brewed coffee, 12 fl oz', mg: '113 to 247 mg', s: 'FDA', u: FDA_URL },
]

/* Maker pages opened in a browser on 2027-01-01 (the shops refuse scripts). What each page says about its decaf, in its own terms. */
export const DECAF_PAGES: { b: string; p: string; method: string; stated: string; u: string }[] = [
  { b: 'NeuRoast', p: 'Organic Decaf Ground Mushroom Coffee', method: 'Swiss Water Process', stated: 'About 5 mg of caffeine per 2-tablespoon serving', u: 'https://www.neuroast.com/products/organic-decaf-mushroom-coffee' },
  { b: 'Laird Superfood', p: 'Perform Decaf Ground', method: 'Swiss Water Process', stated: 'No milligram figure. The page calls the drink caffeine-free when paired with its creamer', u: 'https://lairdsuperfood.com/products/organic-decaf-perform-functional-mushroom-ground-medium-roast-coffee' },
  { b: 'Four Sigmatic', p: 'Calm Decaf Ground', method: 'Not stated on the page', stated: 'No milligram figure. Caffeine level is given as "Decaf"', u: 'https://us.foursigmatic.com/products/calm-decaf-ground-coffee-bag' },
]
