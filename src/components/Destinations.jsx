import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { DESTINATIONS, REGIONS } from '../data/packages'
import { inquire } from '../data/site'
import { Heading, SafeImg } from './ui'

// tall portraits at varied heights, bottom-aligned, so the strip reads like a magazine spread
const sizes = ['h-[30rem]', 'h-[24rem]', 'h-[34rem]', 'h-[27rem]']
export default function Destinations() {
  const [region, setRegion] = useState('All'), track = useRef(null)
  const list = DESTINATIONS.filter((d) => region === 'All' || d.region === region)
  const scroll = (n) => track.current.scrollBy({ left: n * 340, behavior: 'smooth' })
  return (
    <section id="destinations" className="overflow-hidden bg-paper px-5 md:px-10 py-24 md:py-40">
      <div className="mx-auto max-w-[84rem]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Heading eyebrow="Destinations" sub="Tour counts are the number of packages currently listed on our site.">Journey to your <em className="text-leaf">next destination</em></Heading>
          <div className="flex gap-2">
            {[-1, 1].map((n) => <button key={n} type="button" aria-label={n < 0 ? 'Previous' : 'Next'} onClick={() => scroll(n)} className="grid h-12 w-12 place-items-center border border-charcoal/25 text-charcoal transition-colors hover:bg-charcoal hover:text-white cursor-pointer">{n < 0 ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}</button>)}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-1" role="group" aria-label="Filter by region">
          {REGIONS.map((r) => <button key={r} type="button" aria-pressed={region === r} onClick={() => setRegion(r)} className={`relative min-h-11 text-sm transition-colors cursor-pointer after:absolute after:inset-x-0 after:bottom-2 after:h-px after:bg-leaf after:transition-transform after:duration-500 ${region === r ? 'text-charcoal font-medium after:scale-x-100' : 'text-charcoal/55 hover:text-charcoal after:scale-x-0'}`}>{r}</button>)}
        </div>
        <div ref={track} className="hide-scroll mt-10 flex snap-x items-end gap-5 overflow-x-auto pb-4">
          <AnimatePresence mode="popLayout">
            {list.map((d, i) => (
              <motion.button layout key={d.name} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }}
                type="button" onClick={() => inquire(`I'd like to discover ${d.name}. What tours do you have?`)}
                className={`zoom group relative w-[72vw] shrink-0 snap-start overflow-hidden text-left text-white cursor-pointer sm:w-72 lg:w-80 ${sizes[i % 4]}`}>
                <SafeImg src={d.img} alt={d.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-serif text-4xl leading-none">{d.name}</p>
                  <p className="mt-2 text-[0.7rem] uppercase tracking-[0.18em] text-white/75">{d.tours} {d.tours === 1 ? 'tour' : 'tours'}</p>
                  <p className="mt-4 flex items-center gap-1.5 text-sm transition duration-500 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100">Discover destination <ArrowUpRight size={14} /></p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
