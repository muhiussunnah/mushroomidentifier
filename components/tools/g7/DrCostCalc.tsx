'use client'

import { useState } from 'react'
import { Box, Pick, Num, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'
import { card, strong } from '@/components/tools/ui'

export type CostOpt = { id: string; label: string; usd: number; servings: number; caf: number }
const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

function Side({ brand, opts, cups }: { brand: string; opts: CostOpt[]; cups: number }) {
  const [id, setId] = useState(opts[0].id); const o = opts.find((x) => x.id === id) ?? opts[0]
  const [usd, setUsd] = useState(String(o.usd)); const [n, setN] = useState(String(o.servings))
  const pick = (v: string) => { const x = opts.find((y) => y.id === v) ?? opts[0]; setId(v); setUsd(String(x.usd)); setN(String(x.servings)) }
  const per = pos(n) ? pos(usd) / pos(n) : 0
  return (
    <div className="rounded-xl p-4" style={card}>
      <div className="font-playfair text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{brand}</div>
      <Pick label={`${brand} bag`} value={id} onChange={pick} opts={opts.map((x) => ({ k: x.id, l: x.label }))} />
      <div className="grid gap-3 grid-cols-2 mt-3">
        <Num label="Price you pay, $" value={usd} onChange={setUsd} />
        <Num label="Servings in the bag" value={n} onChange={setN} step="1" />
      </div>
      {per > 0 && cups > 0 ? (
        <table className="w-full text-sm mt-3" aria-live="polite">
          <tbody style={{ color: 'var(--text-muted)' }}>
            <tr><td className="py-1">Cost per cup</td><td className="py-1 text-right" style={strong}>{money(per)}</td></tr>
            <tr><td className="py-1">Cost for 30 days</td><td className="py-1 text-right" style={strong}>{money(per * cups * 30)}</td></tr>
            <tr><td className="py-1">Cost for a year</td><td className="py-1 text-right" style={strong}>{money(per * cups * 365)}</td></tr>
            <tr><td className="py-1">Bags for 30 days</td><td className="py-1 text-right" style={strong}>{fx((cups * 30) / pos(n), 1)}</td></tr>
            <tr><td className="py-1">Caffeine a day</td><td className="py-1 text-right" style={strong}>{fx(o.caf * cups)} mg</td></tr>
          </tbody>
        </table>
      ) : (<p className="text-sm mt-3" style={{ color: 'var(--text-muted)' }}>Enter a price, the servings and your cups a day.</p>)}
    </div>
  )
}

/** Cost per cup, month and year for two coffees side by side. The prices are filled in from the store listing named on the page and can be overwritten. */
export default function DrCostCalc({ a, b, aName, bName, store, date }: { a: CostOpt[]; b: CostOpt[]; aName: string; bName: string; store: string; date: string }) {
  const [cups, setCups] = useState('1'); const c = pos(cups)
  return (
    <Box title="Cost per cup calculator">
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 mb-4"><Num label="Cups you drink a day" value={cups} onChange={setCups} /></div>
      <div className="grid gap-4 md:grid-cols-2">
        <Side brand={aName} opts={a} cups={c} />
        <Side brand={bName} opts={b} cups={c} />
      </div>
      <Line><Em>Prices are filled in from {store}, read {date}.</Em> Type the price you are offered, such as a subscription or a sale price, and the servings printed on that bag. One cup is one serving.</Line>
      <Note>Caffeine uses the figure each listing states per serving. The FDA cites 400 mg a day as an amount not generally linked to bad effects in most adults.</Note>
    </Box>
  )
}
