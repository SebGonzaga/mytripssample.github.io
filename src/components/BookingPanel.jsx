import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plane, Hotel, Stamp, Ticket, Bus, Search } from 'lucide-react'
import { MONTHS, TOUR_TYPES, DURATIONS, TOUR_COUNTRIES } from '../data/packages'
import { VISAS, inquire } from '../data/site'
import { ease } from '../animations/motionVariants'

const sel = (k, label, opts) => ({ k, label, opts })
const txt = (k, label, type = 'text') => ({ k, label, type })
const TABS = [
  { id: 'Tour Packages', Icon: Plane, fields: [sel('Destination', 'Destination', TOUR_COUNTRIES), sel('Tour type', 'Tour type', TOUR_TYPES), sel('Travel month', 'Travel month', MONTHS), sel('Duration', 'Tour duration', DURATIONS)] },
  { id: 'Hotel Reservations', Icon: Hotel, fields: [txt('Destination', 'Destination'), txt('Check-in', 'Check-in', 'date'), txt('Check-out', 'Check-out', 'date'), sel('Room type', 'Room type', ['Single', 'Double', 'Family', 'Suite']), txt('Guests', 'Guests', 'number')] },
  { id: 'Visa Assistance', Icon: Stamp, fields: [sel('Country', 'Destination country', VISAS.map((v) => v.country)), sel('Visa type', 'Visa type', ['Tourist']), sel('Visa mode', 'Visa mode', ['Walk-in', 'Online / courier'])] },
  { id: 'Activities', Icon: Ticket, fields: [txt('Destination', 'Destination'), sel('Activity type', 'Activity type', ['Creative Pursuits', 'Cultural Exploration', 'Entertainment and Relaxation', 'Outdoor Adventures', 'Sports and Fitness', 'Volunteer Work']), txt('Date', 'Preferred date', 'date')] },
  { id: 'Transportation', Icon: Bus, fields: [txt('Destination', 'Destination'), sel('Transport', 'Transport type', ['Boat', 'Bus', 'Car', 'Train', 'Van']), txt('Date', 'Reserve date', 'date')] },
]
const input = 'w-full min-h-11 border border-navy/15 bg-white px-3 py-2 text-sm text-charcoal focus:border-midnight'

export default function BookingPanel() {
  const [tab, setTab] = useState(TABS[0].id)
  const [vals, setVals] = useState({})
  const t = TABS.find((x) => x.id === tab)
  const submit = (e) => {
    e.preventDefault()
    const detail = t.fields.map((f) => vals[`${tab}.${f.k}`] && `${f.label}: ${vals[`${tab}.${f.k}`]}`).filter(Boolean).join('; ')
    inquire(`Inquiry – ${tab}. ${detail || 'Please send me options.'}`)
  }
  return (
    <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.9, ease }}
      className="relative z-20 mx-auto -mt-32 md:-mt-40 max-w-6xl px-4 md:px-10">
      <div className="bg-warm shadow-2xl shadow-navy/25">
        <div role="tablist" className="flex overflow-x-auto hide-scroll bg-navy text-warm/80">
          {TABS.map(({ id, Icon }) => (
            <button key={id} role="tab" aria-selected={tab === id} type="button" onClick={() => setTab(id)}
              className={`flex shrink-0 items-center gap-2 px-5 py-4 text-sm transition-colors cursor-pointer ${tab === id ? 'bg-warm text-navy font-medium' : 'hover:text-white'}`}><Icon size={16} />{id}</button>
          ))}
        </div>
        <form onSubmit={submit} className="grid gap-4 p-5 md:p-7 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(150px,1fr))_auto] items-end">
          {t.fields.map((f) => (
            <label key={tab + f.k} className="text-xs text-charcoal/70">{f.label}
              {f.opts ? (
                <select className={`${input} mt-1`} value={vals[`${tab}.${f.k}`] || ''} onChange={(e) => setVals({ ...vals, [`${tab}.${f.k}`]: e.target.value })}>
                  <option value="">Any</option>{f.opts.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : <input type={f.type} min={f.type === 'number' ? 1 : undefined} placeholder={f.type === 'text' ? 'Where to?' : undefined} className={`${input} mt-1`} value={vals[`${tab}.${f.k}`] || ''} onChange={(e) => setVals({ ...vals, [`${tab}.${f.k}`]: e.target.value })} />}
            </label>
          ))}
          <button type="submit" className="flex min-h-11 items-center justify-center gap-2 bg-navy px-6 text-sm font-medium text-warm hover:bg-midnight transition-colors cursor-pointer sm:col-span-2 lg:col-span-1"><Search size={16} />Send inquiry</button>
        </form>
        <p className="px-5 md:px-7 pb-5 text-xs text-charcoal/60">This sends an inquiry to our team on WhatsApp. It is not a confirmed booking; our agents will reply with availability and rates.</p>
      </div>
    </motion.div>
  )
}
