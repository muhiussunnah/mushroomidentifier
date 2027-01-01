/* Martha tent math. Figures read 2027-01-01 and built into lib/data/g7-martha-tent.json by tools/gems7_gl_martha.py (raw: data/gems7/gl/mt-*.txt).
   Fresh air: CO2 given off = rate (micrograms a second per kg of substrate) x kg. Air needed = CO2 given off / ((target ppm - room ppm) x 1,830 micrograms per cubic meter per ppm).
   Water: air needed x air density x (moisture held at the target humidity - moisture in the room air). Vapor pressure and mixing ratio as printed by the National Weather Service. */
import raw from '@/lib/data/g7-martha-tent.json'

export type Rate = { k: string; n: string; r: number; measured: boolean }
export const MT = raw as unknown as { read: string; ppmToUg: number; roomPpm: number; rates: Rate[]; other: [string, number][]; targets: { ppm: number; who: string }[]; shelfLb: number; src: Record<string, [string, string]> }

const LB = 0.45359237; const M3_CFM = 1.69901; const FT3_M3 = 0.0283168; const P = 1013.25
/** Saturation vapor pressure in hPa at t degrees Celsius. */
export const satVp = (t: number) => 6.11 * 10 ** ((7.5 * t) / (237.3 + t))
/** Grams of water vapor per kg of dry air at t degrees Celsius and rh percent. */
export const mix = (t: number, rh: number) => { const e = (rh / 100) * satVp(t); return (621.97 * e) / (P - e) }
/** Air density in kg per cubic meter at sea level, from the ideal gas law. */
export const density = (t: number) => (P * 100) / (287.05 * (t + 273.15))

export type TentIn = { w: number; d: number; h: number; blocks: number; lb: number; rate: number; target: number; room: number; tempF: number; roomRh: number; wantRh: number; fan: number; shelves: number; shelfLb: number }
export function tent(i: TentIn) {
  const ft3 = (i.w * i.d * i.h) / 1728; const m3 = ft3 * FT3_M3
  const kg = i.blocks * i.lb * LB
  const co2 = (i.rate * kg * 3600) / 1e6 // grams an hour
  const gap = i.target - i.room
  const air = gap > 0 ? (i.rate * kg * 3600) / (gap * MT.ppmToUg) : 0 // cubic meters an hour
  const cfm = air / M3_CFM
  const ach = m3 > 0 ? air / m3 : 0
  const t = ((i.tempF - 32) * 5) / 9
  const water = Math.max(0, air * density(t) * (mix(t, i.wantRh) - mix(t, i.roomRh))) // grams, so ml, an hour
  const fanMin = i.fan > 0 ? (60 * cfm) / i.fan : 0
  const perShelf = i.lb > 0 ? Math.floor(i.shelfLb / i.lb + 1e-9) : 0
  return { ft3, liters: m3 * 1000, kg, co2, air, cfm, ach, water, fanMin, perShelf, fits: perShelf * i.shelves, ok: gap > 0 }
}
/** The example used in the page text: a 27 x 19 x 63 in tent, 12 blocks of 5 lb, king oyster at 21 C, under 1,000 ppm, room at 65 F and 40% humidity, 90% wanted, a 100 CFM fan, 4 shelves rated 20 lb. */
export const EXAMPLE: TentIn = { w: 27, d: 19, h: 63, blocks: 12, lb: 5, rate: 129.1, target: 1000, room: MT.roomPpm, tempF: 65, roomRh: 40, wantRh: 90, fan: 100, shelves: 4, shelfLb: MT.shelfLb }
