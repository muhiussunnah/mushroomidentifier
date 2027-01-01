'use client'

import { useState } from 'react'
import { Box, Pick, Note, Line, Em } from '@/components/tools/g6/KUi'
import { CONDITIONS } from './SuDogData'

const WHY = CONDITIONS.map((c) => ({ k: c.k, l: c.cond }))
const PART = [
  { k: 'none', l: 'The label does not say' }, { k: 'fruit', l: 'Fruiting body (the mushroom itself)' }, { k: 'grain', l: 'Mycelium grown on oats, rice or other grain' },
  { k: 'myc', l: 'Mycelium or biomass, grain not named' }, { k: 'psp', l: 'Extract of cultured mycelium, PSP named' },
]
const calm: React.CSSProperties = { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)', color: 'var(--text-primary)' }
const amber: React.CSSProperties = { border: '2px solid #8a5a00', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }
const Check = ({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) => (
  <label className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold cursor-pointer" style={{ minHeight: 44, border: '1px solid var(--border-hover)', background: on ? 'var(--accent-bg)' : 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
    <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} /> {label}
  </label>
)

/** Compares what a dog turkey tail label prints with the product the dog studies used, and builds the questions to take to a vet. No dose is ever shown. */
export default function SuDogCheck() {
  const [why, setWhy] = useState('hsa'); const [part, setPart] = useState('none')
  const [psp, setPsp] = useState(false); const [beta, setBeta] = useState(false); const [mg, setMg] = useState(false); const [solo, setSolo] = useState(false); const [seal, setSeal] = useState(false); const [drugs, setDrugs] = useState(false)
  const c = CONDITIONS.find((x) => x.k === why) ?? CONDITIONS[0]
  const like = part === 'psp' && psp && solo
  const gaps = [part === 'none' && 'which part of the fungus is inside', !mg && 'how many milligrams of turkey tail are in a serving', !psp && !beta && 'any measured compound, PSP or beta-glucan', !solo && !mg && 'how much of the blend is turkey tail'].filter(Boolean) as string[]
  const ask = [
    why === 'hsa' ? 'The larger trial found no survival gain. Is there a reason to expect one for my dog?' : why === 'cancer' ? 'No dog study covers this cancer. What would we be hoping for, and how would we know?' : 'What result should I look for, and after how many weeks do we stop if nothing changes?',
    drugs ? 'Can it be given with the medicines or chemotherapy my dog is on now?' : 'Does it clash with anything my dog takes, now or later?',
    part === 'grain' ? 'This is mycelium grown on grain. How much of each scoop is grain?' : part === 'none' ? 'The label does not name the part used. Is that good enough for you?' : 'Is this form close to anything that was tested in dogs?',
    !mg ? 'The label gives no amount of turkey tail. Can you work with that?' : 'Is the amount on this label right for my dog? Please set it for me.',
    'Which signs mean I should stop it and call you?',
    !seal && 'Do you know this maker, or one that tests each batch?',
  ].filter(Boolean) as string[]
  return (
    <Box title="Dog turkey tail label check">
      <div className="grid gap-3 sm:grid-cols-2 mb-3">
        <Pick label="Why you are looking at it" value={why} onChange={setWhy} opts={WHY} />
        <Pick label="Part of the fungus on the label" value={part} onChange={setPart} opts={PART} />
      </div>
      <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: 'var(--text-faint)' }}>Tick what the label prints</p>
      <div className="grid gap-2 sm:grid-cols-2 mb-4">
        <Check label="PSP or polysaccharopeptide, with a percent" on={psp} onChange={setPsp} />
        <Check label="Beta-glucans, with a percent" on={beta} onChange={setBeta} />
        <Check label="Milligrams of turkey tail per serving" on={mg} onChange={setMg} />
        <Check label="Turkey tail is the only mushroom" on={solo} onChange={setSolo} />
        <Check label="NASC Quality Seal" on={seal} onChange={setSeal} />
        <Check label="My dog takes medicine or chemotherapy" on={drugs} onChange={setDrugs} />
      </div>
      <div aria-live="polite">
        <div className="rounded-xl p-4" style={calm}>
          <div className="font-playfair text-lg font-bold mb-1">{c.cond}: {c.dogs ? `${c.dogs} dogs studied` : 'no dog study found'}</div>
          <p className="text-sm">{c.say}</p>
        </div>
        <div className="rounded-xl p-4 mt-3" style={like ? calm : amber}>
          <p className="text-sm"><strong>{like ? 'This is the kind of product the cancer studies used.' : 'This is not the kind of product the cancer studies used.'}</strong> {like ? 'They gave one brand of purified extract from cultured mycelium, measured by its PSP content. A matching description still does not make two products equal.' : 'They gave one brand of purified extract from cultured mycelium, measured by its PSP content. No published dog study has tested fruiting body powder, mycelium on grain or a multi-mushroom blend against cancer.'}</p>
          {gaps.length > 0 && <p className="text-sm mt-2">Your label leaves out: {gaps.join(', ')}.</p>}
          {seal && <p className="text-sm mt-2">The NASC seal means the maker passed a quality audit and reports complaints. It says nothing about whether turkey tail works.</p>}
        </div>
        <Line><Em>Questions to take to your vet:</Em></Line>
        <ol className="text-sm mt-2 space-y-1 list-decimal pl-5" style={{ color: 'var(--text-muted)' }}>{ask.map((q) => (<li key={q}>{q}</li>))}</ol>
      </div>
      <Note>This tool repeats what the published studies and the label say. It does not give a dose and cannot tell you whether a product will help or harm your dog. Your vet decides that.</Note>
    </Box>
  )
}
