/** Soil salt after mixing in mushroom compost. Kept out of the client file so the server page can call it too. */
/* Mixing test (Aamlid and Landschoot): share of the way from plain soil to pure compost at 0, 25, 50 and 100% compost by volume. */
const MIX: [number, number][] = [[0, 0], [0.25, 0.524], [0.5, 0.817], [1, 1]]
export const COMPOST_EC = 11.9
export const saltAfter = (inches: number, dig: number, soil = 1) => {
  const part = inches / (inches + dig); const i = MIX.findIndex(([x]) => x >= part); const [x1, y1] = MIX[i]; const [x0, y0] = MIX[Math.max(0, i - 1)]
  return soil + (COMPOST_EC - soil) * (x1 === x0 ? y1 : y0 + ((part - x0) / (x1 - x0)) * (y1 - y0))
}
