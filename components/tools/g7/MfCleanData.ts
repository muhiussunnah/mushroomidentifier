/* What named sources say about cleaning, storing and cooking morels. Every line was read from the linked page on January 1, 2027.
   Raw copies: content workspace, data/gems7/mf/clean-*. Nothing here is our own kitchen advice: where sources differ, both are kept. */

export const READ = '2027-01-01'

export type SrcKey = 'fda' | 'cdc' | 'mt' | 'il' | 'iaA' | 'iaY' | 'mdc' | 'uaf' | 'nchfp'
export const SOURCES: Record<SrcKey, { short: string; name: string; url: string }> = {
  fda: { short: 'FDA', name: 'FDA, Investigation of Illnesses: Morel Mushrooms (May 2023)', url: 'https://www.fda.gov/food/outbreaks-foodborne-illness/investigation-illnesses-morel-mushrooms-may-2023' },
  cdc: { short: 'CDC', name: 'CDC, MMWR 2024;73:219-224, Outbreak Linked to Morel Mushroom Exposure, Montana, 2023', url: 'https://www.cdc.gov/mmwr/volumes/73/wr/mm7310a1.htm' },
  mt: { short: 'Montana DPHHS', name: 'Montana Department of Public Health and Human Services, Morel Mushrooms', url: 'https://dphhs.mt.gov/publichealth/cdepi/diseases/MorelMushrooms' },
  il: { short: 'Illinois Extension', name: 'University of Illinois Extension, Morel mushroom madness (March 21, 2025)', url: 'https://extension.illinois.edu/blogs/simply-nutritious-quick-and-delicious/2025-03-21-morel-mushroom-madness' },
  iaA: { short: 'Iowa State AnswerLine', name: 'Iowa State University Extension, AnswerLine (May 2, 2023)', url: 'https://blogs.extension.iastate.edu/answerline/2023/05/02/shrooming-in-the-woods-or-supermarket-its-a-good-thing/' },
  iaY: { short: 'Iowa State Yard and Garden', name: 'Iowa State University Extension, Floods and morel hunting (April 12, 2019)', url: 'https://yardandgarden.extension.iastate.edu/article/2019/04/floods-and-morel-hunting-oh-my' },
  mdc: { short: 'Missouri Dept. of Conservation', name: 'Missouri Department of Conservation, Basic Mushroom Prep', url: 'https://mdc.mo.gov/discover-nature/activities/mushroom-hunting/basic-mushroom-prep' },
  uaf: { short: 'Alaska Extension', name: 'University of Alaska Fairbanks Extension, FNH-00020, Collecting, Preserving and Using Morel Mushrooms (revised June 2021)', url: 'https://www.uaf.edu/ces/publications/database/food/files/pdfs/FNH-00020-Morel-Mushrooms.ADA.pdf' },
  nchfp: { short: 'NCHFP', name: 'National Center for Home Food Preservation, Freezing Mushrooms', url: 'https://nchfp.uga.edu/how/freeze/vegetable/freezing-mushrooms/' },
}

/** The outbreak numbers on the FDA page (as of July 19, 2023). */
export const OUTBREAK = { ill: 51, hospital: 3, deaths: 2, ateMorels: 45 }

/** Salt water: who says what. `soak` is the shortest honest label for the table. */
export const SOAK: { src: SrcKey; soak: 'Yes' | 'Describes it' | 'No' | 'Not mentioned'; minutes: string; says: string }[] = [
  { src: 'il', soak: 'Yes', minutes: '30 minutes', says: 'Soak in lukewarm salted water, changing the water a few times. Avoid oversoaking, which can dilute the flavor.' },
  { src: 'iaA', soak: 'Yes', minutes: '30 minutes', says: 'Repeats the Illinois soak for morels, then rinse well and pat dry. The same article says never to soak other fresh mushrooms.' },
  { src: 'mdc', soak: 'Describes it', minutes: 'A few minutes', says: 'After cutting morels lengthwise, many people soak them in lightly salted water to get insects out. Opinions vary about using water at all, so try not to get them too soaked.' },
  { src: 'uaf', soak: 'No', minutes: 'None', says: 'Wipe gently with a damp cloth or soft brush. Do not wash morels before storage. Rinse in cold water only before freezing.' },
  { src: 'fda', soak: 'Not mentioned', minutes: 'None given', says: 'Covers choosing, storing and cooking only.' },
  { src: 'mt', soak: 'Not mentioned', minutes: 'None given', says: 'Covers choosing, storing and cooking only.' },
  { src: 'cdc', soak: 'Not mentioned', minutes: 'None given', says: 'Covers refrigeration and thorough cooking only.' },
]

/** Fresh morels in the refrigerator. `low` and `high` are days, when the source gives a number. */
export const FRIDGE: { src: SrcKey; temp: string; wrap: string; time: string; low?: number; high?: number }[] = [
  { src: 'il', temp: 'Not given', wrap: 'Keep them unwashed', time: '1 to 2 days', low: 1, high: 2 },
  { src: 'uaf', temp: '34 to 35°F', wrap: 'Paper bag or waxed paper, not plastic', time: '2 to 3 days', low: 2, high: 3 },
  { src: 'iaA', temp: 'Not given', wrap: 'Paper bags with air moving around them', time: 'Eat within 4 days, best in 1 to 2. Also says about a week if picked in good condition', low: 1, high: 7 },
  { src: 'mdc', temp: 'Not given', wrap: 'A bowl with a damp towel over the top', time: 'Cook at once or preserve. Some mushrooms may last a few days' },
  { src: 'fda', temp: '40°F or below', wrap: 'Original pack or a paper bag', time: 'No number given' },
  { src: 'mt', temp: '40°F or below', wrap: 'Paper bag. No plastic bags, which make mushrooms sweat', time: 'No number given' },
]

/** Freezing, drying and rehydrating numbers. */
export const KEEP: { what: string; value: string; src: SrcKey[] }[] = [
  { what: 'Freezing raw', value: 'Not recommended: raw morels keep poorly and may turn bitter', src: ['uaf'] },
  { what: 'Steam before freezing', value: '5 minutes for whole mushrooms, over water with 1 teaspoon of lemon juice per pint', src: ['uaf', 'nchfp'] },
  { what: 'Or blanch before freezing', value: '3 minutes in boiling water with 1 teaspoon of lemon juice per pint', src: ['uaf', 'il'] },
  { what: 'Packing for the freezer', value: 'Cool promptly, leave 1/2 inch of headspace', src: ['uaf', 'il', 'nchfp'] },
  { what: 'Drying time in a dehydrator', value: 'Usually 8 to 10 hours, until brittle', src: ['uaf', 'il'] },
  { what: 'How dry is dry', value: 'Brittle, with less than 10% moisture left', src: ['uaf'] },
  { what: 'Oven drying', value: 'Only if the oven can hold 140°F. Hotter ovens cook the morels', src: ['uaf'] },
  { what: 'Dried morels in the pantry', value: 'Airtight food-grade container, up to 3 months at room temperature, longer in the freezer', src: ['uaf'] },
  { what: 'Rehydrating', value: 'Simmer 20 to 30 minutes, 1 part mushrooms to 3 parts water', src: ['uaf', 'il'] },
  { what: 'Canning or pickling', value: 'Not recommended: no research-based processing times exist for morels', src: ['uaf'] },
]

export type Step = { t: string; src: SrcKey[] }
export type Answer = { tone: 'ok' | 'care' | 'stop'; head: string; steps: Step[]; keeps: string; cook: boolean }
export type Pickers = { form: string; state: string; plan: string }

const CUT: Step = { t: 'Slice each morel in half from top to bottom and look inside for insects. A true morel is hollow inside.', src: ['mdc', 'mt'] }
const BRUSH: Step = { t: 'Wipe off dirt with a damp cloth or a soft brush.', src: ['uaf', 'mdc'] }
const RINSE: Step = { t: 'If brushing is not enough, rinse with water but do not let them get soaked. Let them drain before they go in the pan.', src: ['mdc'] }
const SOAK_SHORT: Step = { t: 'For insects in the pits and the hollow stem: a few minutes in lightly salted water.', src: ['mdc'] }
const SOAK_LONG: Step = { t: 'Illinois Extension goes further: 30 minutes in lukewarm salted water, changing the water a few times, and no longer, because flavor washes out.', src: ['il', 'iaA'] }
const TRIM: Step = { t: 'Cut away and discard any part that is discolored or has insects or maggots in it.', src: ['uaf'] }
const DRY_OFF: Step = { t: 'Rinse well and pat dry.', src: ['iaA'] }

/** The method and the storage time for one set of choices. Pure: the page and the widget both read the same rules. */
export function method(p: Pickers): Answer {
  if (p.form === 'dried') {
    if (p.plan === 'store') return { tone: 'ok', head: 'Keep dried morels airtight', steps: [
      { t: 'Check that they are brittle. Mushrooms must be dried to under 10% moisture so that nothing can grow on them.', src: ['uaf'] },
      { t: 'Store in an airtight, food-grade container.', src: ['uaf'] },
    ], keeps: 'Up to 3 months at room temperature, longer in the freezer (Alaska Extension). No other source we read gives a time.', cook: false }
    return { tone: 'ok', head: 'Rehydrate, then cook fully', steps: [
      { t: 'Pour boiling water over the dried morels and simmer 20 to 30 minutes, or until they are back to their shape. Use 1 part mushrooms to 3 parts water.', src: ['uaf', 'il'] },
      { t: 'Or add them dry to a soup or other dish with plenty of liquid and cook at least 20 minutes.', src: ['uaf'] },
    ], keeps: 'Use them once rehydrated. The sources give no fridge time for soaked dried morels.', cook: true }
  }
  if (p.state === 'soft') return { tone: 'stop', head: 'Do not clean them. Throw them out', steps: [
    { t: 'Choose morels that are dry and firm, and avoid any that are bruised, discolored or slimy. Spoilage may change toxin levels.', src: ['fda', 'mt'] },
    { t: 'Pick only intact morels with no slime, rot or sign of decay.', src: ['iaY'] },
  ], keeps: 'Not for storing.', cook: false }
  if (p.state === 'flood') return { tone: 'care', head: 'No source gives a way to wash this off', steps: [
    { t: 'Iowa State Extension advises against picking where floodwater may have left pesticides, heavy metals or other chemicals, or where animals have died.', src: ['iaY'] },
    { t: 'None of the sources we read describes a rinse or soak that deals with such residue. If you are not sure what the water carried, do not eat them.', src: ['iaY'] },
  ], keeps: 'Not for storing.', cook: false }

  const dirty = p.state === 'dirt', bugs = p.state === 'bugs'
  if (p.plan === 'fridge') return { tone: 'ok', head: 'Store them dry and unwashed, in paper', steps: [
    BRUSH,
    ...(bugs ? [TRIM] : []),
    { t: 'Do not wash morels before storage. They take up water and spoil faster.', src: ['uaf', 'il'] },
    { t: 'Put them in a paper bag or waxed paper, not a plastic bag.', src: ['uaf', 'fda', 'mt', 'iaA'] },
    { t: 'Refrigerate at 40°F or below. Alaska Extension names 34 to 35°F.', src: ['fda', 'cdc', 'mt', 'uaf'] },
    { t: dirty || bugs ? 'Leave the wet cleaning for the day you cook: choose "Cooking today" above for the steps.' : 'Leave any washing for the day you cook.', src: ['uaf'] },
  ], keeps: '1 to 2 days (Illinois Extension), 2 to 3 days (Alaska Extension), or within 4 days and best in 1 to 2 (Iowa State). Iowa State also says about a week for morels picked in good condition.', cook: false }

  const clean: Step[] = [CUT, BRUSH, ...(dirty ? [RINSE] : []), ...(bugs ? [SOAK_SHORT, SOAK_LONG, TRIM, DRY_OFF] : [])]
  if (p.plan === 'freeze') return { tone: 'ok', head: 'Clean, heat, then freeze', steps: [
    ...clean,
    { t: 'Rinse in cold water, shake off the water and trim the stem ends. Slice or quarter morels wider than 1 inch.', src: ['uaf', 'nchfp'] },
    { t: 'Do not freeze them raw. Steam for 5 minutes, or boil for 3 minutes, with 1 teaspoon of lemon juice per pint of water. Or saute them until cooked.', src: ['uaf', 'il', 'nchfp'] },
    { t: 'Cool promptly and pack in freezer containers with 1/2 inch of headspace.', src: ['uaf', 'nchfp'] },
    { t: 'Skip the flour: dusting raw morels with flour before freezing gives a gummy texture.', src: ['uaf'] },
  ], keeps: 'The sources we read give no freezer time for morels. Steamed mushrooms keep longer than ones heated in fat (NCHFP, Alaska Extension).', cook: true }
  if (p.plan === 'dry') return { tone: 'ok', head: 'Brush clean, then dry until brittle', steps: [
    CUT, BRUSH, ...(bugs ? [TRIM] : []),
    { t: 'Dry only fresh morels in good condition, whole or sliced. No blanching is needed. Smaller, even pieces dry faster.', src: ['uaf'] },
    { t: 'In a dehydrator this usually takes 8 to 10 hours. Stop when they are brittle.', src: ['uaf', 'il'] },
    { t: 'An oven works only if it can hold 140°F. Use stainless steel or plastic screens, and dry in a well-aired place.', src: ['uaf'] },
    { t: 'Store in an airtight, food-grade container.', src: ['uaf'] },
  ], keeps: 'Up to 3 months at room temperature, longer in the freezer (Alaska Extension).', cook: false }
  return { tone: 'ok', head: bugs ? 'Cut, soak briefly, dry, cook' : dirty ? 'Cut, brush, rinse lightly, cook' : 'Cut, brush, cook', steps: clean, keeps: 'Cook them now. Cooked leftovers are not covered by these sources.', cook: true }
}
