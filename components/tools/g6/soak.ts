/* Soak instructions as printed by sellers and extension services. All pages read January 1, 2027.
   water = cups per ounce of dried mushrooms (null: the source gives no amount). type = key in our USDA nutrition data for the water math. */
const OM = (s: string) => `https://oregonmushrooms.com/product/${s}/`
export const UMD = 'https://www.extension.umd.edu/resource/rehydrated-mushrooms', ATK = 'https://www.americastestkitchen.com/lessons/articles/439-how-to-cook-with-dried-mushrooms', SMALL = 'https://smallhold.com/blogs/blog-2/how-to-use-your-dried-mushrooms', MEL = 'https://www.melissas.com/blogs/tips/tagged/reconstituted-mushrooms', FFTY = 'https://blog.farmfreshtoyou.com/2017/01/how-to-rehydrate-dried-mushrooms.html'
export type Soak = { k: string; name: string; type?: string; stated?: number; water: number | null; how: string; time: string; cold?: string; liquid?: string; then?: string; src: string; by: string }
export const SOAK: Soak[] = [
  { k: 'shiitake', name: 'Shiitake', type: 'shiitake', water: 2, how: 'Simmer, covered', time: '15 to 30 minutes', cold: '5 to 24 hours in the fridge', src: UMD, by: 'University of Maryland Extension' },
  { k: 'porcini', name: 'Porcini', water: null, how: 'Warm water', time: '20 to 30 minutes', src: OM('dried-domestic-porcini-mushrooms-wild-usa'), by: 'Oregon Mushrooms' },
  { k: 'morel', name: 'Morel', type: 'morel', stated: 7, water: 4, how: 'Cold water', time: 'at least 30 minutes', cold: 'overnight in the fridge', then: 'Cook morels through before eating. Raw or undercooked morels have made people ill, and soaking is not cooking.', src: OM('dried-wild-morel-mushrooms-from-the-usa-wild-crafted-grey-greens-2026'), by: 'Oregon Mushrooms' },
  { k: 'chanterelle', name: 'Chanterelle', type: 'chanterelle', water: null, how: 'Warm water', time: '1 hour', cold: 'overnight in the fridge', src: OM('dried-chanterelle-mushrooms-wild-usa'), by: 'Oregon Mushrooms' },
  { k: 'trumpet', name: 'Black trumpet', stated: 12, water: 2, how: 'Warm water', time: 'at least 10 minutes', liquid: 'Taste it first. The seller says to keep it, but the University of Maryland says to throw it out because it is bitter.', src: OM('dried-black-trumpet-mushrooms-wild-usa'), by: 'Oregon Mushrooms' },
  { k: 'oyster', name: 'Oyster', type: 'oyster', water: 1.125, how: 'Warm water', time: 'at least 30 minutes', src: OM('dried-oyster-mushrooms'), by: 'Oregon Mushrooms' },
  { k: 'king', name: 'King trumpet (king oyster)', type: 'king-oyster', water: null, how: 'Warm water', time: '20 to 30 minutes', src: OM('dried-king-trumpet-mushrooms'), by: 'Oregon Mushrooms' },
  { k: 'portobello', name: 'Portobello, sliced', type: 'portobello', water: 1, how: 'Warm water', time: '10 to 20 minutes', src: OM('dried-portabello-mushrooms-sliced'), by: 'Oregon Mushrooms' },
  { k: 'matsutake', name: 'Matsutake', water: null, how: 'Warm water', time: '20 to 30 minutes', src: OM('dried-matsutake-mushrooms-wild-usa'), by: 'Oregon Mushrooms' },
  { k: 'lobster', name: 'Lobster', water: 1, how: 'Warm water', time: 'at least 20 minutes', src: OM('dried-lobster-mushrooms-wild-usa'), by: 'Oregon Mushrooms' },
  { k: 'yellowfoot', name: 'Yellowfoot', water: 1.125, how: 'Warm water', time: '10 to 15 minutes', cold: 'overnight in the fridge', src: OM('dried-yellow-feet-mushrooms-wild-usa'), by: 'Oregon Mushrooms' },
  { k: 'woodear', name: 'Wood ear (black fungus)', water: null, how: 'Warm water', time: 'about 30 minutes', liquid: 'Drain it and rinse the mushrooms.', then: 'Then boil them. In a lab study, boiling for 2 minutes after a 30-minute soak cut Salmonella on sliced wood ear by more than 5 logs.', src: OM('dried-woodear-mushrooms'), by: 'Oregon Mushrooms' },
  { k: 'tremella', name: 'Tremella (snow fungus)', water: null, how: 'Cool water', time: '30 to 60 minutes', then: 'Then simmer 30 to 60 minutes.', src: OM('dried-tremella-mushrooms'), by: 'Oregon Mushrooms' },
  { k: 'maitake', name: 'Maitake (hen of the woods)', type: 'maitake', water: null, how: 'Room temperature water', time: '30 to 60 minutes', cold: '5 to 24 hours in the fridge', src: SMALL, by: 'Smallhold, advice for its dried mushrooms' },
]
export const DEFAULT_WATER = 2
