/* Morel cultivation evidence, read 2027-01-01. Built by tools/gems7_gh_morels.py from data/gems7/gh/mo-*.txt, which checks every figure against the saved source text. */
import raw from '@/lib/data/g7-grow-morels.json'

export type Src = { n: string; u: string; raw: string }
export type Evidence = { k: string; where: string; year: string; method: string; species: string; figure: string; outcome: string; src: string[] }
/** basis row = pounds per foot of planted row, area = grams per square foot of bed. under and over mark a limit, not a measured mean. */
export type Rate = { k: string; n: string; who: string; basis: 'row' | 'area'; perFt?: number; gFt2?: number; calc: string; src: string; under?: boolean; over?: boolean }
export type Morel = {
  read: string
  sources: Record<string, Src>
  evidence: Evidence[]
  rates: Rate[]
  calc: {
    msuAllLbFt: number; msuSiteLbFt: number; breakEven: number; beLo: number; beHi: number; msuAllShare: number; msuSiteShare: number
    psuTotalG: number; psuAreaFt2: number; psuTotalLb: number; psuGm2: number; psuBestGm2: number; psuIndoorBestGm2: number; chinaGrowth: number
    danishUnitGm2: number; danishYear: number; liuMaxGm2: number; ashCkGm2: number; ashBestGm2: number; ffBedFt: number; ffBedWide: number
  }
}
export const MO = raw as unknown as Morel

/** The four ways people try, with what the sources above do and do not show. grade is our own label, not a probability. */
export type Way = { k: string; n: string; grade: string; tone: 'low' | 'mid'; shown: string; best: string; worst: string; missing: string; rates: string[]; src: string[] }
export const WAYS: Way[] = [
  {
    k: 'kit', n: 'Spawn kit in a backyard bed', grade: 'Experimental. The seller does not warrant a crop.', tone: 'low',
    shown: 'No published trial of a backyard kit exists that we could find. The nearest evidence is farmers and researchers using the same bed and nutrient bag method with tested strains.',
    best: 'Penn State, spring 2022: 985 g (about 2.2 lb) from the best plot of about 24 sq ft.',
    worst: 'Penn State 2021: no mature morels. Maine, two seasons: none. Michigan State: 30% of plots gave a harvest.',
    missing: 'Any count of how many home beds fruit. One large spawn maker says its morel trials never reached honest, abundant reproducibility.',
    rates: ['psuAll', 'psuBest', 'msuAll', 'msuSite'], src: ['sarePsu', 'sareMsu', 'ffSpawn', 'ffPlant'],
  },
  {
    k: 'ash', n: 'Burned or ash bed', grade: 'No trial of a home burn bed found.', tone: 'low',
    shown: 'Wood ash has been tested only inside the full farm system. In one field trial in Shaanxi, China, ash worked into 3 by 3 meter plots raised the yield of cultivated Morchella sextelata.',
    best: 'That trial: 3,066 kg per hectare with no ash, 6,697 kg per hectare with 4,000 kg of ash per hectare.',
    worst: 'The Michigan State team tried a flame weeder, burned straw and hardwood ash before planting in its last season and reports no separate result for them.',
    missing: 'Any test of ash or a fire pit without spawn, nutrient bags, shade and watering. Burn morels in western forests are wild crops after large fires, not planted beds.',
    rates: [], src: ['ash2024', 'sareMsu'],
  },
  {
    k: 'indoor', n: 'Indoor trays or tubs', grade: 'Works in labs and climate chambers. Not shown in homes.', tone: 'mid',
    shown: 'Morels have fruited indoors since the 1980s patents, and again in Israel, Pennsylvania and Denmark. All of it happened in controlled rooms run by specialists.',
    best: 'Danish Morel Project: 4.2 kg per square meter in 22 weeks, by its own report, with the method kept secret.',
    worst: 'At a Michigan mushroom company, 57.2% of trays fruited, at 46% of the expected yield. In Penn State tubs, 62 to 85% of the young morels died before they matured. US factory production stopped around 2006.',
    missing: 'A published recipe that others have repeated. The Danish team could not repeat the US patent in years of attempts.',
    rates: [], src: ['danish', 'sarePsu', 'ower1', 'masaphy', 'longley', 'review2023'],
  },
  {
    k: 'farm', n: 'Commercial field system', grade: 'Proven in China. Not yet profitable in US trials.', tone: 'mid',
    shown: 'Fall sowing of black morel spawn in shaded soil beds, with nutrient bags laid on top, covered 16,466 hectares in China in 2021 to 2022.',
    best: 'Top Chinese greenhouse farms: over 1,500 g per square meter.',
    worst: 'About 70% of Chinese growers get under 150 g per square meter. In the Michigan State trial the final season gave 4% of the break-even yield across all farms.',
    missing: 'A US farm that reports steady, profitable harvests. The Michigan State team concluded morels would not be a profitable enterprise in its region at this time.',
    rates: ['msuAll', 'msuSite', 'msuBe', 'cnLow', 'cnHigh'], src: ['review2023', 'sareMsu', 'breakeven'],
  },
]
export const G_LB = 453.59237
