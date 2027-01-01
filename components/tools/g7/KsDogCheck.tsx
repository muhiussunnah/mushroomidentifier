'use client'

import { useState } from 'react'
import { Box, Pick, Num, Note, Line, Em } from '@/components/tools/g6/KUi'
import { fx, pos } from '@/components/tools/g6/kmath'
import { PREPS, LINES, GRAMS, USDA, LB, treatKcal, type Prep } from './KsDogData'

export type DogType = { k: string; l: string; kcal: number }
const UNITS = [{ k: 'slice', l: 'slices' }, { k: 'whole', l: 'whole mushrooms' }, { k: 'cup', l: 'cups' }]
const SIGNS = [{ k: 'none', l: 'No signs' }, { k: 'gut', l: 'Vomiting, diarrhea or drooling' }, { k: 'nerve', l: 'Wobbling, tremors, seizure or very sleepy' }, { k: 'blood', l: 'Weak, pale or yellow gums' }]
const red: React.CSSProperties = { border: '2px solid #b42318', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }
const amber: React.CSSProperties = { border: '2px solid #8a5a00', background: 'var(--bg-secondary)', color: 'var(--text-primary)' }
const calm: React.CSSProperties = { border: '1px solid var(--border-hover)', background: 'var(--accent-bg)', color: 'var(--text-primary)' }

/** Type, dish, signs and dog weight in; the published verdict, its source and the calorie share of the WSAVA treat limit out. `types` carries USDA kcal per 100 g raw. */
export default function KsDogCheck({ types }: { types: DogType[] }) {
  const [type, setType] = useState(types[0].k); const [prep, setPrep] = useState('cooked'); const [sign, setSign] = useState('none')
  const [lb, setLb] = useState('30'); const [n, setN] = useState('3'); const [unit, setUnit] = useState('slice')
  const p = PREPS.find((x) => x.k === prep) as Prep; const t = types.find((x) => x.k === type) as DogType
  const sick = sign !== 'none'
  const style = sick || p.level === 'call' ? red : p.level === 'care' ? amber : calm
  const head = sick ? (p.level === 'call' ? 'Go to a vet now, and call on the way' : 'Signs need a vet, whatever the dish') : p.head
  const set = p.kcal === 'butter' || p.kcal === 'oil' ? GRAMS.fat : p.kcal === 'canned' ? GRAMS.canned : GRAMS.raw
  const grams = pos(n) * set[unit]
  const per100 = p.kcal === 'butter' ? USDA.butter.kcal : p.kcal === 'oil' ? USDA.oil.kcal : p.kcal === 'canned' ? USDA.canned.kcal : t.kcal
  const kcal = (grams * per100) / 100; const kg = pos(lb) / LB; const limit = kg ? treatKcal(kg) : 0
  const plain = (pos(n) * GRAMS.raw[unit] * t.kcal) / 100
  return (
    <Box title="Can my dog eat this mushroom?">
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <Pick label="Mushroom type" value={type} onChange={setType} opts={types} />
        <Pick label="How it was prepared" value={prep} onChange={setPrep} opts={PREPS} />
        <Pick label="Signs you see" value={sign} onChange={setSign} opts={SIGNS} />
      </div>
      <div className="rounded-xl p-4" style={style} aria-live="polite">
        <div className="font-playfair text-xl font-bold mb-1">{head}</div>
        <p className="text-sm">{p.why}</p>
        {sick && p.level !== 'call' && <p className="text-sm mt-2">Signs after a plain store mushroom may have another cause. Do not wait to see if they pass.</p>}
        <p className="text-sm mt-2">Source: <a href={p.url} target="_blank" rel="noopener nofollow" className="font-bold underline">{p.who}</a></p>
        {(sick || p.level === 'call') && <p className="text-sm mt-3">{LINES[0].name} <a href={`tel:${LINES[0].tel}`} className="font-bold underline">{LINES[0].show}</a> ($99 per incident) or {LINES[1].name} <a href={`tel:${LINES[1].tel}`} className="font-bold underline">{LINES[1].show}</a> (a fee may apply), day and night. Do not treat your dog at home.</p>}
      </div>
      {p.kcal && !sick && <div className="mt-4">
        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3"><Num label="Dog's weight, lb" value={lb} onChange={setLb} /><Num label="Amount" value={n} onChange={setN} /><div className="col-span-2 sm:col-span-1"><Pick label="Unit" value={unit} onChange={setUnit} opts={UNITS} /></div></div>
        <div aria-live="polite"><Line><Em>About {fx(kcal, 1)} calories</Em> in {fx(grams)} g{limit ? <>, which is <Em>{fx((kcal / limit) * 100)}% of the {fx(limit)} calories</Em> WSAVA allows a {fx(pos(lb))} lb dog from all treats in a day</> : ''}.{(p.kcal === 'butter' || p.kcal === 'oil') && plain > 0 ? ` The same count of plain raw mushrooms has ${fx(plain, 1)} calories.` : ''}{limit && kcal > limit ? ' That is over the whole day\'s treat limit.' : ''}</Line></div>
      </div>}
      <Note>The calorie share is a ceiling from the WSAVA table, not a serving we suggest. Ask your vet what suits your dog. The checker repeats what the named sources publish and cannot tell you that your dog is fine.</Note>
    </Box>
  )
}
