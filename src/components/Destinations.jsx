import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { DESTINATIONS, REGIONS } from '../data/packages'
import { inquire } from '../data/site'
import { Heading, Section, SafeImg } from './ui'

const sizes = ['w-72 h-[28rem]', 'w-80 h-[22rem]', 'w-72 h-[32rem]', 'w-96 h-[26rem]']
export default function Destinations() {
  const [region, setRegion] = useState('All'), track = useRef(null)
  const list = DESTINATIONS.filter((d) => region === 'All' || d.region === region)
  const scroll = (n) => track.current.scrollBy({ left: n * 340, behavior: 'smooth' })
  return (
    <Section id="destinations" className="bg-sand/30 overflow-hidden">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading sub="Tour counts are the number of packages currently listed on our site.">Journey to your next destination</Heading>
        <div className="flex gap-2">
          {[-1, 1].map((n) => <button key={n} type="button" aria-label={n < 0 ? 'Previous' : 'Next'} onClick={() => scroll(n)} className="grid h-11 w-11 place-items-center border border-navy/30 text-navy hover:bg-navy hover:text-warm transition-colors cursor-pointer">{n < 0 ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}</button>)}
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by region">
        {REGIONS.map((r) => <button key={r} type="button" aria-pressed={region === r} onClick={() => setRegion(r)} className={`min-h-11 px-4 text-sm transition-colors cursor-pointer ${region === r ? 'bg-navy text-warm' : 'bg-white text-navy hover:bg-navy/10'}`}>{r}</button>)}
      </div>
      <div ref={track} className="hide-scroll mt-10 flex snap-x items-end gap-5 overflow-x-auto pb-4">
        <AnimatePresence mode="popLayout">
          {list.map((d, i) => (
            <motion.button layout key={d.name} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }}
              type="button" onClick={() => inquire(`I'd like to discover ${d.name}. What tours do you have?`)}
              className={`zoom group relative shrink-0 snap-start overflow-hidden text-left cursor-pointer ${sizes[i % 4]}`}>
              <SafeImg src={d.img} alt={d.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/85 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-warm">
                <p className="font-serif text-3xl">{d.name}</p>
                <p className="text-sm text-warm/80">{d.tours} {d.tours === 1 ? 'tour' : 'tours'}</p>
                <p className="mt-3 text-sm text-sand opacity-0 translate-y-2 transition duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">Discover destination</p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  )
}
