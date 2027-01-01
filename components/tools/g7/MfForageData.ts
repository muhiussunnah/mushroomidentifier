/* Types, labels and the federal rules for /mushroom-foraging. No 'use client': the server page and the picker both read this.
   The rows themselves are in lib/data/g7-foraging.json (tools/gems7_mf_forage.py in the content workspace). */

export type LandStatus = 'yes' | 'limit' | 'permit' | 'no' | 'varies' | 'unclear' | 'unchecked'
export type Land = { k: string; land: string; st: LandStatus; named: boolean; limit?: string | null; q?: string; u?: string; src?: string; note?: string | null }
export type Club = { n: string; w: string | null; y?: string | null }
export type StateRow = { n: string; lands: Land[]; clubs: Club[] }
export type ParkStatus = 'yes' | 'limit' | 'no' | 'absent' | 'unchecked'
export type Park = { n: string; s: string[]; st: ParkStatus; limit?: string | null; u?: string; date?: string | null }
export type Forest = { n: string; s: string[]; use: string; permit: string; comm: string | null; u: string; src: string; date: string }
export type Counts = {
  states: number; rows: number; rowsChecked: number; recheck: number; statesAny: number; parkChecked: number; parkYes: number; parkNo: number; parkNoNamed: number; parkPermit: number; parkOther: number; named: number
  nps: number; npsChecked: number; npsYes: number; npsNo: number; npsAbsent: number; forests: number; forestsOwnPage: number; clubs: number; clubLinks: number; clubStates: number; clubsListed: number
}
export type ForageData = { read: string; counts: Counts; states: StateRow[]; parks: Park[]; forests: Forest[]; regional: Club[]; dc: Club[] }

export const LAND_LABEL: Record<LandStatus, string> = {
  yes: 'Allowed', limit: 'Allowed, with a limit', permit: 'Permit or written permission needed', no: 'Not allowed', varies: 'Varies by park', unclear: 'Unclear for mushrooms', unchecked: 'Not checked',
}
export const PARK_LABEL: Record<ParkStatus, string> = { yes: 'Allowed', limit: 'Allowed, with a limit', no: 'Not allowed', absent: 'Not on the park list', unchecked: 'Not checked' }
/** One accent for yes, red for no, amber for everything that needs a question first. */
export const toneOf = (st: LandStatus | ParkStatus): string => (st === 'yes' || st === 'limit' ? 'var(--accent)' : st === 'no' || st === 'absent' ? '#b42318' : st === 'unchecked' ? 'var(--text-faint)' : '#8a5a00')

export const ABBR: Record<string, string> = {
  Alabama: 'AL', Alaska: 'AK', Arizona: 'AZ', Arkansas: 'AR', California: 'CA', Colorado: 'CO', Connecticut: 'CT', Delaware: 'DE', Florida: 'FL', Georgia: 'GA', Hawaii: 'HI', Idaho: 'ID', Illinois: 'IL', Indiana: 'IN', Iowa: 'IA',
  Kansas: 'KS', Kentucky: 'KY', Louisiana: 'LA', Maine: 'ME', Maryland: 'MD', Massachusetts: 'MA', Michigan: 'MI', Minnesota: 'MN', Mississippi: 'MS', Missouri: 'MO', Montana: 'MT', Nebraska: 'NE', Nevada: 'NV', 'New Hampshire': 'NH',
  'New Jersey': 'NJ', 'New Mexico': 'NM', 'New York': 'NY', 'North Carolina': 'NC', 'North Dakota': 'ND', Ohio: 'OH', Oklahoma: 'OK', Oregon: 'OR', Pennsylvania: 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC', 'South Dakota': 'SD',
  Tennessee: 'TN', Texas: 'TX', Utah: 'UT', Vermont: 'VT', Virginia: 'VA', Washington: 'WA', 'West Virginia': 'WV', Wisconsin: 'WI', Wyoming: 'WY',
}

/* Federal rules, read in the Electronic Code of Federal Regulations (ecfr.gov, version of December 1, 2026) and on blm.gov on January 1, 2027. */
export const ECFR = {
  nps: 'https://www.ecfr.gov/current/title-36/section-2.1',
  usfs: 'https://www.ecfr.gov/current/title-36/section-261.6',
  blm: 'https://www.ecfr.gov/current/title-43/section-8365.1-5',
  fws: 'https://www.ecfr.gov/current/title-50/section-27.51',
  blmPage: 'https://www.blm.gov/Learn/Can-I-Keep-This',
}
export type Federal = { land: string; rule: string; cite: string; url: string; quote: string; short: string }
export const FEDERAL: Federal[] = [
  { land: 'National parks', cite: '36 CFR 2.1', url: ECFR.nps, short: 'Banned unless the park lists it',
    rule: 'Removing plants or their parts is banned. A superintendent may name fruits, berries, nuts or seashells that may be gathered by hand for personal use, and some parks put edible mushrooms on that list with a daily limit.',
    quote: 'The superintendent may designate certain fruits, berries, nuts, or unoccupied seashells which may be gathered by hand for personal use or consumption' },
  { land: 'National forests', cite: '36 CFR 261.6(h)', url: ECFR.usfs, short: 'Set by each forest',
    rule: 'Removing any forest product is banned unless a permit, contract or federal rule allows it. Each forest sets its own free personal-use amount and its own permits, so the answer changes from forest to forest.',
    quote: 'Removing any timber, tree or other forest product, except as authorized by a special-use authorization, timber sale contract, or Federal law or regulation.' },
  { land: 'BLM land', cite: '43 CFR 8365.1-5(b)', url: ECFR.blm, short: 'Small amounts for personal use in most areas',
    rule: 'Reasonable amounts of commonly available renewable resources may be collected for noncommercial use, except on developed recreation sites or where posted. The BLM page for visitors names mushrooms. Picking to sell needs a permit.',
    quote: 'it is permissible to collect from the public lands reasonable amounts of the following for noncommercial purposes: (1) Commonly available renewable resources such as flowers, berries, nuts, seeds, cones and leaves' },
  { land: 'National wildlife refuges', cite: '50 CFR 27.51', url: ECFR.fws, short: 'Banned without a special permit',
    rule: 'Collecting any plant or animal is banned except by special permit, unless a refuge rule allows it.',
    quote: 'collecting or attempting to disturb, injure, spear, poison, destroy or collect any plant or animal on any national wildlife refuge is prohibited except by special permit unless otherwise permitted under this subchapter C.' },
]
export const BLM_QUOTE = 'Plants, seeds, berries, flowers, nuts, cones, and mushrooms: You can collect small amounts for personal use in most areas.'
