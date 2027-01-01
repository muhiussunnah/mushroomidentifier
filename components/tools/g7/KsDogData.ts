/* Data behind /can-dogs-eat-mushrooms. Plain module: the server page and the client checker both read it.
   Every row names its source. Raw copies with URL and date: data/gems7/ks/dogs/ (read 2027-01-01). */

export const DOG_CHECKED = '2027-01-01'

export const SRC = {
  aspca: 'https://www.aspca.org/news/fungus-among-us-mushroom-toxicosis',
  aspcaFoods: 'https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets',
  aspcaLine: 'https://www.aspca.org/pet-care/aspca-poison-control',
  akc: 'https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mushrooms/',
  pph: 'https://www.petpoisonhelpline.com/poison/mushrooms/',
  pphHome: 'https://www.petpoisonhelpline.com/',
  merckAllium: 'https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals',
  merckSalt: 'https://www.merckvetmanual.com/toxicology/salt-toxicosis/salt-toxicosis-in-animals',
  merckPancreas: 'https://www.merckvetmanual.com/digestive-system/the-exocrine-pancreas/pancreatitis-in-dogs-and-cats',
  wsava: 'https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf',
  ncsu: 'https://news.cvm.ncsu.edu/pet-owner-alert-toxic-mushrooms-claim-dogs-lives-what-you-should-know/',
  fdc: 'https://fdc.nal.usda.gov/',
}

/* WSAVA Global Nutrition Committee, "Feeding treats to your dog" (v2, 2024): maximum daily calories from treats
   by body weight, "based on a daily calorie requirement for an average healthy adult dog in ideal body condition". */
export const WSAVA_KG = [2, 4, 6, 8, 10, 15, 20, 25, 30, 35, 40, 45]
export const WSAVA_KCAL = [14, 24, 32, 40, 47, 64, 79, 94, 108, 121, 134, 146]
export const LB = 2.2046

/** WSAVA treat limit for a weight, read between the two nearest table rows. Outside the table it stops at the first or last row. */
export function treatKcal(kg: number): number {
  if (kg <= WSAVA_KG[0]) return WSAVA_KCAL[0]
  const last = WSAVA_KG.length - 1
  if (kg >= WSAVA_KG[last]) return WSAVA_KCAL[last]
  const i = WSAVA_KG.findIndex((w) => w >= kg)
  const a = WSAVA_KG[i - 1], b = WSAVA_KG[i]
  return WSAVA_KCAL[i - 1] + ((kg - a) / (b - a)) * (WSAVA_KCAL[i] - WSAVA_KCAL[i - 1])
}

/* USDA FoodData Central, per 100 g. Survey (FNDDS) records published 2024-10-31, read from the search listing
   (data/gems7/ks/usda/search-mushrooms-fndds.json); 169254 is SR Legacy. */
export const USDA = {
  butter: { id: 2709942, name: 'Mushrooms, fresh, cooked with butter or margarine', kcal: 62, fat: 3.16, na: 169 },
  oil: { id: 2709941, name: 'Mushrooms, fresh, cooked with oil', kcal: 70, fat: 4.05, na: 148 },
  fried: { id: 2710053, name: 'Fried mushrooms (battered or breaded)', kcal: 222, fat: 12.91, na: 317 },
  canned: { id: 169254, name: 'Mushrooms, canned, drained solids', kcal: 25, fat: 0.29, na: 425 },
  dried: { id: 168436, name: 'Mushrooms, shiitake, dried', kcal: 296, fat: 0.99, na: 13 },
  raw: { id: 2709793, name: 'Mushrooms, raw', kcal: 31, fat: 0.35, na: 6 },
}

/* Gram weights of household measures. raw: FNDDS 2709793 (1 piece/slice 6 g, 1 whole 18 g, 1 cup 70 g).
   fat: FNDDS 2709942 and 2709941 (slice 6 g, whole 13 g, cup 160 g). canned: SR Legacy 169254 (1 medium 12 g, 1 cup 156 g), slice from FNDDS 2709940. */
export const GRAMS: Record<'raw' | 'fat' | 'canned', Record<string, number>> = {
  raw: { slice: 6, whole: 18, cup: 70 },
  fat: { slice: 6, whole: 13, cup: 160 },
  canned: { slice: 6, whole: 12, cup: 156 },
}
export const FRIED_ORDER_G = 70 // FNDDS 2710053: "1 fast food order" = 70 g
export const DRIED_ONE_G = 3.6 // SR Legacy 168436: "1 mushroom" = 3.6 g

export type Level = 'ok' | 'care' | 'call'
export type Prep = { k: string; l: string; short: string; level: Level; head: string; why: string; who: string; url: string; kcal?: 'type' | 'butter' | 'oil' | 'canned' }

export const PREPS: Prep[] = [
  { k: 'cooked', l: 'Cooked plain, nothing added', short: 'Plain, cooked', level: 'ok', head: 'Not expected to cause harm', kcal: 'type',
    why: 'ASPCA Poison Control says mushrooms sold in grocery stores for people are generally considered safe for pets and are not expected to cause adverse effects. The AKC agrees they may be generally safe, but adds that dogs do not need mushrooms and suggests another reward.', who: 'ASPCA Poison Control', url: SRC.aspca },
  { k: 'raw', l: 'Raw, straight from the pack', short: 'Raw', level: 'ok', head: 'Not expected to cause harm', kcal: 'type',
    why: 'The ASPCA statement on grocery mushrooms does not separate raw from cooked. We found no named veterinary source that tested raw store mushrooms in dogs, so ask your vet if you plan to feed them often.', who: 'ASPCA Poison Control', url: SRC.aspca },
  { k: 'allium', l: 'Cooked with garlic or onion', short: 'With garlic or onion', level: 'call', head: 'Call your vet or a poison line',
    why: 'The garlic and onion are the danger, not the mushroom. The Merck Veterinary Manual says they damage red blood cells in dogs whether raw, cooked, dried or powdered, that garlic is 3 to 5 times more toxic than onion, and that signs can take several days. The vet will ask how much was eaten and what your dog weighs.', who: 'Merck Veterinary Manual', url: SRC.merckAllium },
  { k: 'butter', l: 'Sauteed in butter', short: 'In butter', level: 'care', head: 'Not toxic, but the fat is a problem', kcal: 'butter',
    why: 'The AKC lists oils and butter among the additions that can harm dogs. ASPCA says of fatty foods such as nuts that the fat can cause vomiting and diarrhea, and potentially pancreatitis in some pets. Butter also multiplies the calories.', who: 'AKC', url: SRC.akc },
  { k: 'oil', l: 'Fried or roasted in oil', short: 'In oil', level: 'care', head: 'Not toxic, but the fat is a problem', kcal: 'oil',
    why: 'The AKC lists oils among the additions that can harm dogs, and the Merck Veterinary Manual calls dietary indiscretion a common risk factor for pancreatitis in dogs. Oil also multiplies the calories.', who: 'AKC', url: SRC.akc },
  { k: 'sauce', l: 'Salted, or in sauce, gravy or soup', short: 'Salted or sauced', level: 'care', head: 'Read the label before you relax',
    why: 'Sauces and soups often hold onion or garlic, which turns this into a call to the vet. Salt is the second issue: ASPCA lists excessively salty foods, and the Merck Veterinary Manual reports signs in dogs after 2 to 3 grams of salt per kilogram of body weight.', who: 'ASPCA Poison Control', url: SRC.aspcaFoods },
  { k: 'pizza', l: 'On pizza', short: 'On pizza', level: 'care', head: 'The mushroom is the least of it',
    why: 'Check the sauce and toppings for onion and garlic first. If either is there, call your vet. Cheese is dairy, which ASPCA says can cause diarrhea because pets lack much lactase, and the slice adds fat and salt.', who: 'ASPCA Poison Control', url: SRC.aspcaFoods },
  { k: 'canned', l: 'Canned or jarred, drained', short: 'Canned', level: 'ok', head: 'Not expected to cause harm, but salty', kcal: 'canned',
    why: 'Canned mushrooms are grocery mushrooms, so the ASPCA statement covers them. USDA lists 425 mg of sodium per 100 g of drained canned mushrooms against 5 mg for raw white mushrooms. Marinated jars often add garlic: read the label.', who: 'USDA FoodData Central', url: SRC.fdc },
  { k: 'dried', l: 'Dried, from a store', short: 'Dried (store)', level: 'ok', head: 'Not expected to cause harm in small amounts',
    why: 'Dried store mushrooms are the same grocery species with the water removed, so a little weighs a lot: USDA lists 296 calories per 100 g of dried shiitake. We found no veterinary source on dried mushrooms for dogs. Dried mushrooms someone foraged count as wild.', who: 'USDA FoodData Central', url: SRC.fdc },
  { k: 'edible', l: 'Mushroom chocolate, gummy or supplement', short: 'Chocolate, gummy, supplement', level: 'call', head: 'Call your vet or a poison line',
    why: 'ASPCA Poison Control says mushroom edibles, often sold as chocolate bars, are a concern for pets and that you should seek advice. For capsules and powders, keep the pack: the other ingredients can matter more than the mushroom.', who: 'ASPCA Poison Control', url: SRC.aspca },
  { k: 'wild', l: 'Wild, from the yard or a walk', short: 'Wild, from the yard', level: 'call', head: 'Call now, before any signs',
    why: 'Pet Poison Helpline says every mushroom a pet eats should be considered toxic unless a specialist can identify it quickly. Some toxins act within 15 to 30 minutes and others show nothing for up to 24 hours. Take a sample in a paper bag.', who: 'Pet Poison Helpline', url: SRC.pph },
]

export const LINES = [
  { name: 'Pet Poison Helpline', tel: '+18557647661', show: '(855) 764-7661', fee: '$99 per incident, follow-up calls included', hours: '24 hours a day', url: SRC.pphHome },
  { name: 'ASPCA Poison Control', tel: '+18884264435', show: '(888) 426-4435', fee: '"A consultation fee may apply." No amount is posted', hours: '24 hours a day, 365 days a year', url: SRC.aspcaLine },
]
