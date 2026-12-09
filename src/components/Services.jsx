import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { ICONS } from '../data/icons'
import { SERVICES, inquire } from '../data/site'
import { fadeUp, stagger, view } from '../animations/motionVariants'
import { Heading, Section } from './ui'

export default function Services() {
  return (
    <Section id="services">
      <div className="grid gap-14 lg:grid-cols-12">
        <Heading className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start" sub="Flight booking, customized tour packages, hotel booking, visa and passport assistance, so planning is easy for business and leisure travelers.">What we do</Heading>
        <motion.ul variants={stagger(0.06)} {...view} className="lg:col-span-8 divide-y divide-navy/15 border-y border-navy/15">
          {SERVICES.map(([name, icon, desc]) => {
            const Icon = ICONS[icon]
            return (
              <motion.li key={name} variants={fadeUp}>
                <button type="button" onClick={() => inquire(`I'd like to ask about your ${name} service.`)} className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 py-6 text-left transition-colors hover:bg-white/60 px-2 cursor-pointer">
                  <span className="grid h-12 w-12 place-items-center bg-navy text-sand transition-transform duration-300 group-hover:-rotate-6"><Icon size={22} /></span>
                  <span><span className="block font-serif text-2xl text-navy">{name}</span><span className="block text-sm text-charcoal/70">{desc}</span></span>
                  <ArrowUpRight className="text-navy/40 transition group-hover:text-navy group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </Section>
  )
}
