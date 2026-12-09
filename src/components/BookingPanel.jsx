import { useState } from 'react'
import { Plane, Hotel, Stamp, Ticket, Bus, Search } from 'lucide-react'
import { MONTHS, TOUR_TYPES, DURATIONS, TOUR_COUNTRIES } from '../data/packages'
import { VISAS, inquire } from '../data/site'
import { Eyebrow, Reveal } from './ui'

const sel = (k, label, opts) => ({ k, label, opts })
const txt = (k, label, type = 'text') => ({ k, label, type })
const TABS = [
  { id: 'Tour Packages', Icon: Plane, fields: [sel('Destination', 'Destination', TOUR_COUNTRIES), sel('Tour type', 'Tour type', TOUR_TYPES), sel('Travel month', 'Travel month', MONTHS), sel('Duration', 'Tour duration', DURATIONS)] },
  { id: 'Hotel Reservations', Icon: Hotel, fields: [txt('Destination', 'Destination'), txt('Check-in', 'Check-in', 'date'), txt('Check-out', 'Check-out', 'date'), sel('Room type', 'Room type', ['Single', 'Double', 'Family', 'Suite']), txt('Guests', 'Guests', 'number')] },
  { id: 'Visa Assistance', Icon: Stamp, fields: [sel('Country', 'Destination country', VISAS.map((v) => v.country)), sel('Visa type', 'Visa type', ['Tourist']), sel('Visa mode', 'Visa mode', ['Walk-in', 'Online / courier'])] },
  { id: 'Activities', Icon: Ticket, fields: [txt('Destination', 'Destination'), sel('Activity type', 'Activity type', ['Creative Pursuits', 'Cultural Exploration', 'Entertainment and Relaxation', 'Outdoor Adventures', 'Sports and Fitness', 'Volunteer Work']), txt('Date', 'Preferred date', 'date')] },
  { id: 'Transportation', Icon: Bus, fields: [txt('Destination', 'Destination'), sel('Transport', 'Transport type', ['Boat', 'Bus', 'Car', 'Train', 'Van']), txt('Date', 'Reserve date', 'date')] },
]
const input = 'mt-2 w-full min-h-11 rounded-none border-0 border-b border-charcoal/25 bg-transparent px-0 py-2 text-base text-charcoal transition-colors focus:border-leaf'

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
    <section id="plan" className="bg-paper px-5 md:px-10 py-20 md:py-28">
      <div className="mx-auto grid max-w-[84rem] grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal><Eyebrow>Plan your trip</Eyebrow></Reveal>
          <Reveal as="h2" className="mt-6 font-serif text-4xl md:text-6xl leading-[0.98] text-charcoal">Start with a few details.</Reveal>
          <Reveal as="p" className="mt-6 max-w-sm text-sm leading-relaxed text-charcoal/65">This sends an inquiry to our team on WhatsApp. It is not a confirmed booking; our agents will reply with availability and rates.</Reveal>
        </div>
        <Reveal className="min-w-0 lg:col-span-8">
          <div role="tablist" aria-label="Inquiry type" className="hide-scroll flex gap-8 overflow-x-auto border-b border-line">
            {TABS.map(({ id, Icon }) => (
              <button key={id} role="tab" aria-selected={tab === id} type="button" onClick={() => setTab(id)}
                className={`relative -mb-px flex min-h-11 shrink-0 items-center gap-2 pb-3 text-sm transition-colors cursor-pointer after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-leaf after:transition-transform after:duration-500 ${tab === id ? 'text-charcoal font-medium after:scale-x-100' : 'text-charcoal/55 hover:text-charcoal after:scale-x-0'}`}><Icon size={16} />{id}</button>
            ))}
          </div>
          <form onSubmit={submit} className="mt-8 grid items-end gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {t.fields.map((f) => (
              <label key={tab + f.k} className="block text-[0.7rem] uppercase tracking-[0.16em] text-charcoal/55">{f.label}
                {f.opts ? (
                  <select className={`${input} normal-case tracking-normal`} value={vals[`${tab}.${f.k}`] || ''} onChange={(e) => setVals({ ...vals, [`${tab}.${f.k}`]: e.target.value })}>
                    <option value="">Any</option>{f.opts.map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : <input type={f.type} min={f.type === 'number' ? 1 : undefined} placeholder={f.type === 'text' ? 'Where to?' : undefined} className={`${input} normal-case tracking-normal`} value={vals[`${tab}.${f.k}`] || ''} onChange={(e) => setVals({ ...vals, [`${tab}.${f.k}`]: e.target.value })} />}
              </label>
            ))}
            <button type="submit" className="flex min-h-12 items-center justify-center gap-2 bg-leaf px-6 text-sm font-medium text-white transition-colors hover:bg-leaf-deep cursor-pointer sm:col-span-2 lg:col-span-1"><Search size={16} />Send inquiry</button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
