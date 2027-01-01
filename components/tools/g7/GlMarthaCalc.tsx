'use client'

import { useState } from 'react'
import { Box, Note, Num, Panel, Pick, fmt, num } from '@/components/tools/g6/GrowUi'
import { EXAMPLE, MT, tent } from './GlMarthaMath'

/** Tent size, blocks and room air in: fresh air, fan time, water for the humidifier and how many blocks the shelves can carry. */
export default function GlMarthaCalc() {
  const [w, setW] = useState(String(EXAMPLE.w)); const [d, setD] = useState(String(EXAMPLE.d)); const [h, setH] = useState(String(EXAMPLE.h))
  const [blocks, setBlocks] = useState(String(EXAMPLE.blocks)); const [lb, setLb] = useState(String(EXAMPLE.lb)); const [k, setK] = useState('king21'); const [target, setTarget] = useState(String(EXAMPLE.target))
  const [tempF, setTempF] = useState(String(EXAMPLE.tempF)); const [roomRh, setRoomRh] = useState(String(EXAMPLE.roomRh)); const [wantRh, setWantRh] = useState(String(EXAMPLE.wantRh))
  const [fan, setFan] = useState(String(EXAMPLE.fan)); const [shelves, setShelves] = useState(String(EXAMPLE.shelves)); const [shelfLb, setShelfLb] = useState(String(EXAMPLE.shelfLb))
  const rate = MT.rates.find((x) => x.k === k) ?? MT.rates[1]; const tg = MT.targets.find((x) => String(x.ppm) === target) ?? MT.targets[1]
  const r = tent({ w: num(w), d: num(d), h: num(h), blocks: Math.floor(num(blocks)), lb: num(lb), rate: rate.r, target: tg.ppm, room: MT.roomPpm, tempF: num(tempF), roomRh: Math.min(num(roomRh), 100), wantRh: Math.min(Number(wantRh), 100), fan: num(fan), shelves: Math.floor(num(shelves)), shelfLb: num(shelfLb) })
  const ready = r.ft3 > 0 && r.kg > 0 && num(tempF) > 0
  const nBlocks = Math.floor(num(blocks))
  return (
    <Panel title="Martha tent calculator">
      <div className="grid gap-3 grid-cols-3 mb-3">
        <Num label="Width, in" value={w} set={setW} min="1" />
        <Num label="Depth, in" value={d} set={setD} min="1" />
        <Num label="Height, in" value={h} set={setH} min="1" />
      </div>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
        <Num label="Blocks" value={blocks} set={setBlocks} min="1" />
        <Num label="Block weight, lb" value={lb} set={setLb} min="0.5" step="0.5" />
        <div className="col-span-2"><Pick label="Mushroom" value={k} set={setK} opts={MT.rates.map((x) => [x.k, x.n])} /></div>
      </div>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
        <div className="col-span-2"><Pick label="Keep CO2 under" value={target} set={setTarget} opts={MT.targets.map((x) => [String(x.ppm), `${x.ppm.toLocaleString('en-US')} ppm`])} /></div>
        <Num label="Room temperature, °F" value={tempF} set={setTempF} min="40" max="90" />
        <Num label="Room humidity, %" value={roomRh} set={setRoomRh} min="5" max="100" />
        <Pick label="Humidity wanted" value={wantRh} set={setWantRh} opts={[['80', '80%'], ['85', '85%'], ['90', '90%'], ['95', '95%']]} />
        <Num label="Fan rating, CFM" value={fan} set={setFan} min="1" />
        <Num label="Shelves" value={shelves} set={setShelves} min="1" />
        <Num label="Shelf rating, lb" value={shelfLb} set={setShelfLb} min="1" />
      </div>
      {ready ? (
        <div aria-live="polite">
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
            <Box big={`${fmt(r.ft3)} ft³`} small={`tent volume (${Math.round(r.liters)} liters)`} />
            <Box big={`${fmt(r.cfm)} CFM`} small={`fresh air needed (${fmt(r.air)} m³ an hour)`} />
            <Box big={`${fmt(r.ach)}`} small="air changes an hour" />
            <Box big={r.fanMin >= 60 ? 'Too small' : `${fmt(r.fanMin)} min`} small={r.fanMin >= 60 ? 'this fan cannot keep up, even running all the time' : 'of fan time each hour, spread out'} />
          </div>
          <div className="grid gap-3 grid-cols-2 md:grid-cols-4 mb-3">
            <Box big={`${Math.round(r.water)} ml`} small={`water an hour to hold ${wantRh}% (${fmt((r.water * 24) / 1000)} L a day)`} />
            <Box big={`${fmt(r.co2)} g`} small={`CO2 an hour from ${fmt(r.kg)} kg of blocks`} />
            <Box big={`${r.perShelf}`} small={`blocks per shelf by weight (${fmt(num(shelfLb))} lb rating)`} />
            <Box big={`${r.fits}`} small={nBlocks > r.fits ? `blocks the shelves can carry. You entered ${nBlocks}` : 'blocks the shelves can carry in all'} />
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}><strong style={{ color: 'var(--text-primary)' }}>{tg.ppm.toLocaleString('en-US')} ppm:</strong> {tg.who}. <strong style={{ color: 'var(--text-primary)' }}>CO2 rate:</strong> {rate.r} micrograms a second per kg of substrate{rate.measured ? '' : '. Not measured for your mushroom, so run both cases and plan for the higher one'}.</p>
          {nBlocks > r.fits && <p className="text-sm mt-2 font-semibold" style={{ color: '#b42318' }}>That is more weight than the shelves are rated for. Use fewer blocks or a stronger rack.</p>}
        </div>
      ) : (<p className="text-sm" style={{ color: 'var(--text-muted)' }}>Enter the size of the tent, the blocks and the room temperature.</p>)}
      <Note>Room air is taken as {MT.roomPpm} ppm CO2. The water figure covers only the fresh air the fan brings in. Leaks and condensation on the walls come on top, so treat it as a minimum.</Note>
    </Panel>
  )
}
