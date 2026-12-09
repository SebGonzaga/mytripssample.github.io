import { motion } from 'framer-motion'
import { INTERNATIONAL } from '../data/packages'
import { inquire } from '../data/site'
import { fadeUp, stagger, view } from '../animations/motionVariants'
import { Btn, Heading, Section, SafeImg } from './ui'

const span = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-6', 'lg:col-span-6']
const tall = ['h-[26rem] lg:h-[34rem]', 'h-[26rem] lg:h-[34rem]', 'h-80', 'h-80', 'h-72', 'h-72']

export default function InternationalTours() {
  return (
    <Section id="international" className="bg-navy">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading light sub="Asia's most-booked routes, from short city breaks to five-day itineraries.">International tour packages</Heading>
        <Btn onClick={() => document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' })}>Explore All Destinations</Btn>
      </div>
      <motion.ul variants={stagger(0.1)} {...view} className="mt-14 grid gap-5 lg:grid-cols-12">
        {INTERNATIONAL.map((p, i) => (
          <motion.li key={p.name} variants={fadeUp} className={`${span[i]} zoom group relative overflow-hidden`}>
            <SafeImg src={p.img} alt={p.name} className={`w-full object-cover ${tall[i]}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
              <div><p className="font-serif text-3xl text-warm">{p.name}</p><p className="mt-1 text-sm text-warm/80">{p.duration} · from ${p.price} per person</p></div>
              <Btn variant="ghost" className="shrink-0" onClick={() => inquire(`I'd like details on the ${p.title}.`)}>View Package</Btn>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
