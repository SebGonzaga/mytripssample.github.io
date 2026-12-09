import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { TESTIMONIALS } from '../data/testimonials'
import { Eyebrow, Reveal } from './ui'

export default function Testimonials() {
  const [[i, dir], set] = useState([0, 1])
  const go = (n) => set([(i + n + TESTIMONIALS.length) % TESTIMONIALS.length, n])
  const t = TESTIMONIALS[i]
  return (
    <section id="reviews" className="bg-mist px-5 md:px-10 py-24 md:py-40">
      <div className="mx-auto max-w-[84rem]">
        <Reveal><Eyebrow>Reviews from clients</Eyebrow></Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="relative min-h-[18rem] lg:col-span-10 lg:min-h-[24rem]" aria-live="polite">
            <span aria-hidden="true" className="absolute -left-1 -top-6 select-none font-serif text-[9rem] leading-none text-leaf/25 md:-top-10 md:text-[14rem]">“</span>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure key={i} custom={dir} initial={{ opacity: 0, x: 40 * dir }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 * dir }} transition={{ duration: 0.45 }} className="relative pt-16 md:pt-24">
                <blockquote className="font-serif text-3xl leading-[1.15] text-charcoal md:text-5xl">{t.text}</blockquote>
                <figcaption className="mt-8 text-sm text-charcoal/70"><span className="font-medium text-charcoal">{t.name}</span> · Google review</figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-3 lg:col-span-2 lg:flex-col lg:items-end lg:justify-end">
            <span className="text-sm tabular-nums text-charcoal/60 lg:order-first lg:mb-3">{String(i + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}</span>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous review" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center border border-charcoal/25 text-charcoal transition-colors hover:bg-charcoal hover:text-white cursor-pointer"><ArrowLeft size={18} /></button>
              <button type="button" aria-label="Next review" onClick={() => go(1)} className="grid h-12 w-12 place-items-center border border-charcoal/25 text-charcoal transition-colors hover:bg-charcoal hover:text-white cursor-pointer"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
