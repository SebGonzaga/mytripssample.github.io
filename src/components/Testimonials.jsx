import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { TESTIMONIALS } from '../data/testimonials'
import { Heading, Section } from './ui'

export default function Testimonials() {
  const [[i, dir], set] = useState([0, 1])
  const go = (n) => set([(i + n + TESTIMONIALS.length) % TESTIMONIALS.length, n])
  const t = TESTIMONIALS[i]
  return (
    <Section id="reviews" className="bg-sand/30">
      <Heading>Reviews from clients</Heading>
      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-9 min-h-[16rem]" aria-live="polite">
          <Quote className="text-midnight/40" size={40} />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure key={i} custom={dir} initial={{ opacity: 0, x: 40 * dir }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 * dir }} transition={{ duration: 0.4 }}>
              <blockquote className="mt-4 font-serif text-2xl md:text-3xl leading-snug text-navy">{t.text}</blockquote>
              <figcaption className="mt-6 text-sm text-charcoal/75">{t.name} · Google review</figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="lg:col-span-3 flex items-center gap-3 lg:justify-end">
          <button type="button" aria-label="Previous review" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center border border-navy/30 text-navy hover:bg-navy hover:text-warm transition-colors cursor-pointer"><ArrowLeft size={18} /></button>
          <button type="button" aria-label="Next review" onClick={() => go(1)} className="grid h-12 w-12 place-items-center border border-navy/30 text-navy hover:bg-navy hover:text-warm transition-colors cursor-pointer"><ArrowRight size={18} /></button>
          <span className="text-sm text-charcoal/70">{i + 1} / {TESTIMONIALS.length}</span>
        </div>
      </div>
    </Section>
  )
}
