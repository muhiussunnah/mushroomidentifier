/** Exact dollars: whole amounts without cents, everything else with two decimals. */
export const usd = (n: number) => {
  const digits = Number.isInteger(Math.round(n * 100) / 100) ? 0 : 2
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits })
}
/** Rounded for headlines: no cents from $100 up. */
export const usdShort = (n: number) => (n >= 100 ? usd(Math.round(n)) : usd(n))
export const spanShort = (r: { low: number; high: number }) => (r.low === r.high ? usdShort(r.low) : `${usdShort(r.low)} to ${usdShort(r.high)}`)
