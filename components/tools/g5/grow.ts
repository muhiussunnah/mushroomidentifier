/** Fruiting conditions printed by growers and extension services. t = fruiting range (F), h = humidity while growing, d = days from opening a finished block. */
export type Grow = { n: string; l: string; t: [number, number]; h: [number, number] | null; d: string; air: string; ease: string; note: string }
export const GROW: Grow[] = [
  { n: 'Enoki', l: 'Flammulina velutipes', t: [45, 65], h: [88, 95], d: '14 to 21', air: 'Below 1,000 ppm', ease: 'Harder', note: 'Long, thin stems need cold and little light.' },
  { n: 'Pearl oyster', l: 'Pleurotus ostreatus', t: [45, 65], h: [85, 95], d: '7 to 14', air: 'Below 1,000 ppm', ease: 'Easy', note: 'The best pick for a cool basement.' },
  { n: 'Nameko', l: 'Pholiota microspora', t: [45, 65], h: [88, 95], d: '14 to 21', air: 'Below 1,000 ppm', ease: 'Medium', note: 'Wants very wet air.' },
  { n: 'Maitake (hen of the woods)', l: 'Grifola frondosa', t: [50, 65], h: [75, 85], d: 'Not given', air: 'Below 1,000 ppm', ease: 'Harder', note: 'Six to eight weeks of spawn run first.' },
  { n: 'King oyster (king trumpet)', l: 'Pleurotus eryngii', t: [50, 65], h: [85, 95], d: '14 to 21', air: 'Below 2,000 ppm', ease: 'Medium', note: 'Stale air makes thicker stems and smaller caps.' },
  { n: 'Button, cremini, portobello', l: 'Agaricus bisporus', t: [57, 62], h: null, d: '18 to 21 from casing', air: 'Below 1,000 ppm to start', ease: 'Harder', note: 'The narrowest range here. Needs compost and a casing layer.' },
  { n: 'Shiitake', l: 'Lentinula edodes', t: [55, 70], h: [85, 95], d: '11 to 14', air: 'Below 1,000 ppm', ease: 'Medium', note: 'The block must turn brown before it fruits.' },
  { n: "Lion's mane", l: 'Hericium erinaceus', t: [55, 70], h: [80, 90], d: '11 to 14', air: 'Below 1,000 ppm', ease: 'Easy', note: 'Never spray the spines directly.' },
  { n: 'Blue oyster', l: 'Pleurotus ostreatus', t: [55, 75], h: [85, 95], d: '7 to 14', air: 'Below 1,000 ppm', ease: 'Easy', note: 'Forgiving across normal room temperatures.' },
  { n: 'Pioppino (black poplar)', l: 'Cyclocybe aegerita', t: [55, 72], h: [85, 95], d: '14 to 21', air: 'Below 2,000 ppm', ease: 'Medium', note: 'Growers differ: one says 55 to 65°F, another 65 to 72°F.' },
  { n: 'Chestnut', l: 'Pholiota adiposa', t: [60, 70], h: [88, 95], d: '14 to 21', air: 'Below 1,000 ppm', ease: 'Medium', note: 'Likes a steady room.' },
  { n: 'Reishi', l: 'Ganoderma lucidum', t: [65, 80], h: [85, 95], d: '90 to 120', air: 'Below 2,000 ppm for shelves', ease: 'Medium', note: 'High CO2 gives antlers instead of a shelf.' },
  { n: 'Golden oyster', l: 'Pleurotus citrinopileatus', t: [65, 80], h: [88, 95], d: '7 to 11', air: 'Below 1,000 ppm', ease: 'Easy', note: 'Grow it indoors only. It has escaped into US woods.' },
  { n: 'Pink oyster', l: 'Pleurotus djamor', t: [68, 80], h: [85, 95], d: '7 to 14', air: '500 to 1,000 ppm', ease: 'Easy', note: 'The summer choice. Cold kills the spawn.' },
]
export const toC = (f: number) => Math.round(((f - 32) * 5) / 9)
