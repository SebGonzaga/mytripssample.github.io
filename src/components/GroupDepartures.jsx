import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { NAV, inquire } from '../data/site'
import { DESTINATIONS, INTERNATIONAL } from '../data/packages'
import { Eyebrow, Reveal, SafeImg } from './ui'

// Group-departure destinations come from the navigation data (same list as the menu), shown as an index.
const GROUPS = NAV.find((n) => n.label === 'Group Departures').groups
// A photograph appears beside a row only where the site already has one for that place; otherwise a typographic panel.
const PHOTOS = [...DESTINATIONS, ...INTERNATIONAL].map((d) => [d.name.toLowerCase(), d.img])
const ALIAS = { 'seoul and busan': 'korea' }
const photoFor = (item) => { const k = ALIAS[item.toLowerCase()] || item.toLowerCase(); const hit = PHOTOS.find(([n]) => k.includes(n)); return hit && hit[1] }

export default function GroupDepartures() {
  const [tab, setTab] = useState(0)
  const [hov, setHov] = useState(null)
  const g = GROUPS[tab]
  const cur = hov && g.items.includes(hov) ? hov : g.items[0]
  const photo = photoFor(cur)
  return (
    <section id="group-departures" className="bg-mist px-5 md:px-10 py-24 md:py-40">
      <div className="mx-auto grid max-w-[84rem] gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <Reveal><Eyebrow>Group departures</Eyebrow></Reveal>
          <Reveal as="h2" className="mt-6 font-serif text-5xl md:text-7xl leading-[0.98] text-charcoal">Better <em className="text-leaf">together</em>.</Reveal>
          <Reveal as="p" className="mt-6 max-w-sm leading-relaxed text-charcoal/70">Join a MYTRIPS group departure. Choose a destination and our team will share the current schedule and rates.</Reveal>
          <div className="relative mt-10 hidden aspect-[5/4] overflow-hidden bg-leaf-deep lg:block" aria-hidden="true">
            <AnimatePresence>
              <motion.div key={cur} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
                {photo ? <SafeImg src={photo} alt="" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center p-8 text-center"><span className="font-serif text-5xl leading-none text-white">{cur}</span></div>}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="flex gap-8 border-b border-charcoal/20" role="tablist" aria-label="Group departure type">
            {GROUPS.map((x, i) => (
              <button key={x.title} role="tab" aria-selected={tab === i} type="button" onClick={() => setTab(i)} className={`relative -mb-px min-h-12 pb-3 font-serif text-3xl transition-colors cursor-pointer after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-leaf after:transition-transform after:duration-500 ${tab === i ? 'text-charcoal after:scale-x-100' : 'text-charcoal/40 hover:text-charcoal after:scale-x-0'}`}>{x.title} <sup className="text-xs font-sans text-charcoal/50">{x.items.length}</sup></button>
            ))}
          </div>
          <ul>
            {g.items.map((item, k) => (
              <li key={item}>
                <button type="button" onMouseEnter={() => setHov(item)} onFocus={() => setHov(item)} onClick={() => inquire(`I'd like to ask about the ${item} (${g.title}) tour.`)}
                  className="group flex min-h-16 w-full items-center gap-5 border-b border-charcoal/15 py-4 text-left cursor-pointer">
                  <span className="w-7 text-xs tabular-nums text-charcoal/40">{String(k + 1).padStart(2, '0')}</span>
                  <span className="flex-1 font-serif text-3xl md:text-4xl leading-tight text-charcoal transition duration-500 group-hover:translate-x-3 group-hover:text-leaf-deep">{item}</span>
                  <ArrowUpRight className="text-charcoal/30 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-leaf" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
