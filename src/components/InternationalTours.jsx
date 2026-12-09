import { useState } from 'react'
import { motion } from 'framer-motion'
import { INTERNATIONAL } from '../data/packages'
import { inquire } from '../data/site'
import { fadeUp, stagger, view } from '../animations/motionVariants'
import { Heading, SafeImg, TextLink } from './ui'

// A single row of tall photographs; the one you point at opens up (desktop). On phones each is a full card.
export default function InternationalTours() {
  const [on, setOn] = useState(0)
  return (
    <section id="international" className="on-dark bg-charcoal px-5 md:px-10 py-24 md:py-40 text-white">
      <div className="mx-auto max-w-[84rem]">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Heading light eyebrow="International tours" sub="Asia's most-booked routes, from short city breaks to five-day itineraries.">Beyond the <em className="text-leaf-bright">horizon</em>.</Heading>
          <TextLink light onClick={() => document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' })}>Explore all destinations</TextLink>
        </div>
        <motion.ul variants={stagger(0.1)} {...view} className="mt-16 flex flex-col gap-3 lg:h-[46rem] lg:flex-row lg:gap-2">
          {INTERNATIONAL.map((p, i) => {
            const active = on === i
            return (
              <motion.li key={p.name} variants={fadeUp}
                className={`zoom relative h-72 overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] lg:h-auto ${active ? 'lg:flex-[6_1_0%]' : 'lg:flex-[1_1_0%]'}`}>
                <SafeImg src={p.img} alt={p.name} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                <button type="button" aria-label={`Show ${p.name}`} aria-pressed={active} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} className="absolute inset-0 z-0 hidden cursor-pointer lg:block" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-6 lg:px-5 lg:py-7">
                  <p className={`whitespace-nowrap font-serif leading-none transition-[font-size] duration-700 text-4xl ${active ? 'lg:text-7xl' : 'lg:text-xl'}`}>{p.name}</p>
                  <div className={`transition-all duration-700 lg:overflow-hidden ${active ? 'lg:max-h-40 lg:opacity-100' : 'lg:max-h-0 lg:opacity-0'}`}>
                    <p className="mt-4 text-sm text-white/80">{p.duration} · from ${p.price} per person</p>
                    <TextLink light className="pointer-events-auto mt-2" onClick={() => inquire(`I'd like details on the ${p.title}.`)}>View package</TextLink>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
