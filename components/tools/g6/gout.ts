/* Purines in mg per 100 g of the food as weighed, raw or dry.
   JP = Gout and Uric Acid Foundation of Japan, food purine table (values by Prof. Kaneko's lab, Teikyo University)
   N24 = Nutrients 2024, Table 1 (same lab). Both read January 1, 2027. */
export const JP = 'https://www.tufu.or.jp/pdf/purine_food.pdf', N24 = 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11643512/'
export type Pur = { k: string; name: string; mg: number; src: 'JP' | 'N24'; serve: string; g: number }
/** `g` for cups and pieces is the USDA portion weight. */
export const MUSH: Pur[] = [
  { k: 'white', name: 'White button, raw', mg: 49.5, src: 'JP', serve: '1 cup, sliced', g: 70 },
  { k: 'shiitake', name: 'Shiitake, raw', mg: 20.8, src: 'N24', serve: '4 mushrooms', g: 76 },
  { k: 'dshiitake', name: 'Shiitake, dried', mg: 379.5, src: 'JP', serve: '4 dried mushrooms', g: 15 },
  { k: 'oyster', name: 'Oyster, raw', mg: 142.3, src: 'JP', serve: '1 cup, sliced', g: 86 },
  { k: 'maitake', name: 'Maitake, raw', mg: 98.5, src: 'JP', serve: '1 cup, diced', g: 70 },
  { k: 'enoki', name: 'Enoki, raw', mg: 49.4, src: 'JP', serve: '1 cup, sliced', g: 65 },
  { k: 'king', name: 'King oyster, raw', mg: 13.4, src: 'N24', serve: '3.5 oz', g: 100 },
  { k: 'beech', name: 'Beech (shimeji), raw', mg: 20.8, src: 'N24', serve: '3.5 oz', g: 100 },
  { k: 'nameko', name: 'Nameko', mg: 28.5, src: 'JP', serve: '3.5 oz', g: 100 },
]
export const FOODS: { name: string; mg: number }[] = [
  { name: 'Beef liver', mg: 219.8 }, { name: 'Dried soybeans', mg: 172.5 }, { name: 'Tuna', mg: 157.4 }, { name: 'Chicken breast', mg: 141.2 }, { name: 'Beef tenderloin', mg: 98.4 },
  { name: 'Cauliflower', mg: 57.2 }, { name: 'Spinach', mg: 51.4 }, { name: 'Asparagus', mg: 32.8 }, { name: 'Tomato', mg: 6.5 }, { name: 'Egg', mg: 0 },
]
export const LIMIT = 400
