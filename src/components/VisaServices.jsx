import { motion } from 'framer-motion'
import { VISAS, inquire } from '../data/site'
import { fadeUp, stagger, view } from '../animations/motionVariants'
import { Btn, Heading, Section } from './ui'

export default function VisaServices() {
  return (
    <Section id="visa">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading sub="We help you prepare and submit your application. Requirements, fees and processing times differ by embassy and can change, so our visa team confirms them with you. We do not guarantee approval.">Visa assistance</Heading>
        <Btn variant="dark" onClick={() => inquire('I need help with a visa application.')}>Ask the visa team</Btn>
      </div>
      <motion.ul variants={stagger(0.05)} {...view} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {VISAS.map((v) => (
          <motion.li key={v.country} variants={fadeUp} className="flex flex-col bg-white p-6 shadow-sm shadow-navy/5 transition-transform duration-300 hover:-translate-y-1">
            <span className="text-4xl" role="img" aria-label={`${v.country} flag`}>{v.flag}</span>
            <h3 className="mt-5 font-serif text-2xl text-navy">{v.country}</h3>
            <p className="mt-1 text-sm text-charcoal/70">Tourist visa</p>
            <p className="mt-3 text-sm text-charcoal/80">{v.time ? `Processing: ${v.time}` : 'Processing time: ask our team'}</p>
            {v.price && <p className="text-sm text-charcoal/80">From ${v.price} per person</p>}
            <button type="button" onClick={() => inquire(`I'd like to inquire about a ${v.country} tourist visa.`)} className="mt-6 min-h-11 border border-navy/30 text-sm text-navy transition-colors hover:bg-navy hover:text-warm cursor-pointer">Inquire</button>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
