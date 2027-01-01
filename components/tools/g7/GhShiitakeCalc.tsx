'use client'

import { useState } from 'react'
import { Box, Note, Num, Panel, Pick, fmt, num } from '@/components/tools/g6/GrowUi'
import { SH, blockAll, blockFirst, logLife, logYear } from './GhShiitakeData'

const L = ({ k, children }: { k: string; children: React.ReactNode }) => (<a href={SH.src[k].u} target="_blank" rel="noopener nofollow" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>{children}</a>)
const span = (r: [number, number]) => (fmt(r[0]) === fmt(r[1]) ? `${fmt(r[0])} lb` : `${fmt(r[0])} to ${fmt(r[1])} lb`)
const txt: React.CSSProperties = { color: 'var(--text-muted)' }
const hi: React.CSSProperties = { color: 'var(--text-primary)' }

/** Logs or sawdust blocks in, pounds of fresh shiitake out, as a range with the guide or trial behind each figure. */
export default function GhShiitakeCalc() {
  const [way, setWay] = useState('logs'); const [count, setCount] = useState('20'); const [soaks, setSoaks] = useState('2'); const [lb, setLb] = useState('5'); const [batches, setBatches] = useState('1')
  const n = Math.round(num(count)); const s = Number(soaks); const w = Number(lb); const b = Number(batches)
  const year = logYear(n, s); const life = logLife(n); const ky = n * s * SH.log.flushKy
  const first = blockFirst(n, w); const all = blockAll(n, w); const allYear: [number, number] = [all[0] * b, all[1] * b]
  const logs = way === 'logs'
  return (
    <Panel title="Shiitake yield calculator: logs or sawdust blocks">
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-4">
        <Pick label="Method" value={way} set={setWay} opts={[['logs', 'Logs'], ['blocks', 'Sawdust blocks']]} />
        <Num label={logs ? 'Number of logs' : 'Number of blocks'} value={count} set={setCount} min="1" />
        {logs ? (
          <Pick label="Soaks a year" value={soaks} set={setSoaks} opts={[['1', '1'], ['2', '2 (the usual goal)'], ['3', '3']]} />
        ) : (
          <>
            <Pick label="Block weight" value={lb} set={setLb} opts={[['2.2', '2.2 lb (1 kg)'], ['5', '5 lb'], ['10', '10 lb']]} />
            <Pick label="Batches a year" value={batches} set={setBatches} opts={[['1', '1'], ['2', '2'], ['3', '3'], ['4', '4']]} />
          </>
        )}
      </div>
      {n > 0 ? (
        <div aria-live="polite">
          {logs ? (
            <>
              <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
                <Box big={span(year)} small={`a year once the logs fruit, at ${SH.log.flushLo} to ${SH.log.flushHi} lb a log per soak`} />
                <Box big={span(life)} small={`over the life of the logs, at ${SH.log.lifeLo} to ${SH.log.lifeHi} lb a log`} />
                <Box big="About 1 year" small="to the first mushrooms. The guides say 6 to 18 months" />
                <Box big="3 to 4 years" small="of fruiting, two flushes a year, in the Cornell and Vermont guide" />
              </div>
              <p className="text-sm mb-2" style={txt}><strong style={hi}>Where the range comes from:</strong> the per-soak figure is from the <L k="uvm">Cornell and University of Vermont guide</L>. The <L k="uky">Kentucky workbook</L> assumes {SH.log.flushKy} lb a soak under its covered stacks, which would make {fmt(ky)} lb a year here.</p>
              <p className="text-sm" style={txt}><strong style={hi}>Life of a log:</strong> 3 to 4 lb over five years (Cornell and Vermont), {SH.log.vt.perLog} lb in the <L k="vt">Virginia budget</L>, 4 to 5 lb for a good log (<L k="cornell4">Cornell Small Farms</L>) and 6 lb in Kentucky.</p>
            </>
          ) : (
            <>
              <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
                <Box big={span(first)} small={`first flush per batch, at ${SH.block.firstLo} to ${SH.block.firstHi} lb per 5 lb block by strain`} />
                <Box big={span(all)} small={`all flushes per batch, at ${SH.block.beLo} to ${SH.block.beHi}% of the dry weight`} />
                <Box big={span(allYear)} small={`a year with ${b} ${b === 1 ? 'batch' : 'batches'}, all flushes`} />
                <Box big={`About ${SH.block.trialWeeks} weeks`} small="from inoculation to the first harvest in the SARE trial" />
              </div>
              <p className="text-sm mb-2" style={txt}><strong style={hi}>First flush:</strong> measured on 5 lb blocks in the <L k="sare">Fungi Ally strain trial</L> and scaled here by weight. Growers aim for about {SH.block.aim} lb from a 5 lb block.</p>
              <p className="text-sm" style={txt}><strong style={hi}>All flushes:</strong> block weight times a dry share of {Math.round(SH.block.dryLo * 100)} to {Math.round(SH.block.dryHi * 100)}%, times the biological efficiency of three trials: <L k="chn">{SH.block.beLo}%</L>, <L k="leb">59.7%</L> and <L k="esp">{SH.block.beHi}%</L>.</p>
            </>
          )}
        </div>
      ) : (<p className="text-sm" style={txt} aria-live="polite">Enter at least one {logs ? 'log' : 'block'}.</p>)}
      <Note>{logs ? 'Logs 4 to 6 inches thick and 3 to 4 feet long. Yield swings with tree, strain, rain and care: one strain gave twice as much as the next in a two-year trial.' : 'A block is used up after two or three flushes, so a steady supply means starting new batches. The strain that did best on logs did worst on blocks in the SARE trial.'}</Note>
    </Panel>
  )
}
