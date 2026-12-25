'use client'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import NextImage from 'next/image'
import { ArrowRight, Camera, Check, GitCompareArrows, MessageCircle, MoveHorizontal, ScanLine, ShieldAlert } from 'lucide-react'
import { PLAY_STORE_URL } from './GooglePlayBadge'
import s from './phone.module.css'

const GREEN = '#156b28'
const TINT = '#e6f2e8'
const INK = '#10231c'
const MUTED = '#5c6d65'
const LINE = '#dfe9e4'
const DARK = '#0b1912'
const RISK = {
  HIGH: { bg: '#fdeaea', fg: '#b42318' },
  MEDIUM: { bg: '#fff3dc', fg: '#92560a' },
}
/* div, not span: globals.css forces a dark color on every span inside a homepage section. */
/** Same width hint everywhere, so one download serves the scan and the result screen. */
const SIZES = '270px'

const TABS = [
  { label: 'Scan', card: 'Scan a photo', hint: 'Cap, gills and stem', Icon: ScanLine, ms: 6000 },
  { label: 'Result', card: 'Read the result', hint: 'Name and risk level', Icon: ShieldAlert, ms: 6000 },
  { label: 'Look-alikes', card: 'Spot the twin', hint: 'Drag the slider', Icon: GitCompareArrows, ms: 6500 },
  { label: 'Ask AI', card: 'Ask the AI', hint: 'Tap a question', Icon: MessageCircle, ms: 8000 },
]
const SCAN_MS = 2700

const SAMPLES = [
  {
    src: '/amanita-muscaria-fly-agaric-identification.webp', short: 'Red cap', name: 'Fly Agaric', latin: 'Amanita muscaria',
    risk: 'HIGH' as const, kind: 'Toxic',
    pins: [[62, 12, 'White warts'], [54, 26, 'White gills'], [61, 40, 'Ring on stem']] as [number, number, string][],
    features: ['Red cap with white warts', 'White gills, free from the stem', 'Ring on the stem, swollen base'],
    twin: "Caesar's mushroom",
  },
  {
    src: '/chlorophyllum-molybdites-poisonous-lawn-mushroom-identification.webp', short: 'On a lawn', name: 'Green-spored Parasol', latin: 'Chlorophyllum molybdites',
    risk: 'HIGH' as const, kind: 'Toxic',
    pins: [[19, 36, 'Brown scales'], [30, 66, 'Greenish gills'], [54, 79, 'Ring on stem']] as [number, number, string][],
    features: ['White cap with brown scales', 'Gills turn green with age', 'Grows in lawns, often in rings'],
    twin: 'Shaggy parasol',
  },
  {
    src: '/cantharellus-cibarius-chanterelle-identification.webp', short: 'In the woods', name: 'Golden Chanterelle', latin: 'Cantharellus cibarius',
    risk: 'MEDIUM' as const, kind: 'Has a toxic twin',
    pins: [[60, 33, 'Wavy edge'], [46, 46, 'Ridges, not gills'], [48, 82, 'Grows from soil']] as [number, number, string][],
    features: ['Blunt, forked ridges under the cap', 'Ridges run down the stem', 'Grows from soil, not from wood'],
    twin: "Jack-o'-lantern",
  },
]

const CHAT = [
  { q: 'Which photos work best?', a: 'Take the cap from above, the gills from below, and the whole stem with its base. You can add up to 4 photos to one scan.' },
  { q: 'A deer ate it. Is it edible?', a: 'That proves nothing. Animals can eat mushrooms that poison people. Never use them as a test.' },
  { q: 'What is a spore print?', a: 'The dust a cap drops on paper overnight. Its color separates look-alikes: the green-spored parasol leaves a green one.' },
]

const TWINS = [
  ['Cap', 'Honeycomb pits', 'Brain-like folds'],
  ['Cut open', 'Hollow, one space', 'Folds or cottony'],
  ['Risk', 'Sickens if raw', 'Can be deadly'],
]

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

/**
 * Hero phone: a working preview of the app. Four screens (scan, result, look-alikes,
 * ask) play on their own until the visitor taps a tab, a sample photo or a card.
 * Only the first screen is in the server HTML; no headings are used, so the
 * page outline stays the same.
 */
export default function HeroPhoneMockup() {
  const [screen, setScreen] = useState(0)
  const [sample, setSample] = useState(0)
  const [run, setRun] = useState(0)
  const [moved, setMoved] = useState(false) // the first screen paints at once, without a fade
  const [auto, setAuto] = useState(true)
  const [live, setLive] = useState(false) // in view, tab visible, motion allowed
  const [hover, setHover] = useState(false)
  const [warm, setWarm] = useState(false) // later screens' pictures may load
  const stage = useRef<HTMLDivElement>(null)
  const scanTimer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let seen = false
    const update = () => setLive(seen && !document.hidden && !still)
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      if (seen) setWarm(true)
      update()
    }, { threshold: 0.35 })
    io.observe(el)
    document.addEventListener('visibilitychange', update)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', update)
      clearTimeout(scanTimer.current)
    }
  }, [])

  const playing = auto && live && !hover
  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => {
      if (screen === TABS.length - 1) setSample((v) => (v + 1) % SAMPLES.length)
      setMoved(true)
      setScreen((screen + 1) % TABS.length)
    }, TABS[screen].ms)
    return () => clearTimeout(t)
  }, [playing, screen])

  const go = (i: number) => {
    clearTimeout(scanTimer.current)
    setAuto(false)
    setMoved(true)
    setScreen(i)
  }
  const scan = (i: number) => {
    go(0)
    setSample(i)
    setRun((v) => v + 1)
    scanTimer.current = setTimeout(() => setScreen(1), SCAN_MS)
  }

  const onMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    e.currentTarget.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }, [])
  const onLeave = useCallback((e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--px', '0')
    e.currentTarget.style.setProperty('--py', '0')
    setHover(false)
  }, [])

  const item = SAMPLES[sample]

  return (
    <div
      ref={stage}
      role="region"
      aria-label="Interactive preview of the Mushroom Identifier app"
      data-nosnippet=""
      className={`relative mx-auto h-[600px] w-full max-w-[600px] ${s.stage}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div
        className={`absolute left-1/2 top-0 -ml-[146px] w-[292px] ${s.phone}`}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <div className="rounded-[46px] p-[9px]" style={{ background: DARK, boxShadow: '0 34px 70px rgba(11,25,18,0.34), inset 0 0 0 2px #2c3b35' }}>
          <div className="relative flex h-[572px] flex-col overflow-hidden rounded-[38px] text-left" style={{ background: '#f7faf8', color: INK }}>
            <div className="flex items-center justify-between px-6 pb-1 pt-3 text-[11px] font-semibold">
              <div>7:23</div>
              <div className="h-3.5 w-3.5 rounded-full" style={{ background: DARK }} />
              <div>5G 72%</div>
            </div>
            <div className="flex items-center gap-2 px-3.5 pb-2 pt-1">
              <NextImage src="/android-chrome-192x192.png" alt="" width={26} height={26} className="rounded-lg" />
              <div className="flex-1 text-[13px] font-bold">Mushroom Identifier</div>
              <div className="rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: TINT, color: GREEN }}>Demo</div>
            </div>
            {/* story bar: shows where the tour is on every screen size */}
            <div className="mb-2.5 flex gap-1 px-3.5" aria-hidden="true">
              {TABS.map((t, i) => (
                <div key={t.label} className="h-[3px] flex-1 overflow-hidden rounded-full" style={{ background: LINE }}>
                  {i <= screen && (
                    <div
                      key={`${screen}-${playing}`}
                      className={`h-full rounded-full ${i === screen && playing ? s.seg : ''}`}
                      style={{ background: GREEN, animationDuration: `${t.ms}ms` }}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="relative flex-1 overflow-hidden px-3.5">
              <div key={`${screen}-${sample}-${run}`} className={moved ? s.screen : undefined}>
                {screen === 0 && <Scan item={item} sample={sample} onPick={scan} />}
                {screen === 1 && <Result item={item} onTwin={() => go(2)} />}
                {screen === 2 && <Twins onTouch={() => setAuto(false)} />}
                {screen === 3 && <Ask playing={auto} onTouch={() => setAuto(false)} />}
              </div>
            </div>

            <div className="grid grid-cols-4 px-1.5 pb-3 pt-1" style={{ background: '#fff', borderTop: `1px solid ${LINE}` }}>
              {TABS.map(({ label, Icon }, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => go(i)}
                  aria-pressed={screen === i}
                  className="flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-xl text-[10px] font-semibold transition-colors"
                  style={{ color: screen === i ? GREEN : MUTED, background: screen === i ? TINT : 'transparent' }}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Side cards: each one opens its screen. They overlap the frame, not the content. */}
      <Side depth={-26} wait={0} className="right-[calc(50%+130px)] top-14">
        <button type="button" onClick={() => go(2)} className="block w-[178px] rounded-2xl p-3 text-left" style={cardStyle(screen === 2)}>
          <div className="block text-[11px] font-semibold" style={{ color: MUTED }}>Same season, same woods</div>
          <div className="mt-0.5 block text-sm font-bold" style={{ color: INK }}>Morel or false morel?</div>
          <div className="mt-2 flex gap-1.5 text-[10px] font-bold">
            <div className="rounded-full px-2 py-0.5" style={{ background: TINT, color: GREEN }}>Morel</div>
            <div className="rounded-full px-2 py-0.5" style={{ background: RISK.HIGH.bg, color: RISK.HIGH.fg }}>Toxic twin</div>
          </div>
        </button>
      </Side>

      <Side depth={34} wait={1200} className="left-[calc(50%+134px)] top-[178px]">
        <button type="button" onClick={() => go(3)} className="flex w-[176px] items-center gap-2.5 rounded-2xl p-3 text-left" style={cardStyle(screen === 3)}>
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl" style={{ background: TINT, color: GREEN }}><MessageCircle className="h-4 w-4" /></div>
          <div className="leading-tight">
            <div className="block text-sm font-bold" style={{ color: INK }}>Ask the AI</div>
            <div className="mt-0.5 block text-[11px]" style={{ color: MUTED }}>Any fungi question</div>
          </div>
        </button>
      </Side>

      <Side depth={-38} wait={2000} className="bottom-[92px] right-[calc(50%+142px)]">
        <button
          type="button"
          onClick={() => go((screen + 1) % TABS.length)}
          aria-label="Show the next demo screen"
          className="flex w-[186px] items-center gap-3 rounded-2xl p-3 text-left"
          style={{ background: DARK, color: '#fff', boxShadow: '0 20px 44px rgba(11,25,18,0.38)' }}
        >
          <Ring step={screen} playing={playing} ms={TABS[screen].ms} />
          <div className="leading-tight">
            <div className="block text-[10px] font-semibold" style={{ color: '#a9c2b5' }}>Interactive demo</div>
            <div className="mt-0.5 block text-[13px] font-bold">{TABS[screen].card}</div>
            <div className="mt-0.5 block text-[10px]" style={{ color: '#a9c2b5' }}>{TABS[screen].hint}</div>
          </div>
        </button>
      </Side>

      <Side depth={24} wait={600} className="bottom-12 left-[calc(50%+124px)]">
        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="flex w-[182px] items-center gap-2.5 rounded-2xl p-3" style={cardStyle(false)}>
          <NextImage src="/android-chrome-192x192.png" alt="" width={38} height={38} className="rounded-xl" />
          <div className="leading-tight">
            <div className="block text-sm font-bold" style={{ color: INK }}>Get the app</div>
            <div className="mt-0.5 block text-[11px]" style={{ color: MUTED }}>Free on Google Play</div>
          </div>
        </a>
      </Side>

      {warm && (
        <div hidden aria-hidden="true">
          {[SAMPLES[1].src, SAMPLES[2].src, MOREL, FALSE_MOREL].map((src) => (
            <NextImage key={src} src={src} alt="" width={540} height={432} sizes={SIZES} loading="eager" />
          ))}
        </div>
      )}
    </div>
  )
}

const cardStyle = (on: boolean): CSSProperties => ({
  background: '#fff',
  border: `1px solid ${on ? GREEN : LINE}`,
  boxShadow: '0 14px 30px rgba(16,35,28,0.14)',
})

/** Desktop side card: drifts with the cursor (outer) and floats on its own (inner). */
function Side({ depth, wait, className, children }: { depth: number; wait: number; className: string; children: ReactNode }) {
  return (
    <div className={`absolute z-20 hidden xl:block ${s.depth} ${className}`} style={{ '--d': depth } as CSSProperties}>
      <div className={s.float} style={{ animationDelay: `-${wait}ms` }}>{children}</div>
    </div>
  )
}

function Ring({ step, playing, ms }: { step: number; playing: boolean; ms: number }) {
  const len = 2 * Math.PI * 21
  const at = (n: number) => len * (1 - n / TABS.length)
  return (
    <div className="relative grid h-[52px] w-[52px] shrink-0 place-items-center">
      <svg viewBox="0 0 52 52" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="26" cy="26" r="21" fill="none" stroke="#2c3b35" strokeWidth="5" />
        <circle
          key={`${step}-${playing}`}
          cx="26" cy="26" r="21" fill="none" stroke="#6fcf7f" strokeWidth="5" strokeLinecap="round" strokeDasharray={len}
          className={playing ? s.ring : ''}
          style={{ strokeDashoffset: at(step + 1), '--from': at(step), '--to': at(step + 1), animationDuration: `${ms}ms` } as CSSProperties}
        />
      </svg>
      <div className="text-[13px] font-bold">{step + 1}/{TABS.length}</div>
    </div>
  )
}

/* ---------------------------------------------------------------- screens */

type Item = (typeof SAMPLES)[number]

function Scan({ item, sample, onPick }: { item: Item; sample: number; onPick: (i: number) => void }) {
  return (
    <>
      <div className="relative aspect-[5/4] overflow-hidden rounded-2xl" style={{ background: DARK }}>
        <NextImage src={item.src} alt="" width={540} height={432} sizes={SIZES} priority={sample === 0} className="h-full w-full object-cover" />
        {['left-2.5 top-2.5 border-l-2 border-t-2', 'right-2.5 top-2.5 border-r-2 border-t-2', 'bottom-2.5 left-2.5 border-b-2 border-l-2', 'bottom-2.5 right-2.5 border-b-2 border-r-2'].map((c) => (
          <div key={c} className={`absolute h-5 w-5 border-white ${c}`} />
        ))}
        <div className={`absolute inset-x-2.5 top-[7%] h-0.5 rounded-full ${s.beam}`} style={{ background: '#a8f5b5', boxShadow: '0 0 10px 2px rgba(168,245,181,0.75)' }} />
        {item.pins.map(([x, y, label], i) => (
          <div key={label} className={`absolute flex items-center gap-1.5 ${s.pin}`} style={{ left: `${x}%`, top: `${y}%`, ...delay(500 + i * 650) }}>
            <div className={`relative h-2 w-2 rounded-full bg-white ${s.pinDot}`} />
            <div className="whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: 'rgba(11,25,18,0.86)', color: '#fff' }}>{label}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-[13px] font-bold">Reading cap, gills and stem</div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full" style={{ background: LINE }}>
        <div className={`h-full rounded-full ${s.load}`} style={{ background: GREEN }} />
      </div>
      <div className="mt-3 text-[11px]" style={{ color: MUTED }}>Tap a mushroom to scan it</div>
      <div className="mt-1.5 grid grid-cols-3 gap-2">
        {SAMPLES.map((m, i) => (
          <button key={m.src} type="button" onClick={() => onPick(i)} aria-label={`Scan the sample: ${m.short}`} aria-pressed={i === sample} className="text-center">
            <NextImage
              src={m.src} alt="" width={160} height={110} sizes="96px"
              className="h-[52px] w-full rounded-xl object-cover"
              style={{ outline: i === sample ? `2px solid ${GREEN}` : 'none', outlineOffset: 2 }}
            />
            <div className="mt-1.5 block text-[10px] font-semibold">{m.short}</div>
          </button>
        ))}
      </div>
      <a href="#identifier" className="mt-2.5 flex items-center justify-center gap-2 rounded-full py-2.5 text-[13px] font-bold" style={{ background: GREEN, color: '#fff' }}>
        <Camera className="h-4 w-4" /> Use your own photo
      </a>
    </>
  )
}

function Result({ item, onTwin }: { item: Item; onTwin: () => void }) {
  const risk = RISK[item.risk]
  return (
    <>
      <div className="relative h-[136px] overflow-hidden rounded-2xl">
        <NextImage src={item.src} alt="" width={540} height={432} sizes={SIZES} className="h-full w-full object-cover" />
        <div className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${s.pin}`} style={{ background: risk.bg, color: risk.fg, ...delay(250) }}>
          {item.risk} RISK
        </div>
      </div>
      <div className="mt-2.5 text-[17px] font-bold leading-tight">{item.name}</div>
      <div className="mt-0.5 flex items-center justify-between text-[11px]" style={{ color: MUTED }}>
        <div className="italic">{item.latin}</div>
        <div className="font-bold not-italic" style={{ color: risk.fg }}>{item.kind}</div>
      </div>
      <div className="mt-2.5 space-y-1.5 rounded-2xl p-3" style={{ background: '#fff', border: `1px solid ${LINE}` }}>
        {item.features.map((f, i) => (
          <div key={f} className={`flex items-start gap-2 text-[11px] leading-snug ${s.rise}`} style={delay(350 + i * 260)}>
            <div className="grid h-4 w-4 shrink-0 place-items-center rounded-full" style={{ background: TINT, color: GREEN }}><Check className="h-2.5 w-2.5" strokeWidth={3.5} /></div>
            {f}
          </div>
        ))}
      </div>
      <button type="button" onClick={onTwin} className={`mt-2.5 flex w-full items-center gap-2.5 rounded-2xl p-2.5 text-left ${s.rise}`} style={{ background: '#fff', border: `1px solid ${LINE}`, ...delay(1200) }}>
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl" style={{ background: TINT, color: GREEN }}><GitCompareArrows className="h-4 w-4" /></div>
        <div className="flex-1 leading-tight">
          <div className="block text-[10px]" style={{ color: MUTED }}>Similar species</div>
          <div className="block text-[12px] font-bold">{item.twin}</div>
        </div>
        <ArrowRight className="h-4 w-4" style={{ color: MUTED }} />
      </button>
      <div className="mt-2.5 text-[10px] leading-snug" style={{ color: MUTED }}>Example result. AI can be wrong, so never eat a wild mushroom because of an app.</div>
    </>
  )
}

const MOREL = '/morchella-esculenta-true-morel-identification.webp'
const FALSE_MOREL = '/gyromitra-esculenta-false-morel-identification.webp'

function Twins({ onTouch }: { onTouch: () => void }) {
  const [cut, setCut] = useState(58)
  const touched = useRef(false)

  // One slow sweep shows that the picture can be dragged.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = (t - t0 - 500) / 3200
      if (touched.current || p >= 1) return
      if (p > 0) setCut(58 - Math.sin(p * Math.PI * 2) * 34)
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <>
      <div className="text-[13px] font-bold">Same spring woods, two mushrooms</div>
      <div className="relative mt-2 aspect-[5/4] overflow-hidden rounded-2xl">
        <NextImage src={FALSE_MOREL} alt="" width={540} height={432} sizes={SIZES} loading="eager" className="h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - cut}% 0 0)` }}>
          <NextImage src={MOREL} alt="" width={540} height={432} sizes={SIZES} loading="eager" className="h-full w-full object-cover" />
        </div>
        <div className="absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold transition-opacity" style={{ background: TINT, color: GREEN, opacity: cut > 34 ? 1 : 0 }}>True morel</div>
        <div className="absolute right-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold transition-opacity" style={{ background: RISK.HIGH.bg, color: RISK.HIGH.fg, opacity: cut < 66 ? 1 : 0 }}>False morel</div>
        <input
          type="range" min={4} max={96} value={Math.round(cut)}
          aria-label="Slide between true morel and false morel"
          onPointerDown={() => { touched.current = true; onTouch() }}
          onChange={(e) => { touched.current = true; onTouch(); setCut(Number(e.target.value)) }}
          className={`absolute inset-0 z-10 h-full w-full ${s.range}`}
        />
        <div className={`pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white ${s.handle ?? ''}`} style={{ left: `${cut}%` }}>
          <div className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white" style={{ color: GREEN, boxShadow: '0 4px 12px rgba(11,25,18,0.35)' }}>
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>
      <div className="mt-2.5 overflow-hidden rounded-2xl text-[11px]" style={{ background: '#fff', border: `1px solid ${LINE}` }}>
        {TWINS.map(([k, a, b], i) => (
          <div key={k} className="grid grid-cols-[50px_1fr_1fr] items-center gap-1.5 px-2.5 py-2 leading-tight" style={{ borderTop: i ? `1px solid ${LINE}` : 'none' }}>
            <div style={{ color: MUTED }}>{k}</div>
            <div className="font-semibold" style={{ color: k === 'Risk' ? RISK.MEDIUM.fg : GREEN }}>{a}</div>
            <div className="font-semibold" style={{ color: RISK.HIGH.fg }}>{b}</div>
          </div>
        ))}
      </div>
      <div className="mt-2 text-[10px] leading-snug" style={{ color: MUTED }}>A hollow stem is one clue, not proof. Ask a local expert before you eat any.</div>
    </>
  )
}

function Ask({ playing, onTouch }: { playing: boolean; onTouch: () => void }) {
  const [q, setQ] = useState(0)
  const [words, setWords] = useState(0)
  const answer = CHAT[q].a.split(' ')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setWords(999); return }
    setWords(0)
    let id: ReturnType<typeof setInterval>
    const wait = setTimeout(() => {
      id = setInterval(() => setWords((w) => { if (w > 60) clearInterval(id); return w + 1 }), 70)
    }, 900)
    return () => { clearTimeout(wait); clearInterval(id) }
  }, [q])

  return (
    <>
      <div className="text-[13px] font-bold">Ask the mycologist</div>
      <div key={q} className="mt-2.5 h-[236px]">
        <div className={`ml-auto w-fit max-w-[86%] rounded-2xl rounded-br-md px-3 py-2 text-[12px] leading-snug ${s.rise}`} style={{ background: GREEN, color: '#fff' }}>{CHAT[q].q}</div>
        <div className="mt-2.5 w-fit max-w-[92%] rounded-2xl rounded-bl-md px-3 py-2 text-[12px] leading-relaxed" style={{ background: '#fff', border: `1px solid ${LINE}` }} aria-live={playing ? 'off' : 'polite'}>
          {words === 0 ? (
            <div className="flex h-5 items-center gap-1" aria-label="Typing">
              {[0, 1, 2].map((d) => <div key={d} className={`h-1.5 w-1.5 rounded-full ${s.dot}`} style={{ background: MUTED, ...delay(d * 180) }} />)}
            </div>
          ) : answer.slice(0, words).join(' ')}
        </div>
      </div>
      <div className="text-[11px]" style={{ color: MUTED }}>Tap a question</div>
      <div className="mt-1.5 space-y-1.5">
        {CHAT.map((c, i) => (
          <button
            key={c.q} type="button" onClick={() => { onTouch(); setQ(i) }} aria-pressed={i === q}
            className="block w-full rounded-full px-3 py-2 text-left text-[11px] font-semibold"
            style={{ background: i === q ? TINT : '#fff', border: `1px solid ${i === q ? GREEN : LINE}`, color: INK }}
          >
            {c.q}
          </button>
        ))}
      </div>
    </>
  )
}
